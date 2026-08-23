/**
 * Hero Video Sequence Module
 */

export function initHeroVideo() {
  const container = document.getElementById('hero-sequence-container');
  const canvas = document.getElementById('heroVideoCanvas');
  const heroContent = document.querySelector('.hero-content');
  const scrollIndicator = document.querySelector('.scroll-indicator');
  
  if (!container || !canvas) return;

  const ctx = canvas.getContext('2d');
  
  const frameCount = 200;
  const currentFrame = index => (
    `moto/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`
  );
  
  const images = [];
  let currentIndex = -1;
  let canvasRect = canvas.getBoundingClientRect();
  
  function resize() {
    canvasRect = canvas.getBoundingClientRect();
    // Using physical pixels for sharper rendering
    const dpr = window.devicePixelRatio || 1;
    // We don't scale canvas.width/height by dpr for video frames to save performance, 
    // unless it's blurry. Let's stick to CSS pixels for now to ensure 60fps on huge screens.
    canvas.width = canvasRect.width;
    canvas.height = canvasRect.height;
    if (currentIndex >= 0) {
      render(currentIndex);
    } else {
      render(0);
    }
  }
  
  window.addEventListener('resize', resize, { passive: true });
  
  // Preload frames
  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    img.onload = () => {
      // Render first frame as soon as it's loaded 
      if (i === 0 && currentIndex === -1) {
        currentIndex = 0;
        resize();
      }
    };
    images.push(img);
  }
  
  function render(index) {
    if (!images[index] || !images[index].complete || canvas.width === 0) return;
    
    const img = images[index];
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    
    let drawWidth, drawHeight, offsetX, offsetY;
    
    if (canvasRatio > imgRatio) {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      drawHeight = canvas.height;
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = 0;
    }
    
    ctx.fillStyle = '#050505'; // dark background
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }
  
  // Scroll animation
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const containerTop = container.offsetTop;
    const scrollDistance = container.offsetHeight - window.innerHeight;
    
    let progress = (scrollTop - containerTop) / scrollDistance;
    if (progress < 0) progress = 0;
    if (progress > 1) progress = 1;
    
    const frameIndex = Math.floor(progress * (frameCount - 1));
    
    if (frameIndex !== currentIndex && frameIndex >= 0) {
      currentIndex = frameIndex;
      requestAnimationFrame(() => render(currentIndex));
    }

    // Fade out hero content slightly to focus on video
    if (heroContent) {
      if (progress > 0.05 && progress < 0.95) {
        // Fade out starting from 5% to 15%
        const opacity = Math.max(0, 1 - (progress - 0.05) * 10);
        heroContent.style.opacity = opacity;
        heroContent.style.transform = `translateY(${progress * 150}px)`; 
        if (scrollIndicator) scrollIndicator.style.opacity = opacity;
      } else if (progress <= 0.05) {
        heroContent.style.opacity = 1;
        heroContent.style.transform = `translateY(0)`;
        if (scrollIndicator) scrollIndicator.style.opacity = 1;
      } else {
         heroContent.style.opacity = 0;
         if (scrollIndicator) scrollIndicator.style.opacity = 0;
      }
    }
  }, { passive: true });
}
