(function () {
  var d = document;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer: fine)').matches;

  /* ---------- nav ---------- */
  var nav = d.querySelector('.nav');
  var menuBtn = d.querySelector('.menu-btn');
  var links = d.getElementById('menu');
  function closeMenu() { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  function onScroll() { nav.classList.toggle('scrolled', scrollY > 20); }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- aparición + contadores ---------- */
  function count(el) {
    var to = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reduce || !to) { el.textContent = pre + to + suf; return; }
    var t0 = performance.now(), dur = 1400;
    (function step(t) {
      var k = Math.min(1, (t - t0) / dur);
      k = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + Math.round(to * k) + suf;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(count);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  d.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  /* ---------- luz que sigue al cursor ---------- */
  var spot = d.querySelector('.spot');
  if (fine && !reduce && spot) {
    spot.classList.add('on');
    var tx = innerWidth / 2, ty = innerHeight / 3, x = tx, y = ty;
    addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      spot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- inclinación 3D de tarjetas ---------- */
  if (fine && !reduce) {
    d.querySelectorAll('.tilt').forEach(function (el) {
      var max = +el.dataset.tilt || 8;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', px * 100 + '%');
        el.style.setProperty('--my', py * 100 + '%');
        el.style.transform = 'perspective(900px) rotateX(' + ((0.5 - py) * max).toFixed(2) + 'deg) rotateY(' + ((px - 0.5) * max).toFixed(2) + 'deg) translateZ(0)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- calculadora ---------- */
  var monto = d.getElementById('monto');
  var abono = d.getElementById('abono');
  var planBtn = d.getElementById('planBtn');
  var fmt = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 });
  function set(id, v) { d.getElementById(id).textContent = v; }
  function pct(i) { return ((i.value - i.min) / (i.max - i.min)) * 100 + '%'; }
  function calc() {
    var m = +monto.value, a = +abono.value;
    var weeks = Math.ceil(m / a);
    var months = weeks / 4.345;
    var plazo = months >= 24
      ? (months / 12).toFixed(1).replace('.0', '') + ' años aprox.'
      : Math.round(months) + ' meses aprox.';
    set('montoOut', fmt.format(m));
    set('abonoOut', fmt.format(a));
    set('rMonto', fmt.format(m));
    set('rAbono', fmt.format(a) + ' / semana');
    set('rPlazo', weeks + ' semanas · ' + plazo);
    monto.style.setProperty('--p', pct(monto));
    abono.style.setProperty('--p', pct(abono));
    var msg = 'Hola, me interesa un plan de ' + fmt.format(m) + ' en abonos de ' + fmt.format(a) + ' por semana.';
    planBtn.href = 'https://wa.me/520000000000?text=' + encodeURIComponent(msg);
  }
  monto.addEventListener('input', calc);
  abono.addEventListener('input', calc);
  calc();

  set('y', new Date().getFullYear());
})();
