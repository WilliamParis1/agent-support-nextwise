const promptField = document.getElementById('daily-prompt');
const copyStatus = document.getElementById('copy-status');
document.getElementById('copy-prompt').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(promptField.value);
    copyStatus.textContent = 'Prompt copié.';
  } catch {
    promptField.focus();
    promptField.select();
    copyStatus.textContent = 'Texte sélectionné. Copiez-le depuis votre appareil.';
  }
});

const appLink = document.getElementById('nextwise-app');
const androidStore = 'https://play.google.com/store/apps/details?id=com.symexbelgium.nextwise';
const platform = navigator.userAgent;
if (/Android/i.test(platform)) {
  appLink.href = 'intent://m-nextwise.symex.be/login#Intent;scheme=https;package=com.symexbelgium.nextwise;S.browser_fallback_url=' +
    encodeURIComponent(androidStore) + ';end';
  appLink.hidden = false;
} else if (/iPhone|iPad|iPod/i.test(platform) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
  appLink.href = 'https://apps.apple.com/fr/app/nextwise/id1588219335';
  appLink.lastChild.textContent = 'NextWise sur l’App Store';
  appLink.hidden = false;
}

const canvas = document.getElementById('macro-wave');
const context = canvas.getContext('2d');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let frame;
let width;
let height;

function drawWave(time) {
  if (!context || !width || !height) return;
  context.clearRect(0, 0, width, height);
  const phase = time / 1800;
  for (let row = 0; row < 20; row++) {
    const depth = row / 19;
    context.beginPath();
    for (let column = 0; column <= 60; column++) {
      const x = column / 60 * 2 - 1;
      const wave = Math.sin(6 * x - phase) + Math.cos(9 * depth + phase);
      const screenX = width * (0.65 + x * (0.32 + depth * 0.30));
      const screenY = height * (0.29 + depth * 0.56 + wave * 0.065 * (depth + 0.5));
      if (column === 0) context.moveTo(screenX, screenY);
      else context.lineTo(screenX, screenY);
    }
    context.strokeStyle = 'hsla(' + (185 + depth * 65) + ', 95%, 66%, ' + (0.23 + depth * 0.35) + ')';
    context.stroke();
  }
}

function animate(time) {
  drawWave(time);
  frame = requestAnimationFrame(animate);
}

function adjustWave() {
  cancelAnimationFrame(frame);
  if (!context) return;
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio || 1, 2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  context.setTransform(scale, 0, 0, scale, 0, 0);
  drawWave(0);
  if (!reducedMotion.matches && !document.hidden) frame = requestAnimationFrame(animate);
}

addEventListener('resize', adjustWave);
document.addEventListener('visibilitychange', adjustWave);
reducedMotion.addEventListener('change', adjustWave);
adjustWave();
