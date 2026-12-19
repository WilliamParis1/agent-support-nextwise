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

function render() {
  const key = Number(sort.value);
  const rows = positions.filter(([name]) => normalize(name).includes(normalize(search.value.trim())));
  rows.sort((a,b) => key ? Math.sign(key)*(b[Math.abs(key)]-a[Math.abs(key)]) : a[0].localeCompare(b[0],'fr'));
  document.querySelector('#count').textContent = rows.length ? rows.length + (rows.length === 1 ? ' position' : ' positions') : 'Aucun résultat';
  document.querySelector('tbody').innerHTML = rows.map(([name,price,change,qty,cost,value,profit,rate]) => {
    const weight = value / 203546.82 * 100;
    return `<tr><td><span class="instrument"><img width="24" height="24" src="assets/logos/${logos[name]}" alt=""><span title="${name}">${name}</span></span></td><td>${money(value)}</td><td class="${tone(profit)}">${signed(rate)} %</td><td class="${tone(profit)}">${signed(profit)} €</td><td>${qty}</td><td>${money(cost)}</td>
      <td>${money(price)}</td><td class="${tone(change)}">${signed(change)} %</td><td>${format.format(weight)} %</td></tr>`;
  }).join('');
}
search.addEventListener('input',render);
sort.addEventListener('change',render);
render();
