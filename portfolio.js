// Nom, cours, variation (%), quantité, achat, capital, gain (€), gain (%).
// Conserver les montants du relevé car certains cours sont arrondis.
const positions = [
  ["Air Liquide",182.18,0.41,12,189.02,2186.16,-82.08,-3.62],
  ["AM PEA USA Value",15.42,2.04,500,15.7,7710,-140,-1.78],
  ["AMUNDI ETF W WATER",75.09,1.58,50,73.85,3754.5,62,1.68],
  ["ASM INTERNATIONAL",651.2,0.18,4,707,2604.8,-223.2,-7.89],
  ["ASML HOLDING",1322.6,7.88,3,1421.2,3967.8,-295.8,-6.94],
  ["BNP PARIBAS ACT.A",92.29,1.51,40,96.7,3691.6,-176.4,-4.56],
  ["DASSAULT AVIATION",351.6,0.92,25,302.6,8790,1225,16.19],
  ["Euronext",173.3,-1.98,11,177.5,1906.3,-46.2,-2.37],
  ["FRAETFFOHWIVXPAR",28.46,-1.11,310,27.43,8822.6,318.68,3.75],
  ["GLANBIA PLC",18.49,1.59,390,20.44,7211.1,-760.5,-9.54],
  ["iS Agri bus Acc",48.14,1.25,292,48.76,14055.42,-181.04,-1.27],
  ["IVZ NASDAQ BIOTECH",73.45,-0.23,50,67.1,3672.5,317.5,9.46],
  ["L’Oréal",451.65,-0.59,5,443.8,2258.25,39.25,1.77],
  ["L&G Cyber Security",56.49,6.87,100,39.81,5649,1668.5,41.92],
  ["LEONARDO",56.94,2.45,156,49.2,8882.64,1207.44,15.73],
  ["LS -1X TESLA",19.6,-1.54,60,17.93,1176.12,100.2,9.31],
  ["MONTEA",72.2,0.7,22,70.2,1588.4,44,2.85],
  ["MSCI Wld Hlth US A",5.9,0.96,2025,5.62,11951.55,571.05,5.02],
  ["Orange",16.88,1.84,120,15.25,2025.6,196.2,10.72],
  ["PRYSMIAN",104.45,4.89,78,102.6,8147.1,144.3,1.8],
  ["SCHNEIDER ELECTRIC",230.8,4.39,28,234.9,6462.4,-114.8,-1.75],
  ["SPDR MSCI W C STAP",54.05,2,238,51.41,12863.9,628.32,5.14],
  ["SPIE",48.46,1.85,197,41.7,9546.62,1331.72,16.21],
  ["TECHNIP ENERGIES",35.44,1.14,221,30.78,7832.24,1029.86,15.14],
  ["THALES",268.7,1.51,18,232,4836.6,660.6,15.82],
  ["TotalEnergies",76.57,1.67,25,81.75,1914.25,-129.5,-6.34],
  ["UCB",290.6,-0.45,10,288.9,2906,17,0.59],
  ["VEOLIA ENVIRON.",35.86,0.67,80,35,2868.8,68.8,2.46],
  ["WT 3 L USD S EUR",110.75,-0.97,20,106.18,2214.9,91.4,4.3]
];
const search = document.querySelector('input');
const sort = document.querySelector('select');
const format = new Intl.NumberFormat('fr-FR', {minimumFractionDigits:2, maximumFractionDigits:2});
const money = n => format.format(n) + ' €';
const signed = n => (n > 0 ? '+' : '') + format.format(n);
const tone = n => n < 0 ? 'loss' : 'gain';
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '');

function render() {
  const key = Number(sort.value);
  const rows = positions.filter(([name]) => normalize(name).includes(normalize(search.value.trim())));
  rows.sort((a,b) => key ? Math.sign(key)*(b[Math.abs(key)]-a[Math.abs(key)]) : a[0].localeCompare(b[0],'fr'));
  document.querySelector('#count').textContent = rows.length ? rows.length + (rows.length === 1 ? ' position' : ' positions') : 'Aucun résultat';
  document.querySelector('tbody').innerHTML = rows.map(([name,price,change,qty,cost,value,profit,rate]) => {
    const weight = value / 203546.82 * 100;
    return `<tr><td>${name}</td><td>${qty}</td><td>${money(cost)}</td>
      <td>${money(price)}<small class="${tone(change)}">${signed(change)} %</small></td>
      <td>${money(value)}</td><td>${format.format(weight)} %</td>
      <td class="${tone(profit)}">${signed(profit)} €<small>${signed(rate)} %</small></td></tr>`;
  }).join('');
}
search.addEventListener('input',render);
sort.addEventListener('change',render);
render();
