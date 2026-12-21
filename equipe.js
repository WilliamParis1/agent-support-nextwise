const memberTasks = [
  'Consulter le Dashboard et partager un indicateur utile au club.',
  'Lire une source fiable liée aux marchés, puis partager le lien et sa date.',
  'Dans le chat privé, présenter une idée sourcée et répondre aux objections.',
  'Lire les contributions du chat privé. Réagir aux points utiles et préciser son avis.',
  'Prendre sa part du rôle tournant : recherche, analyse des risques, synthèse ou réponses.',
  'Vérifier les quiz ouverts, répondre personnellement et partager les notions à revoir.',
  'Lire les publications publiques du club et répondre aux commentaires reçus.',
  'Partager un post pertinent dans les limites NextWise et expliquer son intérêt.',
  'Épingler uniquement les informations de référence ou analyses utiles à retrouver.',
  'Vérifier que la participation est répartie entre les membres.'
];
const followerTasks = [
  'Lire le post et consulter la source avant de réagir.',
  'Liker si le contenu paraît utile ou pertinent.',
  'Écrire un commentaire personnel : question précise, exemple, source ou nuance.',
  'Répondre aux échanges sur son commentaire avec des éléments concrets.',
  'Partager un post pertinent si son réseau peut en bénéficier.',
  'Signaler au club une erreur ou une source cassée par un message constructif.'
];
const countInput=document.getElementById('member-count');
const memberRoot=document.getElementById('member-lists');
const followerRoot=document.getElementById('follower-tasks');
const storeKey='synapse-nextwise-team-tasks-v1';
const saved=JSON.parse(localStorage.getItem(storeKey)||'{}');
let names=Array.isArray(saved.names)?saved.names:['Membre 1','Membre 2','Membre 3','Membre 4'];
let checks=saved.checks||{};let followers=saved.followers||{};
function persist(){localStorage.setItem(storeKey,JSON.stringify({names,checks,followers}));}
function renderMembers(){
 const count=Math.max(1,Math.min(30,Number(countInput.value)||1));countInput.value=String(count);
 while(names.length<count)names.push('Membre '+(names.length+1));names.length=count;memberRoot.replaceChildren();
 names.forEach((name,memberIndex)=>{
  const card=document.createElement('article');card.className='member-card';
  const input=document.createElement('input');input.className='member-name';input.value=name;input.setAttribute('aria-label','Nom du membre '+(memberIndex+1));
  input.addEventListener('change',()=>{names[memberIndex]=input.value.trim()||'Membre '+(memberIndex+1);persist();});card.append(input);
  const progress=document.createElement('p');progress.className='member-progress';card.append(progress);
  memberTasks.forEach((task,taskIndex)=>{const label=document.createElement('label');label.className='member-task';const box=document.createElement('input');box.type='checkbox';const key=memberIndex+':'+taskIndex;box.checked=Boolean(checks[key]);const text=document.createElement('span');text.textContent=task;box.addEventListener('change',()=>{checks[key]=box.checked;update();persist();});label.append(box,text);card.append(label);});
  function update(){const completed=memberTasks.filter((_,i)=>checks[memberIndex+':'+i]).length;progress.textContent=completed+' / '+memberTasks.length+' tâches cochées';}update();memberRoot.append(card);
 });persist();
}
followerTasks.forEach((task,index)=>{const label=document.createElement('label');label.className='follower-task';const box=document.createElement('input');box.type='checkbox';box.checked=Boolean(followers[index]);box.addEventListener('change',()=>{followers[index]=box.checked;persist();});const text=document.createElement('span');text.textContent=task;label.append(box,text);followerRoot.append(label);});
countInput.addEventListener('change',renderMembers);renderMembers();
