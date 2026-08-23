/**
 * Honda CBR 1000RR Fireblade — Main JavaScript Entry
 * Dark Racing Luxury — Interactive Experience
 *
 * Modular Architecture:
 * - modules/loader.js      → Loading screen
 * - modules/cursor.js     → Custom cursor
 * - modules/navbar.js     → Navigation behavior
 * - modules/animations.js → Scroll animations & effects
 * - modules/gallery.js    → Image slider
 * - modules/forms.js      → Form handlers & color selector
 * - modules/canvas.js     → Hero spark particles
 * - modules/utils.js      → Helper functions
 */

'use strict';

// Import modules
import { initLoader } from './modules/loader.js';
import { initCursor } from './modules/cursor.js';
import { initNavbar, initActiveNavLinks } from './modules/navbar.js';
import { initAnimations, initStatsCounter, initPerfBars, initRedLineAnimation, initHeroParallax, initSectionIndicator } from './modules/animations.js';
import { initGallery } from './modules/gallery.js';
import { initForm, initColorSelector, initHotspots } from './modules/forms.js';
import { initSparkCanvas } from './modules/canvas.js';
import { initHeroVideo } from './modules/heroVideo.js';
import { initSmoothScroll, initBackToTop, initConsoleSignature } from './modules/utils.js';

/**
 * Initialize all modules on DOM ready
 */
document.addEventListener('DOMContentLoaded', () => {
  // Core functionality
  initLoader();
  initCursor();
  initNavbar();
  initActiveNavLinks();

  // Animations
  initAnimations();
  initStatsCounter();
  initPerfBars();
  initRedLineAnimation();
  initHeroParallax();
  initSectionIndicator();

  // Interactive components
  initGallery();
  initForm();
  initColorSelector();
  initHotspots();
  initSparkCanvas();
  initHeroVideo();

  // Utilities
  initSmoothScroll();
  initBackToTop();
  initConsoleSignature();
});