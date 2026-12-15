(function () {
  // Menu no celular
  var toggle = document.querySelector('.top__toggle');
  var nav = document.getElementById('menu');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  // Tema escuro / claro
  var root = document.documentElement, tbtn = document.getElementById('theme');
  function paintTheme() {
    var light = root.getAttribute('data-theme') === 'light';
    tbtn.setAttribute('aria-pressed', light);
    tbtn.setAttribute('aria-label', light ? 'Mudar para o modo escuro' : 'Mudar para o modo claro');
  }
  paintTheme();
  tbtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.classList.add('theme-anim');
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('caadiv-theme', next); } catch (e) {}
    paintTheme();
    setTimeout(function () { root.classList.remove('theme-anim'); }, 450);
  });

  // Aviso curto
  var toast = document.getElementById('toast'), timer;
  function say(msg) {
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(timer); timer = setTimeout(function () { toast.classList.remove('show'); }, 1800);
  }

  // Copiar cor
  document.querySelectorAll('.swatch').forEach(function (b) {
    b.addEventListener('click', function () {
      var hex = b.dataset.hex;
      if (navigator.clipboard) navigator.clipboard.writeText(hex).then(function () { say(hex + ' copiado'); }, function () { say(hex); });
      else say(hex);
    });
  });

  // Molduras
  var form = document.getElementById('mold-form');
  var view = document.getElementById('m-view');
  var svg = document.getElementById('m-svg');
  var dl = document.getElementById('m-dl');
  function updateFrame() {
    var d = new FormData(form);
    var name = d.get('prop') + '-' + d.get('ori') + '-' + d.get('aca');
    var path = 'assets/molduras/' + d.get('cor') + '/' + name + '.svg';
    svg.src = path; dl.href = path; dl.setAttribute('download', d.get('cor') + '-' + name + '.svg');
    view.dataset.ori = d.get('ori');
  }
  form.addEventListener('change', updateFrame);
  updateFrame();

  // Ampliar imagens
  var dlg = document.getElementById('zoom');
  var big = dlg.querySelector('img'), cap = dlg.querySelector('p');
  document.querySelectorAll('img[data-zoom]').forEach(function (img) {
    function open() {
      big.src = img.currentSrc || img.src; big.alt = img.alt;
      var label = img.parentElement.querySelector('span');
      cap.textContent = label ? label.textContent : img.alt;
      if (dlg.showModal) dlg.showModal();
    }
    img.addEventListener('click', open);
    img.tabIndex = 0;
    img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
})();
