'use strict';
const byId = id => document.getElementById(id);
const clean = s => s.normalize('NFD').replace(/[\u0300-\u036f’']/g,'').trim().toLowerCase();
const count = n => n.toLocaleString('fr-FR');
function node(tag,text) {
  const item = document.createElement(tag);
  item.textContent = text;
  return item;
}

function catalogue(rows) {
  const held = new Set(positions.map(r=>clean(r[0])));
  const data = rows.map(([name,ticker,market,kind,sector,description])=>({
    name,ticker,market,kind,sector,description,
    search:clean([name,ticker,description].join(' ')),owned:held.has(clean(name))
  }));
  const unique = key => [...new Set(data.map(r=>r[key]))].sort();
  const stats = [['Lignes',data.length],['Actions',data.filter(r=>r.kind==='Action').length],
    ['ETF',data.filter(r=>r.kind==='ETF').length],['Bourses',unique('market').length]];
  for(const [label,n] of stats){
    const block=node('div',label);
    block.append(node('strong',count(n)));
    byId('stats').append(block);
  }
  for(const key of ['market','kind']) for(const value of unique(key)) byId(key).add(new Option(value,value));
  let selected='', index=0;
  const size=25;
  if(location.hash==='#club') byId('holding').value='yes';
  for(const sector of ['',...unique('sector')]){
    const subset=data.filter(r=>!sector||r.sector===sector);
    const button=node('button',sector||'Tous');
    button.append(node('small',subset.filter(r=>r.owned).length+' / '+count(subset.length)));
    button.value=sector;
    button.onclick=()=>{selected=sector; refresh();};
    byId('sectors').append(button);
  }
  function card(row){
    const item=node('article','');
    item.className='asset';
    const name=node('b',row.name);
    if(row.owned) name.append(node('em','En portefeuille'));
    item.append(name);
    for(const [label,value] of [['Ticker',row.ticker],['Bourse',row.market],['Classe',row.kind],['Secteur NextWise',row.sector]]){
      const field=node('div','');
      field.append(node('small',label),value);
      item.append(field);
    }
    if(row.description){
      const details=node('details','');
      details.append(node('summary','Description'),node('p',row.description));
      item.append(details);
    }
    return item;
  }
  function render(){
    const q=clean(byId('query').value), holding=byId('holding').value;
    const matches=data.filter(r=>(!selected||r.sector===selected)&&r.search.includes(q)
      &&(!holding||r.owned===(holding==='yes'))
      &&['market','kind'].every(k=>!byId(k).value||r[k]===byId(k).value));
    const pages=Math.ceil(matches.length/size);
    byId('results').textContent=matches.length?count(matches.length)+(matches.length===1?' résultat':' résultats'):'Aucun résultat · Essayez un autre filtre';
    byId('list').replaceChildren(...matches.slice(index*size,(index+1)*size).map(card));
    byId('page').textContent=pages?(index+1)+' / '+pages:'—';
    byId('prev').disabled=!index;
    byId('next').disabled=index+1>=pages;
    for(const button of byId('sectors').children) button.setAttribute('aria-pressed',String(button.value===selected));
  }
  function refresh(){index=0;render();}
  const filters=document.querySelectorAll('.filters input,.filters select');
  for(const input of filters) input.oninput=refresh;
  byId('clear').onclick=()=>{for(const input of filters) input.value='';selected='';refresh();};
  for(const [id,delta] of [['prev',-1],['next',1]]) byId(id).onclick=()=>{
    index+=delta;render();byId('results').scrollIntoView();
  };
  render();
}
fetch('data/main.json').then(response=>response.json()).then(catalogue).catch(()=>{
  byId('results').textContent='Chargement impossible. Actualisez la page.';
});
