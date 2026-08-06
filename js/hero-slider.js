/**
 * Hero Image Grid — Dual-axis vertical scroll
 * Three columns animate: up, down, up-slow
 * Pause on hover (already via CSS), JS handles pause-on-focus
 */

'use strict';

(function initHeroImageScroll() {
  const tracks = document.querySelectorAll('.hero__image-track');
  if (!tracks.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    tracks.forEach(track => {
      track.style.animation = 'none';
    });
    return;
  }

  // Pause on focus within track (keyboard accessibility)
  tracks.forEach(track => {
    track.addEventListener('focusin', () => {
      track.style.animationPlayState = 'paused';
    });
    track.addEventListener('focusout', () => {
      track.style.animationPlayState = 'running';
    });
  });

  // Clone children for seamless infinite loop (CSS handles transform, JS ensures DOM duplication)
  tracks.forEach(track => {
    const children = Array.from(track.children);
    children.forEach(child => {
      const clone = child.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
  });
})();
