/* Cómo se toca un acorde de séptima en el piano y en la guitarra.
   Uso: <div class="tm-ai" data-tipo="maj7|m7"></div>
   - Selector de fundamental (las 14 de la tabla de la página: C, C♯, D♭, D, E♭, E, F, F♯, G♭, G, A♭, A, B♭, B).
   - Piano: teclado de dos octavas (Do4–Si5) con las cuatro notas en estado fundamental, su nombre bien escrito y la digitación
     habitual de la mano derecha (1-2-3-5); suena con el piano de tm-piano-audio.js (window.tmPiano.playEvents).
   - Guitarra: diagramas de la posición abierta (si la hay) y de las dos posiciones móviles con cejilla (fundamental en la 6.ª y en
     la 5.ª cuerda), con los dedos; suena rasgueada con las muestras de /assets/audio/guitarra/.
   Lo comprueba tools/verificar-acorde-instrumentos.js (las notas de cada diagrama, la fundamental en el bajo y la ortografía). */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };

  var LETRAS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  var NOM_ES = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };
  var SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var ACC = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };
  var TIPOS = {
    maj7: { iv: [0, 4, 7, 11], suf: 'maj7', es: 'séptima mayor', en: 'major seventh' },
    m7: { iv: [0, 3, 7, 10], suf: 'm7', es: 'séptima menor', en: 'minor seventh' },
    /* Para el buscador de acordes (herramientas/buscador-de-acordes/) */
    M: { iv: [0, 4, 7], suf: '', es: 'mayor', en: 'major' },
    m: { iv: [0, 3, 7], suf: 'm', es: 'menor', en: 'minor' },
    dim: { iv: [0, 3, 6], suf: 'dim', es: 'disminuido', en: 'diminished' },
    aug: { iv: [0, 4, 8], suf: 'aug', es: 'aumentado', en: 'augmented' },
    '7': { iv: [0, 4, 7, 10], suf: '7', es: 'séptima de dominante', en: 'dominant seventh' },
    m7b5: { iv: [0, 3, 6, 10], suf: 'm7♭5', es: 'séptima de sensible', en: 'half-diminished seventh' },
    dim7: { iv: [0, 3, 6, 9], suf: 'dim7', es: 'séptima disminuida', en: 'diminished seventh' }
  };
  /* Las 14 fundamentales de la tabla de cada página (en m7, D♯/E♭ y G♯/A♭ en vez de D♭ y G♭, que darían dobles bemoles) */
  var RAICES = {
    maj7: [['C', 0], ['C', 1], ['D', -1], ['D', 0], ['E', -1], ['E', 0], ['F', 0], ['F', 1], ['G', -1], ['G', 0], ['A', -1], ['A', 0], ['B', -1], ['B', 0]],
    m7: [['C', 0], ['C', 1], ['D', 0], ['D', 1], ['E', -1], ['E', 0], ['F', 0], ['F', 1], ['G', 0], ['G', 1], ['A', -1], ['A', 0], ['B', -1], ['B', 0]]
  };
  /* La 7.ª disminuida puede llevar doble bemol (Do – Mi♭ – Sol♭ – Si𝄫) y la 5.ª del Si aumentado doble sostenido (Si – Re♯ – Fa𝄪; los demás aumentados con dobles se ofrecen por su enarmónica); en lo demás, sin dobles alteraciones */
  function dobleAdmitida(t, k, r) { return (t === 'dim7' && k === 3) || (t === 'aug' && k === 2 && r && r[0] === 'B' && r[1] === 0) || !!(r && r[1] < 0); }
  /* Los demás tipos (y todos en el buscador): 19 fundamentales. Con sostenido o natural, sin dobles alteraciones (se ofrece la enarmónica); con bemol, todas, aunque lleven doble bemol (Re♭ dim = Re♭ – Fa♭ – La𝄫), salvo las que pedirían triple bemol */
  var CAND = [['C', -1], ['C', 0], ['C', 1], ['D', -1], ['D', 0], ['D', 1], ['E', -1], ['E', 0], ['F', -1], ['F', 0], ['F', 1], ['G', -1], ['G', 0], ['G', 1], ['A', -1], ['A', 0], ['A', 1], ['B', -1], ['B', 0]];

  /* Posiciones de guitarra (con cejilla o sin ella, las móviles valen para cualquier nota): trastes de la 6.ª a la 1.ª (null = no se toca) y dedos (0 = al aire).
     Abiertas: solo las de uso común. Móviles: «n» es el traste de la fundamental. */
  var ABIERTAS = {
    maj7: {
      C: { f: [null, 3, 2, 0, 0, 0], d: [null, 3, 2, 0, 0, 0] },
      D: { f: [null, null, 0, 2, 2, 2], d: [null, null, 0, 1, 2, 3] },
      E: { f: [0, 2, 1, 1, 0, 0], d: [0, 3, 1, 2, 0, 0] },
      F: { f: [null, null, 3, 2, 1, 0], d: [null, null, 3, 2, 1, 0] },
      A: { f: [null, 0, 2, 1, 2, 0], d: [null, 0, 2, 1, 3, 0] }
    },
    m7: {
      A: { f: [null, 0, 2, 0, 1, 0], d: [null, 0, 2, 0, 1, 0] },
      D: { f: [null, null, 0, 2, 1, 1], d: [null, null, 0, 2, 1, 1] },
      E: { f: [0, 2, 0, 0, 0, 0], d: [0, 2, 0, 0, 0, 0] }
    },
    M: {
      C: { f: [null, 3, 2, 0, 1, 0], d: [null, 3, 2, 0, 1, 0] },
      D: { f: [null, null, 0, 2, 3, 2], d: [null, null, 0, 1, 3, 2] },
      E: { f: [0, 2, 2, 1, 0, 0], d: [0, 2, 3, 1, 0, 0] },
      G: { f: [3, 2, 0, 0, 0, 3], d: [2, 1, 0, 0, 0, 3] },
      A: { f: [null, 0, 2, 2, 2, 0], d: [null, 0, 1, 2, 3, 0] }
    },
    m: {
      A: { f: [null, 0, 2, 2, 1, 0], d: [null, 0, 2, 3, 1, 0] },
      D: { f: [null, null, 0, 2, 3, 1], d: [null, null, 0, 2, 3, 1] },
      E: { f: [0, 2, 2, 0, 0, 0], d: [0, 2, 3, 0, 0, 0] }
    },
    '7': {
      D: { f: [null, null, 0, 2, 1, 2], d: [null, null, 0, 2, 1, 3] },
      E: { f: [0, 2, 0, 1, 0, 0], d: [0, 2, 0, 1, 0, 0] },
      G: { f: [3, 2, 0, 0, 0, 1], d: [3, 2, 0, 0, 0, 1] },
      A: { f: [null, 0, 2, 0, 2, 0], d: [null, 0, 2, 0, 3, 0] },
      B: { f: [null, 2, 1, 2, 0, 2], d: [null, 2, 1, 3, 0, 4] }
    }
  };
  var MOVILES = {
    maj7: [
      { cuerda: 6, f: function (n) { return [n, null, n + 1, n + 1, n, null]; }, d: [2, null, 3, 4, 1, null] },
      { cuerda: 5, f: function (n) { return [null, n, n + 2, n + 1, n + 2, n]; }, d: [null, 1, 3, 2, 4, 1] }
    ],
    m7: [
      { cuerda: 6, f: function (n) { return [n, n + 2, n, n, n, n]; }, d: [1, 3, 1, 1, 1, 1] },
      { cuerda: 5, f: function (n) { return [null, n, n + 2, n, n + 1, n]; }, d: [null, 1, 3, 1, 2, 1] }
    ],
    /* min: traste mínimo de la fundamental (las que bajan un traste por detrás de ella) */
    M: [
      { cuerda: 6, f: function (n) { return [n, n + 2, n + 2, n + 1, n, n]; }, d: [1, 3, 4, 2, 1, 1] },
      { cuerda: 5, f: function (n) { return [null, n, n + 2, n + 2, n + 2, n]; }, d: [null, 1, 2, 3, 4, 1] }
    ],
    m: [
      { cuerda: 6, f: function (n) { return [n, n + 2, n + 2, n, n, n]; }, d: [1, 3, 4, 1, 1, 1] },
      { cuerda: 5, f: function (n) { return [null, n, n + 2, n + 2, n + 1, n]; }, d: [null, 1, 3, 4, 2, 1] }
    ],
    dim: [
      { cuerda: 6, f: function (n) { return [n, n + 1, n + 2, n, null, null]; }, d: [2, 3, 4, 1, null, null] },
      { cuerda: 5, f: function (n) { return [null, n, n + 1, n + 2, n + 1, null]; }, d: [null, 1, 2, 4, 3, null] }
    ],
    aug: [
      { cuerda: 6, f: function (n) { return [n, null, n + 2, n + 1, n + 1, null]; }, d: [1, null, 4, 2, 3, null] },
      { cuerda: 5, f: function (n) { return [null, n, n + 3, n + 2, n + 2, null]; }, d: [null, 1, 4, 2, 3, null] }
    ],
    '7': [
      { cuerda: 6, f: function (n) { return [n, n + 2, n, n + 1, n, n]; }, d: [1, 3, 1, 2, 1, 1] },
      { cuerda: 5, f: function (n) { return [null, n, n + 2, n, n + 2, n]; }, d: [null, 1, 3, 1, 4, 1] }
    ],
    m7b5: [
      { cuerda: 6, min: 2, f: function (n) { return [n, null, n, n, n - 1, null]; }, d: [2, null, 3, 4, 1, null] },
      { cuerda: 5, f: function (n) { return [null, n, n + 1, n, n + 1, null]; }, d: [null, 1, 3, 2, 4, null] }
    ],
    dim7: [
      { cuerda: 6, min: 2, f: function (n) { return [n, null, n - 1, n, n - 1, null]; }, d: [2, null, 1, 3, 1, null] },
      { cuerda: 5, min: 2, f: function (n) { return [null, n, n + 1, n - 1, n + 1, null]; }, d: [null, 2, 3, 1, 4, null] }
    ]
  };
  var AIRE = [40, 45, 50, 55, 59, 64]; // Mi2 La2 Re3 Sol3 Si3 Mi4 (sonido real)

  function pc(x) { return ((x % 12) + 12) % 12; }
  var RAICES_BUSC = {};
  Object.keys(TIPOS).forEach(function (t) {
    RAICES_BUSC[t] = CAND.filter(function (r) { return deletrea(r, t).every(function (n, k) { return Math.abs(n.alt) < 3 && (Math.abs(n.alt) < 2 || dobleAdmitida(t, k, r)); }); });
    if (!RAICES[t]) RAICES[t] = RAICES_BUSC[t];
  });
  /* Notas del acorde bien escritas: letras por terceras desde la fundamental */
  function deletrea(raiz, tipo) {
    var li = LETRAS.indexOf(raiz[0]), base = SEMI[raiz[0]] + raiz[1];
    return TIPOS[tipo].iv.map(function (iv, k) {
      var L = LETRAS[(li + 2 * k) % 7];
      var alt = pc(base + iv - SEMI[L]); if (alt > 6) alt -= 12;
      return { L: L, alt: alt, pc: pc(base + iv) };
    });
  }
  function nombre(n) { return (EN ? n.L : NOM_ES[n.L]) + ACC[n.alt]; }
  function cifra(raiz, tipo) { return raiz[0] + ACC[raiz[1]] + TIPOS[tipo].suf; }

  /* ---------------- piano ---------------- */
  function piano(notas, raizPc, sinDedos) {
    var W = 22, H = 104, BW = 13, BH = 64, x0 = 1, LOW = 60; // Do4
    var midis = [], m = LOW + raizPc;
    notas.forEach(function (n, k) { if (k) { while (pc(m) !== n.pc || m <= midis[k - 1]) m++; } midis.push(m); });
    var dedos = notas.length === 3 ? [1, 3, 5] : [1, 2, 3, 5];
    var s = '<svg class="tm-ai-piano" viewBox="0 0 ' + (14 * W + 2) + ' ' + (H + 30) + '" role="img" aria-label="' +
      T('Teclado con las notas ', 'Keyboard with the notes ') + notas.map(nombre).join(', ') + '">';
    var blancas = [0, 2, 4, 5, 7, 9, 11], negras = [1, 3, 6, 8, 10];
    var xDe = {};
    for (var o = 0; o < 2; o++) blancas.forEach(function (p, i) { xDe[LOW + 12 * o + p] = x0 + (o * 7 + i) * W; });
    var marca = function (mm) { var k = midis.indexOf(mm); return k; };
    Object.keys(xDe).forEach(function (k) {
      var mm = +k, i = marca(mm);
      s += '<rect x="' + xDe[mm] + '" y="0" width="' + W + '" height="' + H + '" rx="2" fill="' + (i >= 0 ? '#f6d27a' : '#fff') + '" stroke="#333"/>';
    });
    for (o = 0; o < 2; o++) negras.forEach(function (p) {
      var mm = LOW + 12 * o + p, xb = xDe[mm - 1] + W - BW / 2, i = marca(mm);
      xDe[mm] = xb - (W - BW) / 2;
      s += '<rect x="' + xb + '" y="0" width="' + BW + '" height="' + BH + '" rx="1.5" fill="' + (i >= 0 ? '#c8901a' : '#222') + '" stroke="#111"/>';
    });
    midis.forEach(function (mm, k) {
      var negra = negras.indexOf(pc(mm)) >= 0;
      var cx = negra ? xDe[mm - 1] + W : xDe[mm] + W / 2;
      var cy = negra ? BH - 12 : H - 14;
      s += sinDedos ? '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#1a1a1a"/>' :
        '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="#1a1a1a"/><text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">' + dedos[k] + '</text>';
      s += '<text x="' + cx + '" y="' + (H + 20) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1a1a1a">' + nombre(notas[k]) + '</text>';
    });
    return { svg: s + '</svg>', midis: midis };
  }

  /* ---------------- guitarra ---------------- */
  function posiciones(raiz, tipo) {
    var out = [], rp = pc(SEMI[raiz[0]] + raiz[1]);
    var ab = (ABIERTAS[tipo] || {})[raiz[0]];
    if (ab && raiz[1] === 0) out.push({ f: ab.f, d: ab.d, titulo: T('Posición abierta', 'Open shape') });
    MOVILES[tipo].forEach(function (mv) {
      var n = pc(rp - pc(AIRE[6 - mv.cuerda])); if (n < (mv.min || 1)) n += 12;
      var f = mv.f(n);
      if (ab && raiz[1] === 0 && n === 12) return; // con posición abierta no hace falta subir al traste 12
      out.push({ f: f, d: mv.d, titulo: T('Posición móvil, fundamental en la ' + mv.cuerda + '.ª cuerda', 'Movable shape, root on the ' + mv.cuerda + 'th string') });
    });
    return out;
  }
  function diagrama(p, notas) {
    var usados = p.f.filter(function (x) { return x != null && x > 0; });
    var min = usados.length ? Math.min.apply(null, usados) : 1, max = usados.length ? Math.max.apply(null, usados) : 1;
    var desde = max <= 4 ? 1 : min; // si cabe desde la cejuela, se dibuja desde ella
    var porPc = {}; notas.forEach(function (n) { porPc[n.pc] = n; });
    /* nombres bajo las cuerdas: si dos vecinos no caben (Sol♭ junto a Si𝄫), se escalonan en dos alturas */
    var noms = p.f.map(function (f, c) { return f == null ? '' : nombre(porPc[pc(AIRE[c] + f)]); });
    var escalon = noms.some(function (x, c) { return c && x && noms[c - 1] && x.length + noms[c - 1].length > 5; });
    var NF = 4, SX = 22, SY = 26, X0 = 36, Y0 = 34, w = X0 + SX * 5 + 16, h = Y0 + SY * NF + 34 + (escalon ? 14 : 0);
    var s = '<svg class="tm-ai-gtr" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + p.titulo + ': ' + p.f.map(function (x) { return x == null ? 'x' : x; }).join('-') + '">';
    s += desde === 1 ? '<rect x="' + X0 + '" y="' + (Y0 - 4) + '" width="' + SX * 5 + '" height="5" fill="#1a1a1a"/>' :
      '<text x="' + (X0 - 13) + '" y="' + (Y0 + SY / 2 + 5) + '" text-anchor="end" font-size="13" fill="#1a1a1a">' + desde + T('.º', 'fr') + '</text>';
    for (var i = 0; i <= NF; i++) s += '<line x1="' + X0 + '" y1="' + (Y0 + i * SY) + '" x2="' + (X0 + SX * 5) + '" y2="' + (Y0 + i * SY) + '" stroke="#555"/>';
    for (var c = 0; c < 6; c++) s += '<line x1="' + (X0 + c * SX) + '" y1="' + Y0 + '" x2="' + (X0 + c * SX) + '" y2="' + (Y0 + NF * SY) + '" stroke="#555"/>';
    // cejilla: mismo dedo 1 en varias cuerdas del mismo traste
    var cej = []; p.f.forEach(function (f, c) { if (p.d[c] === 1 && f > 0) cej.push(c); });
    if (cej.length > 1) {
      var fc = p.f[cej[0]], yC = Y0 + (fc - desde + 0.5) * SY;
      s += '<rect x="' + (X0 + cej[0] * SX - 8) + '" y="' + (yC - 8) + '" width="' + ((cej[cej.length - 1] - cej[0]) * SX + 16) + '" height="16" rx="8" fill="#1a1a1a"/>';
    }
    p.f.forEach(function (f, c) {
      var x = X0 + c * SX;
      if (f == null) s += '<text x="' + x + '" y="' + (Y0 - 10) + '" text-anchor="middle" font-size="14" fill="#1a1a1a">×</text>';
      else if (f === 0) s += '<circle cx="' + x + '" cy="' + (Y0 - 14) + '" r="5" fill="none" stroke="#1a1a1a" stroke-width="1.5"/>';
      else {
        var y = Y0 + (f - desde + 0.5) * SY;
        s += '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#1a1a1a"/><text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">' + p.d[c] + '</text>';
      }
      if (f != null) s += '<text x="' + x + '" y="' + (Y0 + NF * SY + 18 + (escalon && c % 2 ? 14 : 0)) + '" text-anchor="middle" font-size="12.5" fill="#1a1a1a">' + noms[c] + '</text>';
    });
    return s + '</svg>';
  }

  /* ---------------- sonido ---------------- */
  var actx = null, buf = {};
  function ctx() { if (!actx) { var AC = window.AudioContext || window.webkitAudioContext; if (AC) actx = new AC(); } return actx; }
  var LET = ['C', 'C', 'D', 'D', 'E', 'F', 'F', 'G', 'G', 'A', 'A', 'B'], SOS = [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0];
  function muestra(m) { return LET[pc(m)] + (SOS[pc(m)] ? 's' : '') + (Math.floor(m / 12) - 1); }
  function carga(m) {
    var f = muestra(m);
    if (!buf[f]) buf[f] = fetch('/assets/audio/guitarra/' + f + '.mp3').then(function (r) { return r.arrayBuffer(); })
      .then(function (a) { return new Promise(function (ok, ko) { ctx().decodeAudioData(a, ok, ko); }); });
    return buf[f];
  }
  function rasguea(midis) {
    var c = ctx(); if (!c) return;
    if (c.state === 'suspended') c.resume();
    Promise.all(midis.map(carga)).then(function (bs) {
      var t0 = c.currentTime + 0.05;
      bs.forEach(function (b, i) {
        var src = c.createBufferSource(), g = c.createGain();
        src.buffer = b; g.gain.value = 0.55; src.connect(g); g.connect(c.destination);
        src.start(t0 + i * 0.045); g.gain.setTargetAtTime(0, t0 + 2.6, 0.4); src.stop(t0 + 4);
      });
    }).catch(function () {});
  }
  function pianoSuena(midis, arpegio) {
    if (!window.tmPiano || !window.tmPiano.playEvents) return;
    var ev = midis.map(function (m, i) { return arpegio ? { midi: m, when: i * 0.45, dur: 0.9 } : { midi: m, when: 0, dur: 2.2 }; });
    if (arpegio) ev.push.apply(ev, midis.map(function (m) { return { midi: m, when: midis.length * 0.45 + 0.1, dur: 2 }; }));
    window.tmPiano.playEvents(ev);
  }

  /* ---------------- montaje ---------------- */
  /* El enlace «…en el buscador» de la página lleva la nota que se está viendo (?t=tipo&r=Fs) */
  function enlazaBuscador(t, nota) {
    var r = nota[0] + (nota[1] > 0 ? 's' : nota[1] < 0 ? 'b' : '');
    Array.prototype.forEach.call(document.querySelectorAll('.tm-busc-link a[href*="?t="]'), function (a) {
      var u = new URL(a.getAttribute('href'), location.href);
      if (u.searchParams.get('t') !== t) return;
      u.searchParams.set('r', r);
      a.setAttribute('href', u.pathname + u.search);
    });
  }
  function monta(el) {
    var tipo = el.getAttribute('data-tipo'); if (!TIPOS[tipo]) return;
    var opts = RAICES[tipo].map(function (r, i) { return '<option value="' + i + '"' + (i === 0 ? ' selected' : '') + '>' + cifra(r, tipo) + '</option>'; }).join('');
    el.innerHTML = '<div class="tm-ai-sel"><label>' + T('Acorde', 'Chord') + ' <select>' + opts + '</select></label></div>' +
      '<div class="tm-ai-cols"><div class="tm-ai-col"><h3 class="tm-ai-h">' + T('Piano', 'Piano') + '</h3><div class="tm-ai-p"></div>' +
      '<p class="tm-ai-nota"></p><p class="tm-ai-bts"><button type="button" class="tm-ai-play tm-ai-b1">▶ ' + T('Escuchar el acorde', 'Listen to the chord') + '</button> <button type="button" class="tm-ai-play tm-sec tm-ai-b2">▶ ' + T('Escuchar en arpegio', 'Listen as an arpeggio') + '</button></p></div>' +
      '<div class="tm-ai-col"><h3 class="tm-ai-h">' + T('Guitarra', 'Guitar') + '</h3><div class="tm-ai-g"></div>' +
      '<p class="tm-ai-leyenda">' + T('Números = dedos de la mano izquierda · ○ cuerda al aire · × no se toca · 8.º = traste donde empieza el diagrama', 'Numbers = left-hand fingers · ○ open string · × not played · 8fr = fret where the diagram starts') + '</p></div></div>';
    var sel = el.querySelector('select'), cur = null;
    function pinta() {
      var raiz = RAICES[tipo][+sel.value], notas = deletrea(raiz, tipo), rp = pc(SEMI[raiz[0]] + raiz[1]);
      enlazaBuscador(tipo, raiz);
      var p = piano(notas, rp); cur = p.midis;
      el.querySelector('.tm-ai-p').innerHTML = p.svg;
      el.querySelector('.tm-ai-nota').innerHTML = T('<strong>' + cifra(raiz, tipo) + '</strong> = ' + notas.map(nombre).join(' – ') + '. Mano derecha: dedos 1-2-3-5 (pulgar en la fundamental). Mano izquierda: 5-3-2-1.',
        '<strong>' + cifra(raiz, tipo) + '</strong> = ' + notas.map(nombre).join(' – ') + '. Right hand: fingers 1-2-3-5 (thumb on the root). Left hand: 5-3-2-1.');
      el.querySelector('.tm-ai-g').innerHTML = posiciones(raiz, tipo).map(function (pos, i) {
        return '<figure class="tm-ai-fig"><figcaption>' + pos.titulo + ' <span class="tm-ai-tab">' + pos.f.map(function (x) { return x == null ? 'x' : x; }).join('-') + '</span></figcaption>' +
          diagrama(pos, notas) + '<button type="button" class="tm-ai-play tm-sec tm-ai-gb" data-i="' + i + '" aria-label="' + T('Escuchar: ', 'Listen: ') + pos.titulo + '">▶ ' + T('Escuchar', 'Listen') + '</button></figure>';
      }).join('');
      el._pos = posiciones(raiz, tipo);
    }
    sel.addEventListener('change', pinta);
    el.querySelector('.tm-ai-b1').addEventListener('click', function () { pianoSuena(cur, false); });
    el.querySelector('.tm-ai-b2').addEventListener('click', function () { pianoSuena(cur, true); });
    el.querySelector('.tm-ai-g').addEventListener('click', function (e) {
      var b = e.target.closest('.tm-ai-gb'); if (!b) return;
      var pos = el._pos[+b.getAttribute('data-i')];
      rasguea(pos.f.map(function (f, c) { return f == null ? null : AIRE[c] + f; }).filter(function (x) { return x != null; }));
    });
    pinta();
  }
  var CSS = [
    '.tm-ai{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:22px;position:relative;box-shadow:0 10px 30px rgba(0,0,0,.05);margin:24px 0;color:#1a1a1a}',
    '.tm-ai::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#8b6914;border-radius:12px 12px 0 0}',
    '.tm-ai-sel label{font-weight:700}',
    '.tm-ai-sel select{font:inherit;font-size:1rem;font-weight:700;min-height:44px;padding:6px 10px;margin-left:6px;border:1px solid #d8d0b8;background:#f5f2ea;color:#1a1a1a;border-radius:6px}',
    '.tm-ai-cols{display:grid;grid-template-columns:1fr;gap:18px;margin-top:14px}',
    '.tm-ai-col{min-width:0}',
    '.tm-ai .tm-ai-h{font-size:1.05rem;font-weight:800;margin:0 0 8px}',
    '.tm-ai-piano{width:100%;max-width:440px;height:auto;display:block}',
    '.tm-ai-nota{font-size:.95rem;margin:8px 0}',
    '.tm-ai-bts{display:flex;flex-wrap:wrap;gap:8px;margin:0}',
    '.tm-ai-g{display:flex;flex-wrap:wrap;gap:10px}',
    '.tm-ai-fig{margin:0;flex:0 1 140px;background:#fdfcf9;border:1px solid #e8e0cc;border-radius:8px;padding:8px;display:flex;flex-direction:column;align-items:center;gap:6px}',
    '.tm-ai-fig figcaption{font-size:.85rem;font-weight:700;text-align:center}',
    '.tm-ai-leyenda{font-size:.88rem;color:#444;margin:10px 0 0}',
    '.tm-ai-tab{display:block;font-weight:400;font-family:monospace;font-size:.85rem;white-space:nowrap}',
    '.tm-ai-gtr{width:100%;max-width:170px;height:auto}',
    '.tm-ai-play{font:inherit;font-weight:800;padding:10px 16px;border:none;border-radius:6px;background:#1a1a1a;color:#fff;cursor:pointer;min-height:44px}',
    '.tm-ai-play.tm-sec{background:#f5f2ea;color:#1a1a1a;border:1px solid #d8d0b8}',
    '.tm-ai-play{white-space:nowrap}.tm-ai-gb{padding:8px 12px;font-size:.92rem;margin-top:auto}',
    '.tm-ai-play:focus-visible,.tm-ai-sel select:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}',
    '@media(min-width:900px){.tm-ai-cols{grid-template-columns:minmax(0,2fr) minmax(0,3fr)}}',
    '@media(max-width:520px){.tm-ai{padding:16px}}'
  ].join('');
  function init() {
    var els = document.querySelectorAll('.tm-ai[data-tipo]'); if (!els.length) return;
    if (!document.getElementById('tm-ai-css')) { var st = document.createElement('style'); st.id = 'tm-ai-css'; st.textContent = CSS; document.head.appendChild(st); }
    Array.prototype.forEach.call(els, monta);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  // para el verificador
  window.tmAcordeInstrumentos = { dobleAdmitida: dobleAdmitida, deletrea: deletrea, posiciones: posiciones, piano: piano, diagrama: diagrama, rasguea: rasguea, pianoSuena: pianoSuena,
    AIRE: AIRE, RAICES: RAICES, RAICES_BUSC: RAICES_BUSC, TIPOS: TIPOS, cifra: cifra, nombre: nombre, pc: pc, SEMI: SEMI };
})();
