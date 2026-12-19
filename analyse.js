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
    ['Performance ajustée du risque','Volatilité manquante','Comparer la performance à la volatilité ex ante estimée sur 180 semaines. Vérifier si une ligne plus volatile améliore ce rapport.'],
    ['Concentration HHI',num(base.hhi)+' / 10 000 · estimation','Somme des poids au carré sur les titres investis. Une baisse traduit une moindre concentration par ligne. Le calcul officiel tient compte des sous-jacents des ETF.'],
    ['Secteurs représentés','Classification ICB à vérifier','Recenser les secteurs ICB des titres. Avant de renforcer une ligne, comparer son secteur aux expositions déjà présentes dans les ETF.'],
    ['Ratio de diversification','Historique de risque manquant','Diviser la somme des volatilités pondérées par celle du portefeuille. Comparer les corrélations avant de choisir un titre complémentaire.'],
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
  function show(next) {
    el('next').setAttribute('aria-pressed',String(next));
    el('etg').setAttribute('aria-pressed',String(!next));
    const rules = next ? shared.concat(club) : shared;
    el('heading').textContent = rules.length+' critères · '+el(next?'next':'etg').textContent;
    el('summary').innerHTML = [['Critères',next?'7 quantitatifs + 5 qualitatifs':'6 quantitatifs'],['Plus grande ligne',pct(base.max)],['Cumul au-dessus de 5 %',pct(base.large)],['5/10/40',base.ok?'Respectée':'À corriger']].map(([k,v])=>`<div>${k}<strong>${v}</strong></div>`).join('');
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
  el('next').onclick = ()=>show(true);
  show(false);
  const from = el('from'), to = el('to'), amount = el('amount');
  for (const select of [from,to]) names.forEach((name,i)=>select.add(new Option(name+' · '+pct(values[i]),i)));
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
    el('idea').textContent = 'Aucune vente imposée par les seuils actuels. Pour ramener '+names[largest]+' à 5 % ou moins, tester un transfert de '+euros(Math.round(amount.value*100))+' vers Air Liquide, une petite ligne du relevé. Vérifier les expositions sectorielles avant toute décision.';
    update();
  }
  for(const field of [from,to,amount]) field.oninput = update;
  el('reset').onclick = suggest;
  suggest();
}
if (typeof module !== 'undefined') module.exports = diagnostic;
else init();
