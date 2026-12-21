const search = document.getElementById('comment-search');
const category = document.getElementById('comment-category');
const count = document.getElementById('comment-count');
const copyStatus = document.getElementById('comment-copy-status');
const groups = [...document.querySelectorAll('.comment-group')];
const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

function filterComments() {
  const query = normalize(search.value.trim());
  let visible = 0;
  for (const group of groups) {
    const matchesCategory = !category.value || group.dataset.group === category.value;
    let groupCount = 0;
    for (const card of group.querySelectorAll('.comment-card')) {
      card.hidden = !matchesCategory || !normalize(card.textContent).includes(query);
      if (!card.hidden) groupCount++;
    }
    group.hidden = groupCount === 0;
    visible += groupCount;
  }
  count.textContent = visible ? visible + ' résultat' + (visible > 1 ? 's' : '') : 'Aucun résultat';
}

for (const button of document.querySelectorAll('.comment-card button')) {
  button.addEventListener('click', async () => {
    const text = button.closest('.comment-card').querySelector('p');
    try {
      await navigator.clipboard.writeText(text.textContent);
      button.textContent = 'Copié';
      copyStatus.textContent = 'Commentaire copié.';
      setTimeout(() => { button.textContent = 'Copier'; }, 1400);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(text);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyStatus.textContent = 'Commentaire sélectionné. Copiez le texte depuis votre appareil.';
    }
  });
}

search.addEventListener('input', filterComments);
category.addEventListener('change', filterComments);
filterComments();
