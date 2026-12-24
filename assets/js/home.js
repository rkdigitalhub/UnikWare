/* UnikWare – homepage interactions */
(function () {
  'use strict';

  var splash = document.getElementById('splashScreen');
  var splashSeen = false;
  try {
    splashSeen = !!sessionStorage.getItem('uw-splash-seen');
  } catch (e) {}
  if (splash && !splashSeen) {
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      splash.classList.add('hide');
      document.body.style.overflow = '';
      try {
        sessionStorage.setItem('uw-splash-seen', '1');
      } catch (e) {}
    }, 3000);
  } else if (splash) {
    splash.classList.add('hide');
  }

  var svcCenter = document.getElementById('svcCenter');
  document.querySelectorAll('.svc-seg').forEach(function (seg) {
    seg.addEventListener('mouseenter', function () {
      var idx = seg.getAttribute('data-seg');
      var title = seg.getAttribute('data-title');
      var icon = seg.getAttribute('data-icon');
      var color = seg.getAttribute('data-color');
      if (svcCenter) {
        svcCenter.querySelector('.svc-center-icon').className = 'svc-center-icon fa-solid ' + icon;
        svcCenter.querySelector('.svc-center-title').textContent = title;
        svcCenter.style.setProperty('--hl-color', color);
        svcCenter.classList.add('active');
      }
      document.querySelectorAll('.svc-label[data-seg="' + idx + '"]').forEach(function (l) {
        l.style.setProperty('--hl-color', color);
        l.classList.add('highlight');
      });
    });
    seg.addEventListener('mouseleave', function () {
      if (svcCenter) svcCenter.classList.remove('active');
      document.querySelectorAll('.svc-label').forEach(function (l) {
        l.classList.remove('highlight');
      });
    });
  });

  var sections = document.querySelectorAll('section[id]');
  var links = document.querySelectorAll('.nav-links a[href^="#"]');
  if (sections.length && links.length) {
    var setActive = function () {
      var current = '';
      sections.forEach(function (section) {
        if (window.scrollY >= section.offsetTop - 100) {
          current = section.getAttribute('id');
        }
      });
      links.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
      });
    };
    window.addEventListener('scroll', setActive, { passive: true });
    setActive();
  }

  var animatedEls = document.querySelectorAll('[data-animate]');
  if (animatedEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = parseInt(el.dataset.delay || '0', 10);
          setTimeout(function () {
            el.classList.add('visible');
          }, delay);
          observer.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    animatedEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  function animateCounter(el, end, suffix, duration) {
    suffix = suffix || '';
    duration = duration || 1600;
    var start = 0;
    var step = end / (duration / 16);
    function tick() {
      start += step;
      if (start < end) {
        el.textContent = Math.floor(start).toLocaleString() + suffix;
        requestAnimationFrame(tick);
      } else {
        el.textContent = end.toLocaleString() + suffix;
      }
    }
    requestAnimationFrame(tick);
  }

  document.querySelectorAll('.stat-num[data-count]').forEach(function (el) {
    var end = parseInt(el.dataset.count, 10);
    var suffix = el.dataset.suffix || '';
    var obs = new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting) {
          animateCounter(el, end, suffix);
          obs.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
  });
})();
