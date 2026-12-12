/* ==========================================================================
   tserentogtokh.dev — behaviour and motion
   GSAP 3 (ScrollTrigger, SplitText, ScrambleText, Draggable, MotionPath) + Lenis.

   Rules this file follows:
   - Content is readable without it: hidden start states are set here, never in CSS
     (the only exception is [data-intro] under html.is-loading, with a timeout).
   - prefers-reduced-motion: no smooth scroll, no scroll-driven or looping motion.
   - Language switch keeps working without GSAP.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var G = window.gsap;
  var MOTION = !!G && !REDUCE;

  if (G) {
    var plugins = [window.ScrollTrigger, window.SplitText, window.ScrambleTextPlugin, window.Draggable, window.MotionPathPlugin].filter(Boolean);
    G.registerPlugin.apply(G, plugins);
  }
  if (REDUCE) root.classList.add('no-motion');

  /* ------------------------------------------------------------------------
     Language
     ------------------------------------------------------------------------ */
  var TITLES = {
    mn: 'Батбаяр Цэрэнтогтох — Backend хөгжүүлэгч · Portfolio',
    en: 'Tserentogtokh Batbayar — Backend Developer · Portfolio'
  };
  var T = {
    copy:   { mn: 'Хуулах', en: 'Copy' },
    copied: { mn: 'Хуулсан ✓', en: 'Copied ✓' },
    live:   { mn: 'Сайт<br>үзэх ↗', en: 'Visit<br>site ↗' },
    code:   { mn: 'Эх<br>код ↗', en: 'View<br>code ↗' }
  };
  function lang() { return root.getAttribute('data-lang') === 'en' ? 'en' : 'mn'; }

  function setLang(next, save) {
    root.setAttribute('data-lang', next);
    root.lang = next;
    document.title = TITLES[next];
    var btn = $('#langBtn');
    if (btn) btn.setAttribute('aria-label', next === 'mn' ? 'Switch to English' : 'Монгол хэл рүү шилжих');
    // The CV button opens the CV page in the language the visitor is reading
    $$('[data-cv-page]').forEach(function (a) { a.href = next === 'en' ? 'cv.html?lang=en' : 'cv.html?lang=mn'; });
    if (save) {
      try { localStorage.setItem('lang', next); } catch (e) {}
      var url = new URL(location.href);
      if (next === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    document.dispatchEvent(new CustomEvent('langchange', { detail: next }));
  }
  setLang(lang(), false);
  $('#langBtn').addEventListener('click', function () { setLang(lang() === 'mn' ? 'en' : 'mn', true); });

  /* ------------------------------------------------------------------------
     Smooth scroll (Lenis) driven by GSAP's ticker so ScrollTrigger stays in sync
     ------------------------------------------------------------------------ */
  var lenis = null;
  if (MOTION && window.Lenis && window.ScrollTrigger) {
    lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1.4 });
    lenis.on('scroll', ScrollTrigger.update);
    G.ticker.add(function (t) { lenis.raf(t * 1000); });
    G.ticker.lagSmoothing(0);
  }

  // In-page links: smooth with Lenis, then move focus for keyboard and screen-reader users
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id === '#main' || id.length < 2) return;           // skip link keeps native behaviour
    var target = id === '#top' ? document.body : $(id);
    if (!target) return;
    e.preventDefault();
    var done = function () {
      if (target === document.body) return;
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };
    if (lenis) {
      // Numeric target: Lenis would add the CSS scroll-padding on top of an element target.
      // Sections carry their own top padding, so their top edge goes to the top of the viewport.
      var y = id === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY;
      lenis.scrollTo(y, { duration: 1.4, onComplete: done });
    } else {
      var behavior = REDUCE ? 'auto' : 'smooth';
      if (id === '#top') window.scrollTo({ top: 0, behavior: behavior });
      else target.scrollIntoView({ behavior: behavior });
      done();
    }
  });

  /* ------------------------------------------------------------------------
     Header: solid after the hero starts scrolling, hides on the way down
     ------------------------------------------------------------------------ */
  (function header() {
    var el = $('#header'); if (!el) return;
    var lastY = window.scrollY, ticking = false;
    function update() {
      var y = window.scrollY;
      el.classList.toggle('is-solid', y > 24);
      var down = y > lastY + 2, up = y < lastY - 2;
      if (down && y > window.innerHeight * 0.7 && !el.contains(document.activeElement)) el.classList.add('is-hidden');
      else if (up || y < 80) el.classList.remove('is-hidden');
      lastY = y; ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    el.addEventListener('focusin', function () { el.classList.remove('is-hidden'); });
    update();
  })();

  /* ------------------------------------------------------------------------
     Portrait (WebGL dither). Works with or without GSAP.
     ------------------------------------------------------------------------ */
  var portrait = null;
  var portraitReady = Promise.resolve(false);
  if (window.DitherPortrait && $('#portrait')) {
    portrait = new window.DitherPortrait($('#portrait'), { cell: 3, radius: 78, ink: '#1b1b19', paper: '#ffffff' });
    if (MOTION) portrait.cell = 26;     // starts coarse, resolves during the intro
    portraitReady = portrait.init().catch(function () { return false; });
  }

  /* ------------------------------------------------------------------------
     Line-by-line heading reveals. Only the visible language is split;
     the other one is split the first time it is shown.
     ------------------------------------------------------------------------ */
  var splitDone = typeof WeakSet === 'function' ? new WeakSet() : { has: function () { return false; }, add: function () {} };

  function splitLines(el, opts) {
    if (!window.SplitText || splitDone.has(el)) return;
    splitDone.add(el);
    opts = opts || {};
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
      onSplit: function (self) {
        return G.from(self.lines, {
          yPercent: 115, duration: opts.duration || 1.15, ease: 'expo.out', stagger: 0.09, delay: opts.delay || 0,
          scrollTrigger: opts.scroll === false ? null : { trigger: opts.trigger || el, start: 'top 88%', once: true }
        });
      }
    });
  }
  function visibleLangChild(el) {
    return $(':scope > [lang="' + lang() + '"]', el) || el;
  }
  function splitHeadings() {
    if (!MOTION) return;
    $$('[data-split]').forEach(function (h) { splitLines(visibleLangChild(h), { trigger: h }); });
  }

  /* ------------------------------------------------------------------------
     Intro
     ------------------------------------------------------------------------ */
  function intro() {
    if (!MOTION) { root.classList.remove('is-loading'); return; }
    var tl = G.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.header [data-intro]', { y: -18, opacity: 0, duration: 1, stagger: 0.05 }, 0.1)
      .from('#portrait', { scale: 0.8, opacity: 0, duration: 1.5, clearProps: 'transform' }, 0)
      .from('.note', { opacity: 0, yPercent: 60, scale: 0.94, duration: 1.1, stagger: 0.09 }, 0.65)
      .from('.facts .fact', { y: 22, opacity: 0, duration: 1.1, stagger: 0.07 }, 0.75)
      .from('.ticker', { opacity: 0, duration: 1 }, 0.95);

    // Hero sentence: lines rise in place, no scroll trigger
    var h1 = $('.hero-intro');
    if (h1 && window.SplitText) splitLines(visibleLangChild(h1), { scroll: false, delay: 0.45, duration: 1.3 });

    // Count up the hero numbers
    $$('[data-count]').forEach(function (n) {
      var to = parseFloat(n.getAttribute('data-count')), dec = +(n.getAttribute('data-decimals') || 0), o = { v: 0 };
      n.textContent = (0).toFixed(dec);
      tl.to(o, { v: to, duration: 1.6, ease: 'power3.out', onUpdate: function () { n.textContent = o.v.toFixed(dec); } }, 0.85);
    });

    root.classList.remove('is-loading');   // CSS opacity:0 lifts; GSAP's from() states take over

    // Dither resolves from coarse to fine once the texture is in
    portraitReady.then(function (ok) {
      if (!ok) return;
      G.to(portrait, { cell: 3, duration: 1.9, ease: 'power3.inOut', delay: 0.15, onUpdate: function () { portrait.render(); } });
    });
  }

  /* ------------------------------------------------------------------------
     Hero pointer effects: grid highlight and floating notes
     ------------------------------------------------------------------------ */
  function heroPointer() {
    var hero = $('.hero'), hot = $('.hero-grid--hot');
    if (!hero || !FINE) return;
    var notes = $$('.note').map(function (n) {
      return { d: +n.getAttribute('data-depth') || 16, x: G ? G.quickTo(n, 'x', { duration: 0.9, ease: 'power3' }) : null, y: G ? G.quickTo(n, 'y', { duration: 0.9, ease: 'power3' }) : null };
    });
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      hot.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      hot.style.setProperty('--my', (e.clientY - r.top) + 'px');
      if (!MOTION) return;
      var nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
      notes.forEach(function (n) { n.x(-nx * n.d); n.y(-ny * n.d); });
    });
  }

  /* ------------------------------------------------------------------------
     Scroll reveals
     ------------------------------------------------------------------------ */
  function reveals() {
    if (!MOTION) return;

    // Opacity only (not visibility) so hidden items stay focusable
    G.set('[data-reveal]', { opacity: 0, y: 40 });
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 90%', once: true,
      onEnter: function (batch) { G.to(batch, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, overwrite: true }); }
    });

    $$('[data-stagger]').forEach(function (list) {
      G.from(list.children, { y: 26, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: list, start: 'top 85%', once: true } });
    });

    $$('[data-scramble]').forEach(function (el) {
      if (!window.ScrambleTextPlugin) return;
      G.to(el, { duration: 1.1, ease: 'none', scrambleText: { text: el.textContent, chars: '/_<>01', speed: 0.5, revealDelay: 0.25 }, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });

    // Project media: the panel opens from an inset, the screenshot drifts inside the frame
    $$('[data-clip]').forEach(function (m) {
      var r = parseFloat(getComputedStyle(m).borderTopLeftRadius) || 24;
      G.fromTo(m, { clipPath: 'inset(7% 6% 0% 6% round ' + r + 'px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round ' + r + 'px)', ease: 'none',
        scrollTrigger: { trigger: m, start: 'top bottom', end: 'top 30%', scrub: true }
      });
    });
    $$('[data-parallax]').forEach(function (img) {
      var frame = img.closest('[data-clip]') || img.parentElement;
      var room = img.closest('.browser-view') ? -15 : -13;   // image is 118% / 115% of its frame
      G.fromTo(img, { yPercent: 0 }, { yPercent: room, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // Milestones timeline draws as you read it
    var tl = $('#timeline');
    if (tl) {
      G.to('.tl-progress', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 75%', end: 'bottom 55%', scrub: true } });
      $$('li', tl).forEach(function (li) {
        ScrollTrigger.create({ trigger: li, start: 'top 68%', toggleClass: { targets: li, className: 'is-on' } });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Ticker: endless, and it leans into the direction and speed of scrolling
     ------------------------------------------------------------------------ */
  function ticker() {
    var track = $('.ticker-track'); if (!track) return;
    var list = $('.ticker-list', track);
    var clone = list.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
    if (!MOTION) return;

    var loop = G.to(track, { xPercent: -50, ease: 'none', duration: 46, repeat: -1 });
    loop.totalTime(loop.duration() * 200);  // room to run backwards
    var boostTl = null;
    ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: function (self) {
        var dir = self.direction;
        var boost = 1 + Math.min(Math.abs(self.getVelocity()) / 260, 7);
        if (boostTl) boostTl.kill();
        boostTl = G.timeline()
          .to(loop, { timeScale: dir * boost, duration: 0.2, ease: 'power1.out' })
          .to(loop, { timeScale: dir, duration: 1.4, ease: 'power2.out' });
      }
    });
  }

  /* ------------------------------------------------------------------------
     System diagram: packets travel client → API → database / model → UI
     ------------------------------------------------------------------------ */
  function flow() {
    var fig = $('.flow'); if (!fig || !MOTION || !window.MotionPathPlugin) return;
    var NS = 'http://www.w3.org/2000/svg';
    var colours = { a: '#ff5a26', b: '#3b66ff', c: '#1b9a5f' };

    // Only the diagram that is on screen (wide or tall) gets packets; rebuilt when the layout flips.
    G.matchMedia().add({ wide: '(min-width: 901px)', narrow: '(max-width: 900px)' }, function (ctx) {
      var svg = $(ctx.conditions.wide ? '.flow-h' : '.flow-v', fig);
      var layer = $('.packets', svg);
      var tl = G.timeline({ paused: true });

      $$('.wire', svg).forEach(function (path) {
        var route = path.getAttribute('data-route');
        var count = route === 'c' ? 1 : 3, dur = route === 'c' ? 1.8 : 4.2;
        for (var i = 0; i < count; i++) {
          var c = document.createElementNS(NS, 'circle');
          c.setAttribute('r', route === 'c' ? 4 : 5.5);
          c.setAttribute('class', 'packet');
          c.setAttribute('fill', colours[route]);
          c.setAttribute('opacity', '0');           // hidden until its first trip starts
          layer.appendChild(c);
          // Circles sit at 0,0 in the same user space as the path, so the raw path coordinates are the positions
          tl.to(c, { motionPath: { path: path }, duration: dur, ease: 'none', repeat: -1, repeatDelay: route === 'c' ? 2.4 : 0.3,
            onStart: (function (el) { return function () { el.setAttribute('opacity', '1'); }; })(c) },
            i * (dur / count) + (route === 'b' ? 0.7 : 0) + (route === 'c' ? 1.2 : 0));
        }
      });

      ScrollTrigger.create({ trigger: fig, start: 'top bottom', end: 'bottom top', onToggle: function (s) { s.isActive ? tl.play() : tl.pause(); } });
      return function () { layer.innerHTML = ''; };
    });
  }

  /* ------------------------------------------------------------------------
     Experience accordion
     ------------------------------------------------------------------------ */
  function accordion() {
    $$('[data-accordion] .row').forEach(function (row) {
      var btn = $('.row-btn', row), panel = $('.row-panel', row);
      btn.addEventListener('click', function () {
        var open = !row.classList.contains('is-open');
        row.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
        if (MOTION) {
          G.fromTo(panel, { height: open ? 0 : panel.offsetHeight }, {
            height: open ? 'auto' : 0, duration: 0.75, ease: 'expo.out', overwrite: true,
            onComplete: function () { ScrollTrigger.refresh(); }
          });
        } else {
          panel.style.height = open ? 'auto' : '0px';
          if (window.ScrollTrigger) ScrollTrigger.refresh();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Cursor bubble over project media, magnetic buttons
     ------------------------------------------------------------------------ */
  function pointerToys() {
    if (!FINE || !G) return;
    var cur = $('#cursor');
    if (cur) {
      var cx = G.quickTo(cur, 'x', { duration: 0.45, ease: 'power3' }), cy = G.quickTo(cur, 'y', { duration: 0.45, ease: 'power3' });
      window.addEventListener('pointermove', function (e) { cx(e.clientX); cy(e.clientY); }, { passive: true });
      $$('[data-cursor]').forEach(function (el) {
        el.addEventListener('pointerenter', function () {
          cur.innerHTML = T[el.getAttribute('data-cursor')][lang()];
          G.to(cur, { scale: 1, duration: 0.5, ease: 'expo.out', overwrite: 'auto' });
        });
        el.addEventListener('pointerleave', function () { G.to(cur, { scale: 0, duration: 0.35, ease: 'power3.in', overwrite: 'auto' }); });
      });
    }
    if (!MOTION) return;
    $$('.magnetic').forEach(function (el) {
      var mx = G.quickTo(el, 'x', { duration: 0.5, ease: 'power3' }), my = G.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.22);
        my((e.clientY - r.top - r.height / 2) * 0.3);
      });
      el.addEventListener('pointerleave', function () {
        G.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)', overwrite: true });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Player-vs-AI boards: queens drop in, X / O get drawn
     ------------------------------------------------------------------------ */
  function boards() {
    var svg = $('#boards'); if (!svg || !MOTION) return;
    var strokes = $$('.xo > *, .win', svg);
    strokes.forEach(function (s) {
      var len = s.getTotalLength ? s.getTotalLength() : 100;
      s.style.strokeDasharray = len; s.style.strokeDashoffset = len;
    });
    G.timeline({ scrollTrigger: { trigger: svg, start: 'top 75%', once: true } })
      .from($$('.queens circle', svg), { scale: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(3)', stagger: 0.09 })
      .to(strokes, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.inOut', stagger: 0.12 }, 0.4);
  }

  /* ------------------------------------------------------------------------
     Contact: cycling giant word, slide-to-reveal email, copy
     ------------------------------------------------------------------------ */
  function bigword() {
    var box = $('#bigword'); if (!box) return;
    var w = $('.w', box), idx = 0, timer = 0, visible = false;
    function words() { return (box.getAttribute('data-words-' + lang()) || '').split(','); }
    function paint(text) {
      w.innerHTML = '';
      Array.from(text).forEach(function (ch) {
        var s = document.createElement('span'); s.textContent = ch; s.style.display = 'inline-block'; w.appendChild(s);
      });
      return w.children;
    }
    function next() {
      if (!visible) return;
      var list = words(); idx = (idx + 1) % list.length;
      G.to(w.children, {
        yPercent: -105, opacity: 0, duration: 0.5, ease: 'power3.in', stagger: 0.025,
        onComplete: function () {
          G.fromTo(paint(list[idx]), { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: 0.03 });
        }
      });
    }
    paint(words()[0]);
    document.addEventListener('langchange', function () { idx = 0; paint(words()[0]); });
    if (!MOTION) return;
    ScrollTrigger.create({
      trigger: box, start: 'top bottom', end: 'bottom top',
      onToggle: function (s) { visible = s.isActive; clearInterval(timer); if (visible) timer = setInterval(next, 2600); }
    });
    G.fromTo(box, { xPercent: 6 }, { xPercent: -6, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  function slider() {
    var el = $('#slider'), knob = $('#sliderKnob'); if (!el || !knob) return;
    var fill = $('.slider-fill', el), text = $('.slider-text', el), link = $('.slider-result a', el);
    var done = false, dragged = false, drag = null;
    var max = function () { return el.clientWidth - knob.offsetWidth - 12; };
    var paint = function (x) {
      fill.style.width = (x + knob.offsetWidth + 12) + 'px';
      text.style.opacity = String(1 - Math.min(x / (max() * 0.6), 1));
    };

    function complete() {
      if (done) return;
      done = true;
      el.classList.add('is-done');
      $('use', knob).setAttribute('href', '#i-check');
      knob.setAttribute('aria-disabled', 'true');
      if (drag) drag.disable();
      if (G) {
        G.to(knob, { x: max(), duration: 0.6, ease: 'expo.out', onUpdate: function () { paint(G.getProperty(knob, 'x')); } });
        G.to(fill, { width: '100%', duration: 0.8, ease: 'expo.out' });
        G.fromTo($('.slider-result', el), { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.8, delay: 0.25, ease: 'expo.out' });
      } else {
        fill.style.width = '100%';
      }
      setTimeout(function () { link.focus({ preventScroll: true }); }, 300);
    }

    if (G && window.Draggable) {
      drag = Draggable.create(knob, {
        type: 'x', bounds: { minX: 0, maxX: max() }, allowContextMenu: true,
        onPress: function () { dragged = false; this.applyBounds({ minX: 0, maxX: max() }); },
        onDragStart: function () { dragged = true; },
        onDrag: function () { paint(this.x); },
        onRelease: function () {
          if (done) return;
          if (this.x > max() * 0.72) complete();
          else G.to(knob, { x: 0, duration: 0.7, ease: 'elastic.out(1, 0.55)', onUpdate: function () { paint(G.getProperty(knob, 'x')); } });
        }
      })[0];
    }
    // Click or keyboard (Enter / Space on the button) reveals straight away
    knob.addEventListener('click', function () { if (dragged) { dragged = false; return; } complete(); });
    window.addEventListener('resize', function () {
      if (drag) drag.applyBounds({ minX: 0, maxX: max() });
      if (done && G) { G.set(knob, { x: max() }); fill.style.width = '100%'; }
    });

    var copy = $('#copyEmail');
    copy.addEventListener('click', function () {
      var label = $('.copy-default', copy);
      var show = function (ok) {
        label.textContent = ok ? T.copied[lang()] : T.copy[lang()];
        setTimeout(function () { label.innerHTML = '<span lang="mn">' + T.copy.mn + '</span><span lang="en">' + T.copy.en + '</span>'; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('tserentogtoh1119@gmail.com').then(function () { show(true); }, function () { location.href = link.href; });
      } else { location.href = link.href; }
    });
  }

  /* ------------------------------------------------------------------------
     Footer clock (Ulaanbaatar time)
     ------------------------------------------------------------------------ */
  function clock() {
    var el = $('#clock'); if (!el) return;
    var fmt;
    try { fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ulaanbaatar', hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e) { return; }
    var tick = function () { el.textContent = fmt.format(new Date()); };
    tick(); setInterval(tick, 15000);
  }

  /* ------------------------------------------------------------------------
     Language change: split the newly shown headings and re-measure
     ------------------------------------------------------------------------ */
  document.addEventListener('langchange', function () {
    if (!window.ScrollTrigger) return;
    splitHeadings();
    requestAnimationFrame(function () { ScrollTrigger.refresh(); });
  });

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function boot() {
    accordion();
    slider();
    clock();
    if (!G) { root.classList.remove('is-loading'); return; }
    ticker();
    bigword();
    heroPointer();
    pointerToys();
    if (window.ScrollTrigger) {
      intro();
      splitHeadings();
      reveals();
      flow();
      boards();
    } else {
      root.classList.remove('is-loading');
    }
  }

  // Wait for fonts so line splits are measured with the real typeface (but never longer than 1.2 s)
  var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 1200); })]).then(function () {
    boot();
    if (window.ScrollTrigger) {
      window.addEventListener('load', function () { ScrollTrigger.refresh(); });
    }
  });
})();
