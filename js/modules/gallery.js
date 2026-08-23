/**
 * Gallery Module — Image Slider
 */

export function initGallery() {
  const galleryTrack = document.getElementById('galleryTrack');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');
  const galleryDots = document.getElementById('galleryDots');
  const galleryCounter = document.getElementById('galleryCounter');

  if (!galleryTrack) return;

  const slides = galleryTrack.querySelectorAll('.gallery-slide');
  const total = slides.length;
  let current = 0;
  let autoInterval;
  let isDragging = false;
  let startX = 0;

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Ir a slide ${i + 1}`);
    dot.setAttribute('role', 'tab');
    dot.addEventListener('click', () => goTo(i));
    galleryDots.appendChild(dot);
  });

  function goTo(idx) {
    current = (idx + total) % total;
    const pct = current * 100;
    galleryTrack.style.transform = `translateX(-${pct}%)`;

    // Update dots
    galleryDots.querySelectorAll('.gallery-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
      d.setAttribute('aria-selected', i === current);
    });

    // Update counter
    const pad = n => String(n).padStart(2, '0');
    galleryCounter.textContent = `${pad(current + 1)} / ${pad(total)}`;
  }

  galleryPrev.addEventListener('click', () => { resetAuto(); goTo(current - 1); });
  galleryNext.addEventListener('click', () => { resetAuto(); goTo(current + 1); });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    const slider = document.getElementById('gallerySlider');
    const rect = slider.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (!inView) return;
    if (e.key === 'ArrowLeft') goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
  });

  // Touch/swipe support
  galleryTrack.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    isDragging = true;
  }, { passive: true });

  galleryTrack.addEventListener('touchend', e => {
    if (!isDragging) return;
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      resetAuto();
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
    }
    isDragging = false;
  }, { passive: true });

  // Auto-advance
  function startAuto() {
    autoInterval = setInterval(() => goTo(current + 1), 5000);
  }

  function resetAuto() {
    clearInterval(autoInterval);
    startAuto();
  }

  goTo(0);
  startAuto();
}