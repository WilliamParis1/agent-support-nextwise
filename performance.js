const performancePoints=[
 {date:'2026-10-27',portfolio:1.47,cac:0},
 {date:'2026-11-13',portfolio:1.80,cac:6.11},
 {date:'2026-11-25',portfolio:-4.20,cac:1.18},
 {date:'2026-12-03',portfolio:1.48,cac:6.07},
 {date:'2026-12-14',portfolio:0.93,cac:4.17},
 {date:'2026-12-15',portfolio:0.47,cac:3.00},
 {date:'2026-12-18',portfolio:1.77,cac:3.39},
 {date:'2026-12-21',portfolio:2.15,cac:4.05},
 {date:'2026-12-29',portfolio:3.84,cac:null}
];
const startDate='2026-10-27';
function renderPerformance(){
 const root=document.getElementById('performance-chart');
 const W=820,H=365,L=62,R=30,T=18,B=54;
 const min=-7,max=7;
 const dateValue=s=>new Date(s+'T00:00:00Z').getTime();
 const x=d=>L+(dateValue(d)-dateValue(startDate))/(dateValue('2026-12-29')-dateValue(startDate))*(W-L-R);
 const y=v=>T+(max-v)/(max-min)*(H-T-B);
 const path=key=>performancePoints.filter(p=>Number.isFinite(p[key])).map((p,i)=>(i?'L':'M')+x(p.date).toFixed(1)+' '+y(p[key]).toFixed(1)).join(' ');
 const grid=[-6,-4,-2,0,2,4,6].map(v=>`<line x1="${L}" y1="${y(v)}" x2="${W-R}" y2="${y(v)}" stroke="${v===0?'#aaa':'#e6dfd3'}" stroke-width="${v===0?1.5:1}"/><text x="${L-10}" y="${y(v)+4}" text-anchor="end" fill="#6c6670" font-size="12">${v>0?'+':''}${v}%</text>`).join('');
 const ticks=[['2026-10-27','27 oct.'],['2026-11-13','13 nov.'],['2026-11-25','25 nov.'],['2026-12-03','3 déc.'],['2026-12-14','14 déc.'],['2026-12-21','21 déc.'],['2026-12-29','29 déc.']];
 const dates=ticks.map(([d,label])=>`<line x1="${x(d)}" y1="${T}" x2="${x(d)}" y2="${H-B}" stroke="#eee9e0"/><text x="${x(d)}" y="${H-22}" text-anchor="middle" fill="#6c6670" font-size="12">${label}</text>`).join('');
 const dots=key=>performancePoints.filter(p=>Number.isFinite(p[key])).map(p=>`<circle cx="${x(p.date)}" cy="${y(p[key])}" r="4" fill="${key==='portfolio'?'#3a648c':'#d18a37'}"><title>${p.date} · ${key==='portfolio'?'Synapse':'CAC 40'} · ${p[key].toFixed(2)}%</title></circle>`).join('');
 root.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="performance-title performance-desc">
 <title id="performance-title">Performance cumulée de Synapse Capital et du CAC 40</title>
 <desc id="performance-desc">Synapse est représenté depuis l’apport initial. Le CAC 40 est simulé comme un investissement réalisé le 27 octobre 2026. Synapse atteint +3,84 % le 29 décembre. Le dernier point du CAC 40 est de +4,05 % le 21 décembre.</desc>
 ${grid}${dates}<path d="${path('cac')}" fill="none" stroke="#d18a37" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="${path('portfolio')}" fill="none" stroke="#3a648c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>${dots('cac')}${dots('portfolio')}
 </svg>`;
}
renderPerformance();
