document.addEventListener('DOMContentLoaded', function () {

  /* ── NAVEGAÇÃO SUAVE ── */
  function navegarPara(id) {
    var target = document.getElementById(id);
    if (!target) return;
    var header = document.querySelector('header');
    var headerH = header ? header.offsetHeight : 0;
    var top = target.getBoundingClientRect().top + window.pageYOffset - headerH - 8;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }

  document.querySelectorAll('[data-target]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      navegarPara(this.getAttribute('data-target'));
    });
  });

  /* ── NAV ATIVO ── */
  var sections = document.querySelectorAll('section[id]');
  var navBtns  = document.querySelectorAll('nav button[data-target]');

  function updateActiveNav() {
    var header  = document.querySelector('header');
    var headerH = header ? header.offsetHeight : 0;
    var current = '';
    sections.forEach(function (sec) {
      if (sec.getBoundingClientRect().top <= headerH + 40) current = sec.getAttribute('id');
    });
    navBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-target') === current);
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ── HEADER SOMBRA ── */
  var header = document.querySelector('header');
  window.addEventListener('scroll', function () {
    if (!header) return;
    header.style.boxShadow = window.scrollY > 60
      ? '0 4px 30px rgba(21,96,176,0.18)'
      : '0 2px 20px rgba(21,96,176,0.08)';
  }, { passive: true });

  /* ── SCROLL REVEAL ── */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ── FILTRO PORTFÓLIO ── */
  var filters = document.querySelectorAll('.port-filter');
  var cards   = document.querySelectorAll('.port-card[data-cat]');

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filtro = this.getAttribute('data-filter');
      filters.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');
      cards.forEach(function (card) {
        if (filtro === 'all' || card.getAttribute('data-cat') === filtro) {
          card.style.display = '';
          setTimeout(function() {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(function () { card.style.display = 'none'; }, 280);
        }
      });
    });
  });

  /* ── TRANSIÇÃO DOS CARDS ── */
  cards.forEach(function(card) {
    card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
  });

});

(function () {
  var s = document.createElement('style');
  s.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
  document.head.appendChild(s);
})();
