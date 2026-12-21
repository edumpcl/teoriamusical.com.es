/* Mapa formal: la estructura de una obra real (A, B, A…) como una barra de secciones proporcionales a sus compases. Al pulsar una sección se
   ve su comienzo con las dos manos (sistema de piano dibujado con Verovio) y se puede oír; «Escuchar toda la obra» la toca entera (con las repeticiones) y va
   iluminando la sección que suena.

   Uso:  <div class="tm-mf" data-obra="minueto-sol"></div>  +  <script src="/assets/js/formas/minueto-sol.js"></script> (los datos, que genera
   tools/gen-formas.py a partir del MIDI de una edición de dominio público) + tm-mei.js, tm-notacion.js y tm-piano-audio.js.
   En una suite (datos con «movs»), cada sección es un movimiento: se oye su comienzo y no hay «toda la obra». */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };

  var CSS = [
    '.tm-mf{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:20px;margin:24px 0;position:relative;box-shadow:0 10px 30px rgba(0,0,0,.05);color:#1a1a1a}',
    '.tm-mf::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#8b6914;border-radius:12px 12px 0 0}',
    '.tm-mf-tit{font-weight:800;font-size:1.05rem;margin:0}',
    '.tm-mf-autor{font-size:.9rem;color:#514232;margin:2px 0 14px}',
    '.tm-mf-grupos{display:flex;gap:4px;margin:8px 0 0}',
    '.tm-mf-grupo{flex:1 1 0;min-width:var(--mf-min,44px);font-size:.78rem;font-weight:700;color:#514232;text-align:center;border-bottom:2px solid #b9ab8c;padding-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.tm-mf-barra{display:flex;gap:4px;align-items:stretch;margin:6px 0 4px;position:relative}',
    '.tm-mf-seg{flex:1 1 0;min-width:var(--mf-min,44px);min-height:64px;border:2px solid transparent;border-radius:8px;padding:6px 6px 5px;cursor:pointer;font-family:inherit;color:#fff;text-align:left;display:flex;flex-direction:column;justify-content:space-between;opacity:.82;transition:opacity .15s,transform .15s;overflow:hidden}',
    '.tm-mf-seg:hover{opacity:1}',
    '.tm-mf-seg[aria-pressed="true"]{opacity:1;border-color:#1a1a1a;box-shadow:0 0 0 2px #fff inset}',
    '.tm-mf-seg.tm-suena{opacity:1;transform:translateY(-3px);box-shadow:0 6px 14px rgba(0,0,0,.25)}',
    '.tm-mf-seg b{font-size:1.25rem;line-height:1;font-family:Georgia,"Times New Roman",serif}',
    '.tm-mf-seg span{font-size:.72rem;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.tm-mf-seg:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}',
    '.tm-mf-prog{position:absolute;top:-6px;bottom:-6px;width:3px;background:#1a1a1a;border-radius:2px;pointer-events:none;display:none}',
    '.tm-mf-ayuda{font-size:.85rem;color:#514232;margin:6px 0 0}',
    '.tm-mf-ctr{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 4px}',
    '.tm-mf-btn{font:inherit;font-weight:800;padding:10px 16px;border:none;border-radius:6px;background:#1a1a1a;color:#fff;cursor:pointer;min-height:44px}',
    '.tm-mf-btn.tm-2{background:#f5f2ea;color:#1a1a1a;border:1px solid #d8d0b8}',
    '.tm-mf-btn:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}',
    '.tm-mf-panel{margin-top:14px;border-top:1px solid #e8e0cc;padding-top:14px}',
    '.tm-mf-ptit{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;margin:0 0 6px;font-weight:800;font-size:1.02rem}',
    '.tm-mf-chip{display:inline-grid;place-items:center;min-width:34px;padding:0 8px;box-sizing:border-box;height:34px;border-radius:8px;color:#fff;font-family:Georgia,"Times New Roman",serif;font-size:1.15rem}',
    '.tm-mf-desc{margin:0 0 10px;line-height:1.55}',
    '.tm-mf-pent{background:#fdfcf9;border:1px solid #e8e0cc;border-radius:8px;padding:6px 4px;margin:8px 0;overflow:hidden}',
    '.tm-mf-fila{display:flex;align-items:flex-start;gap:6px}',
    '.tm-mf-orig{padding:10px 8px;background:#fff}',
    '.tm-mf-orig img{display:block;width:100%;height:auto;margin:0 auto}',
    '.tm-mf-lienzo{position:relative;margin:0 auto}',
    '.tm-mf-cur{position:absolute;width:22px;margin-left:-11px;background:rgba(31,95,166,.16);border-radius:4px;pointer-events:none;display:none;z-index:2}',
    '.tm-mf-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 4px;position:sticky;top:4.6rem;z-index:30;background:#fff;padding:6px 0}',
    '.tm-mf-num{font-size:.75rem;color:#6b5b45;min-width:2.6em;padding-top:30px;text-align:right}',
    '.tm-mf-dib{flex:1;min-width:0}',
    '.tm-mf-dib svg{display:block;max-width:100%;height:auto}',
    '.tm-mf-nota{font-size:.8rem;color:#6b5b45;margin:4px 0 0}',
    '@media(max-width:560px){.tm-mf{padding:14px;--mf-min:30px}.tm-mf-seg{padding:6px 3px 4px}.tm-mf-seg b{font-size:1.05rem}.tm-mf-grupo{font-size:.7rem}.tm-mf-seg span{display:none}.tm-mf-fila{display:block}.tm-mf-num{padding:4px 0 0 4px;text-align:left;min-width:0}}'
  ].join('');

  function css() {
    if (document.getElementById('tm-mf-css')) return;
    var st = document.createElement('style'); st.id = 'tm-mf-css'; st.textContent = CSS; document.head.appendChild(st);
  }
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };

  /* Eventos de audio [midi, inicio, dur] (en negras) entre a y b (en negras desde el principio de la obra) */
  function trozo(audio, a, b) {
    var ev = [];
    for (var i = 0; i < audio.length; i++) { var e = audio[i]; if (e[1] >= a - 1e-6 && e[1] < b - 1e-6) ev.push([e[0], e[1] - a, Math.min(e[2], b - e[1])]); }
    return { ev: ev };
  }

  function montar(el) {
    var d = window.tmFormas && window.tmFormas[el.getAttribute('data-obra')];
    if (!d) return;
    var suite = !!d.movs;
    // en las páginas en inglés, los textos «_en» de los datos (si los hay) sustituyen a los españoles
    var trad = function (o, ks) { var c = {}, k; for (k in o) c[k] = o[k]; if (EN) ks.forEach(function (x) { if (o[x + '_en']) c[x] = o[x + '_en']; }); return c; };
    d = trad(d, ['titulo', 'autor', 'fuente', 'licencia']);
    var secs = d.secciones.map(function (s) { return trad(s, ['etiqueta', 'nombre', 'desc', 'grupo']); });
    var uid = 'mf' + Math.random().toString(36).slice(2, 7);
    var peso = function (s) { return suite ? 1 : (s.hasta - s.desde + 1) * (s.repite ? 2 : 1); };
    // «grupo» opcional (p. ej. Exposición / Desarrollo / Reexposición): una llave sobre las secciones seguidas del mismo grupo
    function gruposHtml() {
      if (!secs.some(function (s) { return s.grupo; })) return '';
      var g = [];
      secs.forEach(function (s) {
        var ult = g[g.length - 1];
        if (ult && ult.n === (s.grupo || '')) { ult.p += peso(s); ult.k++; } else g.push({ n: s.grupo || '', p: peso(s), k: 1 });
      });
      return '<div class="tm-mf-grupos" aria-hidden="true">' + g.map(function (x) {
        return '<div class="tm-mf-grupo" style="flex-grow:' + x.p + ';min-width:calc(' + x.k + ' * var(--mf-min,44px) + ' + ((x.k - 1) * 4) + 'px)' + (x.n ? '' : ';border-color:transparent') + '">' + esc(x.n) + '</div>';
      }).join('') + '</div>';
    }
    el.innerHTML = '<p class="tm-mf-tit">' + T('Mapa formal', 'Form map') + ': ' + esc(d.titulo) + '</p>'
      + '<p class="tm-mf-autor">' + esc(d.autor) + '</p>'
      + gruposHtml()
      + '<div class="tm-mf-barra" role="group" aria-label="' + T('Secciones de la obra', 'Sections of the piece') + '">'
      + secs.map(function (s, i) {
        var sub = suite ? (s.nombre) : (T('cc. ', 'bars ') + s.desde + '–' + s.hasta + (s.repite ? ' ×2' : ''));
        return '<button type="button" class="tm-mf-seg" data-i="' + i + '" aria-pressed="false" style="flex-grow:' + peso(s) + ';background:' + s.color + '" aria-label="' + esc(s.etiqueta + ': ' + s.nombre + (suite ? '' : ', ' + T('compases ', 'bars ') + s.desde + '–' + s.hasta + (s.repite ? T(', se repite', ', repeated') : ''))) + '"><b>' + esc(s.etiqueta) + '</b><span>' + esc(sub) + '</span></button>';
      }).join('') + '<div class="tm-mf-prog" aria-hidden="true"></div></div>'
      + '<p class="tm-mf-ayuda">' + (suite ? T('Cada bloque es un movimiento. Púlsalo para verlo entero en la partitura y oírlo con sus repeticiones.', 'Each block is a movement. Press it to see it whole in the score and hear it with its repeats.')
        : T('El ancho de cada bloque es proporcional a sus compases (con las repeticiones). Pulsa una sección para verla entera en la partitura y oírla.', 'Each block is as wide as its bars (with repeats). Press a section to see it in full in the score and hear it.')) + '</p>'
      + '<div class="tm-mf-ctr">' + (suite || d.todaLaObra === false ? '' : '<button type="button" class="tm-mf-btn" data-a="todo">▶ ' + T('Escuchar toda la obra', 'Play the whole piece') + '</button>')
      + '<button type="button" class="tm-mf-btn tm-2" data-a="parar" hidden>■ ' + T('Parar', 'Stop') + '</button></div>'
      + '<div class="tm-mf-panel" aria-live="polite"></div>'
      + (d.fuente ? '<p class="tm-mf-nota">' + T('Partitura y audio: ', 'Score and audio: ') + esc(d.fuente) + (d.licencia ? ' (' + esc(d.licencia) + ')' : '') + (secs.some(function (x) { return x.partitura; })
          ? (d.grabada ? T('. Los fragmentos son de esa partitura.', '. The excerpts are taken from that score.') : T('. Los fragmentos son los de la partitura original de esa edición.', '. The excerpts are taken from the original score of that edition.'))
          : T('. Se dibujan los primeros compases de cada sección con las dos manos, sin trinos ni mordentes.', '. The first bars of each section are shown with both hands, without trills or mordents.')) + '</p>' : '');
    var segs = [].slice.call(el.querySelectorAll('.tm-mf-seg')), panel = el.querySelector('.tm-mf-panel');
    var bTodo = el.querySelector('[data-a="todo"]'), bParar = el.querySelector('[data-a="parar"]'), prog = el.querySelector('.tm-mf-prog'), barra = el.querySelector('.tm-mf-barra');
    var actual = -1, anim = null, tocando = false, seguir = true;

    function fuenteDe(i) {   // datos de audio y de notación de la sección i; «tramos»: dónde suena dentro del audio (en negras)
      var s = secs[i];
      if (suite) { var m = d.movs[s.id]; return { audio: m.audio, bpm: m.bpm, armadura: m.armadura, compas: m.compas, claves: m.claves, melodia: m.muestra, numeroDe: m.muestra ? m.muestra[0].n : 0, tramos: [[s.id, 0, m.total]] }; }
      return { audio: d.audio, bpm: d.bpm, armadura: s.armadura, compas: d.compas, claves: s.claves, melodia: s.melodia, numeroDe: s.numeroDe,
        tramos: d.recorrido.filter(function (r) { return r[0] === s.id; }) };
    }

    /* El comienzo de la sección con las DOS manos (sistema de piano con llave): c.p = [capas de la derecha, capas de la izquierda] */
    function dibujarMelodia(cont, f) {
      var compases = f.melodia, porFila = window.innerWidth < 640 ? 2 : 4, html = '';
      // compases muy llenos (semicorcheas seguidas): la mitad por fila, para que no se amontonen
      var maxEv = Math.max.apply(null, compases.map(function (c) {
        return Math.max.apply(null, c.p.map(function (mano) { return Math.max.apply(null, mano.map(function (capa) { return capa.length; })); }));
      }));
      if (maxEv > 9) porFila = Math.max(1, porFila / 2);
      var numero = function (k) { var n = compases[k].n - compases[0].n + f.numeroDe; return n <= 0 ? T('anacr.', 'pickup') : T('c. ', 'b. ') + n; };
      // filas de «porFila» compases; la anacrusa (número ≤ 0) va de propina en la primera fila
      var extra = (compases.length && compases[0].n - compases[0].n + f.numeroDe <= 0) ? 1 : 0, filas = [];
      for (var k = 0; k < compases.length; k += (k === 0 ? porFila + extra : porFila)) filas.push(compases.slice(k, k + (k === 0 ? porFila + extra : porFila)));
      // una última fila de un solo compás se une a la anterior
      // (solo en filas anchas: en el móvil, con las dos manos, no caben más)
      if (porFila >= 4 && filas.length > 1 && filas[filas.length - 1].length === 1) filas[filas.length - 2] = filas[filas.length - 2].concat(filas.pop());
      filas.forEach(function (fl) { html += '<div class="tm-mf-fila"><div class="tm-mf-num">' + numero(compases.indexOf(fl[0])) + '</div><div class="tm-mf-dib"></div></div>'; });
      cont.innerHTML = html;
      var dibs = cont.querySelectorAll('.tm-mf-dib');
      for (var r = 0; r < dibs.length; r++) {
        var trozoC = filas[r];
        var fila = { armadura: f.armadura, llave: true, cortesia: true, pentagramas: [0, 1].map(function (m) {
          return { clave: f.claves[m], compases: trozoC.map(function (c) { return c.p[m].length > 1 ? c.p[m] : c.p[m][0]; }) };
        }) };
        if (r === 0) { fila.num = f.compas[0]; fila.den = f.compas[1]; }
        var ancho = Math.max(220, dibs[r].clientWidth || 300);
        try { window.tmNotacion.dibujarAAncho(dibs[r], fila, ancho, { escala: 0.95, id: uid + 'f' + r, alt: T('Comienzo de la sección ', 'Beginning of section ') + secs[actual].etiqueta + T(', las dos manos', ', both hands') }); }
        catch (e) { dibs[r].textContent = T('(no se ha podido dibujar este fragmento)', '(this fragment could not be drawn)'); }
      }
    }

    function elegir(i) {
      actual = i;
      segs.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
      var s = secs[i], f = fuenteDe(i);
      panel.innerHTML = '<p class="tm-mf-ptit"><span class="tm-mf-chip" style="background:' + s.color + '">' + esc(s.etiqueta) + '</span>' + esc(s.nombre)
        + (suite ? (s.fragmento ? ' <small style="font-weight:400;color:#514232">· ' + (s.fragmento[0] < 1 ? T('anacrusa y compases ', 'pickup and bars ') + '1' : T('compases ', 'bars ') + s.fragmento[0]) + '–' + s.fragmento[1] + '</small>' : '')
          : ' <small style="font-weight:400;color:#514232">· ' + T('compases ', 'bars ') + s.desde + '–' + s.hasta + (s.repite ? T(' (se repite)', ' (repeated)') : '') + '</small>') + '</p>'
        + '<p class="tm-mf-desc">' + esc(s.desc) + '</p>'
        + '<div class="tm-mf-ctl"><button type="button" class="tm-mf-btn tm-2" data-a="sec">▶ ' + (suite ? T('Escuchar este movimiento', 'Play this movement') : T('Escuchar esta sección', 'Play this section')) + '</button>'
        + '<button type="button" class="tm-mf-btn" data-a="pstop"' + (tocando ? '' : ' hidden') + '>■ ' + T('Parar', 'Stop') + '</button></div>'
        + '<div class="tm-mf-pent"></div>';
      var pent = panel.querySelector('.tm-mf-pent');
      if (s.partitura) {
        // la partitura ORIGINAL de la edición (dibujada con LilyPond desde su .ly): ancha (4 compases por línea) o de móvil (2)
        var p = s.partitura, px = function (mm) { return Math.round(mm * 3.8); };
        pent.className += ' tm-mf-orig';
        pent.innerHTML = '<div class="tm-mf-lienzo" style="max-width:' + px(p.a[0]) + 'px"><picture><source media="(max-width: 640px)" srcset="' + p.img + '-m.svg" width="' + px(p.m[0]) + '" height="' + px(p.m[1]) + '">'
          + '<img src="' + p.img + '.svg" width="' + px(p.a[0]) + '" height="' + px(p.a[1]) + '" alt="' + esc((suite ? T('Comienzo de ', 'Opening of ') + s.nombre : T('Sección ', 'Section ') + s.etiqueta + ' (' + T('compases ', 'bars ') + s.desde + '–' + s.hasta + ')') + T(' en la partitura original, las dos manos', ' in the original score, both hands')) + '" decoding="async" style="max-width:' + px(p.a[0]) + 'px"></picture><div class="tm-mf-cur" aria-hidden="true"></div></div>';
      } else {
        window.tmNotacion.trasPintar(function () { dibujarMelodia(pent, f); });
      }
      panel.querySelector('[data-a="sec"]').addEventListener('click', function () { tocarSecciones([i], false); });
      panel.querySelector('[data-a="pstop"]').addEventListener('click', parar);
    }

    function parar() {
      if (window.tmPiano && window.tmPiano.stopAll) window.tmPiano.stopAll();
      if (anim) cancelAnimationFrame(anim);
      anim = null; tocando = false;
      segs.forEach(function (b) { b.classList.remove('tm-suena'); });
      prog.style.display = 'none';
      bParar.hidden = true;
      var cu = panel.querySelector('.tm-mf-cur'), ps = panel.querySelector('[data-a="pstop"]');
      if (cu) cu.style.display = 'none';
      if (ps) ps.hidden = true;
    }

    /* El cursor sigue al audio sobre la partitura original: el audio toca las repeticiones (tiempo «sonando») y la partitura las dibuja
       una vez, así que primero se pasa del tiempo sonando al de la partitura (d.desp: trozos [sonando, partitura, largo], en negras);
       luego, con las posiciones de las notas en el SVG (partitura.pos: [tiempo, x, sistema]), se interpola entre notas. */
    var ultimoUsuario = 0, sisPrevio = -1;
    ['wheel', 'touchmove', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { ultimoUsuario = performance.now(); }, { passive: true }); });
    function tiempoPartitura(desp, u) {
      for (var k = 0; k < desp.length; k++) if (u >= desp[k][0] - 1e-6 && u < desp[k][0] + desp[k][2] - 1e-6) return desp[k][1] + (u - desp[k][0]);
      return null;
    }
    function ponerCursor(i, desp, u) {
      var s = secs[i], cu = panel.querySelector('.tm-mf-cur'), img = panel.querySelector('.tm-mf-orig img');
      if (!cu || !img || !desp || !s.partitura || !s.partitura.pos || i !== actual) { if (cu) cu.style.display = 'none'; return; }
      var ts = tiempoPartitura(desp, u);
      if (ts === null) return;
      var pos = s.partitura.pos[/-m\.svg/.test(img.currentSrc || img.src) ? 'm' : 'a'], n = pos.n, vb = pos.vb, k = 0;
      while (k + 1 < n.length && n[k + 1][0] <= ts + 1e-6) k++;
      var x = n[k][1], sis = n[k][2];
      if (k + 1 < n.length && n[k + 1][2] === sis && n[k + 1][0] > n[k][0]) x += (n[k + 1][1] - x) * Math.min(1, (ts - n[k][0]) / (n[k + 1][0] - n[k][0]));
      var y = pos.sis[sis];
      cu.style.display = 'block';
      cu.style.left = ((x - vb[0]) / vb[2] * 100) + '%';
      cu.style.top = ((y[0] - vb[1]) / vb[3] * 100) + '%';
      cu.style.height = ((y[1] - y[0]) / vb[3] * 100) + '%';
      // desplazamiento automático: al cambiar de línea (y al empezar), si el sistema no se ve bien, se baja la página hasta él
      // (no si la persona acaba de mover la página ella misma)
      if (sis !== sisPrevio) {
        sisPrevio = sis;
        if (performance.now() - ultimoUsuario > 3500) {
          var r = cu.getBoundingClientRect();
          if (r.top < 170 || r.bottom > window.innerHeight - 30) window.scrollTo({ top: window.scrollY + r.top - 190, behavior: 'smooth' });
        }
      }
    }

    /* Toca una lista de secciones (con sus repeticiones si «conRepeticiones») e ilumina la que suena */
    function tocarSecciones(lista, conRepeticiones) {
      if (!window.tmPiano || !window.tmPiano.playEvents) return;
      parar();
      var ev = [], plan = [], t = 0;
      // toda la obra: el recorrido completo (con sus repeticiones); una sección: sus tramos seguidos la primera vez que suena (con sus
      // repeticiones propias, como en la partitura que se ve: A ×2 de un minueto sí; la exposición de una sonata, que se repite
      // entera, no repite su primer tema sola)
      var tramos;
      if (conRepeticiones) tramos = d.recorrido.slice();
      else if (suite) tramos = fuenteDe(lista[0]).tramos;
      else {
        var id0 = secs[lista[0]].id, k0 = d.recorrido.map(function (r) { return r[0]; }).indexOf(id0);
        tramos = [];
        for (var k = k0; k < d.recorrido.length && d.recorrido[k][0] === id0; k++) tramos.push(d.recorrido[k]);
      }
      tramos.forEach(function (r) {
        var i = secs.map(function (x) { return x.id; }).indexOf(r[0]), f = fuenteDe(i), seg = 60 / f.bpm;
        var tr = trozo(f.audio, r[1], r[2]);
        tr.ev.forEach(function (e) { ev.push({ midi: e[0], when: t + e[1] * seg, dur: Math.max(0.12, e[2] * seg * 0.95), vel: 0.8 }); });
        plan.push({ i: i, ini: t, fin: t + (r[2] - r[1]) * seg, a: r[1], seg: seg, desp: suite ? d.movs[secs[i].id].desp : d.desp });
        t += (r[2] - r[1]) * seg;
      });
      tocando = true; bParar.hidden = false; sisPrevio = -1; seguir = true;
      var ps = panel.querySelector('[data-a="pstop"]'); if (ps) ps.hidden = false;
      window.tmPiano.playEvents(ev);
      var t0 = performance.now() + 60;
      var total = t;
      var anchoTotal = segs.reduce(function (a, b) { return a + b.getBoundingClientRect().width; }, 0);
      (function paso() {
        if (!tocando) return;
        var ahora = (performance.now() - t0) / 1000;
        if (ahora > total + 0.3) { parar(); return; }
        var p = plan.filter(function (x) { return ahora >= x.ini && ahora < x.fin; })[0];
        segs.forEach(function (b, k) { b.classList.toggle('tm-suena', !!p && k === p.i); });
        // toda la obra: la partitura que se ve es la de la sección que suena (salvo que la persona haya elegido otra)
        if (p && seguir && conRepeticiones && p.i !== actual) { elegir(p.i); sisPrevio = -1; }
        if (p) ponerCursor(p.i, p.desp, p.a + (ahora - p.ini) / p.seg);
        if (p) {   // la línea de progreso, dentro del bloque que suena
          var b = segs[p.i], br = barra.getBoundingClientRect(), r = b.getBoundingClientRect();
          prog.style.display = 'block';
          prog.style.left = (r.left - br.left + (ahora - p.ini) / (p.fin - p.ini) * r.width) + 'px';
        }
        anim = requestAnimationFrame(paso);
      })();
    }

    segs.forEach(function (b, k) { b.addEventListener('click', window.tmNotacion.diferido(function () { seguir = false; elegir(k); })); });
    if (bTodo) bTodo.addEventListener('click', function () { tocarSecciones([], true); });
    bParar.addEventListener('click', parar);

    /* Verovio solo cuando el mapa está a punto de verse */
    var listo = false;
    function arrancar() { if (listo) return; listo = true; window.tmNotacion.listo().then(function () { elegir(0); }); }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); arrancar(); } }, { rootMargin: '300px' });
      io.observe(el);
    } else arrancar();
  }

  function iniciar() { css(); Array.prototype.forEach.call(document.querySelectorAll('.tm-mf[data-obra]'), montar); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
