/* Una escala (menor o mayor) en el pentagrama, el piano y la guitarra, con selector de tónica y audio.
   Uso: <div class="tm-ei" data-tipo="natural|armonica|melodica|dorica|mayor|mixolidia|mixta-principal|mixta-secundaria|hispano-arabe|oriental|
     pentatonica-mayor|pentatonica-menor|blues|tonos-enteros|cromatica"></div>
   - Pentagrama: la imagen Verovio que ya existe para cada tónica (/assets/img/escalas/<tónica>-<img>-armadura.svg, con la armadura de la tonalidad).
   - Piano: dos octavas (Do4–Si5), la escala de tónica a tónica con su nombre bien escrito; suena subiendo y bajando
     con tm-piano-audio.js (window.tmPiano.playEvents). En la melódica, la forma descendente es la natural.
   - Guitarra: dos posiciones (tónica en la 6.ª y en la 5.ª cuerda) dentro de un tramo de 5 trastes, con el grado en cada
     punto; suena subiendo y bajando con las muestras de /assets/audio/guitarra/. En la melódica, el botón Subiendo/Bajando
     cambia el piano y la guitarra a la vez (bajando = posición de la menor natural).
   Lo comprueba tools/verificar-escala-instrumentos.js. */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };

  var LETRAS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  var NOM_ES = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };
  var SLUG_ES = { C: 'do', D: 're', E: 'mi', F: 'fa', G: 'sol', A: 'la', B: 'si' };
  var SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var ACC = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };
  var NAT = [0, 2, 3, 5, 7, 8, 10];
  /* asc = intervalos subiendo; desc (si la hay) = bajando; alt = grados (0-6) que cambian respecto a la natural */
  var MAY = [0, 2, 4, 5, 7, 9, 11];
  /* Las 15 tónicas de cada modo, en el orden de la tabla de las páginas */
  var TON_MENOR = [['A', 0], ['E', 0], ['B', 0], ['F', 1], ['C', 1], ['G', 1], ['D', 1], ['A', 1],
    ['D', 0], ['G', 0], ['C', 0], ['F', 0], ['B', -1], ['E', -1], ['A', -1]];
  var TON_MAYOR = [['C', 0], ['G', 0], ['D', 0], ['A', 0], ['E', 0], ['B', 0], ['F', 1], ['C', 1],
    ['F', 0], ['B', -1], ['E', -1], ['A', -1], ['D', -1], ['G', -1], ['C', -1]];
  /* Hispano-árabe y oriental: 12 tónicas, una por sonido, las que tienen armadura real (decisión del revisor musical,
     15-12-2026). La hispano-árabe lleva la armadura de su frigio (= la de la menor de la que es 5.º grado: Mi, sin
     armadura); la oriental, la de la menor natural de su tónica. */
  var TON_HISP = [['E', 0], ['B', 0], ['F', 1], ['C', 1], ['G', 1], ['A', 0], ['D', 0], ['G', 0], ['C', 0], ['F', 0], ['B', -1], ['E', -1]];
  var TON_ORI = [['A', 0], ['E', 0], ['B', 0], ['F', 1], ['C', 1], ['D', 0], ['G', 0], ['C', 0], ['F', 0], ['B', -1], ['E', -1], ['A', -1]];
  /* Tonos enteros y cromática: las 12 tónicas de la tabla de su página */
  var TON_12 = [['C', 0], ['C', 1], ['D', 0], ['E', -1], ['E', 0], ['F', 0], ['F', 1], ['G', 0], ['A', -1], ['A', 0], ['B', -1], ['B', 0]];
  /* Escalas de menos (o más) de 7 notas: pasos = letra de cada grado contada desde la tónica; lab = número de grado
     que se ve en la guitarra; crom = cromática (cada sonido con su nombre con sostenido, salvo la tónica);
     desde = el nombre va delante («Tonos enteros desde Do»); rojo = qué significa el rojo si no es «nota que cambia» */
  /* asc = intervalos subiendo; desc (si la hay) = bajando; alt = grados (0-6) que cambian respecto a la escala de
     referencia del modo (menor natural o mayor natural); img = nombre de la imagen del pentagrama */
  var TIPOS = {
    natural: { modo: 'menor', asc: NAT, alt: [], es: 'menor natural', en: 'natural minor', img: 'menor-natural' },
    armonica: { modo: 'menor', asc: [0, 2, 3, 5, 7, 8, 11], alt: [6], es: 'menor armónica', en: 'harmonic minor', img: 'menor-armonica' },
    melodica: { modo: 'menor', asc: [0, 2, 3, 5, 7, 9, 11], desc: NAT, alt: [5, 6], es: 'menor melódica', en: 'melodic minor', img: 'menor-melodica' },
    dorica: { modo: 'menor', asc: [0, 2, 3, 5, 7, 9, 10], alt: [5], es: 'menor dórica', en: 'Dorian', img: 'menor-dorica' },
    mayor: { modo: 'mayor', asc: MAY, alt: [], es: 'mayor', en: 'major', img: 'mayor' },
    mixolidia: { modo: 'mayor', asc: [0, 2, 4, 5, 7, 9, 10], alt: [6], es: 'mayor mixolidia', en: 'Mixolydian', img: 'mixolidia' },
    'mixta-principal': { modo: 'mayor', asc: [0, 2, 4, 5, 7, 8, 11], alt: [5], es: 'mayor mixta principal', en: 'harmonic major', img: 'mixta-principal' },
    'mixta-secundaria': { modo: 'mayor', asc: [0, 2, 4, 5, 7, 8, 10], alt: [5, 6], es: 'mayor mixta secundaria', en: 'melodic major', img: 'mixta-secundaria' },
    'hispano-arabe': { modo: 'frigio', asc: [0, 1, 4, 5, 7, 8, 10], alt: [2], es: 'hispano-árabe', en: 'Phrygian dominant', img: 'hispano-arabe', ton: TON_HISP },
    oriental: { modo: 'menor', asc: [0, 2, 3, 6, 7, 8, 11], alt: [3, 6], es: 'oriental', en: 'Hungarian minor', img: 'oriental', ton: TON_ORI },
    'pentatonica-mayor': { modo: 'mayor', asc: [0, 2, 4, 7, 9], pasos: [0, 1, 2, 4, 5], lab: ['1', '2', '3', '5', '6'], alt: [], es: 'pentatónica mayor', en: 'major pentatonic', img: 'pentatonica-mayor' },
    'pentatonica-menor': { modo: 'menor', asc: [0, 3, 5, 7, 10], pasos: [0, 2, 3, 4, 6], lab: ['1', '3', '4', '5', '7'], alt: [], es: 'pentatónica menor', en: 'minor pentatonic', img: 'pentatonica-menor' },
    blues: { modo: 'menor', asc: [0, 3, 5, 6, 7, 10], pasos: [0, 2, 3, 4, 4, 6], lab: ['1', '3', '4', '5', '5', '7'], alt: [3], es: 'blues', en: 'blues', img: 'blues-menor', desde: true,
      rojo: ['la blue note (♭5)', 'the blue note (♭5)'] },
    'tonos-enteros': { modo: 'otra', asc: [0, 2, 4, 6, 8, 10], pasos: [0, 1, 2, 3, 4, 5], alt: [], es: 'tonos enteros', en: 'whole-tone', img: 'tonos-enteros', ton: TON_12, desde: true },
    cromatica: { modo: 'otra', asc: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], crom: true, alt: [], es: 'cromática', en: 'chromatic', img: 'cromatica', ton: TON_12, desde: true }
  };
  /* nombre de la escala con su tónica: «La menor armónica», «Tonos enteros desde Do» */
  function titulo(ton, tipo) {
    var TT = TIPOS[tipo], n = T(TT.es, TT.en);
    if (TT.desde) return T(n.charAt(0).toUpperCase() + n.slice(1) + ' desde ' + tonicaNombre(ton), tonicaNombre(ton) + ' ' + n + ' scale');
    return tonicaNombre(ton) + ' ' + n;
  }
  function tonicas(tipo) { return TIPOS[tipo].ton || (TIPOS[tipo].modo === 'mayor' ? TON_MAYOR : TON_MENOR); }
  /* pentagrama con la armadura de la tonalidad; Do mayor no tiene armadura y su imagen es la «dentro»; las escalas sin
     tonalidad (tonos enteros, cromática) van sin armadura */
  function imagen(ton, tipo) {
    var sin = TIPOS[tipo].modo === 'otra' || TIPOS[tipo].modo === 'mayor' && ton[0] === 'C' && ton[1] === 0;
    return '/assets/img/escalas/' + slug(ton) + '-' + TIPOS[tipo].img + (sin ? '-dentro' : '-armadura') + '.svg';
  }
  var AIRE = [40, 45, 50, 55, 59, 64]; // Mi2 La2 Re3 Sol3 Si3 Mi4 (sonido real), de la 6.ª a la 1.ª
  var ANCHO = 5; // trastes del tramo de cada posición

  function pc(x) { return ((x % 12) + 12) % 12; }
  /* Notas de la escala bien escritas: una letra por grado (o la de «pasos»); la cromática, con sostenidos */
  var SOST = [['C', 0], ['C', 1], ['D', 0], ['D', 1], ['E', 0], ['F', 0], ['F', 1], ['G', 0], ['G', 1], ['A', 0], ['A', 1], ['B', 0]];
  function deletrea(ton, iv, TT) {
    var li = LETRAS.indexOf(ton[0]), base = SEMI[ton[0]] + ton[1];
    return iv.map(function (s, k) {
      if (TT && TT.crom) { var q = k ? SOST[pc(base + s)] : ton; return { L: q[0], alt: q[1], pc: pc(base + s), g: k }; }
      var L = LETRAS[(li + (TT && TT.pasos ? TT.pasos[k] : k)) % 7];
      var alt = pc(base + s - SEMI[L]); if (alt > 6) alt -= 12;
      return { L: L, alt: alt, pc: pc(base + s), g: k };
    });
  }
  function nombre(n) { return (EN ? n.L : NOM_ES[n.L]) + ACC[n.alt]; }
  function tonicaNombre(ton) { return (EN ? ton[0] : NOM_ES[ton[0]]) + ACC[ton[1]]; }
  function slug(ton) { return SLUG_ES[ton[0]] + (ton[1] === 1 ? '-sostenido' : ton[1] === -1 ? '-bemol' : ''); }
  /* distancia entre grados seguidos; 3 semitones = 2.ª aumentada entre letras seguidas, 3.ª menor si se salta una */
  function formula(iv, TT) {
    var out = [], n = iv.length;
    for (var k = 0; k < n; k++) {
      var d = (k < n - 1 ? iv[k + 1] : 12) - iv[k];
      var salto = TT && TT.pasos ? (k < n - 1 ? TT.pasos[k + 1] : 7) - TT.pasos[k] : 1;
      out.push(d === 1 ? T('St', 'H') : d === 2 ? T('T', 'W') : d === 3 ? (salto === 1 ? T('2A', 'A2') : T('3m', 'm3')) : '?');
    }
    return out;
  }

  /* ---------------- piano ---------------- */
  /* midis de la escala subiendo (8 notas, de tónica a tónica) dentro de Do4–Si5 */
  function midisEscala(ton, iv) {
    var t = 60 + pc(SEMI[ton[0]] + ton[1]);
    return iv.map(function (s) { return t + s; }).concat([t + 12]);
  }
  function piano(ton, tipo, bajando) {
    var iv = bajando && TIPOS[tipo].desc ? TIPOS[tipo].desc : TIPOS[tipo].asc;
    var notas = deletrea(ton, iv, TIPOS[tipo]), midis = midisEscala(ton, iv);
    notas = notas.concat([notas[0]]);
    var alt = bajando && TIPOS[tipo].desc ? [] : TIPOS[tipo].alt;
    var W = 22, H = 104, BW = 13, BH = 64, x0 = 1, LOW = 60;
    var s = '<svg class="tm-ei-piano" viewBox="0 0 ' + (14 * W + 2) + ' ' + (H + 30) + '" role="img" aria-label="' +
      T('Teclado con la escala: ', 'Keyboard showing the scale: ') + notas.map(nombre).join(', ') + '">';
    var blancas = [0, 2, 4, 5, 7, 9, 11], negras = [1, 3, 6, 8, 10], xDe = {};
    function color(mm, negra) {
      var k = midis.indexOf(mm); if (k < 0) return negra ? '#222' : '#fff';
      if (k < midis.length - 1 && alt.indexOf(k) >= 0) return '#c0392b';
      return negra ? '#c8901a' : '#f6d27a';
    }
    for (var o = 0; o < 2; o++) blancas.forEach(function (p, i) { xDe[LOW + 12 * o + p] = x0 + (o * 7 + i) * W; });
    Object.keys(xDe).forEach(function (k) {
      var mm = +k;
      s += '<rect x="' + xDe[mm] + '" y="0" width="' + W + '" height="' + H + '" rx="2" fill="' + color(mm, false) + '" stroke="#333"/>';
    });
    for (o = 0; o < 2; o++) negras.forEach(function (p) {
      var mm = LOW + 12 * o + p, xb = xDe[mm - 1] + W - BW / 2;
      s += '<rect x="' + xb + '" y="0" width="' + BW + '" height="' + BH + '" rx="1.5" fill="' + color(mm, true) + '" stroke="#111"/>';
    });
    midis.forEach(function (mm, k) {
      var negra = negras.indexOf(pc(mm)) >= 0;
      var cx = negra ? xDe[mm - 1] + W : xDe[mm] + W / 2;
      var fila = k % 2; // nombres en dos alturas, alternando, para que dos teclas vecinas no se pisen
      s += '<text x="' + cx + '" y="' + (H + 13 + fila * 13) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1a1a1a">' + nombre(notas[k]) + '</text>';
      if (k === 0 || k === midis.length - 1) s += '<circle cx="' + cx + '" cy="' + (negra ? BH - 9 : H - 10) + '" r="4.5" fill="#1a1a1a"/>'; // la tónica, grave y aguda
    });
    return { svg: s + '</svg>', midis: midis, notas: notas };
  }

  /* ---------------- guitarra ---------------- */
  /* Posición: la tónica en la cuerda «cuerda» (6 o 5), un tramo de ANCHO trastes, y la escala subiendo de la tónica
     hasta donde llegue el tramo (máximo dos octavas), cada sonido una sola vez y siempre en la cuerda más grave posible. */
  function posicion(ton, iv, cuerda) {
    var tp = pc(SEMI[ton[0]] + ton[1]), ci = 6 - cuerda;
    var r = pc(tp - AIRE[ci]); // traste de la tónica (0-11)
    var mejor = null;
    [r - 1, r, r - 2].forEach(function (a) {
      if (a < 0) a = 0;
      var raiz = AIRE[ci] + r, notas = [], c = ci;
      var pcs = iv.map(function (s) { return pc(tp + s); });
      for (var m = raiz; m <= raiz + 24; m++) {
        if (pcs.indexOf(pc(m)) < 0) continue;
        var puesto = false;
        while (c < 6) {
          var f = m - AIRE[c];
          if (f >= a && f <= a + ANCHO - 1) { notas.push({ c: c, f: f, m: m, g: pcs.indexOf(pc(m)) }); puesto = true; break; }
          if (f < a) break; // ya no cabe en esta cuerda ni en las siguientes (más agudas): se acaba la posición
          c++;
        }
        if (!puesto) break;
      }
      // si la posición se queda en la sensible, la tónica aguda va un traste más allá, en la misma cuerda (pequeña extensión)
      var u = notas[notas.length - 1];
      if (u && u.g !== 0) {
        var mt = u.m + 1; while (pc(mt) !== tp) mt++;
        if (mt - AIRE[u.c] === a + ANCHO && pcs.slice(u.g + 1).length === 0) notas.push({ c: u.c, f: mt - AIRE[u.c], m: mt, g: 0, ext: true });
      }
      if (!mejor || notas.length > mejor.notas.length) mejor = { a: a, r: r, notas: notas, cuerda: cuerda };
    });
    return mejor;
  }
  function posiciones(ton, tipo, bajando) {
    var iv = bajando && TIPOS[tipo].desc ? TIPOS[tipo].desc : TIPOS[tipo].asc;
    return [6, 5].map(function (cu) {
      var p = posicion(ton, iv, cu);
      p.titulo = T('Tónica en la ' + cu + '.ª cuerda', 'Root on the ' + cu + 'th string');
      return p;
    });
  }
  function diapason(p, notas, tipo, bajando) {
    var a = p.a, abierta = a === 0;
    var ext = p.notas.some(function (n) { return n.ext; });
    var NC = (abierta ? ANCHO - 1 : ANCHO) + (ext ? 1 : 0); // casillas dibujadas (con cuerdas al aire, el traste 0 va a la izquierda de la cejuela)
    var desde = abierta ? 1 : a;        // traste de la primera casilla
    var SX = 40, SY = 22, X0 = abierta ? 56 : 30, Y0 = 16, w = X0 + SX * NC + 14, h = Y0 + SY * 5 + 30;
    var alt = bajando && TIPOS[tipo].desc ? [] : TIPOS[tipo].alt;
    var s = '<svg class="tm-ei-gtr" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + p.titulo + ': ' +
      p.notas.map(function (n) { return T((6 - n.c) + '.ª cuerda traste ' + n.f, 'string ' + (6 - n.c) + ' fret ' + n.f); }).join(', ') + '">';
    var cuerdas = EN ? ['E', 'B', 'G', 'D', 'A', 'E'] : ['Mi', 'Si', 'Sol', 'Re', 'La', 'Mi'];
    for (var c = 0; c < 6; c++) { // cuerdas en horizontal: la 1.ª (aguda) arriba, como en la tablatura
      var y = Y0 + c * SY;
      s += '<line x1="' + X0 + '" y1="' + y + '" x2="' + (X0 + SX * NC) + '" y2="' + y + '" stroke="#555" stroke-width="' + (1 + c * 0.25) + '"/>';
      s += '<text x="' + (abierta ? 2 : X0 - 8) + '" y="' + (y + 4) + '" text-anchor="' + (abierta ? 'start' : 'end') + '" font-size="11" fill="#444">' + cuerdas[c] + '</text>';
    }
    for (var i = 0; i <= NC; i++) {
      var x = X0 + i * SX, cejuela = abierta && i === 0;
      s += '<line x1="' + x + '" y1="' + Y0 + '" x2="' + x + '" y2="' + (Y0 + 5 * SY) + '" stroke="' + (cejuela ? '#1a1a1a' : '#555') + '" stroke-width="' + (cejuela ? 5 : 1) + '"/>';
    }
    for (i = 0; i < NC; i++) s += '<text x="' + (X0 + (i + 0.5) * SX) + '" y="' + (Y0 + 5 * SY + 20) + '" text-anchor="middle" font-size="11" fill="#444">' + (desde + i) + '</text>';
    p.notas.forEach(function (n) {
      var cy = Y0 + (5 - n.c) * SY;
      var cx = n.f === 0 ? X0 - 15 : X0 + (n.f - desde + 0.5) * SX;
      var esTon = n.g === 0, esAlt = alt.indexOf(n.g) >= 0;
      var fill = esTon ? '#1a1a1a' : esAlt ? '#c0392b' : '#fff', tc = esTon || esAlt ? '#fff' : '#1a1a1a';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="' + fill + '" stroke="#1a1a1a" stroke-width="1.5"/>' +
        '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + tc + '">' + (TIPOS[tipo].lab ? TIPOS[tipo].lab[n.g] : n.g + 1) + '</text>';
    });
    return s + '</svg>';
  }

  /* ---------------- sonido ---------------- */
  var actx = null, buf = {};
  function ctx() { if (!actx) { var AC = window.AudioContext || window.webkitAudioContext; if (AC) actx = new AC(); } return actx; }
  var LET = ['C', 'C', 'D', 'D', 'E', 'F', 'F', 'G', 'G', 'A', 'A', 'B'], SOS = [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0];
  function muestra(m) { m = Math.min(76, Math.max(40, m)); return LET[pc(m)] + (SOS[pc(m)] ? 's' : '') + (Math.floor(m / 12) - 1); }
  function carga(m) {
    var f = muestra(m);
    if (!buf[f]) buf[f] = fetch('/assets/audio/guitarra/' + f + '.mp3').then(function (r) { return r.arrayBuffer(); })
      .then(function (a) { return new Promise(function (ok, ko) { ctx().decodeAudioData(a, ok, ko); }); });
    return buf[f];
  }
  var fuentes = [];
  function para() { fuentes.forEach(function (s) { try { s.stop(); } catch (e) {} }); fuentes = []; if (window.tmPiano && window.tmPiano.stopAll) window.tmPiano.stopAll(); }
  function guitarraSuena(midis) {
    var c = ctx(); if (!c) return;
    if (c.state === 'suspended') c.resume();
    para();
    Promise.all(midis.map(carga)).then(function (bs) {
      var t0 = c.currentTime + 0.05, PASO = 0.32;
      bs.forEach(function (b, i) {
        var src = c.createBufferSource(), g = c.createGain(), m = midis[i];
        src.buffer = b; if (m > 76) src.playbackRate.value = Math.pow(2, (m - 76) / 12); // por encima de Mi5 no hay muestra
        g.gain.value = 0.6; src.connect(g); g.connect(c.destination);
        var t = t0 + i * PASO, fin = i === bs.length - 1 ? 1.8 : PASO * 1.6;
        src.start(t); g.gain.setTargetAtTime(0, t + fin, 0.12); src.stop(t + fin + 0.8);
        fuentes.push(src);
      });
    }).catch(function () {});
  }
  /* sube por la posición de subida y baja por la de bajada (en la melódica, la natural) */
  function idaYVuelta(pSube, pBaja) {
    var up = pSube.notas.map(function (n) { return n.m; }), down = pBaja.notas.map(function (n) { return n.m; }).reverse();
    return up.concat(down[0] === up[up.length - 1] ? down.slice(1) : down);
  }
  function pianoSuena(asc, desc) {
    if (!window.tmPiano || !window.tmPiano.playEvents) return;
    para();
    var notas = asc.concat(desc.slice().reverse().slice(1)), P = 0.38;
    window.tmPiano.playEvents(notas.map(function (m, i) { return { midi: m, when: i * P, dur: i === notas.length - 1 ? 1.6 : P * 1.2 }; }));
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
    var TT = TIPOS[tipo], conDesc = !!TT.desc;
    var kAlt = TT.alt.map(function (g) { return '<b class="tm-ei-k2">' + (TT.lab ? TT.lab[g] : g + 1) + '</b>'; }).join(' ');
    var leyES = TT.rojo ? '<span class="tm-ei-lalt">' + kAlt + ' ' + TT.rojo[0] + ' · </span>' : TT.alt.length ? '<span class="tm-ei-lalt">' + kAlt + (TT.alt.length > 1 ? ' notas que cambian' : ' nota que cambia') + (TT.modo === 'mayor' ? ' respecto a la mayor natural' : TT.modo === 'frigio' ? ' respecto al modo frigio' : ' respecto a la menor natural') + (conDesc ? ' (al subir)' : '') + ' · </span>' : '';
    var leyEN = TT.rojo ? '<span class="tm-ei-lalt">' + kAlt + ' ' + TT.rojo[1] + ' · </span>' : TT.alt.length ? '<span class="tm-ei-lalt">' + kAlt + (TT.alt.length > 1 ? ' notes that differ' : ' note that differs') + (TT.modo === 'mayor' ? ' from the natural major scale' : TT.modo === 'frigio' ? ' from the Phrygian mode' : ' from natural minor') + (conDesc ? ' (ascending)' : '') + ' · </span>' : '';
    var nAlt = TT.alt.length > 1;
    var leyP = T('Teclas doradas = notas de la escala · <i class="tm-ei-pt"></i> tónica', 'Gold keys = scale notes · <i class="tm-ei-pt"></i> tonic') +
      (TT.alt.length ? '<span class="tm-ei-lalt"> · ' + (TT.rojo ? T('en rojo, ' + TT.rojo[0], 'red = ' + TT.rojo[1]) : T('en rojo, ' + (nAlt ? 'las notas que cambian' : 'la nota que cambia'), 'red = ' + (nAlt ? 'notes that differ' : 'note that differs'))) + (conDesc ? T(' (al subir)', ' (ascending)') : '') + '</span>' : '');
    var TONICAS = tonicas(tipo);
    var opts = TONICAS.map(function (t, i) { return '<option value="' + i + '"' + (i === 0 ? ' selected' : '') + '>' + titulo(t, tipo) + '</option>'; }).join('');
    el.innerHTML = '<div class="tm-ei-sel"><label>' + T('Escala', 'Scale') + ' <select>' + opts + '</select></label></div>' +
      '<p class="tm-ei-notas" aria-live="polite"></p>' +
      '<figure class="tm-ei-pent"><img alt="" width="840" height="122" decoding="async"></figure>' +
      '<p class="tm-ei-desliza" aria-hidden="true">' + T('Desliza el pentagrama para ver el resto →', 'Swipe the staff to see the rest →') + '</p>' +
      (conDesc ? '<p class="tm-ei-dir" role="group" aria-label="' + T('Forma de la escala en el piano y en la guitarra', 'Scale form on piano and guitar') + '"><span>' + T('Ver en piano y guitarra:', 'Show on piano and guitar:') + '</span><button type="button" class="tm-ei-d on" data-d="0" aria-pressed="true">' + T('Subiendo', 'Ascending') + '</button><button type="button" class="tm-ei-d" data-d="1" aria-pressed="false">' + T('Bajando (como la natural)', 'Descending (natural minor)') + '</button></p>' : '') +
      '<div class="tm-ei-cols"><div class="tm-ei-col"><h3 class="tm-ei-h">' + T('Piano', 'Piano') + '</h3>' +
      '<p class="tm-ei-leyenda">' + leyP + '</p><div class="tm-ei-p"></div>' +
      '<p class="tm-ei-bts"><button type="button" class="tm-ei-play tm-ei-bp">▶ ' + T('Escuchar la escala (sube y baja)', 'Listen to the scale (up and down)') + '</button></p></div>' +
      '<div class="tm-ei-col"><h3 class="tm-ei-h">' + T('Guitarra', 'Guitar') + '</h3>' +
      '<p class="tm-ei-leyenda">' + T('La misma escala en dos posiciones del mástil. Números = grado de la escala · <b class="tm-ei-k1">1</b> tónica · ' + leyES + 'la 1.ª cuerda (Mi aguda) está arriba, como en la tablatura · debajo, el número de traste',
        'The same scale in two positions on the fretboard. Numbers = scale degree · <b class="tm-ei-k1">1</b> tonic · ' + leyEN + 'the 1st string (high E) is on top, as in tablature · fret numbers below') + '</p><div class="tm-ei-g"></div></div></div>';
    var sel = el.querySelector('select'), bajando = false, cur = null;
    /* tónica inicial (buscador de escalas): data-ton="A" | "Fs" | "Bb"; si el tipo no la ofrece, se queda la primera */
    var ini = el.getAttribute('data-ton');
    if (ini) TONICAS.forEach(function (t, i) { if (t[0] + (t[1] > 0 ? 's' : t[1] < 0 ? 'b' : '') === ini) sel.value = String(i); });
    function pinta() {
      var ton = TONICAS[+sel.value];
      enlazaBuscador(tipo, ton);
      var pAsc = piano(ton, tipo, false), pDesc = conDesc ? piano(ton, tipo, true) : pAsc;
      cur = { asc: pAsc.midis, desc: pDesc.midis };
      var p = bajando ? pDesc : pAsc;
      el.querySelector('.tm-ei-p').innerHTML = p.svg;
      var ivA = TT.asc, form = formula(ivA, TT);
      var txt = '<strong>' + titulo(ton, tipo) + '</strong>: ' + pAsc.notas.map(nombre).join(' – ') +
        '. <span class="tm-ei-f">' + T('Fórmula', 'Formula') + ': ' + (form.every(function (x) { return x === form[0]; }) ? form.length + ' × ' + form[0] : form.join(' – ')) + '</span>';
      if (conDesc) txt += T('. Bajando (como la natural): ', '. Descending (same as natural minor): ') + pDesc.notas.slice().reverse().map(nombre).join(' – ');
      el.querySelector('.tm-ei-notas').innerHTML = txt;
      var img = el.querySelector('.tm-ei-pent img');
      img.src = imagen(ton, tipo);
      img.alt = titulo(ton, tipo) + T(' en el pentagrama: ', ' on the staff: ') + pAsc.notas.map(nombre).join(', ');
      var notas = deletrea(ton, TT.asc, TT);
      Array.prototype.forEach.call(el.querySelectorAll('.tm-ei-lalt'), function (la) { la.style.display = bajando ? 'none' : ''; });
      el._pos = posiciones(ton, tipo, bajando);
      el._sube = posiciones(ton, tipo, false);
      el._baja = posiciones(ton, tipo, true);
      el.querySelector('.tm-ei-g').innerHTML = el._pos.map(function (pos, i) {
        return '<figure class="tm-ei-fig"><figcaption>' + pos.titulo + '</figcaption>' + diapason(pos, notas, tipo, bajando) +
          '<button type="button" class="tm-ei-play tm-sec tm-ei-gb" data-i="' + i + '" aria-label="' + T('Escuchar esta posición, subiendo y bajando: ', 'Listen to this position, up and down: ') + pos.titulo + '">▶ ' + T('Escuchar esta posición', 'Listen to this position') + '</button></figure>';
      }).join('');
    }
    sel.addEventListener('change', pinta);
    if (conDesc) el.querySelector('.tm-ei-dir').addEventListener('click', function (e) {
      var b = e.target.closest('.tm-ei-d'); if (!b) return;
      bajando = b.getAttribute('data-d') === '1';
      Array.prototype.forEach.call(el.querySelectorAll('.tm-ei-d'), function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      pinta();
    });
    el.querySelector('.tm-ei-bp').addEventListener('click', function () { pianoSuena(cur.asc, cur.desc); });
    el.querySelector('.tm-ei-g').addEventListener('click', function (e) {
      var b = e.target.closest('.tm-ei-gb'); if (!b) return;
      var i = +b.getAttribute('data-i');
      guitarraSuena(idaYVuelta(el._sube[i], el._baja[i]));
    });
    pinta();
  }
  var CSS = [
    '.tm-ei{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:22px;position:relative;box-shadow:0 10px 30px rgba(0,0,0,.05);margin:24px 0;color:#1a1a1a}',
    '.tm-ei::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#8b6914;border-radius:12px 12px 0 0}',
    '.tm-ei-sel label{font-weight:700}',
    '.tm-ei-sel select{font:inherit;font-size:1rem;font-weight:700;min-height:44px;padding:6px 10px;margin-left:6px;border:1px solid #d8d0b8;background:#f5f2ea;color:#1a1a1a;border-radius:6px;max-width:100%}',
    '.tm-ei-notas{font-size:1rem;margin:12px 0 4px}',
    '.tm-ei-f{white-space:nowrap}',
    '.tm-ei-pent{margin:6px 0 4px;overflow-x:auto}.tm-ei-pent img{max-width:100%;height:auto;display:block}',
    '.tm-ei-cols{display:grid;grid-template-columns:1fr;gap:18px;margin-top:10px}',
    '.tm-ei-col{min-width:0}',
    '.tm-ei .tm-ei-h{font-size:1.05rem;font-weight:800;margin:0 0 8px}',
    '.tm-ei-piano{width:100%;max-width:440px;height:auto;display:block}',
    '.tm-ei-bts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0}',
    '.tm-ei-dir{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:4px 0 8px}.tm-ei-dir span{font-weight:700;margin-right:4px}',
    '.tm-ei-d{font:inherit;font-size:.92rem;font-weight:700;min-height:40px;padding:6px 12px;border:1px solid #d8d0b8;background:#f5f2ea;color:#1a1a1a;border-radius:6px;cursor:pointer}',
    '.tm-ei-d.on{background:#1a1a1a;color:#fff;border-color:#1a1a1a}',
    '.tm-ei-g{display:flex;flex-wrap:wrap;gap:10px}',
    '.tm-ei-fig{margin:0;flex:1 1 220px;max-width:300px;background:#fdfcf9;border:1px solid #e8e0cc;border-radius:8px;padding:8px;display:flex;flex-direction:column;align-items:center;gap:6px}',
    '.tm-ei-fig figcaption{font-size:.88rem;font-weight:700;text-align:center}',
    '.tm-ei-gtr{width:100%;height:auto}',
    '.tm-ei-leyenda{font-size:.88rem;color:#444;margin:0 0 10px}',
    '.tm-ei-leyenda b{display:inline-block;width:18px;height:18px;line-height:18px;border-radius:50%;text-align:center;font-size:.75rem;color:#fff;border:1.5px solid #1a1a1a}',
    '.tm-ei-pt{display:inline-block;width:9px;height:9px;border-radius:50%;background:#1a1a1a;vertical-align:middle}',
    '.tm-ei-k1{background:#1a1a1a}.tm-ei-k2{background:#c0392b}',
    '.tm-ei-play{font:inherit;font-weight:800;padding:10px 16px;border:none;border-radius:6px;background:#1a1a1a;color:#fff;cursor:pointer;min-height:44px;white-space:nowrap}',
    '.tm-ei-play.tm-sec{background:#f5f2ea;color:#1a1a1a;border:1px solid #d8d0b8}',
    '.tm-ei-gb{padding:8px 12px;font-size:.92rem;margin-top:auto;white-space:normal}',
    '.tm-ei-desliza{display:none;font-size:.85rem;color:#444;margin:0 0 6px;text-align:right}',
    '.tm-ei-bp{white-space:normal;max-width:100%;text-align:left}',
    '.tm-ei-play:focus-visible,.tm-ei-sel select:focus-visible,.tm-ei-d:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}',
    '@media(min-width:900px){.tm-ei-cols{grid-template-columns:minmax(0,2fr) minmax(0,3fr)}}',
    '@media(max-width:520px){.tm-ei-desliza{display:block}.tm-ei{padding:16px}.tm-ei-pent img{max-width:none;width:600px}}'
  ].join('');
  function init() {
    var els = document.querySelectorAll('.tm-ei[data-tipo]'); if (!els.length) return;
    if (!document.getElementById('tm-ei-css')) { var st = document.createElement('style'); st.id = 'tm-ei-css'; st.textContent = CSS; document.head.appendChild(st); }
    Array.prototype.forEach.call(els, monta);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  // para el verificador
  window.tmEscalaInstrumentos = { monta: function (el) { if (!document.getElementById('tm-ei-css')) { var st = document.createElement('style'); st.id = 'tm-ei-css'; st.textContent = CSS; document.head.appendChild(st); } monta(el); }, deletrea: deletrea, posiciones: posiciones, idaYVuelta: idaYVuelta, piano: piano, midisEscala: midisEscala, formula: formula, slug: slug, AIRE: AIRE, ANCHO: ANCHO, tonicas: tonicas, imagen: imagen, TIPOS: TIPOS, nombre: nombre, titulo: titulo };
})();
