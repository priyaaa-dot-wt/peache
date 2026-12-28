/* PEACHE reel-style animations: swipe showcase + premium scroll reveals.
   Vanilla JS, no dependencies. Reduced-motion safe. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Swipe showcase (background transforms per bag) ---------- */
  var showcase = document.getElementById('bag-showcase');
  if (showcase) {
    var slides = Array.prototype.slice.call(showcase.querySelectorAll('.bag-slide'));
    var dots = Array.prototype.slice.call(showcase.querySelectorAll('.showcase-dot'));
    var counter = showcase.querySelector('.showcase-counter');
    var progress = showcase.querySelector('.showcase-progress span');
    var stage = showcase.querySelector('.showcase-stage');
    var index = 0, timer = null, resumeTimer = null, inView = false, hovering = false;
    var AUTO_MS = 4500;

    function pad(n) { return (n < 10 ? '0' : '') + n; }

    function go(next, dir) {
      index = (next + slides.length) % slides.length;
      showcase.setAttribute('data-dir', dir || 'next');
      showcase.setAttribute('data-theme', slides[index].getAttribute('data-theme'));
      slides.forEach(function (slide, i) {
        var active = i === index;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
        Array.prototype.forEach.call(slide.querySelectorAll('a'), function (link) {
          link.tabIndex = active ? 0 : -1;
        });
      });
      dots.forEach(function (dot, i) {
        dot.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
      if (counter) counter.textContent = pad(index + 1) + ' / ' + pad(slides.length);
      restartProgress();
    }

    function restartProgress() {
      if (!progress) return;
      progress.style.transition = 'none';
      progress.style.width = '0';
      if (reduced || !timer) return;
      void progress.offsetWidth;
      progress.style.transition = 'width ' + AUTO_MS + 'ms linear';
      progress.style.width = '100%';
    }

    function stopAuto() {
      if (timer) { clearInterval(timer); timer = null; }
      if (progress) { progress.style.transition = 'none'; progress.style.width = '0'; }
    }
    function startAuto() {
      if (reduced || timer || !inView || hovering || document.hidden) return;
      timer = setInterval(function () { go(index + 1, 'next'); }, AUTO_MS);
      restartProgress();
    }
    function pauseThenResume() {
      stopAuto();
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(startAuto, 8000);
    }

    var prevBtn = showcase.querySelector('.showcase-prev');
    var nextBtn = showcase.querySelector('.showcase-next');
    if (prevBtn) prevBtn.addEventListener('click', function () { go(index - 1, 'prev'); pauseThenResume(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { go(index + 1, 'next'); pauseThenResume(); });
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { go(i, i > index ? 'next' : 'prev'); pauseThenResume(); });
    });

    showcase.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1, 'next'); pauseThenResume(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1, 'prev'); pauseThenResume(); }
    });
    showcase.addEventListener('mouseenter', function () { hovering = true; stopAuto(); });
    showcase.addEventListener('mouseleave', function () { hovering = false; startAuto(); });
    showcase.addEventListener('focusin', function () { hovering = true; stopAuto(); });
    showcase.addEventListener('focusout', function () { hovering = false; startAuto(); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopAuto(); else startAuto();
    });

    /* Swipe / drag (touch + mouse), vertical scroll still works via touch-action:pan-y */
    var startX = null, startY = null, swiped = false;
    stage.addEventListener('pointerdown', function (e) {
      startX = e.clientX; startY = e.clientY; swiped = false;
    });
    stage.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      startX = null;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        swiped = true;
        go(index + (dx < 0 ? 1 : -1), dx < 0 ? 'next' : 'prev');
        pauseThenResume();
      }
    });
    stage.addEventListener('pointercancel', function () { startX = null; });
    stage.addEventListener('click', function (e) {
      if (swiped) { e.preventDefault(); e.stopPropagation(); swiped = false; }
    }, true);
    stage.addEventListener('dragstart', function (e) { e.preventDefault(); });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) startAuto(); else stopAuto();
      }, { threshold: 0.35 }).observe(showcase);
    } else { inView = true; startAuto(); }

    go(0, 'next');
  }

  /* ---------- 2. Premium scroll reveals with stagger (MAHIRA-style) ---------- */
  if (!reduced && 'IntersectionObserver' in window) {
    var revealEls = Array.prototype.slice.call(
      document.querySelectorAll('main .reveal-on-scroll'));
    var pending = revealEls.filter(function (el) {
      /* Only re-hide what is below the fold; hero stays as-is, no flash/CLS. */
      return el.getBoundingClientRect().top > window.innerHeight * 0.88;
    });
    pending.forEach(function (el, i) {
      el.classList.remove('is-revealed');
      el.style.transitionDelay = ((i % 4) * 90) + 'ms';
    });
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
        setTimeout(function () { entry.target.style.transitionDelay = ''; }, 1100);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    pending.forEach(function (el) { revealObserver.observe(el); });

    /* ---------- 3. Gentle parallax on section imagery (not product cards) ---------- */
    var parallaxImgs = Array.prototype.slice.call(
      document.querySelectorAll('main section img.object-cover:not(.hero-img)'));
    if (parallaxImgs.length) {
      var ticking = false;
      var updateParallax = function () {
        ticking = false;
        parallaxImgs.forEach(function (img) {
          var rect = img.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > window.innerHeight) return;
          var offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.045;
          offset = Math.max(-22, Math.min(22, offset));
          img.style.transform = 'scale(1.09) translateY(' + offset.toFixed(1) + 'px)';
        });
      };
      window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(updateParallax); }
      }, { passive: true });
      updateParallax();
    }
  }
})();
