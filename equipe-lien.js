document.getElementById('copy-team-link').addEventListener('click', async () => {
  const status = document.getElementById('copy-team-status');
  const link = new URL('equipe.html', window.location.href).href;
  try {
    await navigator.clipboard.writeText(link);
    status.textContent = 'Lien copié.';
  } catch {
    status.textContent = 'Copie impossible. Adresse : ' + link;
  }
});
