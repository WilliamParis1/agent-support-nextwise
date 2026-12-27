const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const handler = require('../api/avis.js');
const actifs = require('../data/avis.json');

const response = () => ({ headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(code) { this.code = code; return this; }, json(data) { this.data = data; return this; } });
const ALICE = 'a'.repeat(32), BOB = 'b'.repeat(32);
async function call(token, body) {
  const res = response();
  await handler({ method: body ? 'POST' : 'GET', headers: { 'x-avis-jeton': token }, body }, res);
  return res;
}
// Redis minimal en mémoire, au format REST d’Upstash.
function fakeRedis() {
  const hashes = {}, list = [];
  const run = ([command, key, ...args]) => { const hash = hashes[key] ??= new Map(); return ({
    HEXISTS: () => Number(hash.has(args[0])), HGET: () => hash.get(args[0]) ?? null,
    HGETALL: () => [...hash].flat(), LRANGE: () => list.slice(Number(args[0])),
    HSET: () => hash.set(args[0], args[1]) && 1, HDEL: () => Number(hash.delete(args[0])), RPUSH: () => list.push(args[0])
  })[command](); };
  return http.createServer(async (req, res) => {
    let body = ''; for await (const chunk of req) body += chunk;
    res.end(JSON.stringify(JSON.parse(body).map(command => ({ result: run(command) }))));
  });
}

test('every held asset has a card, and arguments are balanced and sourced', () => {
  const positions = new Function(fs.readFileSync('positions.js', 'utf8') + ';return positions')();
  for (const [name] of positions) assert.ok(actifs[name], name);
  const ids = [];
  for (const actif of Object.values(actifs)) {
    assert.ok(actif.description.replaceAll(':', ' ').split(/\s+/).filter(Boolean).length < 10, actif.description);
    if (!actif.id) continue;
    assert.equal(actif.pour.length, actif.contre.length);
    for (const point of [...actif.pour, ...actif.contre]) { ids.push(point.id); assert.match(point.url, /^https:\/\//); assert.ok(point.source); }
  }
  assert.equal(new Set(ids).size, ids.length);
});

test('missing database produces an explicit unavailable state', async () => {
  assert.equal((await call(ALICE)).code, 503);
});

async function withRedis(t) {
  const server = fakeRedis();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  process.env.STORAGE_KV_REST_API_URL = `http://127.0.0.1:${server.address().port}`;
  process.env.STORAGE_KV_REST_API_TOKEN = 'test';
  t.after(() => { server.close(); delete process.env.STORAGE_KV_REST_API_URL; delete process.env.STORAGE_KV_REST_API_TOKEN; });
}

test('votes and comments are shared between visitors', async t => {
  await withRedis(t);
  const point = actifs.DANONE.pour[0].id;
  await call(ALICE, { action: 'vote', point, actif: true, initiales: 'AM' });
  await call(ALICE, { action: 'vote', point, actif: true, initiales: 'AM' });
  assert.deepEqual((await call(BOB)).data.votes[point], [{ initiales: 'AM', moi: false }]);
  await call(BOB, { action: 'vote', point, actif: false, initiales: 'bd' });
  assert.deepEqual((await call(ALICE)).data.votes[point], [{ initiales: 'AM', moi: true }]);
  await call(ALICE, { action: 'vote', point, actif: false, initiales: 'AM' });
  assert.equal((await call(BOB)).data.votes[point], undefined);
  await call(ALICE, { action: 'commentaire', carte: 'danone', texte: ' Bon trimestre ', initiales: 'AM' });
  const [comment] = (await call(BOB)).data.commentaires.danone;
  assert.equal(comment.texte, 'Bon trimestre');
  assert.equal(comment.initiales, 'AM');
  assert.equal((await call(ALICE, { action: 'vote', point: 'inconnu', actif: true, initiales: 'AM' })).code, 400);
  assert.equal((await call(ALICE, { action: 'commentaire', carte: 'danone', texte: 'x'.repeat(501), initiales: 'AM' })).code, 400);
  assert.equal((await call(ALICE, { action: 'vote', point, actif: true, initiales: ' ' })).code, 400);
});

test('members add arguments that others can vote on but only the author can delete', async t => {
  await withRedis(t);
  const add = extra => call(ALICE, { action: 'argument', carte: 'danone', camp: 'pour', texte: ' Marque  forte ', initiales: 'am', ...extra });
  assert.equal((await add({ url: 'https://example.com/a' })).code, 200);
  const res = await call(BOB);
  const [argument] = res.data.arguments.danone;
  assert.deepEqual({ ...argument, id: 0, date: 0 }, { id: 0, camp: 'pour', texte: 'Marque forte', url: 'https://example.com/a', initiales: 'AM', date: 0, moi: false });
  assert.equal((await call(ALICE)).data.arguments.danone[0].moi, true);
  const vote = { action: 'vote', point: argument.id, actif: true, initiales: 'BD' };
  assert.deepEqual((await call(BOB, vote)).data.votes[argument.id], [{ initiales: 'BD', moi: true }]);
  for (const extra of [{ url: 'javascript:alert(1)' }, { url: 'abc' }, { texte: ' ' }, { texte: 'x'.repeat(141) }, { camp: 'autre' }, { carte: 'inconnue' }, { initiales: '' }]) assert.equal((await add(extra)).code, 400);
  const remove = { action: 'supprimer-argument', point: argument.id, initiales: 'AM' };
  assert.equal((await call(BOB, remove)).code, 403);
  const after = (await call(ALICE, remove)).data;
  assert.deepEqual([after.arguments, after.votes], [{}, {}]);
  assert.equal((await call(BOB, vote)).code, 400);
});
