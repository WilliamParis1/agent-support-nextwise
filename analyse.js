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
  const names = positions.map(row => row[0]);
  const values = positions.map(row => Math.round(row[5]*100));
  const total = values.reduce((a,b)=>a+b,5271715);
  const pct = v => num(100*v/total)+' %';
  const base = diagnostic(values,total);
  const largeNames = names.filter((_,i)=>values[i]*20>total);
  const shared = [
    ['Performance brute','Performance mensuelle non disponible','Comparer la valeur de début de période au relevé, hors flux. Le rendement depuis l’apport initial ne mesure pas le mois.'],
    ['Performance ajustée du risque','Volatilité APT au 18 décembre · 8,6 %','Comparer la performance à la volatilité ex ante estimée sur 180 semaines. Vérifier si une ligne plus volatile améliore ce rapport.'],
    ['Concentration HHI',num(base.hhi)+' / 10 000 · estimation','Somme des poids au carré sur les titres investis. Une baisse traduit une moindre concentration par ligne. Le calcul officiel tient compte des sous-jacents des ETF.'],
    ['Secteurs représentés','11 secteurs libellés dans le détail APT du 18 décembre','Recenser les secteurs ICB des titres. Avant de renforcer une ligne, comparer son secteur aux expositions déjà présentes dans les ETF.'],
    ['Ratio de diversification','APT au 18 décembre · 2,19 contre 2,47 pour la référence','Diviser la somme des volatilités pondérées par celle du portefeuille. Comparer les corrélations avant de choisir un titre complémentaire.'],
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
      return `<article class="edition"><h2>${i+1}. ${title}</h2>${action?'<b>'+status+'</b>':''}<p>${action||status}</p>
        </article>`;
    }).join('');
  }
  el('etg').onclick = ()=>show(false);
  el('next-tab').onclick = ()=>show(true);
  show(location.hash !== '#euronext', true);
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
  const clubNames = ['Synapse', ...(next ? ['IAESCP', 'Novera SGP'] : ['MAXIS', 'Nanterre']), 'Orléans'];
  const ours = clubs[0];
  const fmt = n => (n/100).toFixed(2).replace('.',',');
  const total = a => a.reduce((x,y)=>x+y,0);
  const rows = labels.map((label,i)=>{
    const best = Math.max(...clubs.map(c=>c[i]));
    return {label,best,scores:clubs.map(club=>club[i]),gap:best-ours[i]};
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
        <p>Chaque barre est graduée jusqu’au maximum observé dans la catégorie. Les plafonds officiels du barème restent à confirmer.</p>
        ${[...rows].sort((a,b)=>b.gap-a.gap).map(row=>`
          <div class="score-comparison">
            <h3>${row.label}</h3>
            <p>Max. observé <b>${fmt(row.best)} pts</b> · ${row.gap?'Écart Synapse '+fmt(row.gap)+' pts':'Synapse à égalité en tête'}</p>
            ${row.scores.map((score,i)=>`
              <div class="club-score${i===0?' club-score-ours':''}">
                <span>${clubNames[i]}</span>
                <progress aria-label="${clubNames[i]} · ${row.label} · ${fmt(score)} points" value="${score}" max="${row.best || 1}"></progress>
                <span>${fmt(score)}</span>
              </div>`).join('')}
          </div>`).join('')}
        <p>Source · Captures des classements.</p>
      </section>
      <section class="edition">
        ${next ? `<h2>Priorité du club · Le qualitatif</h2>
        <p>Le qualitatif hors quiz explique <b>${Math.round(100*qualitative.gap/gap)} % de l’écart</b> avec Orléans. Même en égalant ses six scores financiers, il resterait ${fmt(qualitative.gap+rows.find(r=>r.label==='Quiz').gap)} points à combler.</p>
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
          <li><b>Liquidités APT au 18 décembre · 20,66 %.</b> Reconstituer le solde moyen sur la période pour mesurer son effet sur la performance.</li>
          <li><b>Risque.</b> Examiner d’abord Leonardo et Prysmian (16,82 % de la volatilité à eux deux). Le 15 décembre, les contributions de LS -1X Tesla et WT 3 L USD S EUR étaient négatives (−0,25 % et −0,29 %). Les retirer pourrait donc accroître la volatilité. <a href="apt.html">Voir le détail APT</a>.</li>
          <li><b>Concentration.</b> Dassault Aviation, Leonardo et Thales représentent 11,06 % du capital. Examiner aussi les positions communes aux ETF santé et biotech. Vérifier les secteurs ICB manquants avant tout renforcement.</li>
        </ol>
        <p>Le relevé du 19 décembre ne donne ni les poids moyens du mois ni la volatilité officielle. La note de 0,00 ne suffit pas à identifier une erreur ou une ligne responsable.</p>`}

      </section>
    </div>`;
}
