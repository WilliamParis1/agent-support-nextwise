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
const portfolioTotal = 204301.48;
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
    const weight = value / portfolioTotal * 100;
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
  let start=0, pinned=-1, hovered=-1, focused=-1;
  const segments=data.map((row,i)=>{
    const share=row[5]/total*100, from=start;
    start+=share;
    const hue=(i*137.508)%360;
    return {row,share,weight:row[5]/portfolioTotal*100,from,to:i===data.length-1?100:start,
      color:'hsl('+hue.toFixed(1)+' 61% '+(i%3===0?43:i%3===1?52:63)+'%)',
      glow:'hsl('+hue.toFixed(1)+' 90% 56%)'};
  });
  const readout=document.createElement('div');readout.className='pie-readout';readout.hidden=true;readout.setAttribute('aria-hidden','true');
  const readName=document.createElement('b'), readWeight=document.createElement('strong'), readLabel=document.createElement('small');
  readLabel.textContent='du portefeuille total';readout.append(readName,readWeight,readLabel);root.append(readout);
  const placed=[], chartButtons=[], legendButtons=[];
  const badgeLabel=s=>s.row[0]+' · '+format.format(s.weight)+' % du portefeuille total';
  const positionFor=s=>{
    const angle=(s.from+s.to)*Math.PI/100;
    const size=s.share>=4?5.8:s.share>=2?5:4.2;
    const candidates=[.76,.61,.88,.68,.82,.53].map(radius=>({x:50+50*radius*Math.sin(angle),y:50-50*radius*Math.cos(angle),size}));
    const clearance=p=>Math.min(...placed.map(q=>Math.hypot(p.x-q.x,p.y-q.y)-(p.size+q.size)/2),Infinity);
    const chosen=candidates.find(p=>clearance(p)>=1.1)||candidates.reduce((best,p)=>clearance(p)>clearance(best)?p:best);
    placed.push(chosen);return chosen;
  };
  const makeLogo=s=>{
    const img=document.createElement('img');img.src='assets/logos/'+logos[s.row[0]];img.alt='';return img;
  };
  const activeIndex=()=>hovered>=0?hovered:focused>=0?focused:pinned;
  const draw=()=>{
    const active=activeIndex();
    root.style.background='conic-gradient('+segments.map((s,i)=>(active<0?s.color:active===i?s.glow:'#d8dee8')+' '+s.from.toFixed(6)+'% '+s.to.toFixed(6)+'%').join(',')+')';
    root.classList.toggle('has-active',active>=0);
    caption.textContent=active<0?'Total des titres investis : '+money(total):badgeLabel(segments[active])+' · '+money(segments[active].row[5]);
    readout.hidden=active<0;
    if(active>=0){readName.textContent=segments[active].row[0];readWeight.textContent=format.format(segments[active].weight)+' %';}
    for(const buttons of [chartButtons,legendButtons]) buttons.forEach((button,i)=>{
      button.classList.toggle('active',i===active);
      button.setAttribute('aria-pressed',String(i===pinned));
    });
  };
  const setHover=i=>{if(hovered!==i){hovered=i;draw();}};
  const setFocus=i=>{if(focused!==i){focused=i;draw();}};
  const toggle=i=>{pinned=pinned===i?-1:i;draw();};
  for(const [i,s] of segments.entries()){
    const pos=positionFor(s), badge=document.createElement('button');
    badge.type='button';badge.className='pie-logo';badge.dataset.index=String(i);badge.setAttribute('aria-label',badgeLabel(s));badge.setAttribute('aria-pressed','false');
    badge.style.left=pos.x+'%';badge.style.top=pos.y+'%';badge.style.setProperty('--size',pos.size+'%');badge.append(makeLogo(s));
    badge.addEventListener('focus',e=>{if(e.currentTarget.matches(':focus-visible'))setFocus(i);});badge.addEventListener('blur',()=>setFocus(-1));
    root.append(badge);chartButtons.push(badge);
    const button=document.createElement('button');button.type='button';button.className='pie-position';button.setAttribute('aria-label',badgeLabel(s));button.setAttribute('aria-pressed','false');
    const swatch=document.createElement('span');swatch.className='swatch';swatch.style.background=s.color;
    const label=document.createElement('span'), name=document.createElement('b'), detail=document.createElement('small');
    name.textContent=s.row[0];detail.textContent=money(s.row[5])+' · '+format.format(s.share)+' % des titres';label.append(name,detail);button.append(swatch,makeLogo(s),label);
    button.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')setHover(i);});
    button.addEventListener('pointerleave',()=>setHover(-1));
    button.addEventListener('focus',e=>{if(e.currentTarget.matches(':focus-visible'))setFocus(i);});button.addEventListener('blur',()=>setFocus(-1));
    button.addEventListener('click',()=>toggle(i));legend.append(button);legendButtons.push(button);
  }
  const indexAt=e=>{
    const badge=e.target.closest('.pie-logo');
    if(badge&&root.contains(badge)) return Number(badge.dataset.index);
    const bounds=root.getBoundingClientRect(), x=e.clientX-bounds.left-bounds.width/2, y=e.clientY-bounds.top-bounds.height/2;
    if(Math.hypot(x,y)>bounds.width/2||Math.hypot(x,y)<bounds.width*.08) return -1;
    const percent=(Math.atan2(x,-y)/(2*Math.PI)+1)%1*100;
    return segments.findIndex(s=>percent>=s.from&&percent<s.to);
  };
  root.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')setHover(indexAt(e));});
  root.addEventListener('pointerleave',()=>setHover(-1));
  root.addEventListener('click',e=>{const i=indexAt(e);if(i>=0)toggle(i);else{pinned=-1;draw();}});
  const clear=e=>{if(e.key==='Escape'){pinned=hovered=focused=-1;draw();}};
  root.addEventListener('keydown',clear);legend.addEventListener('keydown',clear);
  draw();
}
renderPositionPie();
