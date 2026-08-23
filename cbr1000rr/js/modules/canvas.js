/**
 * Canvas Module — Hero Spark Particles
 */

export function initSparkCanvas() {
  const canvas = document.getElementById('sparkCanvas');

  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const sparks = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  function createSpark() {
    const side = Math.random() > 0.5 ? 'left' : 'right';
    return {
      x: side === 'left' ? Math.random() * 200 : window.innerWidth - Math.random() * 200,
      y: window.innerHeight * (0.6 + Math.random() * 0.4),
      vx: (Math.random() - 0.5) * 3,
      vy: -(Math.random() * 4 + 2),
      life: 1,
      decay: Math.random() * 0.02 + 0.01,
      size: Math.random() * 2.5 + 0.5,
      hue: Math.random() > 0.5 ? 0 : 15
    };
  }

  function drawSparks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.35) sparks.push(createSpark());

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.decay;
      s.vy *= 0.98;
      s.vx *= 0.99;

      if (s.life <= 0) { sparks.splice(i, 1); continue; }

      ctx.save();
      ctx.globalAlpha = s.life;
      ctx.fillStyle = `hsl(${s.hue}, 100%, 55%)`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `hsl(${s.hue}, 100%, 50%)`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(drawSparks);
  }

  drawSparks();
}