/**
 * Form Module — Contact Form Handler
 */

export function initForm() {
  const form = document.getElementById('contactoForm');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('[type="submit"]');
    const originalText = btn.textContent;

    // Simple validation
    const fields = form.querySelectorAll('[required]');
    let valid = true;

    fields.forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderBottomColor = '#FF2200';
        field.addEventListener('input', () => {
          field.style.borderBottomColor = '';
        }, { once: true });
      }
    });

    if (!valid) return;

    // Simulate success
    btn.textContent = '✓ SOLICITUD ENVIADA';
    btn.style.background = '#1a6e1a';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 4000);
  });
}

/**
 * Color Selector
 */
export function initColorSelector() {
  const swatches = document.querySelectorAll('.swatch');
  const colorOverlay = document.getElementById('colorOverlay');
  const colorDesc = document.getElementById('colorDesc');

  if (!swatches.length) return;

  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      swatches.forEach(s => {
        s.classList.remove('active');
        s.setAttribute('aria-pressed', 'false');
      });
      swatch.classList.add('active');
      swatch.setAttribute('aria-pressed', 'true');

      if (colorOverlay) {
        colorOverlay.style.background = swatch.dataset.overlay || 'transparent';
      }

      if (colorDesc) {
        colorDesc.style.opacity = '0';
        setTimeout(() => {
          colorDesc.textContent = swatch.dataset.desc || '';
          colorDesc.style.opacity = '1';
        }, 200);
      }
    });
  });
}

/**
 * Hotspot Accessibility
 */
export function initHotspots() {
  document.querySelectorAll('.hotspot').forEach(hotspot => {
    hotspot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const tip = hotspot.querySelector('.hotspot-tip');
        if (tip) {
          const isVisible = tip.style.visibility === 'visible';
          tip.style.opacity = isVisible ? '0' : '1';
          tip.style.visibility = isVisible ? 'hidden' : 'visible';
          tip.style.transform = isVisible
            ? 'translateX(-50%) translateY(10px)'
            : 'translateX(-50%) translateY(0)';
        }
      }
    });
  });
}