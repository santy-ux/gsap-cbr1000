/**
 * Utils Module — Helper Functions
 */

/**
 * Smooth Anchor Scroll
 */
export function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 68; // navbar height
        const targetY = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });
}

/**
 * Back to Top Button
 */
export function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');

  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/**
 * Console Signature
 */
export function initConsoleSignature() {
  console.log('%c CBR 1000RR FIREBLADE ', 'background:#CC0000; color:#fff; font-size:18px; font-weight:bold; padding:8px 16px;');
  console.log('%c 214 HP. Sin concesiones. ', 'color:#CC0000; font-size:12px;');
}