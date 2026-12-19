'use strict';
// Unités monétaires en centimes pour les seuils stricts de l'article 6.1.
function diagnostic(values, total) {
  const invested = values.reduce((a,b) => a+b,0);
  const large = values.filter(v => v*20 > total).reduce((a,b) => a+b,0);
  const max = Math.max(...values);
  return {
    max, large, lines: values.filter(v => v>0).length,
    hhi: values.reduce((sum,v) => sum + 10000*(v/invested)**2,0),
    ok: max*10 <= total && large*5 <= total*2
  };
}

function init() {
  const el = id => document.getElementById(id);
  const num = n => n.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const euros = v => num(v/100)+' €';
  const names = positions.map(row => row[0]);
  const values = positions.map(row => Math.round(row[5]*100));
  const total = values.reduce((a,b)=>a+b,4204967);
  const pct = v => num(100*v/total)+' %';
  const base = diagnostic(values,total);
  const largest = values.indexOf(base.max);
  const largeNames = names.filter((_,i)=>values[i]*20>total);
  const shared = [
    ['Performance brute','Mois à renseigner','Comparer la valeur de début de période au relevé, hors flux. Le rendement depuis l’apport initial ne mesure pas le mois.'],
    ['Performance ajustée du risque','Volatilité APT au 15 décembre · 8,5 %','Comparer la performance à la volatilité ex ante estimée sur 180 semaines. Vérifier si une ligne plus volatile améliore ce rapport.'],
    ['Concentration HHI',num(base.hhi)+' / 10 000 · estimation','Somme des poids au carré sur les titres investis. Une baisse traduit une moindre concentration par ligne. Le calcul officiel tient compte des sous-jacents des ETF.'],
    ['Secteurs représentés','11 secteurs libellés dans le détail APT du 15 décembre','Recenser les secteurs ICB des titres. Avant de renforcer une ligne, comparer son secteur aux expositions déjà présentes dans les ETF.'],
    ['Ratio de diversification','APT au 15 décembre · 2,19 contre 2,51 pour la référence','Diviser la somme des volatilités pondérées par celle du portefeuille. Comparer les corrélations avant de choisir un titre complémentaire.'],
    ['Règle UCITS 5/10/40',base.ok?'Seuils respectés sur le relevé':'Dépassement à corriger',
      'Maximum de 10 % par valeur. Les lignes au-dessus de 5 % doivent peser ensemble au plus 40 %. Lignes concernées — '+(largeNames.join(', ')||'aucune')+'.']
  ];
  const club = [
    ['Diversification par ligne',base.lines+' lignes','Le règlement cite 16 titres comme repère pour les clubs. Vérifier les doublons entre fonds avant d’ajouter une ligne.'],
    ['Sources et outils','Comparer une publication d’entreprise aux données de NextWise avant le vote.'],
    ['Quiz','Vérifier les quiz ouverts et revoir les réponses incorrectes en équipe.'],
    ['Travail d’équipe','Dans le chat privé, faire tourner la présentation des analyses et solliciter les objections des autres membres.'],
    ['Communication et marketing','Partager dans le chat public une décision argumentée, puis répondre aux questions reçues.'],
    ['Utilisation du Dashboard','Examiner ensemble les indicateurs du Dashboard NextWise avant la clôture mensuelle.']
  ];
  function show(next, initial = false) {
    renderScores(el("scores"), next);
    if (!initial) history.replaceState(null, '', next ? '#next' : '#euronext');
    el('next-tab').setAttribute('aria-pressed',String(next));
    el('etg').setAttribute('aria-pressed',String(!next));
    const rules = next ? shared.concat(club) : shared;
    el('heading').textContent = rules.length+' repères · '+el(next?'next-tab':'etg').textContent;
    el('summary').innerHTML = [['Critères',next?'8 catégories de points':'6 quantitatifs'],['Plus grande ligne',pct(base.max)],['Cumul au-dessus de 5 %',pct(base.large)],['5/10/40',base.ok?'Respectée':'À corriger']].map(([k,v])=>`<div>${k}<strong>${v}</strong></div>`).join('');
    el('rules').innerHTML = rules.map(([title,status,action],i)=>{
      const key = 'synapse-2026-12-'+i;
      return `<article class="edition"><h2>${i+1}. ${title}</h2>${action?'<b>'+status+'</b>':''}<p>${action||status}</p>
        ${i===0?'<label>Valeur initiale du mois (€)<input type="number" min="0.01" step="0.01" id="start"></label><output id="monthly"></output>':''}
        ${!action?'<label><input type="checkbox" id="'+key+'">Action réalisée en décembre</label>':''}</article>`;
    }).join('');
    el('start').oninput = e => {
      const start = e.target.valueAsNumber;
      el('monthly').textContent = start>0 ? 'Au 19 décembre, sans flux intermédiaire — '+num(total/start-100)+' %' : '';
    };
    document.querySelectorAll('#rules input[type=checkbox]').forEach(box=>{
      box.checked = localStorage.getItem(box.id)==='true';
      box.onchange = ()=>localStorage.setItem(box.id,String(box.checked));
    });
  }
  el('etg').onclick = ()=>show(false);
  el('next-tab').onclick = ()=>show(true);
  show(location.hash !== '#euronext', true);
  const from = el('from'), to = el('to'), amount = el('amount');
  for (const select of [from,to]) names.forEach((name,i)=>select.add(new Option(name+' · '+pct(values[i]),i)));
  to.add(new Option('Nouvelle ligne hypothétique', values.length));
  names.push('Nouvelle ligne');
  values.push(0);
  function update() {
    const a = +from.value, b = +to.value, v = Math.round(amount.valueAsNumber*100);
    const out = el('result');
    if(a===b || !amount.validity.valid || !(v>=0 && v<=values[a])) {
      out.textContent = a===b?'Choisir deux lignes différentes.':'Saisir un montant entre 0 et '+euros(values[a])+'.';
      return;
    }
    const after = values.slice();
    after[a]-=v;
    after[b]+=v;
    const sim = diagnostic(after,total);
    const rows = [[names[a],pct(values[a]),pct(after[a])],[names[b],pct(values[b]),pct(after[b])],
      ['Plus grande ligne',pct(base.max),pct(sim.max)],['Cumul au-dessus de 5 %',pct(base.large),pct(sim.large)],
      ['HHI estimé',num(base.hhi),num(sim.hhi)],['Lignes',base.lines,sim.lines]];
    out.innerHTML = '<h2>Relevé → Simulation</h2>'+rows.map(([k,x,y])=>`<div><span>${k}</span><strong>${x} → ${y}</strong></div>`).join('')+
      '<p class="'+(sim.ok?'gain':'loss')+'">'+(sim.ok?'Seuils 5/10/40 respectés.':(sim.max*10>total?'Une ligne dépasse 10 %. ':'')+(sim.large*5>total*2?'Le cumul dépasse 40 %.':''))+'</p>'+
      '<p>'+(sim.hhi<base.hhi?'Concentration par ligne en baisse.':sim.hhi>base.hhi?'Concentration en hausse. Réduire le transfert ou choisir une ligne moins pondérée.':'Concentration inchangée.')+' Le risque global et les points gagnés restent inconnus.</p>';
  }
  function suggest() {
    from.value = largest;
    to.value = names.indexOf('Air Liquide');
    amount.value = Math.max(0,base.max-Math.floor(total/20))/100;
    el('idea').textContent = 'Exemple limité au HHI par ligne, sans estimation du score officiel. Pour ramener '+names[largest]+' à 5 % ou moins, tester un transfert de '+euros(Math.round(amount.value*100))+' vers Air Liquide, une petite ligne du relevé. Vérifier les expositions sectorielles avant toute décision.';
    update();
  }
  for(const field of [from,to,amount]) field.oninput = update;
  el('reset').onclick = suggest;
  suggest();
  el("new-sector").onclick = () => {
    suggest();
    to.value = values.length - 1;
    update();
    el("summary").scrollIntoView();
  };
}
if (typeof module !== 'undefined') module.exports = diagnostic;
else init();

// Centièmes de point, dans l’ordre des captures du classement Next Challenge.
function renderScores(panel, next) {
  const labels = ['Performance brute','Performance ajustée du risque','Concentration (HHI)',
    'Nombre de secteurs','Ratio de diversification','Règles UCITS','Quiz','Qualitatif hors quiz'];
  const clubs = [
    [380,0,200,150,100,100,175,277], // Synapse Capital
    [413,0,200,200,100,100,200,1661], // IAESCP
    [541,0,300,200,100,100,200,1705], // Novera SGP
    [800,241,300,200,100,100,200,2000] // Université d’Orléans
  ];
  if (!next) {
    labels.length = 6;
    clubs[0] = clubs[0].slice(0,6);
    clubs[1] = [777,124,200,150,100,100]; // MAXIS
    clubs[2] = [742,54,200,150,100,100]; // Nanterre
    clubs[3] = clubs[3].slice(0,6);
  }
  const ours = clubs[0];
  const fmt = n => (n/100).toFixed(2).replace('.',',');
  const total = a => a.reduce((x,y)=>x+y,0);
  const rows = labels.map((label,i)=>{
    const best = Math.max(...clubs.map(c=>c[i]));
    return {label,best,score:ours[i],gap:best-ours[i]};
  });
  const gap = total(rows.map(r=>r.gap));
  const qualitative = rows[7];
  panel.innerHTML = `
    <div class="overview">
      <div>Synapse Capital · ${next?"22ᵉ":"31ᵉ"}<strong>${fmt(total(ours))} pts</strong></div>
      <div>Université d’Orléans<strong>${fmt(total(clubs[3]))} pts</strong></div>
      <div>Écart<strong>${fmt(gap)} pts</strong></div>
    </div>
    <div class="grid">
      <section class="edition">
        <h2>Points par catégorie</h2>
        <p>Synapse Capital / « meilleur score observé » · Écart à droite</p>
        ${rows.sort((a,b)=>b.gap-a.gap).map(r=>`
          <div class="scoreline">
            <b>${r.label}</b>
            <div>${fmt(r.score)} / « ${fmt(r.best)} » <span>${r.gap?fmt(r.gap)+' pts d’écart':'À égalité'}</span></div>
            <progress aria-label="${r.label}" value="${r.score}" max="${r.best}"></progress>
          </div>`).join('')}
        <p>Comparaison des captures de Synapse Capital, ${next?"IAESCP, Novera SGP":"MAXIS Asset Management, Nanterre Investment Circle"} et l’Université d’Orléans. Les valeurs entre guillemets sont les meilleures notes de ces quatre clubs. Les plafonds officiels restent inconnus, notamment pour les 2,41 points de performance ajustée.</p>
      </section>
      <section class="edition">
        ${next ? `<h2>Priorité du club · Le qualitatif</h2>
        <p>Le qualitatif hors quiz explique <b>${Math.round(100*qualitative.gap/gap)} % de l’écart</b> avec Orléans. Même en égalant ses six scores financiers, il resterait ${fmt(qualitative.gap+rows.find(r=>r.label==='Quiz').gap)} points à combler.</p>
        <label for="target">Simuler un score qualitatif</label>
        <select id="target">
          ${clubs.map((c,i)=>`<option value="${c[7]}" ${i===1?'selected':''}>${['Synapse Capital','IAESCP','Novera SGP','Orléans'][i]} · ${fmt(c[7])} pts</option>`).join('')}
        </select>
        <output id="projection" aria-live="polite"></output>
        <p>Les sept autres notes restent identiques. Ce scénario ne prédit pas le prochain classement.</p>
        <h2>Actions pour la prochaine période</h2>
        <ol>
          <li>Faire tourner les rôles dans le chat privé. Un membre présente une analyse sourcée, un autre examine les risques et un troisième résume la décision.</li>
          <li>Publier une décision argumentée sur le chat public et répondre aux questions. Examiner ensemble les sources et le Dashboard NextWise.</li>
          <li>Vérifier que chaque membre a repéré les quiz ouverts. Le club est à 0,25 point du meilleur résultat observé.</li>
          <li>Avant un arbitrage, vérifier les secteurs ICB et les doublons entre ETF. Le club égale déjà les meilleurs scores UCITS et de ratio de diversification.</li>
        </ol>
        <p>Le classement regroupe les activités qualitatives. Il ne donne pas le poids individuel des chats, des sources ou du Dashboard.</p>` : `
        <h2>Pourquoi le podium est devant</h2>
        <p>MAXIS (14,51 pts) et Nanterre (13,46 pts) ont les mêmes notes que Synapse sur les quatre critères de diversification et de conformité. Les écarts de 5,21 et 4,16 points viennent entièrement des deux performances.</p>
        <p><b>Face à Orléans, 6,61 des 8,11 points d’écart</b> viennent des performances. Égaler ses notes HHI et secteurs porterait Synapse à 10,80 points, toutes choses égales par ailleurs.</p>
        <h2>Trois contrôles avant un arbitrage</h2>
        <ol>
          <li><b>Liquidités · 20,66 %.</b> Reconstituer le solde moyen sur la période. Tester 15 % de liquidités en simulation, soit 11 517,65 € de plus investis. Une variation de ±5 % de cette poche modifierait le résultat de ±576 € environ.</li>
          <li><b>Risque.</b> Examiner d’abord Leonardo et Prysmian (16,82 % de la volatilité à eux deux). Le 15 décembre, les contributions de LS -1X Tesla et WT 3 L USD S EUR étaient négatives (−0,25 % et −0,29 %). Les retirer pourrait donc accroître la volatilité. <a href="portfolio.html#risque">Voir le détail APT</a>.</li>
          <li><b>Concentration.</b> Dassault Aviation, Leonardo et Thales représentent 11,06 % du capital. Examiner aussi les positions communes aux ETF santé et biotech. Vérifier les secteurs ICB manquants avant tout renforcement.</li>
        </ol>
        <p>Le relevé du 19 décembre ne donne ni les poids moyens du mois ni la volatilité officielle. La note de 0,00 ne suffit pas à identifier une erreur ou une ligne responsable.</p>`}

      </section>
    </div>`;
  if (!next) return;
  const target = panel.querySelector('#target');
  function project() {
    const gain = Number(target.value)-qualitative.score;
    panel.querySelector('output').textContent = fmt(total(ours)+gain)+' pts au total (+'+fmt(gain)+' pts)';
  }
  target.onchange = project;
  project();
}
