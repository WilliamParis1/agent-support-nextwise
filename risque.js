// APT Positions & Risk & Perf, 18/12/2026. Pourcentages publiés, hors ligne cash.
// Nom, ICB, poids, contribution, vol. marginale, vol. isolée, performances 1/3/6 mois.
const aptRows = [
  ["PRYSMIAN","Industrials",4,8.46,18.08,33.54,-3.24,-14.7,-29.31],
  ["LEONARDO","Industrials",4.36,8.18,16.04,36.42,17.26,12.86,9.92],
  ["iS Agri bus Acc","Financials",6.91,7.44,9.22,15.2,-0.61,-4.97,2.12],
  ["SPIE","Industrials",4.69,6.85,12.5,24.94,7.07,10.84,-3.94],
  ["TECHNIP ENERGIES","Energy",3.85,6.54,14.53,31.48,4.6,21.79,-2.05],
  ["MSCI Wld Hlth US A","Financials",5.87,5.9,8.59,14.88,0.8,15.73,26.45],
  ["SCHNEIDER ELECTRIC","Industrials",3.17,5.73,15.43,28.87,-3.05,-19.23,-20.69],
  ["FRAETFFOHWIVXPAR","",4.33,5.08,10.02,14.73,0.63,10.56,21.42],
  ["DASSAULT AVIATION","Industrials",4.32,5.06,10.02,27.15,16.73,22.42,16.73],
  ["AM PEA USA Value","Financials",3.79,4.92,11.11,14.98,1.47,3.06,9.41],
  ["L&G Cyber Security","Financials",2.78,3.99,12.29,27.75,33.88,37.97,64.77],
  ["SPDR MSCI W C STAP","",6.32,3.85,5.2,12.81,0.45,16.1,15.37],
  ["GLANBIA PLC","Consumer Staples",3.54,3.68,8.89,28.03,0,0,0],
  ["BNP PARIBAS ACT.A","Financials",1.81,3.34,15.73,27.49,0.32,-8.39,-8.71],
  ["THALES","Industrials",2.38,2.88,10.36,31.03,18.84,12.8,15.52],
  ["ASML HOLDING","Technology",1.95,2.78,12.21,36.89,4.9,-8.53,-21.09],
  ["IVZ NASDAQ BIOTECH","Financials",1.8,2.53,12.01,19.7,10.55,15.52,35.39],
  ["ASM INTERNATIONAL","Technology",1.28,2.3,15.36,45.26,-2.81,-19.98,-39.17],
  ["UCB","Health Care",1.43,2.21,13.23,34.81,1.93,39.64,16.61],
  ["AMUNDI ETF W WATER","Financials",1.84,2.13,9.88,13.51,1.27,9.99,8.25],
  ["VEOLIA ENVIRON.","Utilities",1.41,1.9,11.5,20.34,5.19,12.98,-0.25],
  ["AIR LIQUIDE","Basic Materials",1.07,1.04,8.32,17.29,-3.98,11.66,9.01],
  ["MONTEA","Real Estate",0.78,1.04,11.45,22.72,3.88,13.7,9.56],
  ["TOTALENERGIES","Energy",0.94,0.89,8.13,21.73,-4.06,-3.47,8.86],
  ["L'OREAL","Consumer Discretionary",1.11,0.88,6.75,22.17,1.94,20.1,16.55],
  ["EURONEXT","Financials",0.94,0.67,6.08,18.42,4.65,10.38,18.46],
  ["ORANGE","Telecommunications",1,0.28,2.42,20.72,10.87,12.31,-0.74],
  ["LS -1X TESLA","",0.58,-0.27,-4,55.84,0,0,0],
  ["WT 3 L USD S EUR","Financials",1.09,-0.29,-2.28,19.01,0,0,0]
];
const aptSort = document.getElementById('apt-sort');
const aptList = document.getElementById('apt-list');
const percentage = value => value.toFixed(2).replace('.',',')+' %';
function drawRisk(){
  const key = Number(aptSort.value);
  const rows = [...aptRows].sort((a,b)=>b[key]-a[key]);
  aptList.replaceChildren(...rows.map(row=>{
    const item=document.createElement('details');
    const summary=document.createElement('summary');
    const title=document.createElement('b');
    title.textContent=row[0];
    const sector=document.createElement('small');
    sector.textContent=row[1]||'ICB non renseigné';
    title.append(sector);
    const bar=document.createElement('span');
    bar.className='risk-bar';
    const fill=document.createElement('i');
    fill.style.width=Math.abs(row[key])/Math.max(...rows.map(x=>Math.abs(x[key])))*100+'%';
    if(row[key]<0) fill.style.background='#348073';
    bar.append(fill);
    summary.append(title,bar,percentage(row[key]));
    item.append(summary);
    const info=document.createElement('p');
    info.textContent=['Poids','Contribution à la volatilité','Volatilité marginale','Volatilité individuelle','Performance sur 1 mois','Sur 3 mois','Sur 6 mois'].map((label,i)=>label+' '+percentage(row[i+2])).join(' · ');
    item.append(info);
    return item;
  }));
}
aptSort.onchange=drawRisk;
drawRisk();
