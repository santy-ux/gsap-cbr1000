/**
 * Cursor Module — Custom Cursor
 */

export function initCursor() {
  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursor-trail');

  if (!cursor || !trail) return;

  let trailX = 0, trailY = 0;
  let raf;

  document.addEventListener('mousemove', (e) => {
    const { clientX: x, clientY: y } = e;
    cursor.style.left = x + 'px';
    cursor.style.top = y + 'px';

    if (!raf) {
      raf = requestAnimationFrame(function animate() {
        trailX += (x - trailX) * 0.15;
        trailY += (y - trailY) * 0.15;
        trail.style.left = trailX + 'px';
        trail.style.top = trailY + 'px';
        raf = requestAnimationFrame(animate);
      });
    }
  });

  document.querySelectorAll('a, button, .swatch, .hotspot, .gallery-btn').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
  });
}