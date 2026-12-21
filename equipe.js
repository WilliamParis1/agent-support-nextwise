const priorities = [
  ['Publier l’analyse dans le chat public', 'Chaque membre choisit une information récente ayant influencé les cours de Bourse en Europe, vérifie la source et sa date, rédige une analyse dans un ton d’étudiant, ajoute une pièce jointe pertinente, puis publie le commentaire dans le chat public du club.'],
  ['Repartager une information avec son opinion', 'Ouvrir « Mes Infos », choisir une information dans « Actus », « En Savoir Plus » ou « Apprendre », puis utiliser l’action de republication. Ajouter une opinion personnelle qui explique, avec un raisonnement ou un exemple, comment l’information pourrait influencer les marchés financiers.'],
  ['Commenter chaque publication du club', 'Ouvrir chaque publication dans les chats public et privé, lire son contenu, puis ajouter un commentaire spécifique : poser une question, apporter une source, relever un risque ou expliquer son accord. Répondre aux commentaires déjà présents quand une réponse peut faire avancer la discussion.'],
  ['Explorer tous les outils du Dashboard', 'Ouvrir chaque outil accessible depuis le Dashboard NextWise. Pour chacun, parcourir les fonctions disponibles, consulter l’aide ou les exemples affichés, puis noter dans le chat privé à quoi il sert et comment il peut aider le club.'],
  ['Poser une question sur les titres du portefeuille', 'Dans le chat privé du club, publier une question qui demande aux autres membres quels nouveaux titres ils proposent d’intégrer ou quels titres actuels ils envisagent d’éliminer. Pour chaque proposition, demander le motif, le secteur concerné, les risques et les éléments qui permettraient de vérifier l’idée.'],
  ['Écrire aux membres dans la messagerie privée', 'Dans la messagerie privée NextWise, envoyer à chaque autre membre un message personnel pour lui demander son avis sur la prochaine contribution ou question du club. Inclure le lien ou le sujet concerné, préciser la réponse attendue et reprendre les réponses dans la discussion collective.'],
  ['Épingler tous les posts du chat public', 'Ouvrir chaque publication du chat public du groupe et utiliser l’action « Épingler » lorsqu’elle est disponible. Parcourir ensuite le fil pour vérifier qu’aucun post du groupe n’a été oublié.'],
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
