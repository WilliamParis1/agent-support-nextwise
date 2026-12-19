// Centimes pour les montants, points de base pour les poids cibles.
const sum = list => list.reduce((a,b)=>a+b,0);
const rows = positions.map(r=>({name:r[0],before:Math.round(r[5]*100)}));
const cash = 4204967;
const total = sum(rows.map(r=>r.before))+cash;
const reserve = Math.round(total*.15);
const targets = {
  SPIE:[350,'Première action en direct par son poids. Réduire son influence sur la concentration tout en gardant une exposition aux services industriels.'],
  LEONARDO:[350,'Leonardo contribuait à 8,55 % de la volatilité APT. Réduire le cumul avec Dassault et Thales.'],
  PRYSMIAN:[300,'La contribution au risque atteignait 8,27 % pour 3,95 % du capital le 15 décembre. Retenir la cible la plus basse des quatre industriels.'],
  'DASSAULT AVIATION':[350,'Limiter l’exposition commune à l’aéronautique et à la défense sans sortir de la valeur.'],
  Orange:[200,'Donner plus de poids aux télécommunications, jusqu’ici proches de 1 % du portefeuille.'],
  'Air Liquide':[200,'Renforcer les matériaux de base selon le classement ICB du rapport. Le groupe reste sensible au cycle industriel.'],
  'VEOLIA ENVIRON.':[200,'Accroître la part des services aux collectivités en conservant une limite de 2 % sur cette ligne.']
};
for(const row of rows){
  const target=targets[row.name];
  row.after=target?Math.round(total*target[0]/10000):row.before;
  row.reason=target?.[1];
}
const available=total-reserve-sum(rows.map(r=>r.after));
const slice=Math.floor(available/3);
const additions=[
  ['LVMH · MC','Introduire le luxe et la consommation discrétionnaire. La demande internationale et les devises restent des risques.'],
  ['Danone · BN','Équilibrer la consommation cyclique du luxe avec l’alimentation courante. Vérifier le chevauchement avec le fonds SPDR de consommation de base.'],
  ['AXA · CS','Diversifier les activités financières au-delà de BNP Paribas et Euronext grâce à l’assurance. Surveiller les taux et le coût des sinistres.']
];
additions.forEach(([name,reason],i)=>rows.push({name,reason,before:0,after:i===2?available-2*slice:slice}));
const fmt=n=>n.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
const money=n=>fmt(n/100)+' €';
const pct=n=>fmt(100*n/total)+' %';
const sold=sum(rows.map(r=>Math.max(0,r.before-r.after)));
const buys=sum(rows.map(r=>Math.max(0,r.after-r.before)));
const hhi=key=>{
  const invested=sum(rows.map(r=>r[key]));
  return fmt(sum(rows.map(r=>10000*(r[key]/invested)**2)));
};
const large=sum(rows.filter(r=>r.after*20>total).map(r=>r.after));
const max=Math.max(...rows.map(r=>r.after));
const el=id=>document.getElementById(id);
el('totals').innerHTML=[['Capital',money(total)],['Positions','29 → 32'],['Liquidités','20,66 % → 15 %'],['Titres après répartition',money(total-reserve)]].map(([label,v])=>`<div>${label}<strong>${v}</strong></div>`).join('');
el('funding').innerHTML=`<b>Financement des achats · ${money(buys)}</b><br>Les allègements libèrent ${money(sold)}. Le club mobilise ${money(cash-reserve)} sur ses liquidités et conserve ${money(reserve)} en réserve.<br>Les trois renforcements absorbent ${money(buys-available)}. Le solde de ${money(available)} est réparti à parts égales entre les trois nouveaux titres pour limiter la concentration sur un seul émetteur.`;
el('checks').textContent=`Règle 5/10/40 ${max*10<=total && large*5<=total*2?'respectée':'dépassée'} sur les valeurs cibles. La plus grande ligne pèse ${pct(max)} (limite 10 %). Les lignes de plus de 5 % totalisent ${pct(large)} (limite 40 %). Le HHI estimé par ligne passe de ${hhi('before')} à ${hhi('after')} sur 10 000.`;
const groups = [
  ['Alléger',r=>r.before>r.after],
  ['Renforcer',r=>r.before && r.before<r.after],
  ['Introduire',r=>!r.before],
  ['Conserver',r=>r.before===r.after]
];
for(const [title,match] of groups){
  const items=rows.filter(match).sort((a,b)=>b.after-a.after);
  el('plan').insertAdjacentHTML('beforeend',`<h2>${title} · ${items.length}</h2>`);
  if(title==='Conserver') el('plan').insertAdjacentHTML('beforeend','<p>Maintenir les autres expositions pour limiter les frais. Conserver notamment les ETF diversifiés et les deux produits dont la contribution au risque était négative le 15 décembre. Cet effet peut évoluer.</p>');
  for(const {name,before,after,reason} of items){
    const delta=after-before;
    el('plan').insertAdjacentHTML('beforeend',`<article><b>${name}</b>
      <span><small>Relevé · ${pct(before)}</small>${money(before)}</span>
      <span><small>Cible · ${pct(after)}</small>${money(after)}</span>
      <span class="${delta>0?'gain':delta<0?'loss':''}"><small>Variation</small>${delta?(delta>0?'+':'')+money(delta):'—'}</span>
      ${reason?'<p>'+reason+'</p>':''}</article>`);
  }
}
