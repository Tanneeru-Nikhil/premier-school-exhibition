/**
 * Exhibition Highlights Slider
 * Prev/Next buttons, auto-play, pause on hover/focus
 * Keyboard accessible: arrow keys within region
 * ARIA: role=region, aria-roledescription=carousel
 */

'use strict';

(function initExhibitionSlider() {
  const slider = document.querySelector('.exhibition__slider-wrapper');
  if (!slider) return;

  const track = slider.querySelector('.exhibition__slider-track');
  const prevBtn = document.querySelector('.exhibition__nav-btn--prev');
  const nextBtn = document.querySelector('.exhibition__nav-btn--next');
  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.exhibit-card'));
  const cardCount = cards.length;
  let current = 0;
  let autoPlayTimer = null;
  const AUTO_PLAY_DELAY = 4500;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // How many cards visible at once
  function getVisible() {
    const w = window.innerWidth;
    if (w >= 1280) return 4;
    if (w >= 1024) return 3;
    if (w >= 640) return 2;
    return 1;
  }

  function getMaxIndex() {
    return Math.max(0, cardCount - getVisible());
  }

  function getCardWidth() {
    if (!cards[0]) return 0;
    const gap = parseInt(getComputedStyle(track).gap || '20');
    return cards[0].offsetWidth + gap;
  }

  function goTo(index) {
    const max = getMaxIndex();
    current = Math.max(0, Math.min(index, max));
    track.style.transform = `translateX(-${current * getCardWidth()}px)`;

    // Update button states
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current >= max;

    // ARIA
    cards.forEach((card, i) => {
      const visible = i >= current && i < current + getVisible();
      card.setAttribute('aria-hidden', !visible ? 'true' : 'false');
    });
  }

  function goNext() { goTo(current + 1); }
  function goPrev() { goTo(current - 1); }

  // Buttons
  if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoPlay(); goNext() && restartAutoPlay(); goPrev(); restartAutoPlay(); });
  if (prevBtn) prevBtn.addEventListener('click', goPrev);
  if (nextBtn) nextBtn.addEventListener('click', goNext);

  // Auto-play
  function startAutoPlay() {
    if (prefersReduced) return;
    autoPlayTimer = setInterval(() => {
      if (current >= getMaxIndex()) goTo(0);
      else goNext();
    }, AUTO_PLAY_DELAY);
  }

  function stopAutoPlay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = null;
  }

  function restartAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  // Pause on hover
  slider.addEventListener('mouseenter', stopAutoPlay);
  slider.addEventListener('mouseleave', startAutoPlay);

  // Pause on focus
  slider.addEventListener('focusin', stopAutoPlay);
  slider.addEventListener('focusout', startAutoPlay);

  // Keyboard navigation
  const region = slider.closest('[role="region"]') || slider.parentElement;
  if (region) {
    region.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); stopAutoPlay(); goPrev(); restartAutoPlay(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); stopAutoPlay(); goNext(); restartAutoPlay(); }
    });
  }

  // Touch swipe
  let touchStartX = 0;
  slider.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    stopAutoPlay();
  }, { passive: true });
  slider.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? goNext() : goPrev();
    restartAutoPlay();
  });

  // Resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => goTo(current), 150);
  }, { passive: true });

  // ARIA setup
  slider.setAttribute('role', 'region');
  slider.setAttribute('aria-label', 'Exhibition highlights');
  slider.setAttribute('aria-roledescription', 'carousel');
  cards.forEach((card, i) => {
    card.setAttribute('role', 'group');
    card.setAttribute('aria-roledescription', 'slide');
    card.setAttribute('aria-label', `Slide ${i + 1} of ${cardCount}`);
  });

  // Init
  goTo(0);
  if (!prefersReduced) startAutoPlay();
})();
