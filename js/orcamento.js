document.addEventListener('DOMContentLoaded', function () {

  var form       = document.getElementById('orcForm');
  var btnEnviar  = document.getElementById('orcBtnEnviar');
  var modal      = document.getElementById('orcModal');
  var modalClose = document.getElementById('orcModalClose');
  var modalNome  = document.getElementById('orcModalNome');

  /* ── VALIDAÇÃO ── */
  function validarCampo(input) {
    var field = input.closest('.field');
    if (!field) return true;
    var val = input.value.trim();

    // Campos opcionais (sem asterisco no label)
    var label = field.querySelector('label');
    var obrigatorio = label && label.textContent.includes('*');
    if (!obrigatorio && input.tagName !== 'SELECT') return true;

    var vazio = val === '';
    var emailErrado = input.type === 'email' && val !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    var telErrado = input.id === 'oTel' && val !== '' && val.replace(/\D/g, '').length < 8;

    var invalido = vazio || emailErrado || telErrado;
    field.classList.toggle('invalido', invalido);
    input.classList.toggle('erro', invalido);
    return !invalido;
  }

  // Limpa erro ao digitar
  if (form) {
    form.querySelectorAll('input, textarea').forEach(function (el) {
      el.addEventListener('input', function () { validarCampo(this); });
    });
  }

  /* ── ENVIO ── */
  if (btnEnviar) {
    btnEnviar.addEventListener('click', function () {
      var campos = ['oNome', 'oEmail', 'oTel', 'oEmpresa', 'oMsg'];
      var ok = true;

      campos.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && !validarCampo(el)) ok = false;
      });

      if (!ok) {
        // Scroll até o primeiro erro
        var primeiro = form.querySelector('.invalido');
        if (primeiro) {
          var top = primeiro.getBoundingClientRect().top + window.pageYOffset - 100;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
        return;
      }

      // Estado carregando
      btnEnviar.disabled = true;
      btnEnviar.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 1s linear infinite"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg> Enviando...';

      setTimeout(function () {
        var nome = document.getElementById('oNome').value.trim().split(' ')[0];
        if (modalNome) modalNome.textContent = nome;
        if (modal) modal.classList.add('show');

        // Limpa campos obrigatórios
        ['oNome', 'oCargo', 'oEmail', 'oTel', 'oEmpresa', 'oSegmento', 'oSite', 'oMsg'].forEach(function (id) {
          var el = document.getElementById(id);
          if (el) { el.value = ''; el.classList.remove('erro'); }
        });
        var selects = ['oOrcamento', 'oComo'];
        selects.forEach(function (id) {
          var el = document.getElementById(id);
          if (el) el.selectedIndex = 0;
        });
        form.querySelectorAll('.invalido').forEach(function (f) { f.classList.remove('invalido'); });
        form.querySelectorAll('input[type="checkbox"]').forEach(function (cb) { cb.checked = false; });

        btnEnviar.disabled = false;
        btnEnviar.innerHTML = 'Enviar Proposta <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>';
      }, 1000);
    });
  }

  /* ── MODAL ── */
  function fecharModal() {
    if (modal) modal.classList.remove('show');
  }
  if (modalClose) modalClose.addEventListener('click', fecharModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) fecharModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fecharModal();
  });

  /* ── FILTRO PORTFÓLIO (caso esteja na index) ── */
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
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(function () { card.style.display = 'none'; }, 250);
        }
      });
    });
  });

});

/* ── SPIN ── */
(function () {
  var s = document.createElement('style');
  s.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
  document.head.appendChild(s);
})();
