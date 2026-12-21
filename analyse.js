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
  const monthPicker = el('ranking-month');
  const months = rankingMonths();
  for (const [id, month] of Object.entries(months)) {
    monthPicker.add(new Option(month.label, id));
  }
  let selectedCompetition = location.hash !== '#euronext';
  function show(next, initial = false) {
    selectedCompetition = next;
    const month = months[monthPicker.value];
    const ranking = month[next ? 'next' : 'euronext'];
    if (ranking) {
      renderScores(el('scores'), next, ranking);
    } else {
      el('scores').innerHTML = '<p class="edition">Classement de ' + month.label.toLowerCase() + ' en attente.</p>';
    }
    if (!initial) history.replaceState(null, '', next ? '#next' : '#euronext');
    el('next-tab').setAttribute('aria-pressed',String(next));
    el('etg').setAttribute('aria-pressed',String(!next));
    el('summary').innerHTML = [['Critères',next?'8 catégories de points':'6 quantitatifs'],['Plus grande ligne',pct(base.max)],['Cumul au-dessus de 5 %',pct(base.large)],['5/10/40',base.ok?'Respectée':'À corriger']].map(([k,v])=>`<div>${k}<strong>${v}</strong></div>`).join('');

  }
  el('etg').onclick = ()=>show(false);
  el('next-tab').onclick = ()=>show(true);
  monthPicker.onchange = () => show(selectedCompetition, true);
  show(selectedCompetition, true);
}
if (typeof module !== 'undefined') module.exports = diagnostic;
else init();

// Centièmes de point, dans l’ordre des captures du classement Next Challenge.
function renderScores(panel, next, ranking) {
  const labels = ['Performance brute','Performance ajustée du risque','Concentration (HHI)',
    'Nombre de secteurs','Ratio de diversification','Règles UCITS','Quiz','Qualitatif hors quiz'];
  const scoringSource = 'https://www.nextwise.fr/le-reglement';
  const tips = [
    'La performance brute est appréciée relativement à la meilleure performance admissible de la période',
    'rapport entre la performance du portefeuille et sa volatilité ex ante, estimée sur un historique de 180 semaines',
    'Le HHI est calculé sur l’ensemble du portefeuille, et non sur les seules premières positions.',
    'La diversification sectorielle repose sur le nombre de secteurs représentés, selon la classification ICB.',
    'Le ratio de diversification compare la somme des volatilités individuelles pondérées des actifs à la volatilité globale du portefeuille',
    'aucune valeur ne doit représenter plus de 10 % du portefeuille, et la somme des positions représentant individuellement plus de 5 % ne doit pas excéder 40 % du portefeuille.',
    'Participation aux quiz proposés sur la plateforme.',
    'Travail d’équipe au sein du club, apprécié notamment à travers les actions et réactions dans son chat privé et la répartition de la participation entre ses membres'
  ];
  const {rank, clubs, commentary} = ranking;
  if (!next) labels.length = 6;
  const clubNames = ['Synapse', ...(next ? ['IAESCP', 'Novera SGP'] : ['MAXIS', 'Nanterre']), 'Orléans'];
  const ours = clubs[0];
  const fmt = n => (n/100).toFixed(2).replace('.',',');
  const total = a => a.reduce((x,y)=>x+y,0);
  const rows = labels.map((label,i)=>{
    const best = Math.max(...clubs.map(c=>c[i]));
    return {label,best,tip:tips[i],scores:clubs.map(club=>club[i]),gap:best-ours[i]};
  });
  const gap = total(rows.map(r=>r.gap));
  const qualitative = rows[7];
  panel.innerHTML = `
    <div class="overview">
      <div>Synapse Capital · ${rank}ᵉ<strong>${fmt(total(ours))} pts</strong></div>
      <div>Université d’Orléans<strong>${fmt(total(clubs[3]))} pts</strong></div>
      <div>Écart<strong>${fmt(gap)} pts</strong></div>
    </div>
    <div class="grid${next?' score-grid-stacked':''}">
      <section class="edition">
        ${[...rows].sort((a,b)=>b.gap-a.gap).map(row=>`
          <div class="score-comparison">
            <div class="score-bars">
            <h3>${row.label}</h3>
            <p>Max. observé <b>${fmt(row.best)} pts</b> · ${row.gap?'Écart Synapse '+fmt(row.gap)+' pts':'Synapse à égalité en tête'}</p>
            ${row.scores.map((score,i)=>`
              <div class="club-score${i===0?' club-score-ours':''}">
                <span>${clubNames[i]}</span>
                <progress aria-label="${clubNames[i]} · ${row.label} · ${fmt(score)} points" value="${score}" max="${row.best || 1}"></progress>
                <span>${fmt(score)}</span>
              </div>`).join('')}
            </div>
            <p class="score-tip"><strong>Notation NextWise</strong> <span>« ${row.tip} »</span><br><a href="${scoringSource}">Règlement NextWise (art. 6.1–6.2)</a></p>
          </div>`).join('')}
        <p>Source · Captures des classements.</p>
      </section>
      ${next || !commentary ? '' : `<section class="edition">
        <h2>Pourquoi le podium est devant</h2>
        <p>MAXIS (14,51 pts) et Nanterre (13,46 pts) ont les mêmes notes que Synapse sur les quatre critères de diversification et de conformité. Les écarts de 5,21 et 4,16 points viennent entièrement des deux performances.</p>
        <p><b>Face à Orléans, 6,61 des 8,11 points d’écart</b> viennent des performances. Égaler ses notes HHI et secteurs porterait Synapse à 10,80 points, toutes choses égales par ailleurs.</p>
        <h2>Trois contrôles avant un arbitrage</h2>
        <ol>
          <li><b>Liquidités APT au 18 décembre · 20,66 %.</b> Reconstituer le solde moyen sur la période pour mesurer son effet sur la performance.</li>
          <li><b>Risque.</b> Examiner d’abord Leonardo et Prysmian (16,82 % de la volatilité à eux deux). Le 15 décembre, les contributions de LS -1X Tesla et WT 3 L USD S EUR étaient négatives (−0,25 % et −0,29 %). Les retirer pourrait donc accroître la volatilité. <a href="apt.html">Voir le détail APT</a>.</li>
          <li><b>Concentration.</b> Dassault Aviation, Leonardo et Thales représentent 11,06 % du capital. Examiner aussi les positions communes aux ETF santé et biotech. Vérifier les secteurs ICB manquants avant tout renforcement.</li>
        </ol>
        <p>Le relevé du 19 décembre ne donne ni les poids moyens du mois ni la volatilité officielle. La note de 0,00 ne suffit pas à identifier une erreur ou une ligne responsable.</p>
      </section>`}
    </div>
    ${next && commentary ? `<section class="edition qualitative-guidance">
      <h2>Priorité du club · Le qualitatif</h2>
        <p>Le qualitatif hors quiz explique <b>${Math.round(100*qualitative.gap/gap)} % de l’écart</b> avec Orléans. Même en égalant ses six scores financiers, il resterait ${fmt(qualitative.gap+rows.find(r=>r.label==='Quiz').gap)} points à combler.</p>
        <h2>Actions pour la prochaine période</h2>
        <ol>
          <li>Faire tourner les rôles dans le chat privé. Un membre présente une analyse sourcée, un autre examine les risques et un troisième résume la décision.</li>
          <li>Publier une décision argumentée sur le chat public et répondre aux questions. Examiner ensemble les sources et le Dashboard NextWise.</li>
          <li>Vérifier que chaque membre a repéré les quiz ouverts. Le club est à 0,25 point du meilleur résultat observé.</li>
          <li>Avant un arbitrage, vérifier les secteurs ICB et les doublons entre ETF. Le club égale déjà les meilleurs scores UCITS et de ratio de diversification.</li>
        </ol>
        <p>Le classement regroupe les activités qualitatives. Il ne donne pas le poids individuel des chats, des sources ou du Dashboard.</p>
    </section>` : ''}`;
}


// Scores en centièmes de point, dans l’ordre des catégories affichées.
function rankingMonths() {
  return {
    '2026-11': {
      label: 'Novembre 2026',
      next: {rank: 22, commentary: true, clubs: [
        [380,0,200,150,100,100,175,277],
        [413,0,200,200,100,100,200,1661],
        [541,0,300,200,100,100,200,1705],
        [800,241,300,200,100,100,200,2000]
      ]},
      euronext: {rank: 31, commentary: true, clubs: [
        [380,0,200,150,100,100],
        [777,124,200,150,100,100],
        [742,54,200,150,100,100],
        [800,241,300,200,100,100]
      ]}
    },
    '2026-12': {label: 'Décembre 2026'}
  };
}
