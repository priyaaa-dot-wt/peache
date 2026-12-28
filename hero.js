/* PEACHE hero: smooth mouse parallax/tilt + gentle scroll parallax.
   Desktop fine-pointer only; fully disabled for reduced motion / touch. */
(function () {
  var section = document.getElementById('hero');
  if (!section) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;

  var card = document.getElementById('hero-tilt-card');
  var copy = section.querySelector('.hero-copy');
  var inner = section.querySelector('.hero-inner');
  var pearls = Array.prototype.slice.call(section.querySelectorAll('.hero-pearl'));
  var cue = section.querySelector('.hero-scroll-cue');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');

  var tx = 0, ty = 0, cx = 0, cy = 0, raf = null, inView = true;

  function frame() {
    cx += (tx - cx) * 0.065;
    cy += (ty - cy) * 0.065;
    if (card) {
      card.style.transform =
        'perspective(1100px) rotateX(' + (-cy * 4.5).toFixed(3) + 'deg)' +
        ' rotateY(' + (cx * 4.5).toFixed(3) + 'deg) scale3d(1.008,1.008,1.008)';
    }
    if (copy) {
      copy.style.setProperty('--hero-copy-x', (-cx * 7).toFixed(2) + 'px');
      copy.style.setProperty('--hero-copy-y', (-cy * 5).toFixed(2) + 'px');
    }
    pearls.forEach(function (p) {
      var d = parseFloat(p.getAttribute('data-depth') || '12');
      p.style.setProperty('--px', (cx * d).toFixed(2) + 'px');
      p.style.setProperty('--py', (cy * d * 0.7).toFixed(2) + 'px');
    });
    if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
      raf = requestAnimationFrame(frame);
    } else {
      raf = null;
    }
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  if (fine.matches) {
    section.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var r = section.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      kick();
    });
    section.addEventListener('pointerleave', function () { tx = 0; ty = 0; kick(); });
  }

  /* Gentle scroll parallax: hero content drifts/fades slightly toward marquee. */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var r = section.getBoundingClientRect();
      inView = r.bottom > 0 && r.top < window.innerHeight;
      if (!inView || !inner) return;
      var scrolled = Math.max(0, -r.top);
      var progress = Math.min(1, scrolled / Math.max(1, r.height));
      inner.style.transform = 'translateY(' + (scrolled * 0.08).toFixed(1) + 'px)';
      inner.style.opacity = String(1 - progress * 0.22);
      if (cue) cue.classList.toggle('is-hidden', scrolled > 60);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
