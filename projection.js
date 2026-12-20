function renderTargetPortfolio(){
  const query=el('target-search'), sort=el('target-sort');
  const clean=s=>s.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'');
  const delta=r=>r.finalQty-r.qty;
  el('target-cash').textContent='Après rééquilibrage, hors frais · Liquidités '+money(reserve)+' ('+pct(reserve)+'). Les variations indiquent les achats et ventes proposés.';
  function draw(){
    const items=rows.filter(r=>clean(r.name).includes(clean(query.value)));
    items.sort((a,b)=>{
      if(sort.value==='name') return a.name.localeCompare(b.name,'fr');
      if(sort.value==='new' && Boolean(a.qty)!==Boolean(b.qty)) return a.qty?1:-1;
      if(sort.value==='change') return Math.abs(b.after-b.before)-Math.abs(a.after-a.before);
      return b.after-a.after;
    });
    el('target-count').textContent=items.length===0?'Aucun résultat':items.length+(items.length===1?' position cible':' positions cibles');
    el('target-body').innerHTML=items.map(r=>{
      const d=delta(r),tone=d>0?'gain':d<0?'loss':'';
      const action=!r.qty?'Nouvelle ligne':d>0?'Renforcer':d<0?'Alléger':'Conserver';
      return `<tr><td><span class="instrument"><img width="24" height="24" src="assets/logos/${logos[r.name]}" alt=""><span title="${r.name}">${r.name}</span></span></td>
        <td>${money(r.after)}</td><td>${pct(r.after)}</td><td>${r.finalQty}</td><td>${money(r.price)}</td>
        <td class="${tone}">${d>0?'+'+d:d||'—'}</td><td class="${tone}">${action}</td></tr>`;
    }).join('');
  }
  query.oninput=sort.onchange=draw;
  draw();
}

function drawPies(sectors,labels){
  const colors=['#604b78','#c97046','#aaa49a','#547aa4','#dca938','#33817b','#b95d81','#7f9653'];
  function pie(index,title){
    let start=0;
    const slices=sectors.map(([,values],i)=>{
      const end=start+values[index]*100/total;
      const slice=colors[i]+' '+start+'% '+end+'%';
      start=end;
      return slice;
    });
    return `<div><b>${title}</b><div class="pie" aria-hidden="true" style="background:conic-gradient(${slices.join(',')})"></div></div>`;
  }
  el('pies').innerHTML=`<div class="discs">${pie(0,'Avant')}${pie(1,'Après')}</div>
    <div class="pie-key"><strong>Secteur</strong><strong>Avant</strong><strong>Après</strong>
    ${sectors.map(([sector,[a,b]],i)=>`<span><i style="background:${colors[i]}"></i>${labels[sector]||sector}</span><span>${pct(a)}</span><b>${pct(b)}</b>`).join('')}</div>`;
}
