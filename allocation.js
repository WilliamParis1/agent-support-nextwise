// Centimes pour les montants, points de base pour les poids cibles.
const sum = list => list.reduce((a,b)=>a+b,0);
const rows = positions.map(r=>({name:r[0],qty:r[3],price:Math.round(r[1]*100),before:Math.round(r[5]*100)}));
const cash = 4204967;
const total = sum(rows.map(r=>r.before))+cash;
// Poids visés en points de base du capital, arrondis au titre entier.
const targets = {
  SPIE:[200,'Réduire la première action directe et son exposition aux investissements industriels.'],
  LEONARDO:[200,'Limiter le cumul avec Dassault Aviation et Thales. Leonardo contribuait à 8,55 % de la volatilité APT.'],
  PRYSMIAN:[200,'Contribution au risque de 8,27 % pour 3,95 % du capital le 15 décembre.'],
  'DASSAULT AVIATION':[200,'Réduire la dépendance au cycle aéronautique.'],
  'SCHNEIDER ELECTRIC':[250,'Conserver une exposition à l’électrification des centres de données avec un poids réduit.'],
  THALES:[150,'Alléger le troisième titre de défense pour diversifier les sources de revenus.'],
  'AM PEA USA Value':[200,'Diminuer la poche de fonds classés Finance tout en conservant une exposition américaine.'],
  'AMUNDI ETF W WATER':[110,'Limiter le chevauchement potentiel avec les activités de Veolia.'],
  'iS Agri bus Acc':[250,'Ramener la première ligne sous 3 % sans abandonner le thème agricole.'],
  'IVZ NASDAQ BIOTECH':[100,'Limiter les doublons potentiels avec UCB et Sanofi.'],
  'L&G Cyber Security':[200,'Conserver la cybersécurité tout en finançant des éditeurs et des services numériques.'],
  'MSCI Wld Hlth US A':[150,'Réduire ce fonds classé Finance avant de renforcer la santé en direct.'],
  'FRAETFFOHWIVXPAR':[350,'Limiter le cumul des fonds de santé, y compris dans la catégorie Autre.'],
  'SPDR MSCI W C STAP':[480,'Maintenir une poche de consommation de base diversifiée, en tenant compte de Danone.'],
  Orange:[300,'Renforcer les télécommunications, classées Tech dans la feuille Main.'],
  'VEOLIA ENVIRON.':[300,'Diversifier la catégorie énergie par les services environnementaux.'],
  TotalEnergies:[250,'Répartir l’exposition énergétique entre production, ingénierie et services.'],
  UCB:[300,'Renforcer la pharmacie en direct, en surveillant le risque clinique.'],
  'L’Oréal':[250,'Compléter l’alimentaire et le luxe par les produits de beauté.']
};
const additions=[
 ['Capgemini · CAP',300,12790,'Intégration de l’IA en entreprise. Surveiller la pression sur les tarifs.'],
 ['Wolters Kluwer · WKL',100,9508,'Logiciels professionnels. Taille limitée car classé Industrie dans le catalogue.'],
 ['EssilorLuxottica · EL',350,15740,'Diversifier la santé vers l’optique. Les lunettes connectées restent une source de croissance incertaine.'],
 ['LVMH · MC',250,36805,'Diversifier la consommation vers le luxe. La demande internationale reste fragile.'],
 ['Danone · BN',350,6570,'Ajouter une activité alimentaire récurrente. Vérifier la présence de Danone dans les fonds déjà détenus.'],
 ['Sanofi · SAN',350,9692,'Élargir la pharmacie au-delà d’UCB. Contrôler les positions communes avec les ETF santé.'],
 ['Engie · ENGI',300,2594,'Ajouter la production électrique et les réseaux. Surveiller la réglementation et les taux.'],
 ['Dassault Systemes · DSY',300,2343,'Compléter les semi-conducteurs par les logiciels de conception. Les clients industriels restent un facteur de risque commun.']
];
for(const [name,bp,price,reason] of additions){
  rows.push({name,qty:0,before:0,price});
  targets[name]=[bp,reason];
}
for(const row of rows){
  const target=targets[row.name];
  row.finalQty=target?Math.round(total*target[0]/10000/row.price):row.qty;
  row.after=row.before+(row.finalQty-row.qty)*row.price;
  row.reason=target?.[1];
}
const reserve=total-sum(rows.map(r=>r.after));
const newBuys=sum(rows.filter(r=>!r.before).map(r=>r.after));
const fmt=n=>n.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
const money=n=>fmt(n/100)+' €';
const pct=n=>fmt(100*n/total)+' %';
const sold=sum(rows.map(r=>Math.max(0,r.before-r.after)));
const buys=sum(rows.map(r=>Math.max(0,r.after-r.before)));
const indexHHI=key=>{
  const invested=sum(rows.map(r=>r[key]));
  return sum(rows.map(r=>10000*(r[key]/invested)**2));
};
const hhi=key=>fmt(indexHHI(key));
const large=sum(rows.filter(r=>r.after*20>total).map(r=>r.after));
const max=Math.max(...rows.map(r=>r.after));
const el=id=>document.getElementById(id);
el('totals').innerHTML=[['Capital',money(total)],['Positions','29 → 37'],['Liquidités','20,66 % → '+pct(reserve)],['Titres après répartition',money(total-reserve)]].map(([label,v])=>`<div>${label}<strong>${v}</strong></div>`).join('');
el('funding').innerHTML=`<b>Financement des achats · ${money(buys)}</b><br>Les allègements libèrent ${money(sold)}. Le club mobilise ${money(cash-reserve)} sur ses liquidités et conserve ${money(reserve)} en réserve.<br>Les renforcements mobilisent ${money(buys-newBuys)} et les huit nouvelles lignes ${money(newBuys)}. Les ventes représentent ${pct(sold)} du capital avant frais.`;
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
  for(const {name,before,after,reason,qty,finalQty,price} of items){
    const delta=after-before;
    el('plan').insertAdjacentHTML('beforeend',`<article><b>${name}<small>${qty} → ${finalQty} titres</small></b>
      <span><small>Relevé · ${pct(before)}</small>${money(before)}</span>
      <span><small>Cible · ${pct(after)}</small>${money(after)}</span>
      <span class="${delta>0?'gain':delta<0?'loss':''}"><small>Variation</small>${delta?(delta>0?'+':'')+money(delta):'—'}</span>
      ${delta?`<strong class="order">${delta>0?'Acheter':'Vendre'} ${Math.abs(finalQty-qty)} × ${money(price)} = ${money(Math.abs(delta))}</strong>`:''}
      ${reason?'<p>'+reason+'</p>':''}</article>`);
  }
}

function compareSectors(catalogue){
  const norm=s=>s.normalize('NFD').toUpperCase().replace(/[^A-Z0-9]/g,'');
  const groups=new Map();
  for(const row of rows){
    const [name,ticker]=row.name.split(' · ');
    const matches=catalogue.filter(r=>norm(r[0])===norm(name)&&(!ticker||ticker===r[1]));
    if(matches.length!==1) throw Error(name);
    const sector=matches[0][4];
    const group=groups.get(sector)||[0,0];
    group[0]+=row.before;
    group[1]+=row.after;
    groups.set(sector,group);
  }
  groups.set('Liquidités',[cash,reserve]);
  const labels={Ind:'Industrie',Conso:'Consommation',Tech:'Technologie',Ener:'Énergie'};
  const bar=(val,scale,label)=>`<div class="track"><i style="width:${100*val/scale}%"></i></div><b>${label}</b>`;
  const sectors=[...groups].sort((a,b)=>b[1][0]-a[1][0]);
  drawPies(sectors,labels);
  const maxWeight=Math.max(...sectors.flatMap(r=>r[1]));
  const before=indexHHI('before'), after=indexHHI('after');
  el('charts').innerHTML=`<div><div class="keys"><span>Avant · 29 lignes</span><span>Après · ${rows.length} lignes</span></div>
    ${sectors.map(([name,[a,b]])=>`<div class="pair"><strong>${labels[name]||name}</strong>${bar(a,maxWeight,pct(a))}${bar(b,maxWeight,pct(b))}</div>`).join('')}</div>
    <div class="concentration"><h2>Concentration HHI</h2><strong>${fmt(100*(after/before-1))} %</strong>
    <p>Variation estimée de la concentration par ligne</p>
    <div class="pair"><strong>Avant / après</strong>${bar(before,500,fmt(before))}${bar(after,500,fmt(after))}</div>
    <p>Indice sur 10 000, hors liquidités. Une valeur plus basse indique une répartition plus équilibrée entre les lignes. Les sept catégories restent représentées.</p>
    <p>Le score officiel dépend aussi des titres détenus par les ETF.</p></div>`;
}
fetch('data/main.json').then(r=>r.json()).then(compareSectors).catch(e=>{
  console.error(e);
  el('charts').textContent='Répartition indisponible. Les montants détaillés figurent ci-dessous.';
});
renderTargetPortfolio();
