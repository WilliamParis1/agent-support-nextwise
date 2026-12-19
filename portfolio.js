const logos = {
  "Air Liquide": "airliquide.com.png",
  "AM PEA USA Value": "amundi.com.png",
  "AMUNDI ETF W WATER": "amundi.com.png",
  "ASM INTERNATIONAL": "asm.com.png",
  "ASML HOLDING": "asml.com.png",
  "BNP PARIBAS ACT.A": "group.bnpparibas.jpg",
  "DASSAULT AVIATION": "dassault-aviation.com.png",
  "Euronext": "euronext.com.png",
  "FRAETFFOHWIVXPAR": "franklintempleton.com.png",
  "GLANBIA PLC": "glanbia.com.png",
  "iS Agri bus Acc": "ishares.com.png",
  "IVZ NASDAQ BIOTECH": "invesco.com.png",
  "L’Oréal": "loreal.com.png",
  "L&G Cyber Security": "legalandgeneral.com.png",
  "LEONARDO": "leonardo.com.png",
  "LS -1X TESLA": "leverageshares.com.png",
  "MONTEA": "montea.com.png",
  "MSCI Wld Hlth US A": "ishares.com.png",
  "Orange": "orange.com.png",
  "PRYSMIAN": "prysmian.com.png",
  "SCHNEIDER ELECTRIC": "se.com.png",
  "SPDR MSCI W C STAP": "ssga.com.png",
  "SPIE": "spie.com.png",
  "TECHNIP ENERGIES": "ten.com.png",
  "THALES": "thalesgroup.com.png",
  "TotalEnergies": "totalenergies.com.png",
  "UCB": "ucb.com.png",
  "VEOLIA ENVIRON.": "veolia.com.png",
  "WT 3 L USD S EUR": "wisdomtree.com.png"
};
const search = document.querySelector('input');
const sort = document.querySelector('select');
const format = new Intl.NumberFormat('fr-FR', {minimumFractionDigits:2, maximumFractionDigits:2});
const money = n => format.format(n) + ' €';
const signed = n => (n > 0 ? '+' : '') + format.format(n);
const tone = n => n < 0 ? 'loss' : n>0 ? 'gain' : '';
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '');

const histories = new Map(historyRows.map(([id,symbol,...rates])=>[id,{symbol,rates}]));
const historyFor = name => histories.get(name.normalize('NFD').toUpperCase().replace(/[^A-Z0-9]/g,''));
const periods = document.querySelectorAll('.horizon button');
let period = 0;
const volRank = name => {
  const value = historyFor(name)?.rates[period];
  return typeof value === 'number' ? value : -1;
};
periods.forEach((button,index)=>button.onclick=()=>{
  period=index;
  periods.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  document.getElementById('vol-label').textContent='Vol. '+button.textContent;
  render();
});
function render() {
  const key = Number(sort.value);
  const rows = positions.filter(([name]) => normalize(name).includes(normalize(search.value.trim())));
  if(sort.value==="vol") rows.sort((a,b)=>volRank(b[0])-volRank(a[0]));
  else rows.sort((a,b) => key ? Math.sign(key)*(b[Math.abs(key)]-a[Math.abs(key)]) : a[0].localeCompare(b[0],'fr'));
  document.querySelector('#count').textContent = rows.length ? rows.length + (rows.length === 1 ? ' position' : ' positions') : 'Aucun résultat';
  document.querySelector('tbody').innerHTML = rows.map(([name,price,change,qty,cost,value,profit,rate]) => {
    const weight = value / 203546.82 * 100;
    const series=historyFor(name);
    const vol=series?.rates[period];
    const label=typeof vol==='number'?format.format(vol)+' %':vol==='!'?'N/D':'—';
    const source=series?`<a href="https://finance.yahoo.com/quote/${series.symbol}/history/" target="_blank" rel="noopener" title="Historique Yahoo Finance · ${series.symbol}">${label}</a>`:label;
    return `<tr><td><span class="instrument"><img width="24" height="24" src="assets/logos/${logos[name]}" alt=""><span title="${name}">${name}</span></span></td><td>${money(value)}</td><td class="${tone(profit)}">${signed(rate)} %</td><td>${source}</td><td class="${tone(profit)}">${signed(profit)} €</td><td>${qty}</td><td>${money(cost)}</td>
      <td>${money(price)}</td><td class="${tone(change)}">${signed(change)} %</td><td>${format.format(weight)} %</td></tr>`;
  }).join('');
}
search.addEventListener('input',render);
sort.addEventListener('change',render);
render();
