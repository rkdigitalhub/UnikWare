/* UnikWare – shared UI (theme, navbar, dropdown, mobile nav, reveal animations) */
(function () {
  'use strict';

  var STORAGE = 'uw-theme';
  var IMG_LIGHT = '/assets/images/header.webp';
  var IMG_DARK = '/assets/images/header_dark.webp';

  /* ── Theme ── */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var icon = document.getElementById('themeIcon');
    if (icon) {
      icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
    var heroImg = document.getElementById('heroImg');
    if (heroImg) {
      heroImg.src = theme === 'dark' ? IMG_DARK : IMG_LIGHT;
    }
  }

  // Sync icon and hero image with the theme set by theme-init.js
  var initial = document.documentElement.getAttribute('data-theme');
  if (initial) applyTheme(initial);

  var toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(STORAGE, next);
    });
  }

  /* ── Navbar scroll state ── */
  var navbar = document.getElementById('navbar');
  if (navbar) {
    var onScroll = function () {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Products dropdown ── */
  var navItem = document.querySelector('.nav-item.has-sub');
  var subToggle = navItem ? navItem.querySelector('.sub-toggle') : null;
  if (navItem && subToggle) {
    subToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = navItem.classList.toggle('open');
      subToggle.setAttribute('aria-expanded', isOpen);
    });
    document.addEventListener('click', function (e) {
      if (!navItem.contains(e.target)) {
        navItem.classList.remove('open');
        subToggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        navItem.classList.remove('open');
        subToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── Mobile hamburger ── */
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      var isOpen = hamburger.classList.toggle('open');
      navLinks.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── Smooth scroll for in-page anchors ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ── Scroll-reveal animations ── */
  var animatedEls = document.querySelectorAll('[data-animate]');
  if (animatedEls.length) {
    if (!('IntersectionObserver' in window)) {
      animatedEls.forEach(function (el) { el.classList.add('visible'); });
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            var delay = parseInt(el.dataset.delay || '0', 10);
            setTimeout(function () { el.classList.add('visible'); }, delay);
            observer.unobserve(el);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      animatedEls.forEach(function (el) { observer.observe(el); });
    }
  }
})();
