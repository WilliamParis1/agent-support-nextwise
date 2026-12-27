(async () => {
  const argued = document.getElementById('avis-cartes');
  const others = document.getElementById('avis-autres');
  const status = document.getElementById('avis-statut');
  const dialog = document.getElementById('avis-identite');
  const nameField = document.getElementById('avis-nom');
  const submitName = document.getElementById('avis-valider');
  const nameButton = document.getElementById('avis-changer-nom');
  const LINK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>';
  const pointNodes = new Map();
  const commentNodes = new Map();
  const memberLists = [];
  let state = { votes: {}, commentaires: {}, arguments: {} };
  let request = 0;

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const badge = value => el('span', 'initiales', value);
  const load = key => { try { return localStorage.getItem(key) || ''; } catch { return ''; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* Navigation privée : valable jusqu’à la fermeture. */ } };

  let token = load('avis-jeton');
  if (!token) {
    token = [...crypto.getRandomValues(new Uint8Array(16))].map(byte => byte.toString(16).padStart(2, '0')).join('');
    save('avis-jeton', token);
  }
  let name = load('avis-initiales');

  function showName() {
    nameButton.hidden = !name;
    nameButton.textContent = name ? 'Vos initiales : ' + name + ' · changer' : '';
  }
  function askName(action, force) {
    if (name && !force) return Promise.resolve(true);
    nameField.value = name;
    submitName.textContent = action;
    dialog.returnValue = '';
    dialog.showModal();
    return new Promise(resolve => dialog.addEventListener('close', () => {
      const value = nameField.value.trim().toLocaleUpperCase('fr');
      if (dialog.returnValue !== 'ok' || !value) return resolve(false);
      name = value;
      save('avis-initiales', name);
      showName();
      resolve(true);
    }, { once: true }));
  }

  async function call(body) {
    const current = ++request;
    const response = await fetch('/api/avis', {
      method: body ? 'POST' : 'GET',
      headers: { 'X-Avis-Jeton': token, ...(body && { 'Content-Type': 'application/json' }) },
      body: body && JSON.stringify({ ...body, initiales: name })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Les votes et commentaires sont indisponibles pour le moment.');
    if (current === request) { state = data; renderState(); }
  }
  const attempt = async (body, message = status) => {
    try { await call(body); message.textContent = status.textContent = ''; return true; }
    catch (error) {
      message.textContent = error instanceof TypeError ? 'Connexion impossible. Réessayez dans un instant.' : error.message;
      return false;
    }
  };

  function renderMembers() {
    for (const group of memberLists) {
      const points = (state.arguments?.[group.id] || []).filter(point => point.camp === group.kind);
      const signature = points.map(point => point.id).join();
      if (group.signature === signature) continue;
      group.signature = signature;
      for (const id of group.ids) pointNodes.delete(id);
      group.ids = points.map(point => point.id);
      group.list.replaceChildren(...points.map(point => memberItem(point, group.message)));
    }
  }

  function renderState() {
    renderMembers();
    for (const [id, { button, voters }] of pointNodes) {
      const votes = state.votes[id] || [];
      button.setAttribute('aria-pressed', String(votes.some(vote => vote.moi)));
      voters.replaceChildren(...votes.map(vote => badge(vote.initiales)));
    }
    for (const [id, list] of commentNodes) {
      const comments = state.commentaires[id] || [];
      if (list.childElementCount === comments.length) continue;
      list.replaceChildren(...comments.map(comment => {
        const item = el('li');
        const text = el('p');
        const date = el('time', '', new Date(comment.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }));
        date.dateTime = comment.date;
        text.append(date, el('br'), comment.texte);
        item.append(badge(comment.initiales), text);
        return item;
      }));
      list.scrollTop = list.scrollHeight;
    }
  }

  function pointItem(point, message) {
    const item = el('li');
    const button = el('button', 'point', point.texte);
    const link = el('a', 'source');
    const voters = el('span', 'votants');
    button.type = 'button';
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', async () => {
      if (!await askName('Voter')) return;
      button.disabled = true;
      await attempt({ action: 'vote', point: point.id, actif: button.getAttribute('aria-pressed') !== 'true' }, message);
      button.disabled = false;
    });
    item.append(button);
    if (point.url) {
      const source = 'Source : ' + (point.source || new URL(point.url).hostname);
      link.href = point.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.title = source;
      link.setAttribute('aria-label', source);
      link.innerHTML = LINK;
      item.append(link);
    }
    item.append(voters);
    pointNodes.set(point.id, { button, voters });
    return item;
  }

  function memberItem(point, message) {
    const item = pointItem(point, message);
    const author = el('p', 'auteur', 'Ajouté par ' + point.initiales);
    item.className = 'membre';
    if (point.moi) {
      const remove = el('button', '', 'Supprimer');
      remove.type = 'button';
      remove.setAttribute('aria-label', 'Supprimer mon argument : ' + point.texte);
      remove.addEventListener('click', async () => {
        if (!confirm('Supprimer cet argument ?') || !await askName('Supprimer')) return;
        remove.disabled = true;
        await attempt({ action: 'supprimer-argument', point: point.id }, message);
        remove.disabled = false;
      });
      author.append(' · ', remove);
    }
    item.prepend(author);
    return item;
  }

  function argumentForm(id, label, kind, message) {
    const area = el('div', 'ajout');
    const open = el('button', 'ajouter', '+ Ajouter un argument');
    const form = el('form');
    const text = el('textarea');
    const url = el('input');
    const send = el('button', 'envoyer', 'Publier');
    const cancel = el('button', '', 'Annuler');
    const actions = el('div');
    const toggle = shown => { form.hidden = !shown; open.hidden = shown; open.setAttribute('aria-expanded', String(shown)); };
    open.type = cancel.type = 'button';
    open.setAttribute('aria-label', `Ajouter un argument ${kind} ${label}`);
    text.maxLength = 140;
    text.rows = 3;
    text.required = true;
    text.placeholder = `Votre argument ${kind}`;
    text.setAttribute('aria-label', `Votre argument ${kind} ${label}`);
    url.type = 'url';
    url.maxLength = 1000;
    url.placeholder = 'Lien source (facultatif)';
    url.setAttribute('aria-label', 'Lien de la source (facultatif)');
    toggle(false);
    open.addEventListener('click', () => { toggle(true); text.focus(); });
    cancel.addEventListener('click', () => { form.reset(); toggle(false); open.focus(); });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!text.value.trim() || !await askName('Publier')) return;
      send.disabled = true;
      if (await attempt({ action: 'argument', carte: id, camp: kind, texte: text.value, url: url.value }, message)) { form.reset(); toggle(false); }
      send.disabled = false;
    });
    actions.append(cancel, send);
    form.append(text, url, actions);
    area.append(open, form);
    return area;
  }

  function column(title, kind, info, message) {
    const section = el('div', kind);
    const heading = el('h3');
    const list = el('ul', 'points');
    heading.append(el('mark', '', title));
    const members = el('ul', 'points membres');
    list.append(...info[kind].map(point => pointItem(point, message)));
    memberLists.push({ id: info.id, kind, list: members, ids: [], signature: '', message });
    section.append(heading, list, members, argumentForm(info.id, info.nom, kind, message));
    return section;
  }

  function commentArea(id, label, message) {
    const area = el('div', 'commentaires');
    const list = el('ul');
    const form = el('form');
    const input = el('input');
    const send = el('button', '', 'Publier');
    input.maxLength = 500;
    input.required = true;
    input.placeholder = 'Votre commentaire';
    input.setAttribute('aria-label', 'Votre commentaire sur ' + label);
    form.append(input, send);
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!input.value.trim() || !await askName('Publier')) return;
      send.disabled = true;
      if (await attempt({ action: 'commentaire', carte: id, texte: input.value }, message)) input.value = '';
      send.disabled = false;
    });
    area.append(list, form, message);
    commentNodes.set(id, list);
    return area;
  }

  function card(key, info) {
    const article = el('article', 'actif');
    const header = el('header');
    const text = el('div');
    if (logos[key]) {
      const logo = el('img');
      logo.src = 'assets/logos/' + logos[key];
      logo.alt = '';
      logo.width = logo.height = 28;
      header.append(logo);
    }
    text.append(el('h2', '', info.nom), el('p', 'description', info.description));
    header.append(text);
    article.append(header);
    if (info.id) {
      const columns = el('div', 'colonnes');
      const message = el('p', 'message');
      message.setAttribute('role', 'alert');
      columns.append(column('Pour', 'pour', info, message), column('Contre', 'contre', info, message));
      article.append(columns, commentArea(info.id, info.nom, message));
    }
    return article;
  }

  nameButton.addEventListener('click', () => askName('Valider', true));
  document.getElementById('avis-annuler').addEventListener('click', () => dialog.close());
  showName();

  let infos;
  try {
    const response = await fetch('data/avis.json');
    if (!response.ok) throw new Error();
    infos = await response.json();
  } catch {
    status.textContent = 'Les cartes n’ont pas pu être chargées. Actualisez la page.';
    return;
  }
  // positions.js fait foi : une ligne achetée ou vendue apparaît ou disparaît ici aussi.
  // Les cartes suivent la valeur de chaque ligne (6e colonne), de la plus grosse à la plus petite.
  const held = [...positions].sort((a, b) => b[5] - a[5]).map(([key]) => [key, infos[key] || { nom: key, description: '' }]);
  for (const [key, info] of held) (info.id ? argued : others).append(card(key, info));

  await attempt();
  setInterval(() => { if (!document.hidden) attempt(); }, 30000);
})();
