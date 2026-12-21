const priorities = [
  ['Publier une analyse et la relayer sur NextWise', 'Chaque membre publie un commentaire accompagné d’une pièce jointe sur une information récente qui a influencé les cours de Bourse en Europe. Ensuite, chaque membre repartage une information dans « Mes Infos », depuis « Actus », « En Savoir Plus » ou « Apprendre », puis ajoute son opinion sur son impact possible sur les marchés financiers, dans un ton d’étudiant.'],
  ['Vérifier et sourcer les faits', 'Avant de publier, vérifier les informations dans une source fiable, ajouter le lien et la date, puis distinguer explicitement le fait de l’interprétation.'],
  ['Publier une analyse argumentée', 'Publier dans le chat public une analyse compréhensible avec une question précise ou une conclusion argumentée. Publier à nouveau quand un nouvel élément utile le justifie, sans quota artificiel.'],
  ['Répondre aux échanges publics', 'Après chaque publication du club, suivre les réactions et répondre aux questions avec une source ou un raisonnement complémentaire.'],
  ['Faire vivre le chat privé', 'Discuter les idées proposées : formuler une objection, demander une précision et consigner la décision ou le point restant à vérifier.'],
  ['Répartir la participation', 'Veiller chaque semaine à ce que chaque membre contribue à la recherche, à l’analyse ou aux réponses. Rééquilibrer les rôles si une personne porte l’essentiel des échanges.'],
  ['Réagir aux publications utiles', 'Consulter les publications du club avant de réagir. Liker celles que l’on trouve réellement utiles.'],
  ['Écrire des commentaires constructifs', 'Commenter quand une question, une nuance, une source ou un exemple apporte quelque chose à la discussion. Éviter les réponses identiques ou sans rapport avec le post.'],
  ['Partager avec le bon contexte', 'Partager les publications qui peuvent intéresser d’autres membres, dans les limites de partage de NextWise, et vérifier que le lien et le contexte restent compréhensibles.'],
  ['Épingler les références utiles', 'Épingler les posts de référence que les membres auront besoin de retrouver, comme une analyse sourcée ou une décision de club. Retirer les épingles devenues obsolètes.'],
  ['Suivre le Dashboard', 'Ouvrir le Dashboard NextWise chaque semaine, relever les indicateurs pertinents et noter toute évolution à discuter avant la prochaine clôture.'],
  ['Participer aux quiz', 'Consulter les quiz ouverts, répondre individuellement avant l’échéance et discuter en équipe des réponses incorrectes ou des notions à revoir.'],
  ['Contrôler secteurs et expositions', 'Avant un arbitrage, vérifier les secteurs ICB et les expositions communes entre lignes directes et ETF. Partager les sources de cette vérification dans le chat privé.'],
  ['Suivre les réactions obtenues', 'À la fin de la semaine, noter les publications, consultations, commentaires, partages, épingles et réponses obtenus. Utiliser ces chiffres pour améliorer le contenu, sans les confondre avec une note officielle.'],
  ['Faire le bilan de période', 'En fin de période, faire un bilan collectif : contributions de chaque membre, questions restées ouvertes, sources consultées et tâches à reprendre le mois suivant.']
];
const followerTasks = [
  ['Vérifier le post et sa source', 'Lire le post et ouvrir sa source pour vérifier le contexte et la date.'],
  ['Liker si le contenu est utile', 'Liker le post si son contenu vous paraît utile ou pertinent.'],
  ['Ajouter un commentaire pertinent', 'Poser une question précise, apporter un exemple, une source fiable ou une nuance directement liée au post.'],
  ['Répondre avec des éléments concrets', 'Répondre aux échanges sur votre commentaire avec des éléments concrets et respectueux.'],
  ['Partager avec son réseau', 'Partager une publication si elle peut intéresser votre réseau, dans les limites prévues sur NextWise.'],
  ['Signaler une erreur ou un lien cassé', 'Indiquer au club l’erreur factuelle ou la source inaccessible, en précisant le passage concerné.']
];
function populateList(root, items) {
  items.forEach(([title, detail]) => {
    const item=document.createElement('li');
    const heading=document.createElement('strong');
    const description=document.createElement('p');
    heading.textContent=title;
    description.textContent=detail;
    item.append(heading, description);
    root.append(item);
  });
}
populateList(document.getElementById('member-lists'), priorities);
populateList(document.getElementById('follower-tasks'), followerTasks);
