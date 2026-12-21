const priorities = [
  'Faire tourner chaque semaine les rôles entre membres : recherche des sources, rédaction du post, examen des risques et synthèse des réponses. Noter qui prend chaque rôle.',
  'Avant de publier, vérifier les informations dans une source fiable, ajouter le lien et la date, puis distinguer explicitement le fait de l’interprétation.',
  'Publier dans le chat public une analyse compréhensible avec une question précise ou une conclusion argumentée. Publier à nouveau quand un nouvel élément utile le justifie, sans quota artificiel.',
  'Après chaque publication du club, suivre les réactions et répondre aux questions avec une source ou un raisonnement complémentaire.',
  'Dans le chat privé, discuter les idées proposées : formuler une objection, demander une précision et consigner la décision ou le point restant à vérifier.',
  'Veiller chaque semaine à ce que chaque membre contribue à la recherche, à l’analyse ou aux réponses. Rééquilibrer les rôles si une personne porte l’essentiel des échanges.',
  'Consulter les publications du club avant de réagir. Liker celles que l’on trouve réellement utiles, plutôt que d’automatiser les réactions.',
  'Commenter quand une question, une nuance, une source ou un exemple apporte quelque chose à la discussion. Éviter les réponses identiques ou sans rapport avec le post.',
  'Partager les publications qui peuvent intéresser d’autres membres, dans les limites de partage de NextWise, et vérifier que le lien et le contexte restent compréhensibles.',
  'Épingler les posts de référence que les membres auront besoin de retrouver, comme une analyse sourcée ou une décision de club. Retirer les épingles devenues obsolètes.',
  'Ouvrir le Dashboard NextWise chaque semaine, relever les indicateurs pertinents et noter toute évolution à discuter avant la prochaine clôture.',
  'Consulter les quiz ouverts, répondre individuellement avant l’échéance et discuter en équipe des réponses incorrectes ou des notions à revoir.',
  'Avant un arbitrage, vérifier les secteurs ICB et les expositions communes entre lignes directes et ETF. Partager les sources de cette vérification dans le chat privé.',
  'À la fin de la semaine, noter les publications, consultations, commentaires, partages, épingles et réponses obtenus. Utiliser ces chiffres pour améliorer le contenu, sans les confondre avec une note officielle.',
  'En fin de période, faire un bilan collectif : contributions de chaque membre, questions restées ouvertes, sources consultées et tâches à reprendre le mois suivant.'
];
const followerTasks = [
  'Lire le post et ouvrir sa source pour vérifier le contexte et la date.',
  'Liker le post si son contenu vous paraît utile ou pertinent.',
  'Poser une question précise, apporter un exemple, une source fiable ou une nuance directement liée au post.',
  'Répondre aux échanges sur votre commentaire avec des éléments concrets et respectueux.',
  'Partager une publication si elle peut intéresser votre réseau, dans les limites prévues sur NextWise.',
  'Signaler au club une erreur factuelle ou une source inaccessible, en indiquant le passage concerné.'
];
function populateList(root, items) {
  items.forEach(text => {
    const item=document.createElement('li');
    item.textContent=text;
    root.append(item);
  });
}
populateList(document.getElementById('member-lists'), priorities);
populateList(document.getElementById('follower-tasks'), followerTasks);
