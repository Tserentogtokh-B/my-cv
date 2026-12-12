// Behaviour of the printable CV page (cv.html): language switch, copy email, nav border, fade-in.
(function () {
  var root = document.documentElement;
  var TITLES = {
    mn: 'Батбаяр Цэрэнтогтох — CV',
    en: 'Tserentogtokh Batbayar — CV'
  };

  function setLang(lang, save) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    document.title = TITLES[lang];
    document.getElementById('langBtn').setAttribute('aria-label', lang === 'mn' ? 'Switch to English' : 'Монгол хэл рүү шилжих');
    document.querySelectorAll('[data-cv]').forEach(function (a) { a.href = 'cv-' + lang + '.pdf'; });
    if (save) {
      try { localStorage.setItem('lang', lang); } catch (e) {}
      var url = new URL(location.href);
      if (lang === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
  }
  setLang(root.getAttribute('data-lang') || 'mn', false);

  document.getElementById('langBtn').addEventListener('click', function () {
    setLang(root.getAttribute('data-lang') === 'mn' ? 'en' : 'mn', true);
  });

  // Copy email (the address is in the button's data-email)
  var copyBtn = document.getElementById('copyEmail');
  var email = copyBtn.getAttribute('data-email');
  copyBtn.addEventListener('click', function () {
    var done = function () {
      copyBtn.classList.add('copied');
      setTimeout(function () { copyBtn.classList.remove('copied'); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done, function () { location.href = 'mailto:' + email; });
    } else {
      location.href = 'mailto:' + email;
    }
  });

  // Nav border once the page scrolls
  var nav = document.getElementById('nav');
  var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Fade sections in as they scroll into view
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
  // Printing (Ctrl+P) shows everything, even sections not yet scrolled to
  window.addEventListener('beforeprint', function () { items.forEach(function (el) { el.classList.add('in'); }); });
})();
