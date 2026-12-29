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
const positionsInCents = positions.map(([name,,,,,value]) => ({
  name,
  cents: Math.round(value * 100)
}));
const portfolioTotalCents = positionsInCents.reduce((total, row) => total + row.cents, portfolioCashCents);
const portfolioTotal = portfolioTotalCents / 100;

function renderUcitsCheck() {
  const status = document.getElementById('ucits-status');
  const details = document.getElementById('ucits-details');
  if (!positionsInCents.length || !Number.isSafeInteger(portfolioTotalCents) || portfolioTotalCents <= 0 ||
      !Number.isSafeInteger(portfolioCashCents) || portfolioCashCents < 0 ||
      positionsInCents.some(({cents}) => !Number.isSafeInteger(cents) || cents < 0)) {
    status.textContent = 'Données insuffisantes pour le contrôle';
    return;
  }
  const weights = new Map();
  for (const {name, cents} of positionsInCents) {
    weights.set(name, (weights.get(name) ?? 0) + cents);
  }
  const sorted = [...weights].sort((a, b) => b[1] - a[1]);
  const [largestName, largest] = sorted[0];
  const aboveFive = sorted.filter(([, cents]) => cents * 20 > portfolioTotalCents);
  const cumulative = aboveFive.reduce((total, [, cents]) => total + cents, 0);
  const withinLimit = largest * 10 <= portfolioTotalCents && cumulative * 5 <= portfolioTotalCents * 2;
  const percent = cents => format.format(cents / portfolioTotalCents * 100) + ' %';

  status.textContent = withinLimit ? 'Seuils respectés sur les lignes' : 'Dépassement détecté';
  status.classList.add(withinLimit ? 'gain' : 'loss');
  details.textContent = 'Plus grande ligne : ' + largestName + ' · ' + percent(largest) +
    ' (limite 10 %). Cumul des lignes au-dessus de 5 % : ' +
    percent(cumulative) + ' (limite 40 %).';
}
renderUcitsCheck();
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
  const root=document.getElementById('position-pie-graphic'), keys=document.getElementById('position-pie-groups'), caption=document.getElementById('position-pie-caption'), explanation=document.getElementById('position-pie-explanation');
  const modeButtons=[...document.querySelectorAll('.pie-mode')];
  if(!root||!keys||!caption||!explanation||!modeButtons.length) return;
  const data=[...positions].sort((a,b)=>b[5]-a[5]), total=data.reduce((sum,row)=>sum+row[5],0);
  const norm=s=>s.normalize('NFD').toUpperCase().replace(/[^A-Z0-9]/g,'');
  // Catégories de la feuille Main NextWise, vérifiées pour les 34 positions.
  const sectorMap={"ENGIE":"Ener","LVMH":"Conso","AIRLIQUIDE":"Ind","AMPEAUSAVALUE":"Finance","AMUNDIETFWWATER":"Finance","BNPPARIBASACTA":"Finance","CAPGEMINI":"Tech","DANONE":"Conso","DASSAULTAVIATION":"Ind","DASSAULTSYSTEMES":"Tech","ESSILORLUXOTTICA":"Santé","EURONEXT":"Finance","FRAETFFOHWIVXPAR":"Autre","GLANBIAPLC":"Conso","ISAGRIBUSACC":"Finance","IVZNASDAQBIOTECH":"Finance","LOREAL":"Conso","LGCYBERSECURITY":"Finance","LEONARDO":"Ind","LS1XTESLA":"Autre","MONTEA":"Finance","MSCIWLDHLTHUSA":"Finance","ORANGE":"Tech","PRYSMIAN":"Ind","SANOFI":"Santé","SCHNEIDERELECTRIC":"Ind","SPDRMSCIWCSTAP":"Autre","SPIE":"Ind","TECHNIPENERGIES":"Ener","THALES":"Ind","TOTALENERGIES":"Ener","UCB":"Santé","VEOLIAENVIRON":"Ener","WT3LUSDSEUR":"Finance"};
  const sectorLabels={Ind:'Industrie',Conso:'Consommation',Tech:'Technologie',Ener:'Énergie',Finance:'Finance',Santé:'Santé',Autre:'Autre'};
  const sectorColors={Finance:['#4879aa','#6ca9e2'],Industrie:['#c67745','#ff9f60'],Autre:['#887d96','#af9fc5'],Technologie:['#7963b5','#a98aff'],Santé:['#b85383','#ed7baa'],Consommation:['#b58b2f','#f3c052'],Énergie:['#378c83','#58c5b7'],'Non classé':['#8a8a82','#b6b6ae']};
  const absoluteProfit = data.reduce((sum, row) => sum + Math.abs(row[6]), 0);
  const sliceValue = row => mode === 'performance' ? Math.abs(row[6]) : row[5];
  const performanceLabel = row => signed(row[6]) + ' € · ' + signed(row[7]) + ' %';
  let mode='title',groups=[],members=[],chartButtons=[],keyButtons=[],pinned=null,hovered=null,focused=null;
  const readout=document.createElement('div');readout.className='pie-readout';readout.hidden=true;readout.setAttribute('aria-hidden','true');
  const readName=document.createElement('b'), readWeight=document.createElement('strong'), readLabel=document.createElement('small'),readDetail=document.createElement('small');
  readLabel.textContent='du portefeuille total';readDetail.className='pie-readout-detail';readout.append(readName,readWeight,readLabel,readDetail);
  const activeSelection=()=>hovered||focused||pinned;
  const equal=(a,b)=>a===b||Boolean(a&&b&&a.group===b.group&&a.member===b.member);
  const weight=v=>format.format(v/portfolioTotal*100)+' %';
  const groupLabel=g=>mode==='performance'?g.name+' · '+performanceLabel(g.rows[0]):g.name+' · '+weight(g.value)+' du portefeuille total';
  const memberLabel=m=>mode==='performance'?m.row[0]+' · '+performanceLabel(m.row):m.row[0]+' · '+weight(m.row[5])+' du portefeuille total';
  const makeLogo=m=>{
    const img=document.createElement('img');img.src='assets/logos/'+logos[m.row[0]];img.alt='';return img;
  };
  const makeGroups=()=>{
    if(mode==='title')return data.map((row,i)=>{
      const hue=(i*137.508)%360;
      return {name:row[0],rows:[row],value:row[5],color:'hsl('+hue.toFixed(1)+' 61% '+(i%3===0?43:i%3===1?52:63)+'%)',glow:'hsl('+hue.toFixed(1)+' 90% 56%)'};
    });
    if(mode==='performance')return data.filter(row=>row[6]!==0)
      .sort((a,b)=>b[6]-a[6]).map((row,i)=>{
        const hue=row[6]>0?135+i%4*11:i%4*7;
        return {name:row[0],rows:[row],value:Math.abs(row[6]),
          color:'hsl('+hue+' 64% '+(34+i%3*12)+'%)',glow:'hsl('+hue+' 85% 50%)'};
      });
    const byName=new Map();
    for(const row of data){
      const name=(sectorLabels[sectorMap[norm(row[0])]]||sectorMap[norm(row[0])]||'Non classé');
      if(!byName.has(name))byName.set(name,{name,rows:[],value:0});
      const g=byName.get(name);g.rows.push(row);g.value+=row[5];
    }
    const result=[...byName.values()];
    result.sort((a,b)=>b.value-a.value);
    return result.map(g=>{const [color,glow]=sectorColors[g.name]||['#8a8a82','#b6b6ae'];return {...g,color,glow};});
  };
  const draw=()=>{
    const active=activeSelection(),index=active?.group??-1,g=groups[index],m=active?.member>=0?members[active.member]:null;
    root.style.background=groups.length?'conic-gradient('+groups.map((s,i)=>(index<0?s.color:index===i?s.glow:'#d8dee8')+' '+s.from.toFixed(6)+'% '+s.to.toFixed(6)+'%').join(',')+')':'#e6e9ed';
    root.classList.toggle('has-active',index>=0);
    caption.textContent=mode==='performance'?(g?groupLabel(g):absoluteProfit?'Total des gains et pertes en valeur absolue · '+money(absoluteProfit):'Aucun gain ni perte') : !g?'Total des titres investis : '+money(total):groupLabel(g)+' · '+money(g.value)+(m&&mode!=='title'?' · '+memberLabel(m):'');
    readout.hidden=!g;
    if(g){
      readName.textContent=g.name;readWeight.textContent=mode==='performance'?performanceLabel(g.rows[0]):weight(g.value);
      readLabel.textContent=mode==='performance'?'depuis l’achat':'du portefeuille total';
      readDetail.textContent=mode!=='sector'?'':g.rows.length+(g.rows.length===1?' titre':' titres')+' · '+format.format(g.share)+' % des titres investis'+(m?'\n'+m.row[0]+' · '+weight(m.row[5])+' du portefeuille':'');
    }
    chartButtons.forEach((button,i)=>{
      const member=members[i],same=member.group===index;
      button.classList.toggle('group-active',same);
      button.classList.toggle('active',same&&(mode==='title'||active?.member===i));
      button.setAttribute('aria-pressed',String(equal(pinned,{group:member.group,member:i})));
    });
    keyButtons.forEach((button,i)=>{
      button.classList.toggle('active',i===index);
      button.setAttribute('aria-pressed',String(pinned?.group===i));
    });
  };
  const setHover=s=>{if(!equal(hovered,s)){hovered=s;draw();}};
  const setFocus=s=>{if(!equal(focused,s)){focused=s;draw();}};
  const toggle=s=>{pinned=equal(pinned,s)?null:s;draw();};
  const build=nextMode=>{
    mode=nextMode;pinned=hovered=focused=null;chartButtons=[];keyButtons=[];members=[];
    modeButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mode===mode)));
    keys.replaceChildren();root.replaceChildren(readout);keys.hidden=mode!=='sector';
    explanation.textContent=mode==='sector'?'Secteurs du catalogue NextWise (feuille Main) : les ETF sont classés en tant qu’instruments, sans transparisation. Les surfaces et la légende sont calculées hors liquidités ; au survol ou au clic, le poids affiché inclut les liquidités.':mode==='performance'?'Chaque part est proportionnelle au montant gagné ou perdu depuis l’achat. Vert pour les gains, rouge pour les pertes.':'Survolez ou cliquez sur une part ou son logo pour afficher son poids dans le portefeuille total (liquidités comprises). Les surfaces représentent les titres investis.';
    groups=makeGroups();let start=0;
    const chartTotal=mode==='performance'?absoluteProfit:total;
    const placed=[];
    const positionFor=m=>{
      const angle=(m.from+m.to)*Math.PI/100;
      const size=m.share>=4?5.8:m.share>=2?5:4.2;
      const candidates=[.76,.61,.88,.68,.82,.53].map(radius=>({x:50+50*radius*Math.sin(angle),y:50-50*radius*Math.cos(angle),size}));
      const clearance=p=>Math.min(...placed.map(q=>Math.hypot(p.x-q.x,p.y-q.y)-(p.size+q.size)/2),Infinity);
      const chosen=candidates.find(p=>clearance(p)>=1.1)||candidates.reduce((best,p)=>clearance(p)>clearance(best)?p:best);
      placed.push(chosen);return chosen;
    };
    for(const [gi,g] of groups.entries()){
      g.from=start;g.share=g.value/chartTotal*100;g.to=gi===groups.length-1?100:start+g.share;
      for(const row of g.rows){
        const share=sliceValue(row)/chartTotal*100,member={row,share,group:gi,from:start,to:start+share},i=members.length;
        start+=share;members.push(member);
        const pos=positionFor(member),badge=document.createElement('button'),selection={group:gi,member:i};
        badge.type='button';badge.className='pie-logo';badge.dataset.member=String(i);badge.setAttribute('aria-label',memberLabel(member)+(mode==='title'?'':' · '+g.name));
        badge.setAttribute('aria-pressed','false');badge.style.left=pos.x+'%';badge.style.top=pos.y+'%';badge.style.setProperty('--size',pos.size+'%');badge.append(makeLogo(member));
        badge.addEventListener('focus',e=>{if(e.currentTarget.matches(':focus-visible'))setFocus(selection);});badge.addEventListener('blur',()=>setFocus(null));
        root.append(badge);chartButtons.push(badge);
      }
      start=g.to;
      if(mode==='sector'){
        const button=document.createElement('button'),swatch=document.createElement('i'),label=document.createElement('span'),count=document.createElement('small'),selection={group:gi,member:-1};
        button.type='button';button.className='pie-group-key';button.setAttribute('aria-label',groupLabel(g));
        swatch.style.background=g.color;label.textContent=g.name+' '+format.format(g.share)+' %';count.textContent='('+g.rows.length+')';
        button.append(swatch,label,count);button.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')setHover(selection);});button.addEventListener('pointerleave',()=>setHover(null));
        button.addEventListener('focus',e=>{if(e.currentTarget.matches(':focus-visible'))setFocus(selection);});button.addEventListener('blur',()=>setFocus(null));button.addEventListener('click',()=>toggle(selection));
        keys.append(button);keyButtons.push(button);
      }
    }
    root.setAttribute('aria-label','Camembert interactif '+(mode==='title'?'par titre':mode==='sector'?'par secteur':'par performance'));
    draw();
  };
  const indexAt=e=>{
    const badge=e.target.closest('.pie-logo');
    if(badge&&root.contains(badge)){const i=Number(badge.dataset.member);return {group:members[i].group,member:i};}
    const bounds=root.getBoundingClientRect(),x=e.clientX-bounds.left-bounds.width/2,y=e.clientY-bounds.top-bounds.height/2;
    if(Math.hypot(x,y)>bounds.width/2||Math.hypot(x,y)<bounds.width*.08)return null;
    const percent=(Math.atan2(x,-y)/(2*Math.PI)+1)%1*100;
    const group=groups.findIndex(s=>percent>=s.from&&percent<s.to);
    return group<0?null:{group,member:mode==='title'?group:-1};
  };
  root.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')setHover(indexAt(e));});
  root.addEventListener('pointerleave',()=>setHover(null));
  root.addEventListener('click',e=>{const s=indexAt(e);if(s)toggle(s);else{pinned=null;draw();}});
  const clear=e=>{if(e.key==='Escape'){pinned=hovered=focused=null;draw();}};
  root.addEventListener('keydown',clear);keys.addEventListener('keydown',clear);
  modeButtons.forEach(button=>button.addEventListener('click',()=>{if(mode!==button.dataset.mode)build(button.dataset.mode);}));
  build('title');
  if(data.some(row=>!sectorMap[norm(row[0])])){
    fetch('data/main.json').then(r=>r.json()).then(catalogue=>{
      for(const row of data){const k=norm(row[0]);if(sectorMap[k])continue;const found=catalogue.filter(c=>norm(c[0])===k);if(found.length===1)sectorMap[k]=found[0][4];}
      if(mode==='sector')build('sector');
    }).catch(()=>{});
  }
}
renderPositionPie();
