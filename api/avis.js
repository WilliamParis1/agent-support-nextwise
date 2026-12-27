// Votes et commentaires partagés de la page d’accueil, stockés dans Redis (Upstash via Vercel).
const { createHash, randomUUID } = require('node:crypto');
const actifs = require('../data/avis.json');

const VOTES = 'avis:votes';
const COMMENTS = 'avis:commentaires';
const cards = Object.values(actifs).filter(actif => actif.id);
const cardIds = new Set(cards.map(card => card.id));
const pointIds = new Set(cards.flatMap(card => [...card.pour, ...card.contre].map(point => point.id)));
const buckets = new Map();

// Vercel peut ajouter un préfixe choisi à la connexion, par exemple STORAGE_KV_REST_API_URL.
function database() {
  for (const suffix of ['KV_REST_API_', 'REDIS_REST_']) {
    for (const key of Object.keys(process.env)) {
      if (!key.endsWith(suffix + 'URL')) continue;
      const url = process.env[key], token = process.env[key.slice(0, -3) + 'TOKEN'];
      if (url && token) return { url, token };
    }
  }
  return null;
}

async function redis(commands) {
  const { url, token } = database();
  const response = await fetch(url.replace(/\/$/, '') + '/pipeline', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(commands),
    signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error('redis_http_' + response.status);
  return (await response.json()).map(item => {
    if (item.error) throw new Error('redis_command');
    return item.result;
  });
}

// Le jeton secret du navigateur n’est jamais stocké ni renvoyé : seule son empreinte identifie le votant.
const voterId = token => typeof token === 'string' && /^[\w-]{20,64}$/.test(token)
  ? createHash('sha256').update(token).digest('hex').slice(0, 24) : null;

const clean = value => typeof value === 'string' ? value.normalize('NFC').replace(/\s+/g, ' ').trim() : '';

async function readState(voter) {
  const [flat, rows] = await redis([['HGETALL', VOTES], ['LRANGE', COMMENTS, '-500', '-1']]);
  const votes = {};
  for (let i = 0; i < (flat || []).length; i += 2) {
    const [point, id] = flat[i].split('|');
    if (pointIds.has(point)) (votes[point] ??= []).push({ initiales: flat[i + 1], moi: id === voter });
  }
  for (const list of Object.values(votes)) list.sort((a, b) => a.initiales.localeCompare(b.initiales, 'fr'));
  const comments = {};
  for (const row of rows || []) {
    const { carte, ...comment } = JSON.parse(row);
    (comments[carte] ??= []).push(comment);
  }
  return { votes, commentaires: comments };
}

function limited(req) {
  const client = String(req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'] || 'local').split(',')[0].trim();
  const now = Date.now();
  if (buckets.size > 5000) for (const [key, value] of buckets) if (value.until < now) buckets.delete(key);
  let bucket = buckets.get(client);
  if (!bucket || bucket.until < now) buckets.set(client, bucket = { count: 0, until: now + 600000 });
  return ++bucket.count > 150;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!['GET', 'POST'].includes(req.method)) {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }
  if (!database()) {
    // Une REDIS_URL seule signale une base Redis sans l’accès REST d’Upstash.
    const cause = Object.keys(process.env).some(key => key.endsWith('REDIS_URL')) ? 'redis_sans_rest' : 'aucune_variable';
    return res.status(503).json({ cause, error: 'Les votes et commentaires ne sont pas encore activés : la base de données du site reste à connecter.' });
  }
  const voter = voterId(req.headers['x-avis-jeton']);
  try {
    if (req.method === 'POST') {
      if (limited(req)) return res.status(429).json({ error: 'Trop d’actions à la suite. Réessayez dans quelques minutes.' });
      let body;
      try { body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body; } catch { body = null; }
      const initials = clean(body?.initiales).toLocaleUpperCase('fr');
      if (!voter || !/^\p{L}{2,4}$/u.test(initials)) return res.status(400).json({ error: 'Indiquez vos initiales (2 à 4 lettres).' });
      if (body.action === 'vote' && pointIds.has(body.point) && typeof body.actif === 'boolean') {
        const field = body.point + '|' + voter;
        await redis([body.actif ? ['HSET', VOTES, field, initials] : ['HDEL', VOTES, field]]);
      } else if (body.action === 'commentaire' && cardIds.has(body.carte)) {
        const text = clean(body.texte);
        if (!text || text.length > 500) return res.status(400).json({ error: 'Écrivez un commentaire de 500 caractères maximum.' });
        await redis([['RPUSH', COMMENTS, JSON.stringify({ id: randomUUID(), carte: body.carte, initiales: initials, texte: text, date: new Date().toISOString() })]]);
      } else return res.status(400).json({ error: 'Action invalide.' });
    }
    return res.status(200).json(await readState(voter));
  } catch (error) {
    console.error('avis_failed', error.message);
    return res.status(502).json({ error: 'La base des avis ne répond pas. Réessayez dans un instant.' });
  }
};
