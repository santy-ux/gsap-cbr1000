/**
 * Animations Module — Scroll Animations & Effects
 */

export function initAnimations() {
  // Add anim-target class to children for staggering
  document.querySelectorAll('.section-anim').forEach(section => {
    const directChildren = section.querySelectorAll(
      '.section-header, .filosofia-img-wrap, .filosofia-text, .stat-item, .tech-card, .perf-card, .testimonio-card, .color-img-wrap, .color-options, .specs-table-wrap, .specs-cta, .contacto-header, .contacto-form, .gallery-slider'
    );
    directChildren.forEach(child => {
      child.classList.add('anim-target');
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Trigger red-line animation
        const redLine = entry.target.querySelector('.red-line');
        if (redLine) redLine.style.transform = 'scaleX(1)';

        // Trigger perf bars
        entry.target.querySelectorAll('.perf-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  document.querySelectorAll('.anim-target').forEach(el => observer.observe(el));
}

/**
 * Stats Counter Animation
 */
export function initStatsCounter() {
  const statItems = document.querySelectorAll('.stat-item');
  const statsSection = document.getElementById('stats');

  if (!statItems.length || !statsSection) return;

  let statsTriggered = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsTriggered) {
        statsTriggered = true;
        animateCounters();
      }
    });
  }, { threshold: 0.5 });

  statsObserver.observe(statsSection);

  function animateCounters() {
    statItems.forEach((item, index) => {
      const target = parseInt(item.dataset.target);
      const numEl = item.querySelector('.stat-num');
      const duration = 1500;
      const delay = index * 150;

      setTimeout(() => {
        const start = performance.now();
        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const ease = 1 - Math.pow(1 - progress, 3);
          numEl.textContent = Math.floor(ease * target).toLocaleString();
          if (progress < 1) requestAnimationFrame(update);
          else numEl.textContent = target.toLocaleString();
        }
        requestAnimationFrame(update);
      }, delay);
    });
  }
}

/**
 * Performance Bars Animation
 */
export function initPerfBars() {
  const perfBarsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.perf-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
        perfBarsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.perf-card').forEach(card => perfBarsObserver.observe(card));
}

/**
 * Red Line Animation
 */
export function initRedLineAnimation() {
  document.querySelectorAll('.red-line').forEach(line => {
    const lineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.transform = 'scaleX(1)';
          lineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    lineObserver.observe(line);
  });
}

/**
 * Hero Parallax Effect (Disabled since heroVideo handles it)
 */
export function initHeroParallax() {
  // Handled by heroVideo.js now
}

/**
 * Section Scroll Indicator
 */
export function initSectionIndicator() {
  const siLabel = document.getElementById('si-label');
  const sections = document.querySelectorAll('section, footer');
  const sectionNums = ['01','02','03','04','05','06','07','08','09','10','11','12'];

  if (!siLabel) return;

  function updateSectionIndicator() {
    let currentIdx = 0;
    sections.forEach((sec, i) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.5) {
        currentIdx = i;
      }
    });
    siLabel.textContent = sectionNums[currentIdx] || sectionNums[sectionNums.length - 1];
  }

  window.addEventListener('scroll', updateSectionIndicator, { passive: true });
}