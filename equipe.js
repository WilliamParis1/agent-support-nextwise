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
  ['Traiter les posts publics et privés en premier', 'Commencer par le chat public : liker chaque post, puis épingler tous les posts dans le même dossier NextWise. Pour chaque post, cliquer sur l’icône « Épingler », sélectionner « Ajouter au Dashboard de votre club », cliquer sur « -choisir- », puis sur « Dossier pour épingler » et valider avec « OK ». Vérifier qu’une marque bleue apparaît sur le post. Elle confirme que le post a bien été épinglé. Repartager ensuite chaque post public, puis commenter tous les posts. Passer enfin au chat privé pour liker et commenter chaque post, sans les épingler ni les repartager. Terminer ces actions avant de passer au point suivant, puis avant d’ouvrir les outils du Dashboard, notamment APTimum, StarQube et Waldata.'],
  ['Publier une analyse sourcée', 'Choisir une information récente qui a influencé les cours en Europe, vérifier sa source et sa date, rédiger une analyse dans un ton d’étudiant, joindre un visuel ou un document utile, puis la publier dans le chat public du club.'],
  ['Repartager une actualité avec une opinion courte', 'Après les interactions sur les posts, ouvrir « Mes Infos » et choisir une actualité dans « Actus », « En Savoir Plus » ou « Apprendre ». Cliquer sur « Repartager », choisir le mur du club, puis ajouter une opinion personnelle, générale et concise, dans le même sens que la publication. Il n’est pas nécessaire d’ouvrir un autre site ni de faire des recherches approfondies.'],
  ['Donner son avis sur une valeur du portefeuille', 'Ouvrir le portefeuille du club et choisir une valeur détenue. Rédiger un avis argumenté sur cette valeur en précisant les perspectives et les principaux risques. Donner son avis sur l’opportunité de vendre tout ou partie de la position ou de la renforcer. Se limiter à cet avis, sans passer d’ordre ni modifier le portefeuille.', 'https://agent-support-nextwise.vercel.app/portfolio.html', 'Ouvrir le portefeuille du club'],
  ['Explorer les outils du Dashboard', 'Commencer dans l’onglet « Mon Club » et ouvrir le Dashboard du club, pas celui du profil individuel. Dans ce Dashboard, ouvrir APTimum, cliquer sur « Perf VS Risk Map », puis quitter l’outil pour revenir au Dashboard du club. Ouvrir ensuite les deux derniers PDF proposés dans APTimum, puis quitter l’outil. Revenir au Dashboard du club, ouvrir StarQube puis quitter sa page. Enfin, ouvrir Waldata, cliquer sur « Divergence », puis revenir en arrière pour quitter cette page.', 'https://m-nextwise.symex.be/club-dashboard'],
  ['Questionner les choix du portefeuille', 'Dans le chat privé, demander aux membres quels titres ils proposent d’ajouter ou de retirer. Pour chaque idée, demander le motif, le secteur, les risques et les éléments qui permettraient de la vérifier.'],
  ['Échanger avec les membres en privé', 'Envoyer un message NextWise à chaque autre membre pour solliciter son avis sur une contribution ou une question du club. Donner le lien ou le sujet, préciser le retour attendu et partager les réponses utiles dans la discussion collective.']
];

const followerTasks = [
  ['Repartager une information avec son opinion', 'Dans « Mes Infos », choisir une publication dans « Actus », « En Savoir Plus » ou « Apprendre », cliquer sur « Repartager », puis choisir le mur du club. Au moment du repartage, ajouter une opinion générale qui va dans le même sens que la publication. Il n’est pas nécessaire d’ouvrir un autre site ni de faire des recherches approfondies : une réaction personnelle et cohérente suffit.'],
  ['Commenter et relayer les publications du club', 'Pour chaque publication publique du club, cliquer sur « J’aime », l’épingler dans « Dossier pour épingler » en suivant la procédure d’épinglage du chat public et ajouter un commentaire pertinent. Repartager toutes les publications dans la limite autorisée par NextWise et, à chaque repartage, ajouter votre opinion sur le sujet.'],
  ['Écrire aux membres du club', 'Envoyer un message privé NextWise à chaque membre du club en faisant référence à une publication publique précise. Ajouter une réaction personnelle ou un élément de contexte utile, puis poursuivre l’échange si le membre répond. Ne pas solliciter de décision sur les titres du portefeuille.']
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
