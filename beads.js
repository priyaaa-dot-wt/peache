/* PEACHE bead spill: on the visitor's first scroll down from the hero,
   Merlot's own wine-red velvet beads pour out from around the Merlot hero image, cascade down
   through the marquee into the top of the showcase, bounce, settle, fade.
   Re-arms when scrolled back to the very top. Canvas overlay only:
   pointer-events none, no scroll hijacking, reduced-motion = no spill. */
(function () {
  var hero = document.getElementById('hero');
  var main = document.querySelector('main');
  if (!hero || !main) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var canvas = document.createElement('canvas');
  canvas.className = 'bead-spill-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  if (getComputedStyle(main).position === 'static') main.style.position = 'relative';
  main.appendChild(canvas);
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  /* Merlot's beads only: [highlight, body, shade] — deep burgundy/wine-red
     velvet shades matching the hero bag, repeated so only a few soft-gold
     beads (echoing her gold ring handle) appear in the spill. */
  var PALETTE = [
    ['#c94f5e', '#8f1026', '#570a18'], /* merlot wine */
    ['#b83a4a', '#7d0d22', '#4d0814'], /* deep burgundy */
    ['#d65a5a', '#a3162e', '#650d1e'], /* wine red */
    ['#a83242', '#6e0b1e', '#420613'], /* dark merlot */
    ['#cf4b55', '#96142c', '#5c0c1c'], /* burgundy highlight */
    ['#ba3d4e', '#851128', '#520a19'], /* velvet red */
    ['#c14452', '#7a0f24', '#480a16'], /* deep wine */
    ['#d15660', '#9c1830', '#5f0e20'], /* merlot sheen */
    ['#e8cf9e', '#c9a45c', '#96702f']  /* occasional soft-gold bead */
  ];

  var W = 0, H = 0, dpr = 1, canvasTop = 0;
  var beads = [], raf = null, spawning = 0, spawnTotal = 0, spawnAcc = 0;
  var originX = 0, originY = 0, floorBase = 0, startedAt = 0, lastT = 0;
  var armed = window.scrollY <= 8;
  var running = false;

  function layout() {
    var marquee = document.querySelector('.marquee');
    var heroH = hero.offsetHeight;
    var marqueeH = marquee ? marquee.offsetHeight : 44;
    canvasTop = hero.offsetTop;
    W = main.clientWidth;
    H = heroH + marqueeH + 460; /* hero -> marquee -> into showcase top */
    floorBase = heroH + marqueeH + 110;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.style.top = canvasTop + 'px';
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnOne(now) {
    var mobile = W < 768;
    var r = mobile ? 3 + Math.random() * 6 : 4 + Math.random() * 9;
    if (Math.random() < 0.08) r += 3.5; /* a few statement beads */
    beads.push({
      x: originX + (Math.random() + Math.random() - 1) * 34,
      y: originY + (Math.random() - 0.5) * 18,
      vx: -1.6 + Math.random() * 3.4,      /* pour arc, slight scatter */
      vy: 0.6 + Math.random() * 2.4,
      r: r,
      floor: floorBase + (Math.random() - 0.5) * 90 - r,
      color: PALETTE[(Math.random() * PALETTE.length) | 0],
      sway: Math.random() * Math.PI * 2,
      born: now,
      settledAt: 0,
      alpha: 0
    });
  }

  function drawBead(b) {
    var g = ctx.createRadialGradient(
      b.x - b.r * 0.38, b.y - b.r * 0.42, b.r * 0.12,
      b.x, b.y, b.r
    );
    g.addColorStop(0, b.color[0]);
    g.addColorStop(0.55, b.color[1]);
    g.addColorStop(1, b.color[2]);
    ctx.globalAlpha = Math.max(0, Math.min(1, b.alpha));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
    /* soft velvet highlight (matte, not glossy crystal) */
    ctx.globalAlpha = Math.max(0, Math.min(1, b.alpha)) * 0.32;
    ctx.fillStyle = 'rgba(255,235,235,.9)';
    ctx.beginPath();
    ctx.arc(b.x - b.r * 0.34, b.y - b.r * 0.4, Math.max(1, b.r * 0.26), 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    raf = null;
    if (!running) return;
    var dt = Math.min(32, now - lastT || 16) / 16.667; /* in 60fps units */
    lastT = now;

    /* stop if the spill area has scrolled completely away */
    var rect = canvas.getBoundingClientRect();
    if (rect.bottom < -80 || rect.top > window.innerHeight + 80) { stop(); return; }

    /* staggered pour over ~0.9s */
    if (spawning < spawnTotal) {
      spawnAcc += dt;
      var perFrame = spawnTotal / 54;
      while (spawnAcc >= 1 && spawning < spawnTotal) {
        spawnAcc -= 1;
        var n = Math.max(1, Math.round(perFrame));
        for (var i = 0; i < n && spawning < spawnTotal; i++, spawning++) spawnOne(now);
      }
    }

    ctx.clearRect(0, 0, W, H);
    var elapsed = now - startedAt;
    var alive = false;

    for (var j = 0; j < beads.length; j++) {
      var b = beads[j];
      if (!b.settledAt) {
        b.vy += 0.34 * dt;                 /* gravity */
        b.vx *= Math.pow(0.995, dt);        /* air drag */
        b.sway += 0.05 * dt;
        b.x += (b.vx + Math.sin(b.sway) * 0.35) * dt;
        b.y += b.vy * dt;
        if (b.x < b.r + 2) { b.x = b.r + 2; b.vx = Math.abs(b.vx) * 0.6; }
        if (b.x > W - b.r - 2) { b.x = W - b.r - 2; b.vx = -Math.abs(b.vx) * 0.6; }
        if (b.y >= b.floor) {
          b.y = b.floor;
          if (Math.abs(b.vy) > 2.2) {
            b.vy = -b.vy * 0.42;            /* bounce */
            b.vx *= 0.72;
          } else {
            b.vy = 0;
            b.vx *= 0.8;                    /* settle / roll */
            if (Math.abs(b.vx) < 0.25) b.settledAt = now;
          }
        }
      }
      /* fade in fast, fade out after settling or after ~4.2s overall */
      var fadeIn = Math.min(1, (now - b.born) / 120);
      var fadeOut = 1;
      if (b.settledAt) fadeOut = 1 - Math.max(0, now - b.settledAt - 850) / 750;
      if (elapsed > 4200) fadeOut = Math.min(fadeOut, 1 - (elapsed - 4200) / 800);
      b.alpha = fadeIn * Math.max(0, fadeOut);
      if (b.alpha > 0.01) { alive = true; drawBead(b); }
    }

    if (alive || spawning < spawnTotal) {
      raf = requestAnimationFrame(frame);
    } else {
      stop();
    }
  }

  function stop() {
    running = false;
    beads = [];
    spawning = 0;
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    ctx.clearRect(0, 0, W, H);
  }

  function spill() {
    layout();
    var card = document.getElementById('hero-tilt-card');
    if (card) {
      var r = card.getBoundingClientRect();
      originX = r.left + r.width * 0.62;
      /* originY in canvas coords: card doc-top minus canvas doc-top */
      originY = (r.top + window.scrollY) - (canvas.getBoundingClientRect().top + window.scrollY) + r.height * 0.34;
    } else {
      originX = W * 0.68;
      originY = H * 0.22;
    }
    originX = Math.max(40, Math.min(W - 40, originX));
    originY = Math.max(30, Math.min(H - 200, originY));
    spawnTotal = W < 768 ? 45 : 90;
    spawning = 0;
    spawnAcc = 0;
    beads = [];
    startedAt = performance.now();
    lastT = startedAt;
    running = true;
    if (!raf) raf = requestAnimationFrame(frame);
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY;
      if (y <= 8) {
        if (!armed) { armed = true; stop(); } /* back at top: reset + re-arm */
      } else if (armed && y > 24) {
        armed = false;                        /* one scroll = one spill */
        spill();
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    } else if (running && !raf) {
      lastT = performance.now();
      raf = requestAnimationFrame(frame);
    }
  });

  var resizeT = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () { stop(); layout(); }, 180);
  });

  layout();
})();
