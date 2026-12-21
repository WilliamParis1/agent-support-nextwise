const icons = {
  research: '<svg viewBox="0 0 48 48"><rect x="9" y="5" width="26" height="36" rx="4" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="M15 15h14M15 22h14M15 29h8" stroke="#315dce" stroke-width="2.5" stroke-linecap="round"/><circle cx="34" cy="34" r="8" fill="#fff" stroke="#e9a323" stroke-width="3"/><path d="m40 40 5 5" stroke="#e9a323" stroke-width="3" stroke-linecap="round"/></svg>',
  share: '<svg viewBox="0 0 48 48"><path d="M12 24a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM36 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM36 46a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="m17 16 13-6M17 21l13 15" stroke="#e9a323" stroke-width="3" stroke-linecap="round"/></svg>',
  conversation: '<svg viewBox="0 0 48 48"><path d="M6 9a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v16a5 5 0 0 1-5 5H19l-9 7v-7a5 5 0 0 1-4-5Z" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="M14 15h16M14 21h11" stroke="#315dce" stroke-width="2.5" stroke-linecap="round"/><path d="M26 34h8l7 6v-8a5 5 0 0 0 2-4v-3" fill="#fff4da" stroke="#e9a323" stroke-width="2.5" stroke-linejoin="round"/></svg>',
  dashboard: '<svg viewBox="0 0 48 48"><rect x="5" y="6" width="38" height="36" rx="5" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="M10 33h6V22h-6ZM21 33h6V14h-6ZM32 33h6V19h-6Z" fill="#e9a323"/><path d="M10 37h28" stroke="#315dce" stroke-width="2.5" stroke-linecap="round"/></svg>',
  portfolio: '<svg viewBox="0 0 48 48"><circle cx="23" cy="24" r="17" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="M23 7v17h17A17 17 0 0 0 23 7Z" fill="#e9a323" stroke="#315dce" stroke-width="2.5" stroke-linejoin="round"/><path d="M23 24 11 36" stroke="#315dce" stroke-width="2.5"/></svg>',
  message: '<svg viewBox="0 0 48 48"><rect x="6" y="8" width="36" height="28" rx="7" fill="#e9f2ff" stroke="#315dce" stroke-width="2.5"/><path d="m9 13 15 12 15-12" fill="none" stroke="#e9a323" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="m8 34 10-10M40 34 30 24" stroke="#315dce" stroke-width="2.5" stroke-linecap="round"/></svg>'
};

const priorities = [
  ['Publier une analyse sourcée', 'Choisir une information récente qui a influencé les cours en Europe, vérifier sa source et sa date, rédiger une analyse dans un ton d’étudiant, joindre un visuel ou un document utile, puis la publier dans le chat public du club.'],
  ['Repartager une information avec son opinion', 'Dans « Mes Infos », choisir une information de « Actus », « En Savoir Plus » ou « Apprendre », puis la republier avec une opinion personnelle expliquant comment elle pourrait influencer les marchés.'],
  ['Faire vivre les discussions du club', 'Lire chaque publication dans les chats public et privé, puis commenter avec une question, une source, un risque ou un argument précis. Répondre aux commentaires qui peuvent faire avancer l’échange.'],
  ['Explorer les outils du Dashboard', 'Dans le Dashboard NextWise, ouvrir successivement APTimum, StarQube et Waldata. Consulter les données et résultats affichés dans chacun, relever un constat utile et une question à vérifier, puis partager ces trois retours dans le chat privé du club.'],
  ['Questionner les choix du portefeuille', 'Dans le chat privé, demander aux membres quels titres ils proposent d’ajouter ou de retirer. Pour chaque idée, demander le motif, le secteur, les risques et les éléments qui permettraient de la vérifier.'],
  ['Échanger avec les membres en privé', 'Envoyer un message NextWise à chaque autre membre pour solliciter son avis sur une contribution ou une question du club. Donner le lien ou le sujet, préciser le retour attendu et partager les réponses utiles dans la discussion collective.']
];

const followerTasks = [
  ['Publier une analyse sourcée', 'Choisir une information récente qui a influencé les cours en Europe, vérifier sa source et sa date, rédiger une analyse dans un ton d’étudiant, joindre un visuel ou un document utile, puis la publier en commentaire sous une publication du club dans le chat public, si votre accès le permet.'],
  ['Repartager une information avec son opinion', 'Dans « Mes Infos », choisir une information de « Actus », « En Savoir Plus » ou « Apprendre », puis la republier avec une opinion personnelle expliquant comment elle pourrait influencer les marchés.'],
  ['Commenter et relayer les publications du club', 'Pour chaque publication publique du club, cliquer sur « J’aime », l’épingler et ajouter un commentaire pertinent. Repartager toutes les publications dans la limite autorisée par NextWise et, à chaque repartage, ajouter votre opinion sur le sujet.'],
  ['Explorer les outils du Dashboard', 'Dans le Dashboard NextWise, ouvrir APTimum, StarQube et Waldata si votre compte y donne accès. Pour chacun, consulter les données et résultats affichés, puis transmettre à un membre du club un constat utile et une question à vérifier. Si un outil est inaccessible, demander à un membre de vous en résumer les résultats.'],
  ['Interroger le club sur le portefeuille', 'Contacter un membre du club par messagerie NextWise pour demander quels titres il serait pertinent d’ajouter ou de retirer. Demander le raisonnement, le secteur concerné, les risques et une source permettant d’examiner la proposition.'],
  ['Échanger en privé avec les membres', 'Envoyer aux membres du club un message personnel au sujet d’une publication ou d’une analyse : inclure le lien, poser une question précise et demander un avis argumenté. Partager ensuite les retours utiles avec le club, en respectant la confidentialité des échanges.']
];

function populateList(root, items) {
  if (!root) return;
  items.forEach(([title, detail], index) => {
    const item = document.createElement('li');
    const illustration = document.createElement('span');
    const content = document.createElement('div');
    const heading = document.createElement('strong');
    const description = document.createElement('p');
    illustration.className = 'task-illustration';
    illustration.setAttribute('aria-hidden', 'true');
    illustration.innerHTML = icons[['research', 'share', 'conversation', 'dashboard', 'portfolio', 'message'][index]];
    content.className = 'task-content';
    heading.textContent = title;
    description.textContent = detail;
    content.append(heading, description);
    item.append(illustration, content);
    root.append(item);
  });
}

populateList(document.getElementById('member-lists'), priorities);
populateList(document.getElementById('follower-tasks'), followerTasks);
