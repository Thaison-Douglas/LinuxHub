// Mantém a ilustração local caso a imagem externa não esteja acessível.
function loadScreenshot(img) {
  const remote = new Image();
  remote.onload = () => {
    img.src = remote.src;
    img.alt = img.dataset.alt;
    img.closest('figure').querySelector('.shot-status').textContent = img.dataset.alt.replace('Captura de tela: ', '');
  };
  remote.src = img.dataset.remote;
}
const shots = document.querySelectorAll('img[data-remote]');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { loadScreenshot(entry.target); observer.unobserve(entry.target); }
  }), { rootMargin: '200px' });
  shots.forEach(img => observer.observe(img));
} else { shots.forEach(loadScreenshot); }
// Copia apenas o texto do comando. Nada é executado.
document.querySelectorAll('.copy-btn').forEach(button => button.addEventListener('click', async () => {
  const value = button.dataset.copy;
  const status = document.querySelector('#copy-status');
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(value); }
    else {
      const field = document.createElement('textarea'); field.value = value; field.style.position='fixed'; field.style.opacity='0'; document.body.appendChild(field); field.select();
      const success = document.execCommand('copy'); field.remove(); if (!success) throw Error('Falha na cópia');
    }
    button.textContent = 'Copiado!'; status.textContent = 'Comando copiado: ' + value;
    setTimeout(() => button.textContent = 'Copiar', 1800);
  } catch { status.textContent = 'Não foi possível copiar automaticamente. Selecione o comando e copie manualmente.'; }
}));
