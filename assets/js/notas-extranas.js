/* Ejemplos interactivos de notas extrañas (/diccionario-musical/notas-extranas/ y sus páginas; también en /en/).
   Cada <figure class="tm-ne" data-ne-id="ID"> trae la partitura como <img> (SVG de Verovio hecho por tools/gen-notas-extranas.js).
   Este script la cambia por el mismo SVG en línea y añade:
     · Escuchar / Escuchar sin notas extrañas / Parar (piano de tm-piano-audio.js, window.tmPiano.playEvents)
     · pulsar (o recorrer con las flechas) cada nota: dice si es real o qué nota extraña es y por qué
     · data-reto="np|fl|ap|ret|ant|esc|ped" o "todos": modo «ponte a prueba» (se ocultan colores y rótulos y hay que encontrarlas)
   Datos: /assets/js/notas-extranas/ID.es.json | ID.en.json (notas con id, tipo y explicación; eventos de audio con y sin). */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };
  var NOMBRES = {
    np: T('notas de paso', 'passing tones'), npa: T('notas de paso acentuadas', 'accented passing tones'), fl: T('floreos', 'neighbor tones'),
    ap: T('apoyaturas', 'appoggiaturas'), ret: T('retardos', 'suspensions'), ant: T('anticipaciones', 'anticipations'),
    esc: T('escapadas', 'escape tones'), ped: T('notas pedal', 'pedal points')
  };
  var UNO = {
    real: T('Nota real', 'Chord tone'), np: T('Nota de paso', 'Passing tone'), npa: T('Nota de paso acentuada', 'Accented passing tone'), fl: T('Floreo', 'Neighbor tone'),
    ap: T('Apoyatura', 'Appoggiatura'), ret: T('Retardo', 'Suspension'), ant: T('Anticipación', 'Anticipation'), esc: T('Escapada', 'Escape tone'), ped: T('Nota pedal', 'Pedal point')
  };
  var COLOR = { np: '#1565c0', npa: '#1565c0', fl: '#2e7d32', ap: '#c62828', ret: '#6a1b9a', ant: '#bf4300', esc: '#006b76', ped: '#5d4037', real: '#333' };

  var css = '.tm-ne{margin:1.5rem 0}.tm-ne-caja{overflow-x:auto;-webkit-overflow-scrolling:touch}' +
    '.tm-ne svg.tm-ne-svg{max-width:100%;height:auto;display:block;margin:0 auto;touch-action:manipulation}' +
    '.tm-ne svg .note{cursor:pointer}' +
    '.tm-ne-barra{display:flex;flex-wrap:wrap;gap:.5rem;margin:.6rem 0 .4rem;justify-content:center}' +
    '.tm-ne-barra button,.tm-ne-tipos button{font:inherit;font-size:.95rem;padding:.45rem .8rem;border-radius:.5rem;border:1px solid #c9c2b4;background:#fff;color:#1a1a1a;cursor:pointer;min-height:44px}' +
    '.tm-ne-barra button[aria-pressed=true],.tm-ne-tipos button[aria-pressed=true]{background:#1a1a1a;color:#fff;border-color:#1a1a1a}' +
    '.tm-ne-barra button:disabled{opacity:.5;cursor:default}' +
    '.tm-ne-info{min-height:3.2em;margin:.3rem auto 0;max-width:46rem;padding:.6rem .9rem;border-left:4px solid #c9c2b4;background:#faf8f3;border-radius:0 .4rem .4rem 0;font-size:.97rem;line-height:1.5}' +
    '.tm-ne-info b.tm-ne-t{display:inline-block;margin-right:.35rem}' +
    '.tm-ne-tipos{display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;margin:.5rem 0}.tm-ne-tipos[hidden],.tm-ne-barra button[hidden]{display:none}' +
    '.tm-ne .tm-ne-sel .notehead use{filter:drop-shadow(0 0 60px #f9a825) drop-shadow(0 0 30px #f9a825)}' +
    '.tm-ne .tm-ne-suena .notehead use{filter:drop-shadow(0 0 70px #42a5f5) drop-shadow(0 0 35px #42a5f5)}' +
    '.tm-ne--reto svg [class*=" ne-"] .notehead use,.tm-ne--reto svg [class*=" ne-"] .stem path,.tm-ne--reto svg [class*=" ne-"] .accid use,.tm-ne--reto svg [class*=" ne-"] .dots ellipse{fill:currentColor!important;stroke:currentColor!important}' +
    '.tm-ne--reto svg .dir.ne-r{display:none}' +
    '.tm-ne--reto svg .tm-ne-marca .notehead use{fill:#f9a825!important;stroke:#6d4c00;stroke-width:28px}' +
    '.tm-ne svg .tm-ne-mal .notehead use{fill:#9e9e9e!important}' +
    '.tm-ne-resumen{text-align:center;font-weight:600;margin:.4rem 0}.tm-nota{font-size:.95rem;color:#555}.tm-ne svg.tm-ne-svg:focus{outline:none}.tm-ne svg.tm-ne-svg:focus-visible{outline:3px solid #b26a00;outline-offset:4px}';

  function estilo() {
    if (document.getElementById('tm-ne-css')) return;
    var s = document.createElement('style'); s.id = 'tm-ne-css'; s.textContent = css; document.head.appendChild(s);
  }
  function boton(txt, fn) { var b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.addEventListener('click', fn); return b; }

  var activo = null;   // figura que suena
  function parar() {
    if (window.tmPiano && window.tmPiano.stopAll) window.tmPiano.stopAll();
    if (activo) { activo.timers.forEach(clearTimeout); activo.timers = []; activo.limpiaSuena(); activo = null; }
  }

  function montar(fig) {
    var id = fig.getAttribute('data-ne-id');
    var img = fig.querySelector('img');
    if (!id || !img || fig.getAttribute('data-ne-listo')) return;
    fig.setAttribute('data-ne-listo', '1');
    var base = fig.getAttribute('data-ne-json') || '/assets/js/notas-extranas/' + id + '.' + (EN ? 'en' : 'es') + '.json';
    Promise.all([
      fetch(img.getAttribute('src')).then(function (r) { if (!r.ok) throw 0; return r.text(); }),
      fetch(base).then(function (r) { if (!r.ok) throw 0; return r.json(); })
    ]).then(function (res) { construir(fig, img, res[0], res[1]); }, function () { fig.removeAttribute('data-ne-listo'); });
  }

  function construir(fig, img, svgTxt, datos) {
    estilo();
    var caja = document.createElement('div'); caja.className = 'tm-ne-caja';
    caja.innerHTML = svgTxt.replace(/<\?xml[^>]*>/, '');
    var svg = caja.querySelector('svg');
    if (!svg) return;
    svg.setAttribute('tabindex', '0');
    svg.setAttribute('role', 'group');
    var tituloSvg = svg.querySelector('title');
    var ancho = parseFloat(svg.getAttribute('width')) || 0;
    if (ancho) svg.style.minWidth = Math.round(ancho * 0.8) + 'px';   // en móvil no se encoge tanto que no se pueda pulsar una nota: se desplaza
    svg.setAttribute('aria-label', (tituloSvg ? tituloSvg.textContent : img.getAttribute('alt')) + ' ' + (fig.hasAttribute('data-ejercicio') ? T('Muévete por las notas con las flechas y márcalas con Intro o Espacio.', 'Move through the notes with the arrow keys and mark them with Enter or Space.') : T('Pulsa una nota (o usa las flechas) para saber qué es.', 'Tap a note (or use the arrow keys) to find out what it is.')));
    var vivo = document.createElement('span'); vivo.className = 'sr-only'; vivo.setAttribute('aria-live', 'polite'); caja.appendChild(vivo);
    img.parentNode.replaceChild(caja, img);

    var porId = {}; datos.notas.forEach(function (n) { porId[n.id] = n; });
    var notasSvg = datos.notas.map(function (n) { return { n: n, g: svg.querySelector('[id="' + n.id + '"]') }; }).filter(function (x) { return x.g; });
    // orden de lectura: por x y, en el mismo instante, de arriba abajo
    function centro(x) { var h = x.g.querySelector('.notehead') || x.g; var r = h.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }

    var info = document.createElement('div'); info.className = 'tm-ne-info'; info.setAttribute('aria-live', 'polite');
    info.textContent = T('Pulsa cualquier nota de la partitura para saber si es nota real o nota extraña, y por qué.', 'Tap any note in the score to find out whether it is a chord tone or a non-chord tone, and why.');
    var barra = document.createElement('div'); barra.className = 'tm-ne-barra';
    var reto = fig.getAttribute('data-reto');
    var estado = { modo: 'ver', marcas: {}, sel: null, timers: [], limpiaSuena: function () { svg.querySelectorAll('.tm-ne-suena').forEach(function (e) { e.classList.remove('tm-ne-suena'); }); } };

    function tocar(ev) {
      parar();
      var p = window.tmPiano; if (!p || !p.playEvents) return;
      activo = estado;
      var limpio = ev.map(function (e) { return { midi: e.midi, when: e.when, dur: e.dur }; });
      Promise.resolve(p.playEvents(limpio)).then(function (dur) {
        if (activo !== estado) return;
        ev.forEach(function (e) {
          estado.timers.push(setTimeout(function () { e.ids.forEach(function (i) { var g = svg.querySelector('[id="' + i + '"]'); if (g) g.classList.add('tm-ne-suena'); }); }, e.when * 1000 + 60));
          estado.timers.push(setTimeout(function () { e.ids.forEach(function (i) { var g = svg.querySelector('[id="' + i + '"]'); if (g) g.classList.remove('tm-ne-suena'); }); }, (e.when + e.dur) * 1000 + 60));
        });
        estado.timers.push(setTimeout(function () { if (activo === estado) activo = null; }, (dur || 1) * 1000));
      });
    }
    barra.appendChild(boton('▶ ' + T('Escuchar', 'Listen'), function () { tocar(datos.con); }));
    var ejercicio = fig.hasAttribute('data-ejercicio');
    var bSin = null;
    if (datos.sin) {
      var sinTxt = datos.tipos.length === 1 && datos.tipos[0] === 'ped' ? T('Sin la nota pedal', 'Without the pedal') : T('Sin notas extrañas', 'Without non-chord tones');
      bSin = boton('▶ ' + sinTxt, function () { tocar(datos.sin); });
      if (ejercicio) bSin.hidden = true;   // en el ejercicio, oírlo sin ellas daría la solución: se enseña al comprobar
      barra.appendChild(bSin);
    }
    barra.appendChild(boton('■ ' + T('Parar', 'Stop'), parar));

    function mostrar(x) {
      if (estado.sel) estado.sel.g.classList.remove('tm-ne-sel');
      estado.sel = x; x.g.classList.add('tm-ne-sel');
      if (estado.modo === 'reto') { marcar(x); return; }
      var n = x.n, col = COLOR[n.tipo] || '#333';
      info.style.borderLeftColor = col;
      info.innerHTML = '';
      var t = document.createElement('b'); t.className = 'tm-ne-t'; t.style.color = col; t.textContent = n.t.charAt(0).toUpperCase() + n.t.slice(1) + '.';
      var c = document.createElement('span'); c.textContent = n.cab + ': ';
      var tx = document.createElement('span'); tx.textContent = n.txt;
      info.appendChild(t); info.appendChild(c); info.appendChild(tx);
    }
    function cercana(cx, cy) {
      var mejor = null, dm = 1e9;
      notasSvg.forEach(function (x) { var c = centro(x); var d = Math.hypot(c.x - cx, (c.y - cy) * 1.3); if (d < dm) { dm = d; mejor = x; } });
      return dm < 40 ? mejor : null;
    }
    svg.addEventListener('click', function (e) { var x = cercana(e.clientX, e.clientY); if (x) mostrar(x); });
    function ordenadas() { return notasSvg.slice().sort(function (a, b) { var ca = centro(a), cb = centro(b); return Math.abs(ca.x - cb.x) > 4 ? ca.x - cb.x : ca.y - cb.y; }); }
    svg.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && estado.modo === 'reto' && estado.sel) {
        e.preventDefault(); marcar(estado.sel);
        if (opciones) { var pb = tipos.querySelector('button'); if (pb) pb.focus(); }
        else vivo.textContent = estado.sel.n.cab + ': ' + (estado.marcas[estado.sel.n.id] ? T('marcada', 'marked') : T('sin marcar', 'unmarked'));
        return;
      }
      if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].indexOf(e.key) < 0) return;
      e.preventDefault();
      var o = ordenadas(); var i = estado.sel ? o.indexOf(estado.sel) : -1;
      i = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? Math.min(o.length - 1, i + 1) : Math.max(0, i - 1);
      if (estado.modo === 'reto') { if (estado.sel) estado.sel.g.classList.remove('tm-ne-sel'); estado.sel = o[i]; o[i].g.classList.add('tm-ne-sel'); vivo.textContent = o[i].n.cab + (estado.marcas[o[i].n.id] ? ' · ' + T('marcada', 'marked') : ''); } else mostrar(o[i]);
    });

    /* ---- ponte a prueba ---- */
    var tipos = document.createElement('div'); tipos.className = 'tm-ne-tipos'; tipos.hidden = true;
    var resumen = document.createElement('p'); resumen.className = 'tm-ne-resumen'; resumen.setAttribute('aria-live', 'polite');
    var opciones = reto === 'todos' ? ['real', 'np', 'fl', 'ap', 'ret', 'ant', 'esc'].concat(datos.tipos.indexOf('ped') >= 0 ? ['ped'] : []) : null;
    function marcar(x) {
      if (!opciones) {
        if (estado.marcas[x.n.id]) { delete estado.marcas[x.n.id]; x.g.classList.remove('tm-ne-marca'); }
        else { estado.marcas[x.n.id] = reto; x.g.classList.add('tm-ne-marca'); }
        return;
      }
      tipos.hidden = false; tipos.innerHTML = '';
      var q = document.createElement('span'); q.textContent = x.n.cab + ' → '; q.style.alignSelf = 'center'; tipos.appendChild(q);
      opciones.forEach(function (op) {
        var b = boton(UNO[op], function () {
          if (op === 'real') { delete estado.marcas[x.n.id]; x.g.classList.remove('tm-ne-marca'); }
          else { estado.marcas[x.n.id] = op; x.g.classList.add('tm-ne-marca'); }
          tipos.hidden = true;
          vivo.textContent = x.n.cab + ': ' + UNO[op];
          if (document.activeElement === b) svg.focus({ preventScroll: true });
        });
        b.setAttribute('aria-pressed', String((estado.marcas[x.n.id] || 'real') === op));
        tipos.appendChild(b);
      });
    }
    if (reto) {
      var nombre = reto === 'todos' ? T('las notas extrañas', 'the non-chord tones') : NOMBRES[reto];
      var bReto = boton(T('Ponte a prueba', 'Test yourself'), function () {
        var on = estado.modo !== 'reto';
        estado.modo = on ? 'reto' : 'ver';
        fig.classList.toggle('tm-ne--reto', on);
        bReto.setAttribute('aria-pressed', String(on));
        bComp.hidden = !on; tipos.hidden = true; resumen.textContent = '';
        estado.marcas = {}; svg.querySelectorAll('.tm-ne-marca,.tm-ne-mal').forEach(function (g) { g.classList.remove('tm-ne-marca', 'tm-ne-mal'); });
        info.style.borderLeftColor = '';
        var cuantas = datos.notas.filter(function (n) { return opciones ? n.tipo !== 'real' : (n.tipo === reto || (reto === 'np' && n.tipo === 'npa')); }).length;
        var UNA = { np: T('nota de paso', 'passing tone'), fl: T('floreo', 'neighbor tone'), ap: T('apoyatura', 'appoggiatura'), ret: T('retardo', 'suspension'), ant: T('anticipación', 'anticipation'), esc: T('escapada', 'escape tone'), ped: T('nota pedal', 'pedal point') };
        if (on && ejercicio) {
          info.textContent = opciones
            ? T('Hay ' + cuantas + ' notas extrañas. Pulsa cada una y elige qué tipo es. Luego, «Comprobar».', 'There are ' + cuantas + ' non-chord tones. Tap each one and choose its type. Then press “Check”.')
            : (function () {
              var o = (reto === 'fl' || reto === 'ret') ? 'o' : 'a';   // el floreo, el retardo; la nota de paso, la apoyatura…
              return cuantas === 1
                ? T((o === 'o' ? 'Hay un ' : 'Hay una ') + UNA[reto] + '. Encuéntral' + o + ', púlsal' + o + ' (se marca en amarillo) y pulsa «Comprobar».', 'There is 1 ' + UNA[reto] + '. Find it, tap it (it turns yellow) and press “Check”.')
                : T('Hay ' + cuantas + ' ' + NOMBRES[reto] + '. Encuéntral' + o + 's, púlsal' + o + 's (se marcan en amarillo) y pulsa «Comprobar».', 'There are ' + cuantas + ' ' + NOMBRES[reto] + '. Find them, tap them (they turn yellow) and press “Check”.');
            })();
          return;
        }
        info.textContent = on
          ? (opciones ? T('Pulsa cada nota que creas que es extraña y elige qué tipo es. Luego, «Comprobar».', 'Tap each note you think is a non-chord tone and choose its type. Then press “Check”.')
            : T('Pulsa todas las ', 'Tap all the ') + nombre + T(' que encuentres (se marcan en amarillo). Luego, «Comprobar».', ' you can find (they turn yellow). Then press “Check”.'))
          : T('Pulsa cualquier nota de la partitura para saber qué es.', 'Tap any note in the score to find out what it is.');
      });
      bReto.setAttribute('aria-pressed', 'false');
      var bComp = boton(T('Comprobar', 'Check'), function () {
        var bien = 0, mal = 0, faltan = 0;
        datos.notas.forEach(function (n) {
          var g = svg.querySelector('[id="' + n.id + '"]'); if (!g) return;
          var marca = estado.marcas[n.id];
          var objetivo = opciones ? (n.tipo !== 'real' ? n.tipo : null) : (n.tipo === reto || (reto === 'np' && n.tipo === 'npa') ? reto : null);
          var acierto = opciones ? (marca || null) === objetivo || (objetivo === 'npa' && marca === 'np') : !!marca === !!objetivo;
          if (marca && acierto) bien++; else if (marca && !acierto) { mal++; g.classList.add('tm-ne-mal'); } else if (!marca && objetivo) faltan++;
        });
        fig.classList.remove('tm-ne--reto'); estado.modo = 'ver'; bReto.setAttribute('aria-pressed', 'false'); bComp.hidden = true; tipos.hidden = true;
        svg.querySelectorAll('.tm-ne-marca').forEach(function (g) { g.classList.remove('tm-ne-marca'); });
        resumen.textContent =
          T('Aciertos: ', 'Correct: ') + bien + ' · ' + T('Errores: ', 'Wrong: ') + mal + ' · ' + T('Sin encontrar: ', 'Missed: ') + faltan +
          (mal || faltan ? T('. En color, la solución (las que marcaste mal, en gris). Pulsa cada nota para ver por qué.', '. The answer is now in color (your wrong picks in gray). Tap each note to see why.') : T('. ¡Perfecto!', '. Perfect!'));
        info.textContent = T('Pulsa cualquier nota para ver qué es y por qué.', 'Tap any note to see what it is and why.');
        if (bSin) bSin.hidden = false;
        fig.dispatchEvent(new CustomEvent('tm-ne-comprobado', { detail: { bien: bien, mal: mal, faltan: faltan } }));
      });
      bComp.hidden = true;
      barra.appendChild(bReto); barra.appendChild(bComp);
    }
    if (reto && ejercicio) { bReto.click(); bReto.hidden = true; }
    caja.parentNode.insertBefore(barra, caja.nextSibling);
    barra.parentNode.insertBefore(info, barra.nextSibling);
    info.parentNode.insertBefore(tipos, info);
    info.parentNode.insertBefore(resumen, info.nextSibling);
  }

  window.tmNotasExtranas = { montar: montar };
  function init() {
    var figs = document.querySelectorAll('figure.tm-ne[data-ne-id]:not([data-ejercicio])');
    if (!figs.length) return;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); montar(e.target); } }); }, { rootMargin: '400px' });
      Array.prototype.forEach.call(figs, function (f) { io.observe(f); });
    } else Array.prototype.forEach.call(figs, montar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
