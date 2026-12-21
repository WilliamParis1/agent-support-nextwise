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
  const regulation = 'https://www.nextwise.fr/le-reglement';
  const clubCriteria = 'https://www.nextwise.fr/criteres-de-selection-profil-club';
  const criteria = [
    [
      ['Période et comparaison', 'meilleure performance admissible de la période', 'Le rendement brut est comparé au meilleur rendement admissible du même mois. Le règlement écarte une conversion automatique de 1 % de rendement en 1 point.'],
      ['Rendement négatif', 'Une performance négative rapporte zéro point', 'Le règlement prévoit zéro point sur ce critère si le rendement est négatif.'],
      ['Filtre des performances', 'aberrantes ou excessivement spéculatives', 'NextWise peut exclure ou plafonner les performances de ce type avant d’attribuer les points.']
    ],
    [
      ['Calcul', 'rapport entre la performance du portefeuille et sa volatilité ex ante', 'On rapporte la performance au risque estimé du portefeuille. Une même performance donne un meilleur rapport avec une volatilité estimée plus faible.'],
      ['Historique', 'un historique de 180 semaines', 'Cette fenêtre sert à estimer la volatilité prospective utilisée par NextWise.'],
      ['Libellé de la fiche club', 'Ratio de Sharpe', 'La fiche club emploie ce terme. Le règlement décrit le rapport performance sur volatilité.', clubCriteria]
    ],
    [
      ['Périmètre', 'sur l’ensemble du portefeuille', 'Le HHI mesure la concentration en additionnant les carrés des poids. À exposition totale égale, répartir le poids entre plusieurs émetteurs réduit leur contribution au HHI.'],
      ['ETF', 'd’une estimation de leurs titres sous-jacents', 'NextWise tient compte des titres détenus à travers les ETF. Un même émetteur peut cumuler une exposition directe et indirecte.'],
      ['Diversification par ligne', 'Diversification du portefeuille – Ligne', 'La fiche club cite aussi la diversification par ligne. Le détail des scores fourni au club ne montre pas de ligne de points distincte pour ce repère.', clubCriteria]
    ],
    [
      ['Mesure', 'le nombre de secteurs représentés, selon la classification ICB', 'La notation repose sur la couverture des secteurs ICB. Les grandes catégories de l’univers Excel ne suffisent pas à reconstituer ce décompte.'],
      ['Barème', 'Diversification du portefeuille par secteurs', 'Le règlement public cite le critère sans préciser de poids sectoriel minimum ni de seuil de secteurs associé à chaque nombre de points.']
    ],
    [
      ['Calcul', 'la somme des volatilités individuelles pondérées des actifs', 'Cette somme est divisée par la volatilité globale du portefeuille. Le ratio augmente lorsque la combinaison des actifs réduit davantage le risque global.'],
      ['Lecture du résultat', 'plus ce ratio est élevé', 'Un ratio plus élevé correspond à un bénéfice de diversification plus important.'],
      ['ETF', 'd’une estimation de leurs titres sous-jacents', 'Comme pour le HHI, NextWise estime les expositions détenues à travers les ETF.']
    ],
    [
      ['Limite individuelle', 'aucune valeur ne doit représenter plus de 10 % du portefeuille', 'Chaque valeur doit rester à 10 % maximum.'],
      ['Limite cumulée', 'les positions représentant individuellement plus de 5 %', 'Additionner uniquement les positions qui dépassent strictement 5 %. Leur cumul ne doit pas dépasser 40 % du portefeuille.'],
      ['Repère pour les clubs', 'un minimum de 16 titres', 'Le règlement présente les 16 titres comme un repère associé à la règle 5/10/40. Le nombre de lignes seul ne permet pas de vérifier les limites de poids.']
    ],
    [
      ['Participation', 'Participation aux quiz proposés sur la plateforme', 'La participation aux quiz NextWise est évaluée. Le règlement public ne détaille pas la conversion des réponses ou de la participation en points.']
    ],
    [
      ['Sources et outils', 'Utilisation des sources d’information et des outils', 'La notation prend en compte l’usage des ressources mises à disposition sur NextWise.'],
      ['Chat privé et travail d’équipe', 'les actions et réactions dans son chat privé', 'NextWise examine les contributions et les réactions, ainsi que la répartition de la participation entre les membres.'],
      ['Chat public et communication', 'les actions et réactions suscitées par les publications dans son chat public', 'L’implication des membres du club dans les publications et les échanges entre dans l’évaluation.'],
      ['Intérêt des contributions', 'les consultations, commentaires, partages et épinglages', 'Ces signaux sont pris en compte. Le règlement ne fixe pas de nombre minimal de publications.'],
      ['Participation collective', 'au regard de la taille de l’équipe', 'L’activité est appréciée en fonction de la taille du club pour valoriser la participation collective.'],
      ['Dashboard', 'Utilisation du Dashboard', 'L’utilisation du tableau de bord fait partie des critères qualitatifs de la fiche club.', clubCriteria]
    ]
  ];
  const {rank, clubs, commentary} = ranking;
  if (!next) labels.length = 6;
  const clubNames = ['Synapse', ...(next ? ['IAESCP', 'Novera SGP'] : ['MAXIS', 'Nanterre']), 'Orléans'];
  const ours = clubs[0];
  const fmt = n => (n/100).toFixed(2).replace('.',',');
  const total = a => a.reduce((x,y)=>x+y,0);
  const rows = labels.map((label,i)=>{
    const best = Math.max(...clubs.map(c=>c[i]));
    return {label,best,criteria:criteria[i],scores:clubs.map(club=>club[i]),gap:best-ours[i]};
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
            <div class="score-tip">
              <strong>Notation NextWise</strong>
              <ul>
                ${row.criteria.map(([title, quote, detail, source = regulation]) => `
                  <li><b>${title}</b><br>« ${quote} »<br>${detail}
                  <a href="${source}">${source === regulation ? 'Règlement NextWise' : 'Fiche club NextWise'}</a></li>`).join('')}
              </ul>
            </div>
          </div>`).join('')}
        <p>Scores issus des captures de classement. Le maximum affiché est le meilleur score observé dans la comparaison. Les sources publiques ci-dessus ne détaillent pas tous les plafonds ni la conversion de chaque indicateur en points.</p>
        ${next ? '' : `<p>Le règlement NextWise retient six critères quantitatifs pour le classement des portefeuilles de l’Euronext Trading Game. La finale européenne est évaluée séparément. <a href="${regulation}">NextWise, art. 6.2</a></p>`}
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
