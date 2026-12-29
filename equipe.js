const icons = {
  engage: '<svg viewBox="0 0 48 48"><path d="M24 42 7 26a11 11 0 0 1 16-15l1 2 1-2a11 11 0 0 1 16 15Z" fill="#ffe8e6" stroke="#d84f55" stroke-width="2.5" stroke-linejoin="round"/><path d="m15 25 6 6 12-14" fill="none" stroke="#315dce" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  research: '<svg viewBox="0 0 48 48"><rect x="9" y="5" width="26" height="36" rx="4" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="M15 15h14M15 22h14M15 29h8" stroke="#315dce" stroke-width="2.5" stroke-linecap="round"/><circle cx="34" cy="34" r="8" fill="#fff" stroke="#e9a323" stroke-width="3"/><path d="m40 40 5 5" stroke="#e9a323" stroke-width="3" stroke-linecap="round"/></svg>',
  share: '<svg viewBox="0 0 48 48"><path d="M12 24a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM36 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM36 46a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="m17 16 13-6M17 21l13 15" stroke="#e9a323" stroke-width="3" stroke-linecap="round"/></svg>',
  conversation: '<svg viewBox="0 0 48 48"><path d="M6 9a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v16a5 5 0 0 1-5 5H19l-9 7v-7a5 5 0 0 1-4-5Z" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="M14 15h16M14 21h11" stroke="#315dce" stroke-width="2.5" stroke-linecap="round"/><path d="M26 34h8l7 6v-8a5 5 0 0 0 2-4v-3" fill="#fff4da" stroke="#e9a323" stroke-width="2.5" stroke-linejoin="round"/></svg>',
  portfolio: '<svg viewBox="0 0 48 48"><circle cx="23" cy="24" r="17" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="M23 7v17h17A17 17 0 0 0 23 7Z" fill="#e9a323" stroke="#315dce" stroke-width="2.5" stroke-linejoin="round"/><path d="M23 24 11 36" stroke="#315dce" stroke-width="2.5"/></svg>',
  message: '<svg viewBox="0 0 48 48"><rect x="6" y="8" width="36" height="28" rx="7" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="m9 13 15 12 15-12" fill="none" stroke="#e9a323" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="m8 34 10-10M40 34 30 24" stroke="#315dce" stroke-width="2.5" stroke-linecap="round"/></svg>'
};

const priorities = [
  ['Traiter les posts après la validation globale', 'Dans le chat public du club, traiter uniquement les posts retenus pour la période validée. Ajouter les mentions « J’aime » manquantes. Pour chaque post qui manque dans le dossier du club, cliquer sur l’icône « Épingler », sélectionner « Ajouter au Dashboard de votre club », cliquer sur « -choisir- », puis sur « Dossier pour épingler » et valider avec « OK ». Vérifier qu’une marque bleue apparaît sur le post. Elle confirme que le post a bien été épinglé. Pour chaque post public à repartager, cliquer sur « Repartager », sélectionner le mur du club et ajouter l’avis validé. Vérifier que la destination est bien le mur du club avant de confirmer. Ne jamais repartager sur le mur personnel. Publier ensuite les commentaires validés sur les posts correspondants. Parcourir ensuite les posts du chat privé retenus pour la même période, y compris ses propres posts. Pour chacun, vérifier si la mention « J’aime » est active. Cliquer sur « J’aime » pour chaque post qui ne l’a pas encore et laisser les mentions déjà actives en place. Publier les commentaires validés sans épingler ni repartager les posts du chat privé. Terminer ces actions avant de passer au point suivant.'],
  ['Publier une analyse sourcée', 'Publier sur le chat public du club, jamais sur le chat public individuel du membre. Joindre le visuel ou le document validé à l’analyse approuvée. Avant de publier, vérifier que la destination est bien le chat public du club et que la pièce jointe est présente.', 'https://m-nextwise.symex.be/club-news?id=nRp5v8No1jM', 'Ouvrir le chat public du club'],
  ['Repartager trois publications de « Mes Infos » avec son opinion', 'Dans « Mes Infos », retrouver la dernière publication de chacune des trois catégories : « Actus », « En Savoir Plus » et « Apprendre ». Pour chacune, cliquer sur « Repartager », sélectionner le mur du club (chat privé) et ajouter l’opinion validée avant de confirmer le partage.'],
  ['Publier les deux rapports APTimum dans le chat privé', 'Publier deux posts distincts dans le chat privé du club. Pour chacun, reprendre l’avis validé sur la ligne tirée au hasard et joindre le PDF correspondant. Vérifier le nom du fichier et la fin du téléchargement avant chaque envoi. Si une pièce jointe manque, laisser le post concerné en attente.'],
  ['Questionner les choix du portefeuille', 'Publier dans le chat privé les questions validées sur les titres à ajouter ou à retirer, les motifs, les secteurs, les risques et les éléments de vérification.'],
  ['Échanger avec les membres en privé', 'Pour chaque destinataire validé, cliquer sur le bouton « Message » représenté par une bulle avec trois points, puis sur le crayon. Rechercher le nom du destinataire, vérifier son identité et cliquer sur le bon profil. Saisir le message approuvé dans la zone de texte, puis cliquer sur l’avion en papier pour l’envoyer.']
];

const followerTasks = [
  ['Repartager au maximum 4 publications du club sur votre mur personnel', 'Choisissez jusqu’à 4 publications publiques de Synapse Capital retenues pour la période et jamais repartagées par votre compte. Pour chacune, cliquez sur « Repartager » et sélectionnez votre mur personnel. Ajoutez votre avis sur la publication, puis vérifiez la destination avant de confirmer le repartage. Une fois la limite de 4 repartages atteinte, passez à l’étape suivante.'],
  ['Vérifier les mentions « J’aime » et épingler les posts retenus dans un dossier privé', 'Parcourez uniquement les publications publiques de Synapse Capital retenues pour la période. Pour chacune, vérifiez que « J’aime » est actif et cliquez dessus uniquement si nécessaire. La limite de 4 concerne uniquement les repartages. Pour épingler chaque post, cliquez sur « Épingler », sélectionnez le Dashboard de votre profil personnel, puis choisissez l’un de vos dossiers privés et confirmez. Utilisez le même dossier pour tous les posts qui n’y figurent pas encore. N’utilisez jamais le Dashboard du club. Ajoutez un commentaire pertinent si vous ne l’avez pas déjà fait. Enfin, vérifiez que chaque post porte votre mention « J’aime » et figure dans le dossier privé choisi.'],
  ['Dernière étape — Envoyer un message privé à chaque membre du club', 'Après les repartages et la vérification des mentions « J’aime » et des épinglages, ouvrez la messagerie NextWise (bulle avec trois points). Cliquez sur le crayon, recherchez le nom du membre et sélectionnez le bon profil. Dans la zone de texte, rédigez un message personnel en lien avec une publication publique de Synapse Capital retenue pour la période. Ajoutez votre réaction ou un élément de contexte utile, sans solliciter de décision sur les titres du portefeuille. Cliquez sur l’avion en papier pour envoyer le message. Répétez ces étapes pour chaque autre membre du club. Si un membre répond, poursuivez la conversation en privé.']
];

function populateList(root, items, iconKeys) {
  if (!root) return;
  items.forEach(([title, detail, actionUrl, actionLabel], index) => {
    const item = document.createElement('li');
    const illustration = document.createElement('span');
    const content = document.createElement('div');
    const heading = document.createElement('strong');
    const description = document.createElement('p');
    illustration.className = 'task-illustration';
    illustration.setAttribute('aria-hidden', 'true');
    illustration.innerHTML = icons[iconKeys[index]];
    content.className = 'task-content';
    heading.textContent = title;
    description.textContent = detail;
    content.append(heading, description);
    if (actionUrl) {
      const action = document.createElement('a');
      action.className = 'task-action';
      action.href = actionUrl;
      action.target = '_blank';
      action.rel = 'noopener noreferrer';
      action.textContent = actionLabel;
      content.append(action);
    }
    item.append(illustration, content);
    root.append(item);
  });
}

populateList(document.getElementById('member-lists'), priorities, ['engage', 'research', 'share', 'research', 'portfolio', 'message']);
populateList(document.getElementById('follower-tasks'), followerTasks, ['share', 'engage', 'message']);
