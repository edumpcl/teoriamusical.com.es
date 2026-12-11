/* Dodecafonismo: núcleo (serie, matriz, 48 formas) + calculadora de la matriz dodecafónica.
   El alumno escribe una serie de 12 sonidos (botones o una serie de ejemplo) y sale la matriz de 12 × 12; al pulsar el nombre de una
   forma (O, R, I, RI) se marca en la matriz, se dibuja en el pentagrama con Verovio (tm-mei.js + tm-notacion.js) y suena (tm-piano-audio.js).

   Uso:  <div class="tm-dd" data-serie="op24"></div>   (data-serie: una serie de ejemplo de SERIES, o 12 números separados por comas)
   Núcleo para otros motores (el ejercicio) y para las pruebas en Node:  window.tmDodeca / module.exports.
   Convenciones (decididas por el revisor musical): ver CONV. */
(function (raiz) {
  'use strict';
  var EN = typeof document !== 'undefined' && document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };

  /* ---------- Convenciones ---------- */
  var CONV = {
    siglas: EN ? { O: 'P', R: 'R', I: 'I', RI: 'RI' } : { O: 'O', R: 'R', I: 'I', RI: 'RI' },
    numeracion: 'movil'   // 'movil': O0 = la serie tal como la escribe el compositor; 'fija': O0 = la forma que empieza en Do
  };
  var NOMBRE_FORMA = {
    O: T('Original', 'Prime'), R: T('Retrógrado', 'Retrograde'), I: T('Inversión', 'Inversion'), RI: T('Retrógrado de la inversión', 'Retrograde inversion')
  };

  /* ---------- Alturas y ortografía ---------- */
  var LETRA = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  var NOMBRE_LETRA = T({ c: 'Do', d: 'Re', e: 'Mi', f: 'Fa', g: 'Sol', a: 'La', b: 'Si' }, { c: 'C', d: 'D', e: 'E', f: 'F', g: 'G', a: 'A', b: 'B' });
  /* ortografía de cada clase de altura: con sostenidos, con bemoles y la habitual mixta */
  var ORTO = {
    mixta: ['c', 'c#', 'd', 'eb', 'e', 'f', 'f#', 'g', 'ab', 'a', 'bb', 'b'],
    sost: ['c', 'c#', 'd', 'd#', 'e', 'f', 'f#', 'g', 'g#', 'a', 'a#', 'b'],
    bem: ['c', 'db', 'd', 'eb', 'e', 'f', 'gb', 'g', 'ab', 'a', 'bb', 'b']
  };
  function mod(n) { return ((n % 12) + 12) % 12; }
  /** 'c#' -> 1, 'eb' -> 3 */
  function pcDe(k) { var a = k.slice(1); return mod(LETRA[k[0]] + (a === '#' ? 1 : a === 'b' ? -1 : 0)); }
  /** 'c#' -> 'Do♯' */
  function nombre(k) { var a = k.slice(1); return NOMBRE_LETRA[k[0]] + (a === '#' ? '♯' : a === 'b' ? '♭' : ''); }

  /* ---------- Series de ejemplo (comprobadas por el revisor musical; ortografía de la fuente) ---------- */
  var SERIES = {
    op24: { nombre: T('Webern, Concierto op. 24', 'Webern, Concerto, Op. 24'), notas: ['b', 'bb', 'd', 'eb', 'g', 'f#', 'g#', 'e', 'f', 'c', 'c#', 'a'] },
    op21: { nombre: T('Webern, Sinfonía op. 21', 'Webern, Symphony, Op. 21'), notas: ['a', 'f#', 'g', 'ab', 'e', 'f', 'b', 'bb', 'd', 'c#', 'c', 'eb'] },
    berg: { nombre: T('Berg, Concierto para violín', 'Berg, Violin Concerto'), notas: ['g', 'bb', 'd', 'f#', 'a', 'c', 'e', 'g#', 'b', 'c#', 'eb', 'f'] }
  };

  /* ---------- Núcleo ---------- */
  function valida(s) {
    if (!s || s.length !== 12) return false;
    var vistos = {};
    for (var i = 0; i < 12; i++) { var x = s[i]; if (!(x >= 0 && x < 12) || vistos[x]) return false; vistos[x] = 1; }
    return true;
  }
  /** Matriz: fila i = forma original que empieza en la nota i de la inversión (la primera columna, leída hacia abajo, es la I de partida). */
  function matriz(s) { return s.map(function (_, i) { return s.map(function (x) { return mod(x + s[0] - s[i]); }); }); }
  /** Nota de partida del subíndice n (según la numeración). */
  function base(s, n) { return CONV.numeracion === 'fija' ? mod(n) : mod(s[0] + n); }
  /** Subíndice de una forma que empieza (O, I) en la altura p. */
  function indice(s, p) { return CONV.numeracion === 'fija' ? mod(p) : mod(p - s[0]); }
  /** Una de las 48 formas: tipo 'O' | 'R' | 'I' | 'RI', subíndice n. R y RI son las O e I del mismo número leídas al revés. */
  function forma(s, tipo, n) {
    var b = base(s, n), r;
    if (tipo === 'O' || tipo === 'R') r = s.map(function (x) { return mod(x - s[0] + b); });
    else r = s.map(function (x) { return mod(b - (x - s[0])); });
    return tipo === 'R' || tipo === 'RI' ? r.reverse() : r;
  }
  /** Las 48 formas: [{ tipo, n, pcs }] (pueden repetirse en series simétricas). */
  function todas(s) {
    var r = [];
    ['O', 'R', 'I', 'RI'].forEach(function (t) { for (var n = 0; n < 12; n++) r.push({ tipo: t, n: n, pcs: forma(s, t, n) }); });
    return r;
  }
  /** Ortografía: cada altura se escribe como en la serie original; si la serie no la trae, con la mixta. */
  function mapaOrto(notas) {
    var m = ORTO.mixta.slice();
    (notas || []).forEach(function (k) { m[pcDe(k)] = k; });
    return m;
  }
  function etiqueta(tipo, n) { return CONV.siglas[tipo] + n; }
  function etiquetaHTML(tipo, n) { return CONV.siglas[tipo] + '<sub>' + n + '</sub>'; }

  var nucleo = { CONV: CONV, SERIES: SERIES, ORTO: ORTO, NOMBRE_FORMA: NOMBRE_FORMA, mod: mod, pcDe: pcDe, nombre: nombre, valida: valida, matriz: matriz, forma: forma, todas: todas, indice: indice, mapaOrto: mapaOrto, etiqueta: etiqueta, etiquetaHTML: etiquetaHTML };
  raiz.tmDodeca = nucleo;
  if (typeof module === 'object' && module.exports) { module.exports = nucleo; return; }
  if (typeof document === 'undefined') return;

  /* ---------- Calculadora ---------- */
  var CSS = [
    '.tm-dd{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:22px;position:relative;box-shadow:0 10px 30px rgba(0,0,0,.05);margin:24px 0;color:#1a1a1a;font-family:inherit}',
    '.tm-dd::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#8b6914;border-radius:12px 12px 0 0}',
    '.tm-dd-titulo{font-size:1.05rem;font-weight:800;margin:0 0 4px}',
    '.tm-dd-ayuda{font-size:.95rem;color:#444;margin:0 0 14px}',
    '.tm-dd-grupo{margin:12px 0 4px;font-size:.9rem;font-weight:700;color:#1a1a1a}',
    '.tm-dd-fila{display:flex;flex-wrap:wrap;gap:8px}',
    '.tm-dd-btn{font:inherit;font-size:1rem;font-weight:700;min-width:44px;min-height:44px;padding:8px 10px;border:1px solid #d8d0b8;background:#f5f2ea;color:#1a1a1a;border-radius:6px;cursor:pointer}',
    '.tm-dd-btn:hover:not(:disabled){border-color:#8b6914}',
    '.tm-dd-btn:disabled{opacity:.4;cursor:default}',
    '.tm-dd-btn[aria-pressed="true"]{background:#8b6914;border-color:#8b6914;color:#fff}',
    '.tm-dd-btn.tm-sec{font-weight:600;font-size:.95rem}',
    '.tm-dd button:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}',
    '.tm-dd-pent{background:#fdfcf9;border:1px solid #e8e0cc;border-radius:8px;margin:16px 0 0;min-height:120px;display:flex;justify-content:center;align-items:center;padding:6px 6px 0;overflow:hidden;position:relative}',
    '.tm-dd-nums{position:relative;height:26px;margin:0 0 8px;font-size:.85rem;font-weight:700;color:#5c4a10}',
    '.tm-dd-nums span{position:absolute;top:2px;transform:translateX(-50%);white-space:nowrap}',
    '.tm-dd-cargando{color:#555;font-size:.95rem}',
    '.tm-dd-nota{font-size:.9rem;color:#444;margin:6px 0 0}',
    '.tm-dd-desliza{display:none;font-size:.85rem;color:#555;margin:8px 0 0}',
    '.tm-dd-estado{font-size:1rem;margin:8px 0 0;min-height:1.4em}',
    '.tm-dd-matwrap{overflow-x:auto;margin:14px 0 0;-webkit-overflow-scrolling:touch}',
    '.tm-dd-mat{border-collapse:collapse;margin:0 auto;font-size:.9rem}',
    '.tm-dd-mat td{border:1px solid #e8e0cc;text-align:center;padding:0;width:2.6em;height:2.2em;font-variant-numeric:tabular-nums}',
    '.tm-dd-mat th{padding:2px}',
    '.tm-dd-mat th button{font:inherit;font-size:.8rem;font-weight:700;min-width:2.6em;min-height:2.2em;padding:2px 4px;border:1px solid #d8d0b8;background:#f5f2ea;color:#1a1a1a;border-radius:4px;cursor:pointer;white-space:nowrap}',
    '.tm-dd-mat th button[aria-pressed="true"]{background:#8b6914;border-color:#8b6914;color:#fff}',
    '.tm-dd-mat td.tm-dd-sel{background:#f3e6bf;font-weight:800}',
    '.tm-dd-mat td.tm-dd-ini{box-shadow:inset 0 0 0 2px #8b6914}',
    '.tm-dd-mat tbody tr:first-child td{border-top:2px solid #8b6914}',
    '.tm-dd-datos{margin:14px 0 0;display:grid;grid-template-columns:max-content 1fr;gap:6px 14px;font-size:1rem}',
    '.tm-dd-datos dt{font-weight:700}.tm-dd-datos dd{margin:0}',
    '.tm-dd-audio{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}',
    '.tm-dd-play{font:inherit;font-weight:800;padding:12px 18px;border:none;border-radius:6px;background:#1a1a1a;color:#fff;cursor:pointer;min-height:44px}',
    '@media(max-width:520px){.tm-dd{padding:14px}.tm-dd-btn{min-width:44px;padding:8px 6px;font-size:.95rem}.tm-dd-mat{font-size:.8rem}.tm-dd-mat td{min-width:34px;height:34px;padding:0 2px}.tm-dd-mat th{padding:1px}.tm-dd-mat th button{font-size:.75rem;min-width:34px;min-height:34px;padding:0 2px}.tm-dd-desliza{display:block}.tm-dd-datos{grid-template-columns:1fr}.tm-dd-datos dt{margin-top:6px}}'
  ].join('');

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  var cuenta = 0;

  function montar(el) {
    var uid = 'dd' + (++cuenta);
    var est = { notas: [], verNum: false, sel: { tipo: 'O', n: 0 }, ejemplo: null, alt: 'mixta' };
    var ini = el.getAttribute('data-serie');
    if (ini && SERIES[ini]) { est.notas = SERIES[ini].notas.slice(); est.ejemplo = ini; }
    else if (ini && /^\d/.test(ini)) { var nums = ini.split(',').map(Number); if (valida(nums)) est.notas = nums.map(function (p) { return ORTO.mixta[p]; }); }

    var botonesNota = ORTO.mixta.map(function (k, p) {
      return '<button type="button" class="tm-dd-btn" data-p="' + p + '" aria-label="' + esc(T('Añadir ', 'Add ') + nombre(k)) + '">' + esc(nombre(k)) + '</button>';
    }).join('');
    var botonesEj = Object.keys(SERIES).map(function (id) {
      return '<button type="button" class="tm-dd-btn tm-sec" data-ej="' + id + '" aria-pressed="false">' + esc(SERIES[id].nombre) + '</button>';
    }).join('');

    el.innerHTML =
      '<p class="tm-dd-ayuda">' + T('Escribe una serie pulsando las 12 notas en orden (cada una solo una vez) o elige una serie de una obra. Sale la matriz con las 48 formas: pulsa O, R, I o RI en los bordes para ver esa forma en el pentagrama y escucharla. Cada sonido tiene un solo botón: elige si las teclas negras se escriben con sostenidos o con bemoles (Sol♯ y La♭ son el mismo sonido).',
        'Enter a row by pressing the 12 notes in order (each one only once), or choose a row from a piece. The matrix with all 48 forms appears: press P, R, I or RI on the edges to see that form on the staff and hear it. Each pitch has a single button: choose whether the black keys are spelled with sharps or flats (G♯ and A♭ are the same pitch).') + '</p>' +
      '<div class="tm-dd-grupo" id="' + uid + '_n">' + T('Escribe la serie', 'Enter the row') + '</div><div class="tm-dd-fila" role="group" aria-labelledby="' + uid + '_n">' + botonesNota + '</div>' +
      '<div class="tm-dd-fila" role="group" aria-label="' + T('Ortografía de las teclas negras', 'Spelling of the black keys') + '" style="margin-top:8px">' +
      '<button type="button" class="tm-dd-btn tm-sec" data-alt="mixta" aria-pressed="true">' + T('Do♯ Mi♭ Fa♯ La♭ Si♭', 'C♯ E♭ F♯ A♭ B♭') + '</button>' +
      '<button type="button" class="tm-dd-btn tm-sec" data-alt="sost" aria-pressed="false">' + T('Con sostenidos', 'With sharps') + '</button>' +
      '<button type="button" class="tm-dd-btn tm-sec" data-alt="bem" aria-pressed="false">' + T('Con bemoles', 'With flats') + '</button></div>' +
      '<div class="tm-dd-fila" style="margin-top:8px"><button type="button" class="tm-dd-btn tm-sec" data-a="borrar">' + T('⌫ Borrar la última', '⌫ Delete last note') + '</button>' +
      '<button type="button" class="tm-dd-btn tm-sec" data-a="vaciar">' + T('Empezar de nuevo', 'Start again') + '</button>' +
      '<button type="button" class="tm-dd-btn tm-sec" data-a="azar">' + T('🎲 Serie al azar', '🎲 Random row') + '</button></div>' +
      '<div class="tm-dd-grupo" id="' + uid + '_e">' + T('O elige una serie de una obra', 'Or choose a row from a piece') + '</div><div class="tm-dd-fila" role="group" aria-labelledby="' + uid + '_e">' + botonesEj + '</div>' +
      '<div class="tm-dd-pent" aria-live="polite"><span class="tm-dd-cargando">' + T('Cargando el pentagrama…', 'Loading the staff…') + '</span></div>' +
      '<div class="tm-dd-nums" aria-hidden="true"></div>' +
      '<p class="tm-dd-estado" aria-live="polite"></p>' +
      '<div class="tm-dd-res" hidden>' +
      '<div class="tm-dd-grupo" id="' + uid + '_v">' + T('En la matriz, ver', 'In the matrix, show') + '</div><div class="tm-dd-fila" role="group" aria-labelledby="' + uid + '_v">' +
      '<button type="button" class="tm-dd-btn tm-sec" data-v="0" aria-pressed="true">' + T('Nombres de nota', 'Note names') + '</button>' +
      '<button type="button" class="tm-dd-btn tm-sec" data-v="1" aria-pressed="false">' + T('Números (Do = 0)', 'Numbers (C = 0)') + '</button></div>' +
      '<p class="tm-dd-nota" hidden>' + T('Con números, las etiquetas de los bordes (O<sub>0</sub>, I<sub>3</sub>…) siguen siendo transportes, no notas.', 'With numbers, the labels on the edges (P<sub>0</sub>, I<sub>3</sub>…) are still transpositions, not notes.') + '</p>' +
      '<p class="tm-dd-desliza">' + T('La matriz es ancha: deslízala hacia los lados.', 'The matrix is wide: swipe it sideways.') + '</p>' +
      '<div class="tm-dd-matwrap"><table class="tm-dd-mat"><caption class="sr-only">' + T('Matriz dodecafónica: cada fila es una forma original (de izquierda a derecha) o retrógrada (de derecha a izquierda); cada columna, una inversión (de arriba abajo) o un retrógrado de la inversión (de abajo arriba).', 'Twelve-tone matrix: each row is a prime form (left to right) or a retrograde (right to left); each column is an inversion (top to bottom) or a retrograde inversion (bottom to top).') + '</caption></table></div>' +
      '<dl class="tm-dd-datos"></dl>' +
      '<div class="tm-dd-audio"><button type="button" class="tm-dd-play" data-a="tocar">▶ ' + T('Escuchar esta forma', 'Play this form') + '</button></div>' +
      '</div>';

    var pent = el.querySelector('.tm-dd-pent'), nums = el.querySelector('.tm-dd-nums'), estado = el.querySelector('.tm-dd-estado');
    var res = el.querySelector('.tm-dd-res'), tabla = el.querySelector('.tm-dd-mat'), datos = el.querySelector('.tm-dd-datos');
    var caption = tabla.innerHTML;

    function serie() { return est.notas.map(pcDe); }
    function completa() { return est.notas.length === 12; }
    function orto() { return mapaOrto(est.notas); }
    function txt(p, m) { return est.verNum ? String(p) : nombre(m[p]); }
    /** Lo que se dibuja: la forma elegida si la serie está completa; si no, lo que lleva escrito. */
    function notasADibujar() {
      if (!completa()) return est.notas.slice();
      var m = orto();
      return forma(serie(), est.sel.tipo, est.sel.n).map(function (p) { return m[p]; });
    }

    function pintarMatriz() {
      var s = serie(), M = matriz(s), m = orto(), sel = est.sel;
      var cab = function (tipo, i) {
        var p = tipo === 'O' || tipo === 'R' ? M[i][0] : M[0][i], n = indice(s, p);
        var on = sel.tipo === tipo && sel.n === n;
        return '<th scope="' + (tipo === 'O' || tipo === 'R' ? 'row' : 'col') + '"><button type="button" data-f="' + tipo + '" data-n="' + n + '" aria-pressed="' + on + '" aria-label="' + esc(NOMBRE_FORMA[tipo] + ' ' + n) + '">' + etiquetaHTML(tipo, n) + '</button></th>';
      };
      var filaSel = sel.tipo === 'O' || sel.tipo === 'R' ? M.map(function (f) { return f[0]; }).indexOf(base0(s, sel.n)) : -1;
      var colSel = sel.tipo === 'I' || sel.tipo === 'RI' ? M[0].indexOf(base0(s, sel.n)) : -1;
      var h = caption + '<thead><tr><td style="border:0"></td>' + s.map(function (_, j) { return cab('I', j); }).join('') + '<td style="border:0"></td></tr></thead><tbody>';
      M.forEach(function (f, i) {
        h += '<tr>' + cab('O', i) + f.map(function (p, j) {
          var marcada = i === filaSel || j === colSel;
          var inicio = marcada && ((sel.tipo === 'O' && j === 0) || (sel.tipo === 'R' && j === 11) || (sel.tipo === 'I' && i === 0) || (sel.tipo === 'RI' && i === 11));
          return '<td class="' + (marcada ? 'tm-dd-sel' : '') + (inicio ? ' tm-dd-ini' : '') + '">' + esc(txt(p, m)) + '</td>';
        }).join('') + cab('R', i) + '</tr>';
      });
      h += '</tbody><tfoot><tr><td style="border:0"></td>' + s.map(function (_, j) { return cab('RI', j); }).join('') + '<td style="border:0"></td></tr></tfoot>';
      tabla.innerHTML = h;
    }
    /** Altura con la que empieza la O (o la I) de subíndice n. */
    function base0(s, n) { return CONV.numeracion === 'fija' ? mod(n) : mod(s[0] + n); }

    function pintarDatos() {
      var s = serie(), m = orto(), f = forma(s, est.sel.tipo, est.sel.n), t = est.sel.tipo, n = est.sel.n;
      var lectura = {
        O: T('la fila ' + etiqueta('O', n) + ', de izquierda a derecha', 'row ' + etiqueta('O', n) + ', left to right'),
        R: T('la fila ' + etiqueta('O', n) + ', de derecha a izquierda', 'row ' + etiqueta('O', n) + ', right to left'),
        I: T('la columna ' + etiqueta('I', n) + ', de arriba abajo', 'column ' + etiqueta('I', n) + ', top to bottom'),
        RI: T('la columna ' + etiqueta('I', n) + ', de abajo arriba', 'column ' + etiqueta('I', n) + ', bottom to top')
      }[t];
      datos.innerHTML =
        '<dt>' + T('Forma', 'Form') + '</dt><dd><strong>' + etiquetaHTML(t, n) + '</strong>: ' + esc(NOMBRE_FORMA[t].toLowerCase()) + ' — ' + esc(T('se lee en ', 'read along ') + lectura) + '</dd>' +
        '<dt>' + T('Notas', 'Notes') + '</dt><dd>' + esc(f.map(function (p) { return nombre(m[p]); }).join(' – ')) + '</dd>' +
        '<dt>' + T('Números', 'Numbers') + '</dt><dd>' + esc(f.join(' – ')) + '</dd>';
    }

    function textoEstado() {
      var k = est.notas.length;
      if (!k) return T('Pulsa la primera nota de la serie.', 'Press the first note of the row.');
      if (k < 12) return T('Llevas ' + k + ' de 12 notas. Faltan: ', k + ' of 12 notes so far. Still missing: ') + ORTO[est.alt].filter(function (_, p) { return serie().indexOf(p) < 0; }).map(nombre).join(', ') + '.';
      return (est.ejemplo ? SERIES[est.ejemplo].nombre + '. ' : '') + T('Serie completa: la matriz está debajo.', 'Row complete: the matrix is below.');
    }

    function refrescar() {
      var s = serie();
      el.querySelectorAll('[data-p]').forEach(function (b) { var p = +b.getAttribute('data-p'), k = ORTO[est.alt][p]; b.disabled = s.indexOf(p) >= 0; b.textContent = nombre(k); b.setAttribute('aria-label', T('Añadir ', 'Add ') + nombre(k)); });
      el.querySelectorAll('[data-alt]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-alt') === est.alt)); });
      el.querySelector('.tm-dd-nota').hidden = !est.verNum;
      el.querySelectorAll('[data-ej]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ej') === est.ejemplo)); });
      el.querySelectorAll('[data-v]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-v') === (est.verNum ? 1 : 0))); });
      estado.textContent = textoEstado();
      res.hidden = !completa();
      if (completa()) { pintarMatriz(); pintarDatos(); }
    }

    var ultimas = [];
    function colocarNums() {
      var svg = pent.querySelector('svg');
      if (!svg) { nums.innerHTML = ''; return; }
      var g = window.tmNotacion.geometria(svg), dx = svg.getBoundingClientRect().left - nums.getBoundingClientRect().left;
      var m = orto();
      var xs = g.cabezas.map(function (c) { return dx + c.x + c.ancho / 2; });
      var hueco = 99; for (var i = 1; i < xs.length; i++) hueco = Math.min(hueco, xs[i] - xs[i - 1]);
      var dos = !est.verNum && hueco < 36;   // si los nombres no caben en una línea, en dos alturas alternas
      nums.style.height = dos ? '44px' : '26px';
      nums.innerHTML = g.cabezas.map(function (c, i) {
        var k = ultimas[i]; if (!k) return '';
        return '<span style="left:' + xs[i].toFixed(1) + 'px' + (dos && i % 2 ? ';top:20px' : '') + '">' + esc(est.verNum ? String(pcDe(k)) : nombre(m[pcDe(k)])) + '</span>';
      }).join('');
    }
    function dibujar() {
      var ks = notasADibujar(); ultimas = ks;
      var etiq = completa() ? etiqueta(est.sel.tipo, est.sel.n) + ' (' + NOMBRE_FORMA[est.sel.tipo].toLowerCase() + ')' : T('Serie en construcción', 'Row in progress');
      var alt = T('Pentagrama: ', 'Staff: ') + etiq + (ks.length ? ': ' + ks.map(nombre).join(', ') : '');
      var fila = { clave: 'sol', compases: [ks.map(function (k) { return { key: k + '/4', d: 'w' }; })], sinBarraFinal: true };
      window.tmNotacion.dibujar(pent, fila, { escala: 1.1, separacion: 0.2, noLineal: 0.2, id: uid, alt: alt }).then(colocarNums).catch(function () {
        pent.innerHTML = '<span class="tm-dd-cargando">' + esc(T('No se ha podido dibujar el pentagrama. Notas: ', 'The staff could not be drawn. Notes: ') + ks.map(nombre).join(', ')) + '</span>';
        nums.innerHTML = '';
      });
    }
    var redibujar = window.tmNotacion.diferido(dibujar);
    function cambiar() { refrescar(); redibujar(); }
    window.addEventListener('resize', function () { if (arrancado) colocarNums(); });

    var sonido = 0;
    function parar(b, solo) {
      if (!solo && window.tmPiano.stopAll) window.tmPiano.stopAll();
      sonido++; b.removeAttribute('data-sonando'); b.textContent = '▶ ' + T('Escuchar esta forma', 'Play this form');
    }
    function azar() {
      var p = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      for (var i = 11; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = p[i]; p[i] = p[j]; p[j] = t; }
      return p.map(function (x) { return ORTO.mixta[x]; });
    }

    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b) || b.disabled) return;
      if (b.hasAttribute('data-p')) { if (est.notas.length < 12) { est.notas.push(ORTO[est.alt][+b.getAttribute('data-p')]); est.ejemplo = null; est.sel = { tipo: 'O', n: 0 }; cambiar(); } }
      else if (b.hasAttribute('data-ej')) { var id = b.getAttribute('data-ej'); est.notas = SERIES[id].notas.slice(); est.ejemplo = id; est.sel = { tipo: 'O', n: 0 }; cambiar(); }
      else if (b.hasAttribute('data-alt')) { est.alt = b.getAttribute('data-alt'); refrescar(); }
      else if (b.hasAttribute('data-v')) { est.verNum = b.getAttribute('data-v') === '1'; refrescar(); colocarNums(); }
      else if (b.hasAttribute('data-f')) { est.sel = { tipo: b.getAttribute('data-f'), n: +b.getAttribute('data-n') }; cambiar(); }
      else {
        var a = b.getAttribute('data-a');
        if (a === 'borrar') { est.notas.pop(); est.ejemplo = null; est.sel = { tipo: 'O', n: 0 }; cambiar(); }
        else if (a === 'vaciar') { est.notas = []; est.ejemplo = null; est.sel = { tipo: 'O', n: 0 }; cambiar(); }
        else if (a === 'azar') { est.notas = azar(); est.ejemplo = null; est.sel = { tipo: 'O', n: 0 }; cambiar(); }
        else if (a === 'tocar') {
          if (!window.tmPiano || !completa()) return;
          if (b.getAttribute('data-sonando')) { parar(b); return; }
          var f = forma(serie(), est.sel.tipo, est.sel.n), g = ++sonido;
          b.setAttribute('data-sonando', '1'); b.textContent = '■ ' + T('Parar', 'Stop');
          window.tmPiano.playEvents(f.map(function (p, i) { return { midi: 60 + p, when: i * 0.5, dur: i === 11 ? 1.6 : 0.55 }; }))
            .then(function (t) { setTimeout(function () { if (g === sonido) parar(b, true); }, (t || 0) * 1000); });
        }
      }
    });

    var arrancado = false;
    function arrancar() { if (arrancado) return; arrancado = true; dibujar(); }
    refrescar();
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); arrancar(); } }, { rootMargin: '300px' });
      io.observe(el);
    } else arrancar();
  }

  /* ---------- Pentagrama fijo de una serie (sin calculadora) ---------- */
  function montarFija(el) {
    var datos = SERIES[el.getAttribute('data-serie')]; if (!datos) return;
    var ks = datos.notas, uid = 'tmddf' + (++cuenta);
    var lista = ks.map(nombre).join(', ');
    el.innerHTML = '<div class="tm-dd-pent"><span class="tm-dd-cargando">' + esc(T('Cargando el pentagrama…', 'Loading the staff…')) + '</span></div>' +
      '<div class="tm-dd-nums" aria-hidden="true"></div>' +
      '<div class="tm-dd-audio"><button type="button" class="tm-dd-play">▶ ' + esc(T('Escuchar la serie', 'Play the row')) + '</button></div>';
    var pent = el.querySelector('.tm-dd-pent'), nums = el.querySelector('.tm-dd-nums'), b = el.querySelector('.tm-dd-play');
    function colocar() {
      var svg = pent.querySelector('svg'); if (!svg) return;
      var g = window.tmNotacion.geometria(svg), dx = svg.getBoundingClientRect().left - nums.getBoundingClientRect().left;
      var xs = g.cabezas.map(function (c) { return dx + c.x + c.ancho / 2; });
      var hueco = 99; for (var i = 1; i < xs.length; i++) hueco = Math.min(hueco, xs[i] - xs[i - 1]);
      var dos = hueco < 36; nums.style.height = dos ? '44px' : '26px';
      nums.innerHTML = xs.map(function (x, i) { return ks[i] ? '<span style="left:' + x.toFixed(1) + 'px' + (dos && i % 2 ? ';top:20px' : '') + '">' + esc(nombre(ks[i])) + '</span>' : ''; }).join('');
    }
    function dibujar() {
      var fila = { clave: 'sol', compases: [ks.map(function (k) { return { key: k + '/4', d: 'w' }; })], sinBarraFinal: true };
      window.tmNotacion.dibujar(pent, fila, { escala: 1.1, separacion: 0.2, noLineal: 0.2, id: uid, alt: T('Pentagrama: serie de ', 'Staff: row of ') + datos.nombre + ': ' + lista }).then(colocar).catch(function () {
        pent.innerHTML = '<span class="tm-dd-cargando">' + esc(T('No se ha podido dibujar el pentagrama. Notas: ', 'The staff could not be drawn. Notes: ') + lista) + '</span>';
      });
    }
    var sonido = 0;
    function parar(solo) {
      if (!solo && window.tmPiano && window.tmPiano.stopAll) window.tmPiano.stopAll();
      sonido++; b.removeAttribute('data-sonando'); b.textContent = '▶ ' + T('Escuchar la serie', 'Play the row');
    }
    b.addEventListener('click', function () {
      if (!window.tmPiano) return;
      if (b.getAttribute('data-sonando')) { parar(); return; }
      if (window.tmPiano.stopAll) window.tmPiano.stopAll();
      var g = ++sonido; b.setAttribute('data-sonando', '1'); b.textContent = '■ ' + T('Parar', 'Stop');
      window.tmPiano.playEvents(ks.map(function (k, i) { return { midi: 60 + pcDe(k), when: i * 0.5, dur: i === 11 ? 1.6 : 0.55 }; }))
        .then(function (t) { setTimeout(function () { if (g === sonido) parar(true); }, (t || 0) * 1000); });
    });
    window.addEventListener('resize', function () { if (pent.querySelector('svg')) colocar(); });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); dibujar(); } }, { rootMargin: '300px' });
      io.observe(el);
    } else dibujar();
  }

  function iniciar() {
    if (!document.querySelector('style[data-tm-dd]')) {
      var st = document.createElement('style'); st.setAttribute('data-tm-dd', ''); st.textContent = CSS; document.head.appendChild(st);
    }
    Array.prototype.forEach.call(document.querySelectorAll('.tm-dd-fija[data-serie]'), montarFija);
    Array.prototype.forEach.call(document.querySelectorAll('.tm-dd'), montar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})(typeof self !== 'undefined' ? self : this);
