/* Ejercicio de dodecafonismo — /ejercicios/dodecafonismo/ (y /en/exercises/twelve-tone/)

   <div class="tm-dde" data-nivel="tipo|forma|matriz"></div>
   tipo:   se ven la serie original (O0) y otra forma; ¿original transportada, retrógrado, inversión o retrógrado de la inversión?
   forma:  lo mismo, pero con su número (I7, RI3…): cuatro opciones.
   matriz: una matriz con la primera fila y la primera columna; el alumno escribe una fila o una columna que falta.
   Las series son al azar; las respuestas salen del núcleo de dodecafonismo.js (tmDodeca), comprobado con un cálculo independiente
   en todas las formas. En una serie simétrica, si dos etiquetas dan las mismas notas, las dos valen y nunca salen juntas como opciones. */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };
  var D = window.tmDodeca;
  if (!D) return;
  var TIPOS = ['O', 'R', 'I', 'RI'];

  var NIVELES = {
    tipo: T('¿Qué forma es?', 'Which form is it?'),
    forma: T('Forma y número', 'Form and number'),
    matriz: T('Completa la matriz', 'Complete the matrix')
  };
  var CSS = [
    '.tm-dde{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:22px;position:relative;box-shadow:0 10px 30px rgba(0,0,0,.05);margin:24px 0;color:#1a1a1a}',
    '.tm-dde::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#8b6914;border-radius:12px 12px 0 0}',
    '.tm-dde-enun{font-size:1.05rem;font-weight:700;margin:16px 0 6px}',
    '.tm-dde-et{font-size:.9rem;font-weight:700;margin:12px 0 4px;color:#5c4a10}',
    '.tm-dde .tm-dd-pent{margin-top:4px;min-height:100px}',
    '.tm-dde-nombres{font-size:.95rem;margin:4px 0 0;color:#333}',
    '.tm-dde-ops{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:8px}',
    '.tm-dde-op{font:inherit;font-weight:700;min-height:48px;padding:8px 12px;border:1px solid #d8d0b8;background:#f5f2ea;color:#1a1a1a;border-radius:6px;cursor:pointer;text-align:center}',
    '.tm-dde-op:hover:not(:disabled){border-color:#8b6914}',
    '.tm-dde-op.tm-bien{background:#e3f1e6;border-color:#2e7d4f;color:#1d5434}',
    '.tm-dde-op.tm-mal{background:#fbe5e3;border-color:#b3261e;color:#8c1d18}',
    '.tm-dde-op:disabled{cursor:default}',
    '.tm-dde-fb{margin:12px 0 0;font-size:1rem;min-height:1.4em}',
    '.tm-dde-fb strong.tm-bien{color:#1d5434}.tm-dde-fb strong.tm-mal{color:#8c1d18}',
    '.tm-dde-pie{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-top:14px}',
    '.tm-dde-marcador{font-weight:700}',
    '.tm-dde .tm-dd-mat td.tm-dde-hueco{background:#fffbe8;box-shadow:inset 0 0 0 2px #8b6914}',
    '.tm-dde .tm-dd-mat td.tm-dde-cursor{background:#f3e6bf}',
    '.tm-dde .tm-dd-mat td.tm-bien{background:#e3f1e6;color:#1d5434;font-weight:800}',
    '.tm-dde .tm-dd-mat td.tm-mal{background:#fbe5e3;color:#8c1d18;font-weight:800}',
    '.tm-dde .tm-dd-mat td small{display:block;font-size:.8em;color:#1d5434;font-weight:700}'
  ].join('');

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function barajar(a) { var c = a.slice(); for (var i = c.length - 1; i > 0; i--) { var j = rnd(i + 1), t = c[i]; c[i] = c[j]; c[j] = t; } return c; }
  function serieAzar() {
    // a veces la serie de una obra; casi siempre, una al azar
    if (Math.random() < 0.25) { var ids = Object.keys(D.SERIES), id = ids[rnd(ids.length)]; return { notas: D.SERIES[id].notas.slice(), obra: D.SERIES[id].nombre }; }
    return { notas: barajar([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).map(function (p) { return D.ORTO.mixta[p]; }), obra: null };
  }
  var igual = function (a, b) { return a.join() === b.join(); };

  /** Pregunta de forma: la forma buscada (nunca O0, que es la que se enseña) y, en el nivel «forma», tres etiquetas que dan otras notas. */
  function preguntaForma(nivel) {
    var sr = serieAzar(), s = sr.notas.map(D.pcDe), resp, f;
    do { resp = { tipo: TIPOS[rnd(4)], n: rnd(12) }; f = D.forma(s, resp.tipo, resp.n); } while (igual(f, s));
    var ops;
    if (nivel === 'tipo') {
      // el tipo es la respuesta si sus notas son las de una forma de ese tipo (en series simétricas puede valer más de uno: se acepta)
      ops = TIPOS.map(function (t) { return { tipo: t, ok: D.todas(s).some(function (x) { return x.tipo === t && igual(x.pcs, f); }) }; });
    } else {
      var cand = barajar(D.todas(s).filter(function (x) { return !igual(x.pcs, f); }));
      // distractores con gancho: mismo tipo y otro número, el «gemelo» (R↔RI, O↔I) con el mismo número, y uno al azar
      var gemelo = { O: 'I', I: 'O', R: 'RI', RI: 'R' }[resp.tipo];
      var pref = [
        cand.find(function (x) { return x.tipo === gemelo && x.n === resp.n; }),
        cand.find(function (x) { return x.tipo === resp.tipo; }),
        cand.find(function (x) { return x.tipo === gemelo; })
      ].filter(Boolean);
      var elegidas = [], vistas = [f.join()];
      pref.concat(cand).forEach(function (x) { if (elegidas.length < 3 && vistas.indexOf(x.pcs.join()) < 0) { elegidas.push(x); vistas.push(x.pcs.join()); } });
      ops = barajar([{ tipo: resp.tipo, n: resp.n, ok: true }].concat(elegidas.map(function (x) { return { tipo: x.tipo, n: x.n, ok: false }; })));
    }
    return { nivel: nivel, serie: sr, s: s, resp: resp, f: f, ops: ops };
  }

  /** Pregunta de matriz: una fila (O) o una columna (I) que no sea la primera; se da su primera nota. */
  function preguntaMatriz() {
    var sr = serieAzar(), s = sr.notas.map(D.pcDe), M = D.matriz(s);
    var col = Math.random() < 0.5, k = 1 + rnd(11);
    var celdas = [];
    for (var j = 1; j < 12; j++) celdas.push(col ? [j, k] : [k, j]);
    return { nivel: 'matriz', serie: sr, s: s, M: M, col: col, k: k, celdas: celdas, puestas: [] };
  }

  var cuenta = 0;
  function montar(el) {
    var uid = 'dde' + (++cuenta);
    var est = { nivel: NIVELES[el.getAttribute('data-nivel')] ? el.getAttribute('data-nivel') : 'tipo', q: null, respondido: false, bien: 0, total: 0, nombres: false };

    el.innerHTML =
      '<div class="tm-dd-grupo" id="' + uid + '_n">' + T('Ejercicio', 'Exercise') + '</div>' +
      '<div class="tm-dd-fila" role="group" aria-labelledby="' + uid + '_n">' + Object.keys(NIVELES).map(function (k) {
        return '<button type="button" class="tm-dd-btn tm-sec" data-niv="' + k + '" aria-pressed="false">' + esc(NIVELES[k]) + '</button>'; }).join('') + '</div>' +
      '<div class="tm-dde-cuerpo"></div>' +
      '<p class="tm-dde-fb" aria-live="polite"></p>' +
      '<div class="tm-dde-pie"><span class="tm-dde-marcador" aria-live="polite"></span>' +
      '<button type="button" class="tm-dd-play" data-a="sig">' + T('Siguiente pregunta →', 'Next question →') + '</button></div>';
    var cuerpo = el.querySelector('.tm-dde-cuerpo'), fb = el.querySelector('.tm-dde-fb'), marcador = el.querySelector('.tm-dde-marcador');

    function marcar() { marcador.textContent = T('Aciertos: ', 'Correct: ') + est.bien + ' / ' + est.total; }
    function m() { return D.mapaOrto(est.q.serie.notas); }
    function nombres(pcs) { var mm = m(); return pcs.map(function (p) { return D.nombre(mm[p]); }).join(' – '); }
    function dibujarEn(cont, pcs, alt) {
      var mm = m();
      var fila = { clave: 'sol', compases: [pcs.map(function (p) { return { key: mm[p] + '/4', d: 'w' }; })], sinBarraFinal: true };
      return window.tmNotacion.dibujar(cont, fila, { escala: 1, separacion: 0.2, noLineal: 0.2, id: uid, alt: alt }).catch(function () {
        cont.innerHTML = '<span class="tm-dd-cargando">' + esc(nombres(pcs)) + '</span>';
      });
    }
    function tocar(pcs) { if (window.tmPiano) { if (window.tmPiano.stopAll) window.tmPiano.stopAll(); window.tmPiano.playEvents(pcs.map(function (p, i) { return { midi: 60 + p, when: i * 0.45, dur: i === 11 ? 1.4 : 0.5 }; })); } }

    /* ---------- forma ---------- */
    function pintarForma() {
      var q = est.q;
      cuerpo.innerHTML =
        '<p class="tm-dde-enun">' + (q.nivel === 'tipo'
          ? T('¿Qué forma de la serie es la segunda?', 'Which form of the row is the second one?')
          : T('¿Qué forma de la serie es la segunda? Elige la sigla con su número.', 'Which form of the row is the second one? Choose the label with its number.')) + '</p>' +
        '<p class="tm-dde-et">' + T('Serie original', 'Prime row') + ' (' + D.etiquetaHTML('O', 0) + ')' + (q.serie.obra ? ': ' + esc(q.serie.obra) : '') + '</p>' +
        '<div class="tm-dd-pent" data-p="o"></div>' +
        '<p class="tm-dde-nombres" data-nom="o"' + (est.nombres ? '' : ' hidden') + '>' + esc(nombres(q.s)) + '</p>' +
        '<p class="tm-dde-et">' + T('¿Qué forma es esta?', 'Which form is this one?') + '</p>' +
        '<div class="tm-dd-pent" data-p="f"></div>' +
        '<p class="tm-dde-nombres" data-nom="f"' + (est.nombres ? '' : ' hidden') + '>' + esc(nombres(q.f)) + '</p>' +
        '<div class="tm-dd-audio"><button type="button" class="tm-dd-btn tm-sec" data-a="oir-o">▶ ' + T('Original', 'Prime') + '</button>' +
        '<button type="button" class="tm-dd-btn tm-sec" data-a="oir-f">▶ ' + T('La segunda', 'The second one') + '</button>' +
        '<button type="button" class="tm-dd-btn tm-sec" data-a="nombres" aria-pressed="' + est.nombres + '">' + T('Ver los nombres de las notas', 'Show the note names') + '</button></div>' +
        '<div class="tm-dde-ops" role="group" aria-label="' + T('Respuestas', 'Answers') + '">' + q.ops.map(function (o, i) {
          var txt = q.nivel === 'tipo' ? (o.tipo === 'O' ? T('Original transportada', 'Transposed prime') : D.NOMBRE_FORMA[o.tipo]) + ' (' + D.CONV.siglas[o.tipo] + ')' : D.etiquetaHTML(o.tipo, o.n);
          return '<button type="button" class="tm-dde-op" data-op="' + i + '">' + txt + '</button>';
        }).join('') + '</div>';
      window.tmNotacion.trasPintar(function () {
        dibujarEn(cuerpo.querySelector('[data-p="o"]'), q.s, T('Serie original: ', 'Prime row: ') + nombres(q.s));
        dibujarEn(cuerpo.querySelector('[data-p="f"]'), q.f, T('Forma que hay que reconocer: ', 'Form to identify: ') + nombres(q.f));
      });
    }
    function explicar(q) {
      var t = q.resp.tipo, n = q.resp.n, e = D.etiqueta(t, n);
      var porque = {
        O: T('tiene los mismos intervalos que la serie, en el mismo orden y en la misma dirección', 'it has the same intervals as the row, in the same order and in the same direction'),
        R: T('es una forma original leída de la última nota a la primera', 'it is a prime form read from the last note to the first'),
        I: T('cada intervalo va en la dirección contraria a la original (si la original sube, esta baja)', 'each interval goes the opposite way from the prime (where the prime goes up, this goes down)'),
        RI: T('es una inversión leída de la última nota a la primera: tiene los intervalos de la serie en orden inverso y en su misma dirección', 'it is an inversion read from the last note to the first: it has the intervals of the row in reverse order and in the same direction')
      }[t];
      var mm = m(), pri = D.nombre(mm[q.s[0]]), clave = t === 'O' || t === 'I' ? q.f[0] : q.f[11], nota = D.nombre(mm[clave]);
      var dist = n === 0 ? T('es la misma que la primera nota de la serie (' + pri + ')', 'is the same as the first note of the row (' + pri + ')')
        : T('está ' + n + (n === 1 ? ' semitono' : ' semitonos') + ' por encima de la primera nota de la serie (' + pri + ')', 'is ' + n + (n === 1 ? ' half step' : ' half steps') + ' above the first note of the row (' + pri + ')');
      var num = t === 'O' || t === 'I'
        ? T('Su primera nota, ' + nota + ', ' + dist + ': por eso es ' + e + '.', 'Its first note, ' + nota + ', ' + dist + ': that is why it is ' + e + '.')
        : T('Su última nota, ' + nota + ', ' + dist + ': es ' + D.etiqueta(t === 'R' ? 'O' : 'I', n) + ' al revés, así que es ' + e + '.', 'Its last note, ' + nota + ', ' + dist + ': it is ' + D.etiqueta(t === 'R' ? 'O' : 'I', n) + ' backwards, so it is ' + e + '.');
      var otras = D.todas(q.s).filter(function (x) { return x.pcs.join() === q.f.join() && !(x.tipo === t && x.n === n); }).map(function (x) { return D.etiqueta(x.tipo, x.n); });
      if (otras.length) num += ' ' + T('Esta serie es simétrica: la misma forma también es ' + otras.join(' y ') + '.', 'This row is symmetrical: the same form is also ' + otras.join(' and ') + '.');
      return '<strong>' + e + '</strong> (' + esc(t === 'O' ? T('original transportada', 'transposed prime') : D.NOMBRE_FORMA[t].toLowerCase()) + '): ' + porque + '. ' + num;
    }
    function responderForma(i) {
      var q = est.q, o = q.ops[i];
      est.respondido = true; est.total++; if (o.ok) est.bien++;
      cuerpo.querySelectorAll('[data-op]').forEach(function (b, j) { b.disabled = true; if (q.ops[j].ok) b.classList.add('tm-bien'); else if (j === i) b.classList.add('tm-mal'); });
      cuerpo.querySelectorAll('[data-nom]').forEach(function (p) { p.hidden = false; });
      fb.innerHTML = (o.ok ? '<strong class="tm-bien">' + T('¡Correcto!', 'Correct!') + '</strong> ' : '<strong class="tm-mal">' + T('No es esa.', 'Not that one.') + '</strong> ') + explicar(q);
      marcar();
    }

    /* ---------- matriz ---------- */
    function pintarMatriz() {
      var q = est.q, mm = m(), M = q.M, ix = function (p) { return D.indice(q.s, p); };
      var hueco = {}; q.celdas.forEach(function (c, i) { hueco[c[0] + ',' + c[1]] = i; });
      var h = '<thead><tr><td style="border:0"></td>' + M[0].map(function (p, j) { return '<th scope="col">' + (j === 0 || (q.col && j === q.k) ? D.etiquetaHTML('I', ix(p)) : '') + '</th>'; }).join('') + '</tr></thead><tbody>';
      M.forEach(function (f, i) {
        h += '<tr><th scope="row">' + (i === 0 || (!q.col && i === q.k) ? D.etiquetaHTML('O', ix(f[0])) : '') + '</th>' + f.map(function (p, j) {
          var key = i + ',' + j;
          if (key in hueco) {
            var n = hueco[key], puesta = q.puestas[n];
            var cls = 'tm-dde-hueco' + (n === q.puestas.length && !est.respondido ? ' tm-dde-cursor' : '');
            if (est.respondido) cls = puesta === p ? 'tm-bien' : 'tm-mal';
            return '<td class="' + cls + '">' + (puesta != null ? esc(D.nombre(mm[puesta])) : '') + (est.respondido && puesta !== p ? '<small>' + esc(D.nombre(mm[p])) + '</small>' : '') + '</td>';
          }
          var visible = i === 0 || j === 0;
          return '<td>' + (visible ? esc(D.nombre(mm[p])) : '') + '</td>';
        }).join('') + '</tr>';
      });
      var queFalta = q.col
        ? T('la columna ' + D.etiqueta('I', ix(M[0][q.k])) + ' (de arriba abajo)', 'column ' + D.etiqueta('I', ix(M[0][q.k])) + ' (top to bottom)')
        : T('la fila ' + D.etiqueta('O', ix(M[q.k][0])) + ' (de izquierda a derecha)', 'row ' + D.etiqueta('O', ix(M[q.k][0])) + ' (left to right)');
      cuerpo.innerHTML =
        '<p class="tm-dde-enun">' + T('Completa ', 'Complete ') + queFalta + T(': pulsa sus 11 notas en orden.', ': press its 11 notes in order.') + '</p>' +
        '<p class="tm-dde-nombres">' + T('La primera fila es la serie original (O', 'The first row is the prime (P') + '<sub>0</sub>)' + (q.serie.obra ? ' — ' + esc(q.serie.obra) : '') + T('; la primera columna, su inversión (I<sub>0</sub>).', '; the first column is its inversion (I<sub>0</sub>).') + '</p>' +
        '<p class="tm-dd-desliza">' + T('La matriz es ancha: deslízala hacia los lados.', 'The matrix is wide: swipe it sideways.') + '</p>' +
        '<div class="tm-dd-matwrap"><table class="tm-dd-mat"><caption class="sr-only">' + T('Matriz dodecafónica incompleta', 'Incomplete twelve-tone matrix') + '</caption>' + h + '</tbody></table></div>' +
        '<div class="tm-dd-fila" role="group" aria-label="' + T('Notas', 'Notes') + '" style="margin-top:12px">' + D.ORTO.mixta.map(function (k, p) {
          return '<button type="button" class="tm-dd-btn" data-nota="' + p + '"' + (est.respondido || q.puestas.length >= 11 ? ' disabled' : '') + '>' + esc(D.nombre(mm[p])) + '</button>';
        }).join('') + '</div>' +
        '<div class="tm-dd-fila" style="margin-top:8px"><button type="button" class="tm-dd-btn tm-sec" data-a="borrar"' + (est.respondido || !q.puestas.length ? ' disabled' : '') + '>' + T('⌫ Borrar la última', '⌫ Delete last note') + '</button>' +
        '<button type="button" class="tm-dd-play" data-a="comprobar"' + (est.respondido || q.puestas.length < 11 ? ' disabled' : '') + '>' + T('Comprobar', 'Check') + '</button></div>';
    }
    function comprobarMatriz() {
      var q = est.q, mal = 0;
      q.celdas.forEach(function (c, i) { if (q.puestas[i] !== q.M[c[0]][c[1]]) mal++; });
      est.respondido = true; est.total++; if (!mal) est.bien++;
      pintarMatriz();
      fb.innerHTML = !mal
        ? '<strong class="tm-bien">' + T('¡Correcto!', 'Correct!') + '</strong> ' + T('Las 11 notas están bien.', 'All 11 notes are right.')
        : '<strong class="tm-mal">' + T('Hay ' + mal + (mal === 1 ? ' nota mal' : ' notas mal') + '.', mal + (mal === 1 ? ' note is wrong.' : ' notes are wrong.')) + '</strong> ' + (q.col
          ? T('Una columna es la inversión: copia los intervalos de la primera columna (I<sub>0</sub>) a partir de la nota de arriba.', 'A column is an inversion: copy the intervals of the first column (I<sub>0</sub>) starting from the top note.')
          : T('Una fila es la original transportada: copia los intervalos de la primera fila (O<sub>0</sub>) a partir de la nota de la izquierda.', 'A row is the prime transposed: copy the intervals of the first row (P<sub>0</sub>) starting from the left note.')) + T(' Debajo de cada nota equivocada está la buena.', ' The correct note is shown under each wrong one.') + '<br>' + T('Debía ser: ', 'It should be: ') + esc(q.celdas.map(function (c) { return D.nombre(m()[q.M[c[0]][c[1]]]); }).join(' – '));
      marcar();
    }

    function nueva() {
      est.respondido = false; fb.innerHTML = '';
      est.q = est.nivel === 'matriz' ? preguntaMatriz() : preguntaForma(est.nivel);
      el.querySelectorAll('[data-niv]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-niv') === est.nivel)); });
      if (est.nivel === 'matriz') pintarMatriz(); else pintarForma();
      marcar();
    }

    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b) || b.disabled) return;
      var q = est.q;
      if (b.hasAttribute('data-niv')) { est.nivel = b.getAttribute('data-niv'); est.bien = est.total = 0; nueva(); }
      else if (b.hasAttribute('data-op')) { if (!est.respondido) responderForma(+b.getAttribute('data-op')); }
      else if (b.hasAttribute('data-nota')) { if (q.puestas.length < 11) { q.puestas.push(+b.getAttribute('data-nota')); pintarMatriz(); } }
      else {
        var a = b.getAttribute('data-a');
        if (a === 'sig') nueva();
        else if (a === 'oir-o') tocar(q.s);
        else if (a === 'oir-f') tocar(q.f);
        else if (a === 'nombres') { est.nombres = !est.nombres; b.setAttribute('aria-pressed', String(est.nombres)); cuerpo.querySelectorAll('[data-nom]').forEach(function (p) { p.hidden = !est.nombres && !est.respondido; }); }
        else if (a === 'borrar') { q.puestas.pop(); pintarMatriz(); }
        else if (a === 'comprobar') comprobarMatriz();
      }
    });

    var arrancado = false;
    function arrancar() { if (arrancado) return; arrancado = true; nueva(); }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); arrancar(); } }, { rootMargin: '300px' });
      io.observe(el);
    } else arrancar();
  }

  function iniciar() {
    if (!document.querySelector('style[data-tm-dde]')) { var st = document.createElement('style'); st.setAttribute('data-tm-dde', ''); st.textContent = CSS; document.head.appendChild(st); }
    Array.prototype.forEach.call(document.querySelectorAll('.tm-dde'), montar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
