/**
 * Loader Module — Loading Screen Handler
 */

export function initLoader() {
  const loader = document.getElementById('loader');

  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('fade-out');
      document.body.classList.remove('loading');
      setTimeout(() => loader.remove(), 700);
    }, 1600);
  });

  document.body.classList.add('loading');
}