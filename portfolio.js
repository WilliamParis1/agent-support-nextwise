// Fraîcheur de la date : jours calendaires en Europe/Paris, sans effet des changements d’heure.
function updatePortfolioAge(){
  const date=document.getElementById('portfolio-date'), label=document.getElementById('portfolio-age');
  if(!date||!label) return;
  const paris=new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const part=t=>Number(paris.find(p=>p.type===t).value);
  const [year,month,day]=date.dateTime.split('-').map(Number);
  const since=Math.round((Date.UTC(part('year'),part('month')-1,part('day'))-Date.UTC(year,month-1,day))/86400000);
  const age=since===0?"aujourd’hui":since===1?"hier":since===2?"avant-hier":since>2?"il y a "+since+" jours":since===-1?"demain":"dans "+(-since)+" jours";
  label.textContent='('+age+')';
}
updatePortfolioAge();
setInterval(updatePortfolioAge,60000);
const sort = document.querySelector('select');
const format = new Intl.NumberFormat('fr-FR', {minimumFractionDigits:2, maximumFractionDigits:2});
const money = n => format.format(n) + ' €';
const signed = n => (n > 0 ? '+' : '') + format.format(n);
const tone = n => n < 0 ? 'loss' : n>0 ? 'gain' : '';

const histories = new Map(historyRows.map(([id,symbol,...rates])=>[id,{symbol,rates}]));
const historyFor = name => histories.get(name.normalize('NFD').toUpperCase().replace(/[^A-Z0-9]/g,''));
const period = 0;
const volRank = name => {
  const value = historyFor(name)?.rates[period];
  return typeof value === 'number' ? value : -1;
};
function render() {
  const key = Number(sort.value);
  const rows = [...positions];
  if(sort.value==="vol") rows.sort((a,b)=>volRank(b[0])-volRank(a[0]));
  else rows.sort((a,b) => key ? Math.sign(key)*(b[Math.abs(key)]-a[Math.abs(key)]) : a[0].localeCompare(b[0],'fr'));
  document.querySelector('#count').textContent = rows.length ? rows.length + (rows.length === 1 ? ' position' : ' positions') : 'Aucun résultat';
  document.querySelector('tbody').innerHTML = rows.map(([name,price,change,qty,cost,value,profit,rate]) => {
    const weight = value / 204301.48 * 100;
    const series=historyFor(name);
    const vol=series?.rates[period];
    const label=typeof vol==='number'?format.format(vol)+' %':vol==='!'?'N/D':'—';
    const source=series?`<a href="https://finance.yahoo.com/quote/${series.symbol}/history/" target="_blank" rel="noopener" title="Historique Yahoo Finance · ${series.symbol}">${label}</a>`:label;
    return `<tr><td><span class="instrument"><img width="24" height="24" src="assets/logos/${logos[name]}" alt=""><span title="${name}">${name}</span></span></td><td>${money(value)}</td><td class="${tone(profit)}">${signed(rate)} %</td><td>${source}</td><td class="${tone(profit)}">${signed(profit)} €</td><td>${qty}</td><td>${money(cost)}</td>
      <td>${money(price)}</td><td class="${tone(change)}">${signed(change)} %</td><td>${format.format(weight)} %</td></tr>`;
  }).join('');
}
sort.addEventListener('change',render);
render();

function renderPositionPie(){
  const root=document.getElementById('position-pie-graphic'), legend=document.getElementById('position-pie-legend'), caption=document.getElementById('position-pie-caption');
  if(!root||!legend||!caption) return;
  const data=[...positions].sort((a,b)=>b[5]-a[5]), total=data.reduce((sum,row)=>sum+row[5],0);
  let start=0, selected=-1;
  const segments=data.map((row,i)=>{
    const share=row[5]/total*100, from=start;
    start+=share;
    const hue=(i*137.508)%360;
    return {row,share,from,to:i===data.length-1?100:start,color:'hsl('+hue.toFixed(1)+' 61% '+(i%3===0?43:i%3===1?52:63)+'%)'};
  });
  const draw=()=>{
    root.style.background='conic-gradient('+segments.map((s,i)=>(selected<0||selected===i?s.color:'#d8dee8')+' '+s.from.toFixed(6)+'% '+s.to.toFixed(6)+'%').join(',')+')';
    caption.textContent=selected<0?'Total des titres investis : '+money(total):segments[selected].row[0]+' · '+money(segments[selected].row[5])+' · '+format.format(segments[selected].share)+' %';
    root.setAttribute('aria-label',caption.textContent);
    [...legend.children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===selected)));
  };
  for(const [i,s] of segments.entries()){
    const button=document.createElement('button');button.type='button';button.className='pie-position';button.setAttribute('aria-pressed','false');
    const swatch=document.createElement('span');swatch.className='swatch';swatch.style.background=s.color;
    const logo=document.createElement('img');logo.src='assets/logos/'+logos[s.row[0]];logo.alt='';logo.loading='lazy';
    const label=document.createElement('span'), name=document.createElement('b'), detail=document.createElement('small');
    name.textContent=s.row[0];detail.textContent=money(s.row[5])+' · '+format.format(s.share)+' %';label.append(name,detail);button.append(swatch,logo,label);
    button.onclick=()=>{selected=selected===i?-1:i;draw();};legend.append(button);
  }
  draw();
}
renderPositionPie();
