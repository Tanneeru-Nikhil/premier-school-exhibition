/**
 * Schools Marquee — Pause on hover/focus
 * Row 1: left scroll, Row 2: right scroll
 * Accessibility: pause on hover and keyboard focus
 */

'use strict';

(function initSchoolsMarquee() {
  const rows = document.querySelectorAll('.schools__marquee-row');
  if (!rows.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  rows.forEach(row => {
    const track = row.querySelector('.schools__marquee-track');
    if (!track) return;

    // Duplicate cards for seamless loop
    const cards = Array.from(track.children);
    cards.forEach(card => {
      const clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });

    if (prefersReduced) {
      track.style.animation = 'none';
      return;
    }

    // Pause on hover (row level)
    row.addEventListener('mouseenter', () => {
      track.style.animationPlayState = 'paused';
    });
    row.addEventListener('mouseleave', () => {
      track.style.animationPlayState = 'running';
    });

    // Pause on focus (accessibility)
    row.addEventListener('focusin', () => {
      track.style.animationPlayState = 'paused';
    });
    row.addEventListener('focusout', () => {
      track.style.animationPlayState = 'running';
    });
  });

  // ARIA: announce marquee region
  rows.forEach((row, i) => {
    row.setAttribute('role', 'region');
    row.setAttribute('aria-label', `Participating schools carousel row ${i + 1}`);
  });
})();
