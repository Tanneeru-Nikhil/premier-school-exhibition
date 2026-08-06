/**
 * Choose School — Mobile Touch Swipe Slider
 * Desktop: CSS grid (no JS needed)
 * Mobile: touch swipe + pagination dots
 * Keyboard: left/right arrow key navigation
 */

'use strict';

(function initChooseSlider() {
  const container = document.querySelector('.choose-school__slider-container');
  if (!container) return;

  const track = container.querySelector('.choose-school__slider-track');
  const dotsContainer = container.querySelector('.choose-school__pagination');
  if (!track || !dotsContainer) return;

  const cards = Array.from(track.querySelectorAll('.school-card'));
  let current = 0;
  let startX = 0;
  let isDragging = false;
  let startTranslate = 0;

  // Create dots
  dotsContainer.innerHTML = '';
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'choose-school__dot' + (i === 0 ? ' choose-school__dot--active' : '');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.setAttribute('type', 'button');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function goTo(index) {
    current = Math.max(0, Math.min(index, cards.length - 1));
    const cardWidth = cards[0].offsetWidth + parseInt(getComputedStyle(track).gap || '16');
    track.style.transform = `translateX(-${current * cardWidth}px)`;

    dotsContainer.querySelectorAll('.choose-school__dot').forEach((dot, i) => {
      dot.classList.toggle('choose-school__dot--active', i === current);
    });

    // Update ARIA
    cards.forEach((card, i) => {
      card.setAttribute('aria-hidden', i !== current ? 'true' : 'false');
    });
  }

  function goNext() { goTo(current + 1); }
  function goPrev() { goTo(current - 1); }

  // Touch events
  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
  }, { passive: true });

  track.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    if (!isDragging) return;
    isDragging = false;
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goNext() : goPrev();
    }
  });

  // Mouse drag
  track.addEventListener('mousedown', (e) => {
    startX = e.clientX;
    isDragging = true;
    track.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
  });

  window.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    track.style.cursor = '';
    const diff = startX - e.clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goNext() : goPrev();
    }
  });

  // Keyboard navigation
  container.setAttribute('role', 'region');
  container.setAttribute('aria-label', 'Choose a school category');
  track.setAttribute('aria-live', 'polite');

  container.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
  });

  // Re-position on resize
  window.addEventListener('resize', () => {
    goTo(current);
  }, { passive: true });

  // Initial state
  goTo(0);
})();
