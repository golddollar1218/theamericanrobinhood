/* The American Robinhood — $ROBINTRUMP */

(function () {
  'use strict';

  // ── Particles ──
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    for (let i = 0; i < 40; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (8 + Math.random() * 12) + 's';
      p.style.animationDelay = Math.random() * 10 + 's';
      p.style.width = p.style.height = (2 + Math.random() * 3) + 'px';
      particlesContainer.appendChild(p);
    }
  }

  // ── Nav scroll effect ──
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  // ── Mobile menu toggle ──
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // ── Scroll reveal ──
  const revealEls = document.querySelectorAll(
    '.section-header, .about-grid, .token-card, .step, .timeline-item, .social-card, .token-chart'
  );
  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach(el => observer.observe(el));

  // ── Copy contract address ──
  const contractEl = document.getElementById('contractAddress');
  if (contractEl) {
    contractEl.addEventListener('click', () => {
      const text = contractEl.textContent.trim();
      if (text && text !== 'Coming Soon') {
        navigator.clipboard.writeText(text).then(() => {
          const orig = contractEl.textContent;
          contractEl.textContent = 'Copied!';
          setTimeout(() => { contractEl.textContent = orig; }, 2000);
        });
      }
    });
    contractEl.title = 'Click to copy';
  }

  // ── Smooth parallax on hero ──
  const heroBanner = document.querySelector('.hero-banner');
  if (heroBanner) {
    window.addEventListener('scroll', () => {
      const scroll = window.scrollY;
      if (scroll < window.innerHeight) {
        heroBanner.style.transform = `scale(1.05) translateY(${scroll * 0.3}px)`;
      }
    });
  }
})();
