const priorities = [
  ['Publier une analyse et la relayer sur NextWise', 'Chaque membre publie un commentaire accompagné d’une pièce jointe sur une information récente qui a influencé les cours de Bourse en Europe. Ensuite, chaque membre repartage une information dans « Mes Infos », depuis « Actus », « En Savoir Plus » ou « Apprendre », puis ajoute son opinion sur son impact possible sur les marchés financiers, dans un ton d’étudiant.'],
  ['Ajouter la source dans Mes Infos', 'Ouvrir « Mes Infos », choisir « Actus », « En Savoir Plus » ou « Apprendre », puis publier ou repartager une information datée avec son lien. Ajouter deux phrases qui résument le fait et indiquent pourquoi il mérite l’attention du club.'],
  ['Publier dans le chat public du club', 'Créer un post avec un titre informatif, le lien ou la pièce jointe, le fait vérifié, une interprétation clairement présentée comme telle et une question précise à la communauté.'],
  ['Répondre à chaque question reçue', 'Après publication dans le chat public, ouvrir les commentaires, répondre à chaque question substantielle et ajouter une source ou un chiffre vérifiable si la réponse avance un fait.'],
  ['Débattre dans le chat privé', 'Pour chaque information retenue, écrire dans le chat privé le fait, l’impact possible sur les marchés et un risque ou scénario contraire. Répondre aux objections et noter la conclusion du groupe.'],
  ['Faire tourner les rôles', 'Pour chaque post, désigner un membre pour trouver et vérifier la source, un pour rédiger, un pour chercher les risques et un pour répondre aux commentaires. Au post suivant, changer les rôles afin que les contributions soient réparties.'],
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
