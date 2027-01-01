/* Language for the portfolio site.
   - First visit: the visitor picks Arabic or English on the language page.
   - The choice is stored in the browser, so they are asked once, not on every page.
   - The nav switch changes it at any time.
   - The chosen language no longer redirects a link: a link opens where it points. */

(function () {
  var KEY = 'youssef-site-lang';
  var current = document.documentElement.getAttribute('lang');

  var path = location.pathname;
  var inAr = path.indexOf('/ar/') !== -1;
  var file = path.split('/').pop();
  if (!file || file.indexOf('.html') === -1) { file = 'index.html'; }
  var isSiteRoot = path === '/' || path === '/index.html';

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function remember(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  function targetFor(lang) {
    if (lang === 'ar') { return inAr ? file : 'ar/' + file; }
    return inAr ? '../' + file : file;
  }

  var GATE_CSS = ''
    + 'html.lang-asking body{visibility:hidden}'
    + '.lang-gate{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;'
    + 'padding:1.5rem;background:#090d16;visibility:visible}'
    + '.lang-gate::before{content:"";position:fixed;top:-180px;left:50%;transform:translateX(-50%);width:850px;height:520px;'
    + 'background:radial-gradient(circle,rgba(56,189,248,0.16) 0%,rgba(9,13,22,0) 70%);pointer-events:none}'
    + '.lang-gate__inner{position:relative;width:100%;max-width:820px;text-align:center}'
    + '.lang-gate__photo{display:block;width:450px;height:450px;margin:0 auto 1.2rem;border-radius:50%;'
    + 'object-fit:cover;border:3px solid #38bdf8;box-shadow:0 0 34px rgba(56,189,248,0.42);background:#151e30}'
    + '.lang-gate__name{font-family:"Plus Jakarta Sans","IBM Plex Sans Arabic",sans-serif;font-weight:800;'
    + 'font-size:clamp(1.1rem,2.4vw,1.35rem);color:#f8fafc;letter-spacing:-0.2px;margin:0 0 0.5rem}'
    + '.lang-gate__ask{font-family:"IBM Plex Sans Arabic","Inter",sans-serif;font-size:clamp(0.95rem,2vw,1.05rem);'
    + 'color:#94a3b8;margin:0 0 1.9rem}'
    + '.lang-gate__choices{display:grid;grid-template-columns:1fr 1fr;gap:1.1rem;direction:rtl}'
    + '.lang-gate__choice{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.45rem;'
    + 'padding:2.7rem 1.2rem;border-radius:18px;border:1px solid rgba(56,189,248,0.45);'
    + 'background:rgba(56,189,248,0.10);color:#f8fafc;text-decoration:none;cursor:pointer;'
    + 'transition:background-color 0.2s ease,border-color 0.2s ease,transform 0.2s ease}'
    + '.lang-gate__choice:hover,.lang-gate__choice:focus-visible{background:#38bdf8;border-color:#38bdf8;color:#090d16;'
    + 'transform:translateY(-2px);outline:none}'
    + '.lang-gate__label{font-family:"IBM Plex Sans Arabic","Plus Jakarta Sans",sans-serif;font-weight:800;'
    + 'font-size:clamp(1.5rem,4vw,2rem);line-height:1.2}'
    + '.lang-gate__sub{font-family:"IBM Plex Sans Arabic","Inter",sans-serif;font-size:0.92rem;opacity:0.8;line-height:1.5}'
    + '@media (max-width:560px){.lang-gate__photo{width:min(440px,calc(100vw - 35px));height:min(440px,calc(100vw - 35px));margin-bottom:1rem}'
    + '.lang-gate__choices{grid-template-columns:1fr}'
    + '.lang-gate__choice{padding:2rem 1rem}}'
    + '@media (max-height:720px){.lang-gate{overflow-y:auto;align-items:flex-start;padding:.5rem}.lang-gate__inner{margin:auto 0}.lang-gate__photo{margin-bottom:.25rem}.lang-gate__name{margin-bottom:.25rem}.lang-gate__ask{margin-bottom:.25rem}}';

  function buildGate() {
    var style = document.createElement('style');
    style.id = 'langGateStyle';
    style.textContent = GATE_CSS;
    document.head.appendChild(style);
    document.documentElement.classList.add('lang-asking');

    var gate = document.createElement('div');
    gate.className = 'lang-gate';
    gate.id = 'langGate';
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-modal', 'true');
    gate.setAttribute('aria-label', 'Choose a language / اختر اللغة');
    gate.innerHTML = ''
      + '<div class="lang-gate__inner">'
      + '  <img class="lang-gate__photo" src="' + (inAr ? '../d33441cd.jpg' : 'd33441cd.jpg') + '" alt="Youssef Ashraf">'
      + '  <p class="lang-gate__name">Youssef Ashraf &middot; يوسف أشرف</p>'
      + '  <p class="lang-gate__ask">Choose a language &middot; اختر اللغة</p>'
      + '  <div class="lang-gate__choices">'
      + '    <a class="lang-gate__choice" href="' + (inAr ? file : 'ar/' + file) + '" hreflang="ar" lang="ar">'
      + '      <span class="lang-gate__label">العربية</span>'
      + '      <span class="lang-gate__sub">الموقع بالعربية</span>'
      + '    </a>'
      + '    <a class="lang-gate__choice" dir="ltr" href="' + (inAr ? '../' + file : file) + '" hreflang="en" lang="en">'
      + '      <span class="lang-gate__label">English</span>'
      + '      <span class="lang-gate__sub">The site in English</span>'
      + '    </a>'
      + '  </div>'
      + '</div>';

    document.body.appendChild(gate);

    var links = gate.querySelectorAll('.lang-gate__choice');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        remember(this.getAttribute('hreflang'));
        // Same language as the page underneath: just close the gate.
        if (this.getAttribute('hreflang') === current) {
          document.documentElement.classList.remove('lang-asking');
          gate.parentNode.removeChild(gate);
          var s = document.getElementById('langGateStyle');
          if (s) { s.parentNode.removeChild(s); }
          return false;
        }
        // Otherwise the link navigates to the other language.
        return true;
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var choice = stored();
    var sameSiteReferrer = false;
    try {
      sameSiteReferrer = !!document.referrer && new URL(document.referrer).origin === location.origin;
    } catch (e) {}

    var ask = isSiteRoot && (!choice || !sameSiteReferrer);
    if (ask) {
      buildGate();
    }

    var switches = document.querySelectorAll('.lang-switch');
    for (var i = 0; i < switches.length; i++) {
      switches[i].addEventListener('click', function () {
        remember(this.getAttribute('hreflang'));
      });
    }
  });
})();
