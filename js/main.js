/**
 * PSE Landing Page — Main JS
 * Initialises all interactive modules + shared utilities
 */

'use strict';

// === Navbar Scroll Shadow ===
(function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScroll = 0;
  const threshold = 20;

  function onScroll() {
    const current = window.scrollY;
    if (current > threshold) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
    lastScroll = current;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run on load
})();

// === Smooth Scroll for anchor links ===
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navbarH = parseInt(
          getComputedStyle(document.documentElement).getPropertyValue('--navbar-height') || '72'
        );
        const top = target.getBoundingClientRect().top + window.scrollY - navbarH - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();

// === Counter Animation for Stats ===
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        observer.unobserve(el);

        if (prefersReduced) {
          el.textContent = el.getAttribute('data-count-target');
          return;
        }

        const target = parseFloat(el.getAttribute('data-count-target'));
        const suffix = el.getAttribute('data-count-suffix') || '';
        const prefix = el.getAttribute('data-count-prefix') || '';
        const duration = 1800;
        const start = performance.now();
        const isDecimal = el.getAttribute('data-count-decimal') === 'true';

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out quad
          const eased = 1 - (1 - progress) * (1 - progress);
          const current = eased * target;
          el.textContent = prefix + (isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString()) + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

// === Form Validation ===
(function initEnquiryForm() {
  const form = document.querySelector('#enquiry-form');
  if (!form) return;

  const fields = {
    'parent-name': {
      validate: val => val.trim().length >= 2,
      msg: 'Please enter your full name (at least 2 characters).'
    },
    'phone': {
      validate: val => /^[+]?[\d\s\-()]{10,15}$/.test(val.trim()),
      msg: 'Please enter a valid phone number (10–15 digits).'
    },
    'grade': {
      validate: val => val.trim() !== '',
      msg: 'Please select or enter the grade of interest.'
    }
  };

  function setError(id, msg) {
    const input = document.getElementById(id);
    const errorEl = document.getElementById(id + '-error');
    if (input) input.classList.add('error');
    if (errorEl) {
      errorEl.textContent = msg;
      errorEl.classList.add('visible');
    }
  }

  function clearError(id) {
    const input = document.getElementById(id);
    const errorEl = document.getElementById(id + '-error');
    if (input) input.classList.remove('error');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
  }

  // Live validation on blur
  Object.keys(fields).forEach(id => {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener('blur', () => {
      const { validate, msg } = fields[id];
      if (!validate(input.value)) {
        setError(id, msg);
      } else {
        clearError(id);
      }
    });
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        const { validate } = fields[id];
        if (validate(input.value)) clearError(id);
      }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    Object.keys(fields).forEach(id => {
      const input = document.getElementById(id);
      if (!input) return;
      const { validate, msg } = fields[id];
      if (!validate(input.value)) {
        setError(id, msg);
        valid = false;
      } else {
        clearError(id);
      }
    });

    if (valid) {
      const btn = form.querySelector('.hero__form-submit-text');
      const originalText = btn ? btn.textContent : '';
      if (btn) {
        btn.textContent = 'Submitting…';
        btn.style.opacity = '0.7';
      }
      setTimeout(() => {
        if (btn) {
          btn.textContent = '✓ Enquiry Sent!';
          btn.style.opacity = '1';
          btn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
        }
        form.reset();
        setTimeout(() => {
          if (btn) {
            btn.textContent = originalText;
            btn.style.background = '';
          }
        }, 3000);
      }, 1000);
    }
  });
})();

// === Lazy Load Images ===
(function initLazyLoad() {
  if ('loading' in HTMLImageElement.prototype) return; // native lazy load
  const images = document.querySelectorAll('img[loading="lazy"]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) img.src = img.dataset.src;
        observer.unobserve(img);
      }
    });
  });
  images.forEach(img => observer.observe(img));
})();

// === Register Now button — scroll to form ===
(function initRegisterBtn() {
  const btns = document.querySelectorAll('[data-action="register"]');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const form = document.querySelector('#enquiry-form');
      if (form) {
        const top = form.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top, behavior: 'smooth' });
        const firstInput = form.querySelector('input, select');
        if (firstInput) {
          setTimeout(() => firstInput.focus(), 600);
        }
      }
    });
  });
})();
