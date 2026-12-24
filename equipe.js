const icons = {
  engage: '<svg viewBox="0 0 48 48"><path d="M24 42 7 26a11 11 0 0 1 16-15l1 2 1-2a11 11 0 0 1 16 15Z" fill="#ffe8e6" stroke="#d84f55" stroke-width="2.5" stroke-linejoin="round"/><path d="m15 25 6 6 12-14" fill="none" stroke="#315dce" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  research: '<svg viewBox="0 0 48 48"><rect x="9" y="5" width="26" height="36" rx="4" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="M15 15h14M15 22h14M15 29h8" stroke="#315dce" stroke-width="2.5" stroke-linecap="round"/><circle cx="34" cy="34" r="8" fill="#fff" stroke="#e9a323" stroke-width="3"/><path d="m40 40 5 5" stroke="#e9a323" stroke-width="3" stroke-linecap="round"/></svg>',
  share: '<svg viewBox="0 0 48 48"><path d="M12 24a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM36 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM36 46a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="m17 16 13-6M17 21l13 15" stroke="#e9a323" stroke-width="3" stroke-linecap="round"/></svg>',
  conversation: '<svg viewBox="0 0 48 48"><path d="M6 9a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v16a5 5 0 0 1-5 5H19l-9 7v-7a5 5 0 0 1-4-5Z" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="M14 15h16M14 21h11" stroke="#315dce" stroke-width="2.5" stroke-linecap="round"/><path d="M26 34h8l7 6v-8a5 5 0 0 0 2-4v-3" fill="#fff4da" stroke="#e9a323" stroke-width="2.5" stroke-linejoin="round"/></svg>',
  dashboard: '<svg viewBox="0 0 48 48"><rect x="5" y="6" width="38" height="36" rx="5" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="M10 33h6V22h-6ZM21 33h6V14h-6ZM32 33h6V19h-6Z" fill="#e9a323"/><path d="M10 37h28" stroke="#315dce" stroke-width="2.5" stroke-linecap="round"/></svg>',
  portfolio: '<svg viewBox="0 0 48 48"><circle cx="23" cy="24" r="17" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="M23 7v17h17A17 17 0 0 0 23 7Z" fill="#e9a323" stroke="#315dce" stroke-width="2.5" stroke-linejoin="round"/><path d="M23 24 11 36" stroke="#315dce" stroke-width="2.5"/></svg>',
  message: '<svg viewBox="0 0 48 48"><rect x="6" y="8" width="36" height="28" rx="7" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="m9 13 15 12 15-12" fill="none" stroke="#e9a323" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="m8 34 10-10M40 34 30 24" stroke="#315dce" stroke-width="2.5" stroke-linecap="round"/></svg>'
};

const priorities = [
  ['Traiter les posts après la validation globale', 'Commencer par le chat public : liker chaque post, puis épingler tous les posts dans le même dossier NextWise. Pour chaque post, cliquer sur l’icône « Épingler », sélectionner « Ajouter au Dashboard de votre club », cliquer sur « -choisir- », puis sur « Dossier pour épingler » et valider avec « OK ». Vérifier qu’une marque bleue apparaît sur le post. Elle confirme que le post a bien été épinglé. Pour chaque post public à repartager, cliquer sur « Repartager », sélectionner le mur du club et ajouter l’avis validé. Vérifier que la destination est bien le mur du club avant de confirmer. Ne jamais repartager sur le mur personnel. Publier ensuite les commentaires validés sur les posts correspondants. Parcourir ensuite tous les posts du chat privé, y compris ses propres posts. Pour chacun, vérifier si la mention « J’aime » est active. Cliquer sur « J’aime » pour chaque post qui ne l’a pas encore et laisser les mentions déjà actives en place. Publier les commentaires validés sans épingler ni repartager les posts du chat privé. Terminer ces actions avant de passer au point suivant, puis avant d’ouvrir les outils du Dashboard, notamment APTimum, StarQube et Waldata.'],
  ['Publier une analyse sourcée', 'Dans le chat public du club, joindre le visuel ou le document validé à l’analyse approuvée. Vérifier la présence de la pièce jointe avant de publier.'],
  ['Repartager une actualité avec une opinion courte', 'Dans « Mes Infos », retrouver l’actualité retenue, cliquer sur « Repartager », sélectionner le mur du club et ajouter le commentaire validé avant de confirmer le partage.'],
  ['Donner son avis sur une valeur du portefeuille', 'Publier dans le chat privé du club l’avis validé sur la valeur retenue. Se limiter à cette opinion, sans passer d’ordre ni modifier le portefeuille.', 'https://agent-support-nextwise.vercel.app/portfolio.html', 'Ouvrir le portefeuille du club'],
  ['Explorer les outils du Dashboard', 'Commencer dans l’onglet « Mon Club » et ouvrir le Dashboard du club, pas celui du profil individuel. Dans ce Dashboard, ouvrir APTimum, cliquer sur « Perf VS Risk Map », puis quitter l’outil pour revenir au Dashboard du club. Ouvrir ensuite les deux derniers PDF proposés dans APTimum, puis quitter l’outil. Revenir au Dashboard du club, ouvrir StarQube puis quitter sa page. Enfin, ouvrir Waldata, cliquer sur « Divergence », puis revenir en arrière pour quitter cette page.', 'https://m-nextwise.symex.be/club-dashboard'],
  ['Questionner les choix du portefeuille', 'Publier dans le chat privé les questions validées sur les titres à ajouter ou à retirer, les motifs, les secteurs, les risques et les éléments de vérification.'],
  ['Échanger avec les membres en privé', 'Pour chaque destinataire validé, cliquer sur le bouton « Message » représenté par une bulle avec trois points, puis sur le crayon. Rechercher le nom du destinataire, vérifier son identité et cliquer sur le bon profil. Saisir le message approuvé dans la zone de texte, puis cliquer sur l’avion en papier pour l’envoyer.']
];

const followerTasks = [
  ['Repartager au maximum 4 publications du club sur votre mur personnel', 'Choisissez jusqu’à 4 publications publiques de Synapse Capital. Pour chacune, cliquez sur « Repartager » et sélectionnez votre mur personnel. Ajoutez votre avis sur la publication, puis vérifiez la destination avant de confirmer le repartage. Une fois la limite de 4 repartages atteinte, passez à l’étape suivante.'],
  ['Vérifier les mentions « J’aime » et épingler tous les posts dans un dossier privé', 'Parcourez toutes les publications publiques de Synapse Capital. Pour chacune, vérifiez que « J’aime » est actif et cliquez dessus uniquement si nécessaire. La limite de 4 concerne uniquement les repartages. Pour épingler chaque post, cliquez sur « Épingler », sélectionnez le Dashboard de votre profil personnel, puis choisissez l’un de vos dossiers privés et confirmez. Utilisez le même dossier pour tous les posts qui n’y figurent pas encore. N’utilisez jamais le Dashboard du club. Ajoutez un commentaire pertinent à chaque publication. Enfin, vérifiez que chaque post porte votre mention « J’aime » et figure dans le dossier privé choisi.'],
  ['Dernière étape — Envoyer un message privé à chaque membre du club', 'Après les repartages et la vérification des mentions « J’aime » et des épinglages, ouvrez la messagerie NextWise (bulle avec trois points). Cliquez sur le crayon, recherchez le nom du membre et sélectionnez le bon profil. Dans la zone de texte, rédigez un message personnel en lien avec une publication publique précise de Synapse Capital. Ajoutez votre réaction ou un élément de contexte utile, sans solliciter de décision sur les titres du portefeuille. Cliquez sur l’avion en papier pour envoyer le message. Répétez ces étapes pour chaque autre membre du club. Si un membre répond, poursuivez la conversation en privé.']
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
      action.textContent = actionLabel || 'Ouvrir le Dashboard du club';
      content.append(action);
    }
    item.append(illustration, content);
    root.append(item);
  });
}

populateList(document.getElementById('member-lists'), priorities, ['engage', 'research', 'share', 'conversation', 'dashboard', 'portfolio', 'message']);
populateList(document.getElementById('follower-tasks'), followerTasks, ['share', 'engage', 'message']);
