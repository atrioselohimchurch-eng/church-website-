/* Atrios Elohim Church — shared script: clean URLs, menu, ES/EN toggle, contact form */
(function () {
  // GitHub Pages serves /index.html and /page/ as 200s. Keep those URLs working,
  // but show the clean address Damian asked for: / and /page.
  try {
    var path = location.pathname || '/';
    var clean = path;
    if (clean === '/index.html') clean = '/';
    else clean = clean.replace(/\/index\.html$/i, '');
    if (clean.length > 1) clean = clean.replace(/\/+$/, '');
    if (!clean) clean = '/';
    if (clean !== path) history.replaceState(null, '', clean + location.search + location.hash);
  } catch (e) {}

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    var closeNav = function () {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    };
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
  }

  // Language toggle. Spanish is written in the HTML; English lives in data-en.
  // The choice is remembered across pages.
  var textEls = document.querySelectorAll('[data-en]');
  var altEls = document.querySelectorAll('[data-en-alt]');
  textEls.forEach(function (el) { el.setAttribute('data-es', el.innerHTML); });
  altEls.forEach(function (el) { el.setAttribute('data-es-alt', el.getAttribute('alt')); });
  var langBtns = document.querySelectorAll('.lang button');
  function setLang(lang) {
    var en = lang === 'en';
    textEls.forEach(function (el) { el.innerHTML = el.getAttribute(en ? 'data-en' : 'data-es'); });
    altEls.forEach(function (el) { el.setAttribute('alt', el.getAttribute(en ? 'data-en-alt' : 'data-es-alt')); });
    document.documentElement.lang = en ? 'en' : 'es';
    langBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'); });
    try { localStorage.setItem('ae-lang', lang); } catch (e) {}
  }
  langBtns.forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  try { if (localStorage.getItem('ae-lang') === 'en') setLang('en'); } catch (e) {}

  // Contact form (Formspree), with a normal POST fallback if fetch is missing
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', function (e) {
      if (!window.fetch) return;
      e.preventDefault();
      var en = document.documentElement.lang === 'en';
      status.className = 'form-status';
      status.textContent = en ? 'Sending…' : 'Enviando…';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error();
          form.reset();
          status.className = 'form-status ok';
          status.textContent = en ? 'Thank you! We will be in touch within 1–2 business days.' : '¡Gracias! Te contactaremos en 1 a 2 días hábiles.';
        })
        .catch(function () {
          status.className = 'form-status err';
          status.textContent = en ? 'Something went wrong. Please call (908) 531-3821 or email Atrioselohimchurch@gmail.com.' : 'Algo salió mal. Llámanos al (908) 531-3821 o escríbenos a Atrioselohimchurch@gmail.com.';
        });
    });
  }
})();
