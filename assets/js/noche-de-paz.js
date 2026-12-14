/* Artículo «Noche de paz»: botones de audio con cursor sobre la partitura.
   <figure class="tm-ndp-fig" data-ndp="original"><img src="/assets/img/noche-de-paz/original.svg"></figure>
   <button class="tm-ndp-btn" data-src="/assets/audio/noche-de-paz/x.mp3" data-fig="original" [data-pent="1"]>
   Al cargar, cada <img> se cambia por el SVG en línea (el mismo dibujo de Verovio) para poder señalar las notas.
   Los tiempos salen de <nombre>.json (tools/gen-noche-de-paz-verovio.mjs): [[negras desde el principio, [ids]], …].
   data-pent: en la figura de comparación, qué pentagrama corresponde al audio (1 = arriba, 2 = abajo).
   Un solo reproductor para toda la página: al pulsar otro botón se para el anterior. */
(function () {
  'use strict';
  var SEG_NEGRA = 60 / (36 * 1.5);   // negra con puntillo = 36, como el audio (tools/paginas-src/noche_de_paz.py)
  var BASE = '/assets/img/noche-de-paz/';
  var audio = null, activo = null, raf = 0, figs = {};

  if (!document.getElementById('tm-ndp-css')) {
    var st = document.createElement('style'); st.id = 'tm-ndp-css';
    st.textContent = '.tm-ndp-botones{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0 6px}' +
      '.tm-ndp-btn{font:inherit;font-weight:800;padding:10px 16px;border:none;border-radius:6px;background:#1a1a1a;color:#fff;cursor:pointer;min-height:44px}' +
      '.tm-ndp-btn.tm-2{background:#f5f2ea;color:#1a1a1a;border:1px solid #d8d0b8}' +
      '.tm-ndp-btn[aria-pressed="true"]{background:#8b6914;border-color:#8b6914;color:#fff}' +
      '.tm-ndp-btn:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}' +
      '.tm-ndp-fig{overflow-x:auto;-webkit-overflow-scrolling:touch}' +
      '.tm-ndp-lienzo{position:relative;margin:0 auto;max-width:720px}' +
      '.tm-ndp-fig img,.tm-ndp-lienzo svg{display:block;width:100%;max-width:720px;height:auto;margin:0 auto}' +
      '.tm-ndp-cur{position:absolute;width:22px;margin-left:-11px;background:rgba(31,95,166,.16);border-radius:4px;pointer-events:none;display:none;z-index:0}' +
      '.tm-ndp-lienzo svg{position:relative;z-index:1}' +
      '.tm-ndp-lienzo .tm-ndp-on{fill:#1f5fa6;color:#1f5fa6}' +
      '@media(max-width:640px){.tm-ndp-lienzo,.tm-ndp-fig img{width:600px;max-width:none}.tm-ndp-lienzo svg{max-width:none}' +
      '.tm-ndp-fig.tm-ndp-corta .tm-ndp-lienzo,.tm-ndp-fig.tm-ndp-corta img{width:100%}}';
    document.head.appendChild(st);
  }

  /* Cambia el <img> por el SVG en línea y carga sus tiempos; si algo falla, se queda la imagen sin cursor */
  function prepara(fig) {
    var nombre = fig.getAttribute('data-ndp'), img = fig.querySelector('img');
    if (!nombre || !img || !window.fetch) return;
    Promise.all([fetch(BASE + nombre + '.svg').then(function (r) { if (!r.ok) throw 0; return r.text(); }),
                 fetch(BASE + nombre + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })]).then(function (res) {
      var lienzo = document.createElement('div'); lienzo.className = 'tm-ndp-lienzo';
      lienzo.innerHTML = res[0];
      var svg = lienzo.querySelector('svg');
      if (!svg) return;
      svg.removeAttribute('width'); svg.removeAttribute('height');
      svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', img.getAttribute('alt') || '');
      var cur = document.createElement('div'); cur.className = 'tm-ndp-cur'; lienzo.appendChild(cur);
      img.parentNode.replaceChild(lienzo, img);
      figs[nombre] = { fig: fig, lienzo: lienzo, svg: svg, cur: cur, tm: res[1] };
    }).catch(function () {});
  }

  function pentDe(el) {
    var st = el.closest('g.staff'), m = st && st.parentNode;
    if (!st || !m) return 0;
    return Array.prototype.filter.call(m.children, function (c) { return c.classList && c.classList.contains('staff'); }).indexOf(st) + 1;
  }

  function apaga(f) {
    Array.prototype.forEach.call(f.svg.querySelectorAll('.tm-ndp-on'), function (n) { n.classList.remove('tm-ndp-on'); });
  }

  function marca(f, pent, t) {
    var q = t / SEG_NEGRA, i = -1;
    for (var k = 0; k < f.tm.length; k++) { if (f.tm[k][0] <= q + 0.02) i = k; else break; }
    if (i === f.ult) return;
    f.ult = i; apaga(f);
    if (i < 0) { f.cur.style.display = 'none'; return; }
    var notas = f.tm[i][1].map(function (id) { return f.svg.querySelector('[id="' + id + '"]'); })
      .filter(function (n) { return n && (!pent || pentDe(n) === pent); });
    if (!notas.length) return;
    notas.forEach(function (n) { n.classList.add('tm-ndp-on'); });
    var base = f.lienzo.getBoundingClientRect(), r = notas[0].getBoundingClientRect();
    var rs = (notas[0].closest('g.system') || f.svg).getBoundingClientRect();
    var x = r.left + r.width / 2 - base.left;
    f.cur.style.left = x + 'px'; f.cur.style.top = (rs.top - base.top - 4) + 'px'; f.cur.style.height = (rs.height + 8) + 'px';
    f.cur.style.display = 'block';
    var fig = f.fig;   // en el móvil la partitura se desliza: que el cursor no se salga de la vista
    if (fig.scrollWidth > fig.clientWidth) {
      var vis = x - fig.scrollLeft;
      if (vis < 30 || vis > fig.clientWidth - 30) fig.scrollLeft = Math.max(0, x - fig.clientWidth / 3);
    }
  }

  function bucle() {
    if (!audio || !activo) return;
    var f = figs[activo.getAttribute('data-fig')];
    if (f) marca(f, Number(activo.getAttribute('data-pent')) || 0, audio.currentTime);
    raf = requestAnimationFrame(bucle);
  }

  function parar() {
    cancelAnimationFrame(raf);
    if (audio) { audio.pause(); audio.currentTime = 0; }
    if (activo) {
      var f = figs[activo.getAttribute('data-fig')];
      if (f) { apaga(f); f.cur.style.display = 'none'; f.ult = null; }
      activo.setAttribute('aria-pressed', 'false'); activo.textContent = activo.getAttribute('data-txt');
    }
    activo = null;
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.tm-ndp-btn') : null;
    if (!b) return;
    var era = activo === b;
    parar();
    if (era) return;
    if (!audio) { audio = new Audio(); audio.addEventListener('ended', parar); }
    audio.src = b.getAttribute('data-src');
    if (!b.getAttribute('data-txt')) b.setAttribute('data-txt', b.textContent);
    activo = b; b.setAttribute('aria-pressed', 'true'); b.textContent = '■ Parar: ' + b.getAttribute('data-txt').replace(/^▶\s*/, '');
    var mio = b;   // si se pulsa otro botón antes de que arranque, la promesa de este no debe parar el nuevo
    audio.play().then(function () { if (activo === mio) { cancelAnimationFrame(raf); raf = requestAnimationFrame(bucle); } })
      .catch(function () { if (activo === mio) parar(); });
  });

  function inicio() { Array.prototype.forEach.call(document.querySelectorAll('.tm-ndp-fig[data-ndp]'), prepara); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicio); else inicio();
})();
