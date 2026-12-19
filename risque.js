// APT Positions & Risk & Perf, 15/12/2026. Pourcentages publiés, hors ligne cash.
// Nom, ICB, poids, contribution, vol. marginale, vol. isolée, performances 1/3/6 mois.
const aptRows = [
  ["LEONARDO","Industrials",4.46,8.55,16.28,36.42,13.75,15.21,10.54],
  ["PRYSMIAN","Industrials",3.95,8.27,17.8,33.54,-5.53,-13.96,-30.13],
  ["iS Agri bus Acc","Financials",6.9,7.47,9.19,15.2,-4.33,-7.1,-0.72],
  ["SPIE","Industrials",4.77,7.07,12.58,24.94,7.27,11.14,-2.4],
  ["TECHNIP ENERGIES","Energy",3.7,6.26,14.4,31.48,-4,12.22,-7.03],
  ["MSCI Wld Hlth US A","Financials",5.87,6,8.68,14.88,-3.37,15.12,22.99],
  ["SCHNEIDER ELECTRIC","Industrials",3.1,5.55,15.19,28.87,-7.76,-19.07,-17.53],
  ["DASSAULT AVIATION","Industrials",4.45,5.36,10.23,27.15,17.45,23.7,20.46],
  ["FRAETFFOHWIVXPAR","",4.44,5.27,10.09,14.73,-0.26,11.81,22.34],
  ["AM PEA USA Value","Financials",3.68,4.77,11.02,14.98,-5.43,-2.03,3.63],
  ["SPDR MSCI W C STAP","",6.36,3.98,5.32,12.81,-1.92,14.6,13.94],
  ["GLANBIA PLC","Consumer Staples",3.53,3.71,8.91,28.03,0,0,0],
  ["L&G Cyber Security","Financials",2.52,3.55,11.95,27.75,22.84,23.08,43.49],
  ["BNP PARIBAS ACT.A","Financials",1.79,3.32,15.71,27.49,-5.55,-11.02,-8.63],
  ["THALES","Industrials",2.43,3.01,10.53,31.03,18.3,13.17,17.74],
  ["IVZ NASDAQ BIOTECH","Financials",1.78,2.51,12.01,19.7,5.33,15.42,32.71],
  ["ASML HOLDING","Technology",1.79,2.47,11.73,36.89,-8.36,-13.16,-26.19],
  ["UCB","Health Care",1.45,2.28,13.33,34.81,-0.95,39.26,12.77],
  ["AMUNDI ETF W WATER","Financials",1.84,2.14,9.89,13.51,-1.55,8.77,8.76],
  ["ASM INTERNATIONAL","Technology",1.2,2.1,14.82,45.26,-9.76,-19.41,-41.03],
  ["VEOLIA ENVIRON.","Utilities",1.45,1.97,11.57,20.34,4.45,15.49,2.19],
  ["AIR LIQUIDE","Basic Materials",1.1,1.09,8.39,17.29,-4.48,11.03,11.29],
  ["MONTEA","Real Estate",0.79,1.07,11.53,22.72,2.56,14.65,7.95],
  ["L'OREAL","Consumer Discretionary",1.15,0.92,6.85,22.17,2.44,20.97,19.52],
  ["TOTALENERGIES","Energy",0.92,0.88,8.12,21.73,-9.82,-8.17,1.25],
  ["EURONEXT","Financials",0.96,0.7,6.14,18.42,4.64,11.34,18.54],
  ["ORANGE","Telecommunications",0.98,0.3,2.57,20.72,5.15,3.86,-6.3],
  ["LS -1X TESLA","",0.6,-0.25,-3.58,55.84,0,0,0],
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
