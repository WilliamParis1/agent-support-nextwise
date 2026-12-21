const priorities = [
  ['Publier l’analyse dans le chat public', 'Chaque membre choisit une information récente ayant influencé les cours de Bourse en Europe, vérifie la source et sa date, rédige une analyse dans un ton d’étudiant, ajoute une pièce jointe pertinente, puis publie le commentaire dans le chat public du club.'],
  ['Repartager une information avec son opinion', 'Ouvrir « Mes Infos », choisir une information dans « Actus », « En Savoir Plus » ou « Apprendre », puis utiliser l’action de republication. Ajouter une opinion personnelle qui explique, avec un raisonnement ou un exemple, comment l’information pourrait influencer les marchés financiers.'],
  ['Commenter chaque publication du club', 'Ouvrir chaque publication dans les chats public et privé, lire son contenu, puis ajouter un commentaire spécifique : poser une question, apporter une source, relever un risque ou expliquer son accord. Répondre aux commentaires déjà présents quand une réponse peut faire avancer la discussion.'],
  ['Explorer tous les outils du Dashboard', 'Ouvrir chaque outil accessible depuis le Dashboard NextWise. Pour chacun, parcourir les fonctions disponibles, consulter l’aide ou les exemples affichés, puis noter dans le chat privé à quoi il sert et comment il peut aider le club.'],
  ['Poser une question sur les titres du portefeuille', 'Dans le chat privé du club, publier une question qui demande aux autres membres quels nouveaux titres ils proposent d’intégrer ou quels titres actuels ils envisagent d’éliminer. Pour chaque proposition, demander le motif, le secteur concerné, les risques et les éléments qui permettraient de vérifier l’idée.'],
  ['Écrire aux membres dans la messagerie privée', 'Dans la messagerie privée NextWise, envoyer à chaque autre membre un message personnel pour lui demander son avis sur la prochaine contribution ou question du club. Inclure le lien ou le sujet concerné, préciser la réponse attendue et reprendre les réponses dans la discussion collective.'],
  ['Réagir aux posts pertinents', 'Parcourir les publications visibles dans le chat public du club et dans « Mes Infos ». Utiliser « J’aime » quand le contenu apporte une information ou une analyse utile ; ne pas liker en série sans avoir lu.'],
  ['Écrire des commentaires argumentés', 'Sous une publication pertinente, écrire au moins une contribution qui pose une question précise, apporte une source, nuance une conclusion ou donne un exemple. Éviter les commentaires génériques du type « super post ».'],
  ['Repartager dans Mes Infos', 'Choisir une publication pertinente dans « Actus », « En Savoir Plus » ou « Apprendre », utiliser l’action de partage disponible et ajouter son propre commentaire sur le lien avec les marchés. Vérifier la limite de partage affichée avant de confirmer.'],
  ['Épingler les posts de référence', 'Dans le chat du club, épingler les analyses sourcées ou décisions que les membres devront retrouver. Vérifier les épingles existantes et retirer celles qui sont dépassées, si l’interface le permet.'],
  ['Consulter le Dashboard chaque semaine', 'Ouvrir le Dashboard NextWise, relever le classement du club et les indicateurs qualitatifs visibles, puis poster dans le chat privé une observation et une action à entreprendre avant la prochaine vérification.'],
  ['Faire les quiz ouverts', 'Ouvrir la rubrique Quiz de NextWise, vérifier les quiz encore accessibles, répondre avant leur échéance et partager dans le chat privé une question ou une notion à revoir après chaque quiz.'],
  ['Documenter une décision de portefeuille', 'Avant un arbitrage, publier dans le chat privé la justification, le secteur ICB, les expositions similaires déjà détenues et le risque principal. Après discussion, consigner la décision et son motif dans un post de synthèse du club.'],
  ['Suivre les réactions aux publications', 'À la fin de la semaine, ouvrir les posts du club et noter les consultations, commentaires, partages, épingles et réponses visibles. Repérer le post qui a suscité le plus d’échanges et reprendre ce qui l’a rendu utile.'],
  ['Faire le bilan du mois', 'Avant la clôture, publier dans le chat privé un bilan avec les liens des posts et sources, la participation de chaque membre, les quiz réalisés, les questions sans réponse et trois actions précises pour la période suivante.']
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
