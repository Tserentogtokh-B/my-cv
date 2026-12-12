// CV page (cv.html): language switch, PDF link per language, fit the A4 sheet on small screens.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('langBtn');

  function setLang(lang, save) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    btn.setAttribute('aria-label', lang === 'mn' ? 'Switch to English' : 'Монгол хэл рүү шилжих');
    document.querySelectorAll('[data-cv]').forEach(function (a) {
      a.href = 'cv-' + lang + '.pdf';
      a.setAttribute('download', 'Tserentogtokh_Batbayar_CV_' + lang.toUpperCase() + '.pdf');
    });
    // Back to the portfolio in the same language
    document.querySelectorAll('[data-portfolio]').forEach(function (a) { a.href = lang === 'en' ? './?lang=en' : './?lang=mn'; });
    if (save) {
      try { localStorage.setItem('lang', lang); } catch (e) {}
      var url = new URL(location.href);
      if (lang === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
  }
  setLang(root.getAttribute('data-lang') || 'mn', false);
  btn.addEventListener('click', function () {
    setLang(root.getAttribute('data-lang') === 'mn' ? 'en' : 'mn', true);
  });

  // Phones: zoom the fixed-size A4 sheet down to the screen width instead of reflowing it.
  // (CSS zoom also shrinks the layout box, so the page never scrolls sideways.)
  var sheet = document.getElementById('cv');
  var A4 = 793.7; // 210 mm in CSS pixels
  function fit() {
    var k = Math.min(1, (document.documentElement.clientWidth - 16) / A4);
    sheet.style.zoom = k < 1 ? String(k) : '';
  }
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('beforeprint', function () { sheet.style.zoom = ''; });
  window.addEventListener('afterprint', fit);
})();
