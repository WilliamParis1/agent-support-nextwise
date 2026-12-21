const performancePoints=[
 {date:'2026-10-27',portfolio:1.47,cac:0.68},
 {date:'2026-11-25',portfolio:-4.20,cac:1.87},
 {date:'2026-12-14',portfolio:0.93,cac:4.88},
 {date:'2026-12-15',portfolio:0.47,cac:3.70},
 {date:'2026-12-18',portfolio:1.77,cac:4.09}
];
const startDate='2026-10-05';
function renderPerformance(){
 const root=document.getElementById('performance-chart');
 const W=820,H=365,L=62,R=20,T=18,B=54;
 const min=-5,max=6;
 const dateValue=s=>new Date(s+'T00:00:00Z').getTime();
 const x=d=>L+(dateValue(d)-dateValue(startDate))/(dateValue('2026-12-18')-dateValue(startDate))*(W-L-R);
 const y=v=>T+(max-v)/(max-min)*(H-T-B);
 const path=key=>performancePoints.map((p,i)=>(i?'L':'M')+x(p.date).toFixed(1)+' '+y(p[key]).toFixed(1)).join(' ');
 const grid=[-4,-2,0,2,4,6].map(v=>`<line x1="${L}" y1="${y(v)}" x2="${W-R}" y2="${y(v)}" stroke="${v===0?'#aaa':'#e6dfd3'}" stroke-width="${v===0?1.5:1}"/><text x="${L-10}" y="${y(v)+4}" text-anchor="end" fill="#6c6670" font-size="12">${v>0?'+':''}${v}%</text>`).join('');
 const ticks=[['2026-10-05','5 oct.'],['2026-10-27','27 oct.'],['2026-11-25','25 nov.'],['2026-12-14','14 déc.'],['2026-12-18','18 déc.']];
 const dates=ticks.map(([d,label])=>`<line x1="${x(d)}" y1="${T}" x2="${x(d)}" y2="${H-B}" stroke="#eee9e0"/><text x="${x(d)}" y="${H-22}" text-anchor="middle" fill="#6c6670" font-size="12">${label}</text>`).join('');
 const dots=key=>performancePoints.map(p=>`<circle cx="${x(p.date)}" cy="${y(p[key])}" r="4" fill="${key==='portfolio'?'#3a648c':'#d18a37'}"><title>${p.date} · ${key==='portfolio'?'Synapse':'CAC 40'} · ${p[key].toFixed(2)}%</title></circle>`).join('');
 root.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="performance-title performance-desc">
 <title id="performance-title">Synapse Capital et CAC 40 depuis le 5 octobre 2026</title>
 <desc id="performance-desc">Le portefeuille Synapse est à plus 1,77 pour cent le 18 décembre. Le CAC 40 est à plus 4,09 pour cent. Le premier relevé APT du portefeuille est le 27 octobre à plus 1,47 pour cent.</desc>
 ${grid}${dates}<path d="${path('cac')}" fill="none" stroke="#d18a37" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M${x('2026-10-27')} ${y(0)} ${path('portfolio').slice(1)}" fill="none" stroke="#3a648c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>${dots('cac')}${dots('portfolio')}
 </svg>`;
}
renderPerformance();
