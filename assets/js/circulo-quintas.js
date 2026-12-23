/* Círculo de quintas interactivo. Uso: <div class="tm-cq" data-pos="0" data-modo="M"></div>
   Necesita circulo-quintas-datos.js (armaduras colocadas por Verovio), circulo-modulacion.js y tm-piano-audio.js; para ver la partitura de una
   modulación, tm-mei.js y tm-notacion.js (Verovio solo se carga al pedirla). data-vista="modular" data-a="0M" data-b="1M" abre en Modular.
   Todo se calcula sobre la línea de quintas: cada nota es un número f (Do = 0, Sol = 1, Fa = -1…), de donde salen su nombre bien
   escrito y su sonido. Una tonalidad es {pos, modo}: pos = alteraciones de la armadura (-7…7), modo 'M' o 'm'.
   Lo comprueba tools/verificar-circulo-quintas.js. */
(function () {
  'use strict';
  var EN = typeof document !== 'undefined' && document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };

  /* ---------------- teoría ---------------- */
  var LET = ['F', 'C', 'G', 'D', 'A', 'E', 'B'], NOM = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };
  var ACC = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };
  var mod = function (a, n) { return ((a % n) + n) % n; };
  function pc(f) { return mod(7 * f, 12); }
  function nota(f, am) { var l = LET[mod(f + 1, 7)]; return (am ? l : NOM[l]) + ACC[Math.floor((f + 1) / 7)]; }
  /* grados de cada escala, en quintas desde la tónica */
  var ESC = {
    mayor: [0, 2, 4, -1, 1, 3, 5], natural: [0, 2, -3, -1, 1, -4, -2],
    armonica: [0, 2, -3, -1, 1, -4, 5], melodica: [0, 2, -3, -1, 1, 3, 5]
  };
  function tonica(k) { return k.modo === 'M' ? k.pos : k.pos + 3; }
  function escala(k, forma) { var t = tonica(k); return ESC[k.modo === 'M' ? 'mayor' : forma || 'natural'].map(function (g) { return t + g; }); }
  var CAL3 = { '4,1': 'M', '-3,1': 'm', '-3,-6': 'dis', '4,8': 'aum' };
  var CAL7 = { 'M5': 'maj7', 'M-2': '7', 'm-2': 'm7', 'm5': 'm(maj7)', 'dis-2': 'm7♭5', 'dis-9': 'dim7', 'aum5': 'maj7♯5' };
  function acorde(k, forma, g, sept) {
    var e = escala(k, forma), n = [e[g], e[(g + 2) % 7], e[(g + 4) % 7]], r = n[0];
    var c = { g: g, raiz: r, notas: n, cal: CAL3[(n[1] - r) + ',' + (n[2] - r)] };
    if (sept) { n.push(e[(g + 6) % 7]); c.cal7 = CAL7[c.cal + (n[3] - r)]; }
    return c;
  }
  var ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'], SIG = { M: '', m: '', dis: '°', aum: '+' };
  /* En español, los grados en mayúscula (como en el resto de la web); en inglés, minúscula para los menores y disminuidos */
  function romano(c) { var r = ROM[c.g]; if (EN && (c.cal === 'm' || c.cal === 'dis')) r = r.toLowerCase(); return r + (c.cal7 === 'm7♭5' ? 'ø' : SIG[c.cal]); }
  function romano7(c) { return romano(c) + (!c.cal7 ? '' : EN && (c.cal7.indexOf('maj') >= 0) ? 'M7' : '7'); }
  /* sector (0 = arriba, en el sentido del reloj) y anillo donde está la fundamental del acorde. En menor, el IV y el V van siempre a los lados
     de la tónica, en su anillo, aunque sean mayores por la sensible o la sexta elevada: la dominante es la quinta de la derecha */
  function sitio(c, k) {
    if (k.modo === 'm' && (c.g === 3 || c.g === 4)) return { a: 'm', i: mod(k.pos + (c.g === 4 ? 1 : -1), 12) };
    var may = c.cal === 'M' || c.cal === 'aum'; return { a: may ? 'M' : 'm', i: mod((pc(c.raiz) - (may ? 0 : 9)) * 7, 12) };
  }
  var OPC = [[0], [1], [2], [3], [4], [5, -7], [6, -6], [-5, 7], [-4], [-3], [-2], [-1]];
  function sectorDe(pos) { return mod(pos, 12); }
  /* de las dos escrituras de un sector: la elegida, la que piden los acordes de la tonalidad o, si no, la más usada */
  function escritura(i, k, acs) {
    var o = OPC[i]; if (o.length < 2) return o[0];
    if (i === sectorDe(k.pos)) return k.pos;
    return acs.some(function (c) { var p = sitio(c, k); return p.i === i && c.raiz === (p.a === 'M' ? o[1] : o[1] + 3); }) ? o[1] : o[0];
  }
  function vecinas(k) {
    var out = [];
    [k.pos - 1, k.pos, k.pos + 1].forEach(function (p) { if (Math.abs(p) <= 7) ['M', 'm'].forEach(function (m) { if (p !== k.pos || m !== k.modo) out.push({ pos: p, modo: m }); }); });
    return out;
  }
  /* homónima: misma tónica, otro modo. Si pide más de 7 alteraciones, su enarmónica */
  function homonima(k) {
    var p = k.modo === 'M' ? k.pos - 3 : k.pos + 3, r = { pos: p, modo: k.modo === 'M' ? 'm' : 'M', real: p };
    if (p < -7) r.pos = p + 12; else if (p > 7) r.pos = p - 12;
    return r;
  }

  /* ---------------- conducción de voces (bajo + tres voces) ---------------- */
  /* Enlaces: q = la fundamental baja una quinta; d = las tres voces bajan contra el bajo que sube (II–V y IV–V).
     Cada voz lleva qué nota del acorde canta: 0 fundamental, 1 tercera, 2 quinta. */
  function enlaza(voces, de, a, tipo) {
    var mapa = tipo === 'q' ? [2, 0, 1] : tipo === 'II-V' ? [1, 2, 0] : [2, 0, 1];
    return voces.map(function (v) {
      var x = mapa[v.n], p = pc(a.notas[x]), sube = tipo === 'q';
      var m = sube ? v.m + mod(p - v.m, 12) : v.m - mod(v.m - p, 12);
      return { n: x, m: m };
    });
  }
  function graveDe(k) { return 43 + mod(pc(tonica(k)) - 7, 12); }   // tónica del bajo entre Sol2 y Fa♯3
  function encadena(k, pasos, inv) {
    var t = graveDe(k), ac = pasos.map(function (p) { return acorde(k, p.f, p.g); });
    var base = [t + 12, t + 12 + mod(pc(ac[0].notas[1]) - pc(ac[0].raiz), 12), t + 19];
    var v = inv ? [{ n: 2, m: base[2] - 12 }, { n: 0, m: base[0] }, { n: 1, m: base[1] }] : base.map(function (m, n) { return { n: n, m: m }; });
    return ac.map(function (c, i) {
      if (i) v = enlaza(v, ac[i - 1], c, pasos[i].e);
      return { c: c, midis: [t + pasos[i].b].concat(v.map(function (x) { return x.m; })) };
    });
  }
  function cadencia(k) {
    var n = 'natural', V = k.modo === 'm' ? 'armonica' : n;
    return encadena(k, [{ g: 0, f: n, b: 0 }, { g: 3, f: n, b: 5, e: 'q' }, { g: 4, f: V, b: 7, e: 'IV-V' }, { g: 0, f: n, b: 0, e: 'q' }]);
  }
  /* I–IV–VII–III–VI–II–V–I: la vuelta por quintas dentro de la tonalidad */
  function vuelta(k) {
    var may = k.modo === 'M', n = 'natural';
    return encadena(k, [{ g: 0, f: n, b: 0 }, { g: 3, f: n, b: 5, e: 'q' }, { g: 6, f: n, b: may ? -1 : -2, e: 'q' }, { g: 2, f: n, b: may ? 4 : 3, e: 'q' },
      { g: 5, f: n, b: may ? -3 : -4, e: 'q' }, { g: 1, f: n, b: 2, e: 'q' }, { g: 4, f: may ? n : 'armonica', b: 7, e: 'II-V' }, { g: 0, f: n, b: 0, e: 'q' }], true);
  }
  function midisEscala(k, forma) {
    var t = 60 + pc(tonica(k)), s = function (f) { return escala(k, f).map(function (x) { return t + mod(pc(x) - t, 12); }).concat(t + 12); };
    var up = s(forma), dn = s(forma === 'melodica' ? 'natural' : forma);
    return { sube: up, baja: dn };
  }
  /* posición cerrada en estado fundamental dentro del teclado dibujado (Do4–Si5) */
  function midisAcorde(c) { var r = 60 + pc(c.raiz); return c.notas.map(function (f) { return r + mod(pc(f) - r, 12); }); }

  /* ---------------- transporte ---------------- */
  /* d: quintas que hay que sumar a la tonalidad que suena para tener la que se lee; semis: de lo escrito a lo que suena.
     Los mismos intervalos que assets/js/transposicion-engine.js */
  var TRANS = [
    { id: 'sib', d: 2, en: T('Si♭', 'B♭'), l: [['clarinete', T('Clarinete', 'Clarinet'), -2], ['trompeta', T('Trompeta', 'Trumpet'), -2], ['fliscorno', T('Fliscorno', 'Flugelhorn'), -2], ['saxo-soprano', T('Saxofón soprano', 'Soprano sax'), -2], ['saxo-tenor', T('Saxofón tenor', 'Tenor sax'), -14], ['clarinete-bajo', T('Clarinete bajo', 'Bass clarinet'), -14], ['bombardino-fa', T('Bombardino Si♭ (clave de Fa)', 'B♭ euphonium (bass clef)'), -2], ['bombardino-sol', T('Bombardino Si♭ (clave de Sol)', 'B♭ euphonium (treble clef)'), -14]] },
    { id: 'mib', d: 3, en: T('Mi♭', 'E♭'), l: [['saxo-alto', T('Saxofón alto', 'Alto sax'), -9], ['saxo-baritono', T('Saxofón barítono', 'Baritone sax'), -21], ['requinto', T('Requinto', 'E♭ clarinet'), 3], ['clarinete-alto', T('Clarinete alto', 'Alto clarinet'), -9]] },
    { id: 'fa', d: 1, en: T('Fa', 'F'), l: [['trompa', T('Trompa', 'French horn'), -7], ['corno-ingles', T('Corno inglés', 'English horn'), -7]] },
    { id: 'la', d: -3, en: T('La', 'A'), l: [['clarinete-la', T('Clarinete en La', 'A clarinet'), -3]] },
    { id: 'sol', d: -1, en: T('Sol', 'G'), l: [['flauta-sol', T('Flauta en Sol', 'Alto flute'), -5]] }
  ];
  var DIST = { '-2': T('una 2.ª mayor más grave', 'a major 2nd lower'), '-3': T('una 3.ª menor más grave', 'a minor 3rd lower'), '-5': T('una 4.ª justa más grave', 'a perfect 4th lower'), '-7': T('una 5.ª justa más grave', 'a perfect 5th lower'), '-9': T('una 6.ª mayor más grave', 'a major 6th lower'), '-14': T('una 9.ª mayor más grave', 'a major 9th lower'), '-21': T('una 13.ª mayor (8.ª + 6.ª) más grave', 'an octave and a major 6th (a major 13th) lower'), 3: T('una 3.ª menor más aguda', 'a minor 3rd higher') };
  /* tal cual: la tonalidad que sale de contar; k: la que se usa, con su enarmónica si pasaría de 6 alteraciones */
  function transporta(k, d) { var q = k.pos + d, p = d && Math.abs(q) > 6 ? q + (q > 0 ? -12 : 12) : q; return { k: { pos: p, modo: k.modo }, cual: { pos: q, modo: k.modo } }; }

  var API = { TRANS: TRANS, transporta: transporta, nota: nota, pc: pc, escala: escala, acorde: acorde, romano: romano, romano7: romano7, sitio: sitio, OPC: OPC, sectorDe: sectorDe, escritura: escritura, vecinas: vecinas, homonima: homonima,
    cadencia: cadencia, vuelta: vuelta, midisEscala: midisEscala, midisAcorde: midisAcorde, tonica: tonica };
  if (typeof module !== 'undefined' && module.exports) { module.exports = API; return; }
  window.tmCirculo = API;

  /* ---------------- dibujo ---------------- */
  var CLAVES = [['sol', T('Sol', 'Treble')], ['fa4', T('Fa en 4.ª', 'Bass')], ['do3', T('Do en 3.ª', 'Alto')], ['do4', T('Do en 4.ª', 'Tenor')], ['do1', T('Do en 1.ª', 'Soprano')], ['do2', T('Do en 2.ª', 'Mezzo-soprano')], ['fa3', T('Fa en 3.ª', 'Baritone')]];
  /* pentagrama con clave y armadura, centrado en (cx, cy); ancho en unidades del SVG donde va */
  function pentagrama(q, clave, cx, cy, ancho, corto) {
    var D = window.tmCirculoDatos, C = D.claves[clave], E = D.esp, n = Math.abs(q), a = (q > 0 ? C.s : C.b).slice(0, n);
    var L = corto ? (n ? a[n - 1][0] + 330 : 1150) : 2330, k = ancho / 2330, e = D.glifos.e, s = '';
    for (var i = 0; i < 5; i++) s += '<path d="M0 ' + -i * E + 'H' + L + '" class="tm-cq-lin"/>';
    var g = function (id, x, y) { return '<path transform="translate(' + x + ' ' + -y + ') scale(' + e + ' ' + -e + ')" d="' + D.glifos[id] + '"/>'; };
    s += g(C.k[0], C.k[1], C.k[2]) + a.map(function (p) { return g(q > 0 ? 'E262' : 'E260', p[0], p[1]); }).join('');
    return '<g class="tm-cq-pent" transform="translate(' + (cx - L * k / 2).toFixed(1) + ' ' + (cy + 2 * E * k).toFixed(1) + ') scale(' + k.toFixed(5) + ')">' + s + '</g>';
  }
  /* PDF ya hechos con tools/generate-circulo-quintas-pdf.js: los nombres de archivo tienen que ser los mismos */
  var PDFS = [[T('completo', 'complete'), T('Completo (A4)', 'Complete (A4)')], [T('sin-armaduras', 'no-key-signatures'), T('Sin armaduras, para escribirlas (A4)', 'No key signatures, to fill in (A4)')], [T('sin-nombres', 'no-names'), T('Sin nombres, para escribirlos (A4)', 'No names, to fill in (A4)')], [T('en-blanco', 'blank'), T('En blanco (A4)', 'Blank (A4)')], [T('cartel-a3', 'poster-a3'), T('Cartel A3 para el aula', 'A3 classroom poster')]];
  var CLAVEPDF = EN ? { sol: 'treble', fa4: 'bass', do3: 'alto', do4: 'tenor', do1: 'soprano', do2: 'mezzo-soprano', fa3: 'baritone' } : { sol: 'sol', fa4: 'fa-en-4a', do3: 'do-en-3a', do4: 'do-en-4a', do1: 'do-en-1a', do2: 'do-en-2a', fa3: 'fa-en-3a' };
  function archivoPdf(v, clave) { return EN ? '/assets/img/en/tonalidades/circulo/circle-of-fifths-' + v + '-' + CLAVEPDF[clave] + '-clef.pdf' : '/assets/img/tonalidades/circulo/circulo-de-quintas-' + v + '-clave-de-' + CLAVEPDF[clave] + '.pdf'; }
  API.dib = { pentagrama: pentagrama, CLAVES: CLAVES };   // lo usa tools/generate-circulo-quintas-pdf.js
  var R = { c: 380, ext: 346, med: 206, int: 122 };
  function pol(r, grados) { var a = (grados - 90) * Math.PI / 180; return [R.c + r * Math.cos(a), R.c + r * Math.sin(a)]; }
  function gajo(r1, r2, i) {
    var a = i * 30 - 15, b = i * 30 + 15, p = [pol(r2, a), pol(r2, b), pol(r1, b), pol(r1, a)].map(function (x) { return x[0].toFixed(1) + ' ' + x[1].toFixed(1); });
    return 'M' + p[0] + 'A' + r2 + ' ' + r2 + ' 0 0 1 ' + p[1] + 'L' + p[2] + 'A' + r1 + ' ' + r1 + ' 0 0 0 ' + p[3] + 'Z';
  }
  var txt = function (x, y, t, c) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" class="' + c + '">' + t + '</text>'; };
  var cuantas = function (q) { var n = Math.abs(q); return n === 0 ? T('sin alteraciones', 'no sharps or flats') : n + ' ' + (q > 0 ? T(n > 1 ? 'sostenidos' : 'sostenido', n > 1 ? 'sharps' : 'sharp') : T(n > 1 ? 'bemoles' : 'bemol', n > 1 ? 'flats' : 'flat')); };

  function K0(S) { return { pos: S.pos, modo: S.modo }; }
  function monta(el) {
    var S = { pos: +el.getAttribute('data-pos') || 0, modo: el.getAttribute('data-modo') === 'm' ? 'm' : 'M', forma: 'armonica', clave: 'sol', am: EN, sept: false, son: true, bpm: 60, seq: null, ac: null, vista: 'explorar', a: { pos: 0, modo: 'M' }, b: { pos: 1, modo: 'M' }, toca: 'b', piv: 0, part: false, plan: null };
    var lee = function (s) { var m = /^(-?\d)([Mm])$/.exec(s || ''); return m && Math.abs(+m[1]) <= 7 ? { pos: +m[1], modo: m[2] } : null; };
    S.a = lee(el.getAttribute('data-a')) || S.a; S.b = lee(el.getAttribute('data-b')) || S.b; if (/^(modular|transportar)$/.test(el.getAttribute('data-vista'))) S.vista = el.getAttribute('data-vista');
    S.ts = K0(S); S.tq = 'a'; S.ins = el.getAttribute('data-ins') || 'clarinete';
    var turno = 0, relojes = [], cuenta = 0;
    var nom = function (f) { return nota(f, S.am); };
    var nombreTon = function (k) { return nom(tonica(k)) + (k.modo === 'M' ? T(' mayor', ' major') : T(' menor', ' minor')); };
    var corto = function (k) { var n = nom(tonica(k)); return S.am ? n + (k.modo === 'M' ? '' : 'm') : k.modo === 'M' ? n : n.toLowerCase(); };
    var K = function () { return { pos: S.pos, modo: S.modo }; };
    var acordes = function () { return ROM.map(function (_, g) { return acorde(K(), S.forma, g, S.sept); }); };
    var CALN = { M: T('mayor', 'major'), m: T('menor', 'minor'), dis: T('disminuido', 'diminished'), aum: T('aumentado', 'augmented') };
    var nombreAc = function (c) { return c.cal7 ? nom(c.raiz) + (S.am ? '' : ' ') + c.cal7 : S.am ? nom(c.raiz) + { M: '', m: 'm', dis: 'dim', aum: 'aug' }[c.cal] : nom(c.raiz) + ' ' + CALN[c.cal]; };

    el.innerHTML =
      '<div class="tm-cq-vistas" role="group" aria-label="' + T('Qué hacer con el círculo', 'What to do with the circle') + '"><button type="button" data-vista="explorar">' + T('Explorar', 'Explore') + '</button><button type="button" data-vista="modular">' + T('Modular', 'Modulate') + '</button><button type="button" data-vista="transportar">' + T('Transportar', 'Transpose') + '</button></div>' +
      '<div class="tm-cq-barra">' +
        (EN ? '' : '<div class="tm-cq-seg" role="group" aria-label="Nombres de las notas"><button type="button" data-am="0">Do Re Mi</button><button type="button" data-am="1">C D E</button></div>') +
        '<span class="tm-cq-cl"><span aria-hidden="true">' + T('Clave', 'Clef') + '</span><select class="tm-cq-clave" aria-label="' + T('Clave de las armaduras', 'Clef for the key signatures') + '">' + CLAVES.map(function (c) { return '<option value="' + c[0] + '">' + c[1] + '</option>'; }).join('') + '</select></span>' +
        '<button type="button" class="tm-cq-bt tm-cq-son"></button>' +
      '</div>' +
      '<div class="tm-cq-arriba"></div><div class="tm-cq-cols"><div class="tm-cq-rueda"><svg viewBox="-6 -6 772 772" role="group" aria-label="' + T('Círculo de quintas: elige una tonalidad. Con las flechas se recorre el círculo y se cambia de anillo.', 'Circle of fifths: pick a key. Use the arrow keys to move around the circle and between rings.') + '"></svg>' +
        '<p class="tm-cq-ley"></p></div>' +
      '<div class="tm-cq-panel"></div><div class="tm-cq-relw"></div></div>' +
      '<div class="tm-cq-pdf" id="' + T('para-imprimir', 'printable-pdf') + '"><p class="tm-cq-t2">' + T('Para imprimir', 'Printable PDF') + '</p><div><span class="tm-cq-cl tm-cq-insw"><span aria-hidden="true">' + T('Versión', 'Version') + '</span><select class="tm-cq-ver" aria-label="' + T('Versión del PDF', 'PDF version') + '">' + PDFS.map(function (v) { return '<option value="' + v[0] + '">' + v[1] + '</option>'; }).join('') + '</select></span><a class="tm-cq-abre" target="_blank" rel="noopener"></a></div></div>';
    var svg = el.querySelector('svg'), panel = el.querySelector('.tm-cq-panel'), relw = el.querySelector('.tm-cq-relw'), arriba = el.querySelector('.tm-cq-arriba');

    /* dónde se marca un acorde común: en el sector de la tonalidad si es su tónica; si no, donde le toca en la de salida */
    function sitioComun(x) { var P = S.plan; return x.a.g === 0 ? { a: P.a.modo, i: sectorDe(P.a.pos) } : x.b.g === 0 && x.b.cal === P.b.modo ? { a: P.b.modo, i: sectorDe(P.b.pos) } : sitio(x.a, P.a); }
    function rueda() {
      var ks = K(), acs = acordes(), marcas = {}, sel = sectorDe(S.pos), s = '', enc = '', M = S.vista === 'explorar' ? null : S.plan, TR = S.vista === 'transportar', esta = {}, hito = {}, pivote = null;
      if (M) {
        (M.camino || [M.a]).forEach(function (k, i, l) { esta[sectorDe(k.pos)] = k.pos; hito[k.modo + sectorDe(k.pos)] = { n: i + 1, fin: i === l.length - 1 && i > 0 }; });
        if (M.directa) M.comunes.forEach(function (x, j) { var p = sitioComun(x), q = p.a + p.i; if (!marcas[q] || j === S.piv) marcas[q] = x.a; if (j === S.piv) pivote = q; });
      } else acs.forEach(function (c) { var p = sitio(c, ks); marcas[p.a + p.i] = c; });
      ['M', 'm'].forEach(function (a) {
        for (var i = 0; i < 12; i++) {
          var p = M ? esta[i] !== undefined ? esta[i] : OPC[i][0] : escritura(i, ks, acs), k = { pos: p, modo: a }, o = OPC[i], H = hito[a + i], on = M ? !!H && H.n === 1 : i === sel && a === S.modo, c = H && M ? null : marcas[a + i];
          var r1 = a === 'M' ? R.med : R.int, r2 = a === 'M' ? R.ext : R.med, mayEnMenor = c && a === 'm' && c.cal === 'M', raro = c && (c.raiz !== tonica(k) || c.cal !== a), n1, n2, m = pol((r1 + r2) / 2 + (a === 'm' ? 5 : 0), i * 30);
          var otro = o.length > 1 ? { pos: o[0] === p ? o[1] : o[0], modo: a } : null;
          /* si el acorde no es el de la tonalidad del sector (sol♯° no es sol♯ menor; el V de Do♯ mayor, Sol♯, está en el sitio de La♭), manda en el rótulo */
          n1 = raro ? (a === 'M' || mayEnMenor ? nom(c.raiz) : S.am ? nom(c.raiz) + (c.cal === 'm' ? 'm' : '') : nom(c.raiz).toLowerCase()) + SIG[c.cal] : corto(k); n2 = raro ? (c.raiz === tonica(k) && !mayEnMenor ? '' : corto(k)) : otro ? corto(otro) : '';
          var lab = nombreTon(k) + ', ' + cuantas(p) + (otro ? T(', enarmónica de ', ', enharmonic to ') + nombreTon(otro) : '') + (H ? TR ? (H.n === 1 ? T(', la que suena', ', concert key') : T(', la que se lee', ', written key')) : H.n === 1 ? T(', salida', ', starting key') : H.fin ? T(', llegada', ', target key') : T(', de paso', ', on the way') : '') + (M && c ? T(', acorde común', ', common chord') : c ? T(', grado ', ', degree ') + romano(c) + (raro ? ' (' + nom(c.raiz) + ' ' + CALN[c.cal] + ')' : '') : '');
          s += '<g class="tm-cq-s tm-cq-' + a + (on ? ' on' : H ? H.fin ? ' meta' : ' dia' : raro ? ' dia otra' : c ? ' dia' : '') + '" data-a="' + a + '" data-i="' + i + '" data-p="' + p + '" role="button" tabindex="' + (on ? 0 : -1) + '" aria-pressed="' + on + '" aria-label="' + lab + '">' +
            '<path class="tm-cq-g" d="' + gajo(r1, r2, i) + '"/>';
          if (a === 'M') s += '<text x="' + m[0].toFixed(1) + '" y="' + (m[1] - 16).toFixed(1) + '" class="tm-cq-nM">' + n1 + (n2 ? '<tspan class="tm-cq-otro"> / ' + n2 + '</tspan>' : '') + '</text>' + pentagrama(p, S.clave, m[0], m[1] + 23, 106);
          else s += txt(m[0], m[1] + (n2 ? -2 : 8), n1, 'tm-cq-nm' + (n1.length > 4 ? ' largo' : '')) + (n2 ? txt(m[0], m[1] + 21, n2, 'tm-cq-otro') : '');
          s += '</g>';
          if (M && pivote === a + i) enc = '<path class="tm-cq-borde" d="' + gajo(r1 + 3, r2 - 3, i) + '"/>' + enc;
          if (H || c && !M) {
            var q = pol(a === 'M' ? R.ext + 9 : R.int - 19, i * 30), t = H ? String(H.n) : romano(c), w = Math.max(38, 14 + t.length * 10);
            enc += '<g class="tm-cq-pill' + (on ? ' on' : H && H.fin ? ' meta' : '') + '" data-p="' + a + i + '" aria-hidden="true"><rect x="' + (q[0] - w / 2).toFixed(1) + '" y="' + (q[1] - 18).toFixed(1) + '" width="' + w + '" height="36" rx="18"/>' + txt(q[0], q[1] + 8, t, '') + '</g>';
          }
        }
      });
      s += '<circle cx="380" cy="380" r="' + R.int + '" class="tm-cq-hub"/>' + enc +
        '<g class="tm-cq-centro" aria-hidden="true">' + (M ? txt(380, 366, corto(M.a) + (S.am || M.a.modo === 'M' ? '' : ' m'), 'tm-cq-h3') + txt(380, 389, '↓', 'tm-cq-h2') + txt(380, 420, corto(M.b) + (S.am || M.b.modo === 'M' ? '' : ' m'), 'tm-cq-h3') :
          txt(380, 372, nom(tonica(ks)), 'tm-cq-h1') + txt(380, 402, ks.modo === 'M' ? T('mayor', 'major') : T('menor', 'minor'), 'tm-cq-h2')) + '</g>';
      var ley = TR ? [['1', T('la que suena', 'concert key')], ['4', T('la que se lee', 'written key')]] : M ? [['1', T('salida', 'start')], ['4', T('llegada', 'target')], ['2', M.directa || M.nada ? T('acordes comunes', 'common chords') : T('tonalidades de paso', 'keys on the way')]].concat(M.directa ? [['5', T('el elegido', 'selected pivot')]] : []) : [['1', T('tonalidad elegida', 'selected key')], ['2', T('sus acordes', 'its chords')], ['3', T('acorde distinto al del sector', 'chord differs from the sector’s key')]];
      el.querySelector('.tm-cq-ley').innerHTML = ley.map(function (x) { return '<span><i class="tm-cq-c' + x[0] + '"></i>' + x[1] + '</span> '; }).join('');
      var fa = document.activeElement, foco = fa && svg.contains(fa) ? [fa.getAttribute('data-a'), fa.getAttribute('data-i')] : null;
      svg.innerHTML = s;
      if (foco) (svg.querySelector('.tm-cq-s[data-a="' + foco[0] + '"][data-i="' + foco[1] + '"]') || svg.querySelector('.tm-cq-s.on')).focus({ preventScroll: true });
    }

    /* teclado Do4–Si5: dorado = escala; azul = acorde que se acaba de tocar */
    function teclado() {
      var W = 24, H = 96, B = 15, BH = 60, m = midisEscala(K(), S.forma).sube, e = escala(K(), S.forma), ac = S.ac ? midisAcorde(S.ac) : null, x = {}, s = '', i = 0, bl = '', ng = '';
      var nm = {}; m.forEach(function (v, j) { nm[v] = nom(e[j % 7]); });
      var marc = {}; (ac || m).forEach(function (v, j) { marc[v] = ac ? nom(S.ac.notas[j]) : nm[v]; });
      for (var v = 60; v < 84; v++) if ([1, 3, 6, 8, 10].indexOf(v % 12) < 0) x[v] = 1 + W * i++;
      for (v = 60; v < 84; v++) {
        var on = marc[v] !== undefined, cl = on ? ac ? ' ac' : ' es' : '', neg = x[v] === undefined;
        if (!neg) bl += '<rect class="tm-cq-b' + cl + '" data-m="' + v + '" x="' + x[v] + '" y="1" width="' + W + '" height="' + H + '" rx="2"/>';
        else ng += '<rect class="tm-cq-n' + cl + '" data-m="' + v + '" x="' + (x[v - 1] + W - B / 2) + '" y="1" width="' + B + '" height="' + BH + '" rx="1.5"/>';
      }
      s = bl + ng;
      Object.keys(marc).map(Number).sort(function (a, b) { return a - b; }).forEach(function (v, j) { s += txt(x[v] === undefined ? x[v - 1] + W : x[v] + W / 2, H + (j % 2 ? 31 : 16), marc[v], 'tm-cq-tn'); });
      return '<svg class="tm-cq-tec" viewBox="0 0 338 ' + (H + 36) + '" role="img" aria-label="' + T('Teclado: ', 'Keyboard: ') + (S.ac ? nombreAc(S.ac) + ': ' : '') + Object.keys(marc).map(function (v) { return marc[v]; }).join(', ') + '">' + s + '</svg>';
    }
    var GR = EN ? ['tonic', 'supertonic', 'mediant', 'subdominant', 'dominant', 'submediant', 'leading tone'] : ['tónica', 'supertónica', 'mediante', 'subdominante', 'dominante', 'superdominante', 'sensible'];
    function boton(k, extra) { return '<button type="button" class="tm-cq-ir" data-pos="' + k.pos + '" data-modo="' + k.modo + '">' + nombreTon(k) + (extra || '') + '</button>'; }

    /* ---------------- modular ---------------- */
    var rom = function (c) { return romano(c) + (c.cal7 ? '7' : c.cal === 'dis' ? '6' : ''); };
    var acC = function (c) { return S.am ? nom(c.raiz) + { M: '', m: 'm', dis: 'dim', aum: 'aug' }[c.cal] + (c.cal7 ? '7' : '') : nom(c.raiz) + (c.cal7 ? '7' : { M: '', m: ' m', dis: ' dis', aum: ' aum' }[c.cal]); };
    /* grado con su nombre cuando en menor hay dos posibles: V menor (sin sensible) y VII sobre la subtónica */
    var gradoC = function (c, k) { return romano(c) + (k.modo !== 'm' ? '' : c.g === 4 && c.cal === 'm' && !EN ? ' (menor)' : c.g === 6 && c.cal === 'M' ? T(' (subtónica)', ' (subtonic)') : ''); };
    function pintaM() {
      var P = S.plan = window.tmModula.plan(S.a, S.b, S.piv), a = P.a, b = P.b, h = '', n = Math.abs(P.pasos), dif = Math.abs(a.pos - b.pos);
      rueda();
      arriba.innerHTML = '<div class="tm-cq-ab"><button type="button" data-toca="a" aria-pressed="' + (S.toca === 'a') + '"><small>' + (P.camino && !P.directa ? '' : '1 · ') + T('Salida', 'From') + '</small>' + nombreTon(a) + '</button><button type="button" data-toca="b" aria-pressed="' + (S.toca === 'b') + '"><small>' + (P.camino && !P.directa ? '' : '2 · ') + T('Llegada', 'To') + '</small>' + nombreTon(b) + '</button><button type="button" data-x="gira" aria-label="' + T('Intercambiar salida y llegada', 'Swap start and target') + '">⇄</button></div>' +
        '<p class="tm-cq-nota">' + (S.toca === 'a' ? T('Toca en la rueda la tonalidad de salida.', 'Tap the starting key on the wheel.') : T('Toca en la rueda la tonalidad de llegada.', 'Tap the target key on the wheel.')) + '</p>';
      var oye = '<button type="button" class="tm-cq-play tm-cq-oye" data-x="oye">▶ ' + (P.misma ? T('Escuchar el cambio de modo', 'Listen to the change of mode') : T('Escuchar la modulación', 'Listen to the modulation')) + '</button><div class="tm-cq-tempo" role="group" aria-label="' + T('Tempo, un acorde por pulso', 'Tempo, one chord per beat') + '"><button type="button" data-t="-10" aria-label="' + T('Más lento', 'Slower') + '"' + (S.bpm <= 40 ? ' aria-disabled="true"' : '') + '>−</button><p><span aria-live="polite">Tempo <b>' + S.bpm + '</b></span><small>' + T('un acorde por pulso', 'one chord per beat') + '</small></p><button type="button" data-t="10" aria-label="' + T('Más rápido', 'Faster') + '"' + (S.bpm >= 160 ? ' aria-disabled="true"' : '') + '>+</button></div>';
      if (P.nada) { panel.innerHTML = h + '<p class="tm-cq-frase" aria-live="polite">' + T('Es la misma tonalidad: elige otra de llegada.', 'That is the same key: pick a different target.') + '</p>'; relw.innerHTML = ''; estado(); return; }
      var orden = [-1, 0, 1, 2, 3, 4, 5], cambia = orden.map(function (f, i) { var x = function (q) { return f + 7 * Math.floor((q - i + 6) / 7); }; return [x(a.pos), x(b.pos)]; }).filter(function (x) { return x[0] !== x[1]; });
      var frase = P.misma ? T('Misma tónica: es un <strong>cambio de modo</strong>, no una modulación, porque el centro no se mueve.', 'Same tonic: this is a <strong>change of mode</strong>, not a modulation, because the tonal center does not move.') :
        n === 0 ? T('Tienen la misma armadura: son <strong>relativas</strong>.', 'They share the same key signature: they are <strong>relative keys</strong>.') :
        n === 1 ? T('Están a un paso en el círculo: son <strong>tonalidades vecinas</strong>.', 'They are one step apart on the circle: <strong>closely related keys</strong>.') :
        T('Están a <strong>' + n + ' pasos</strong> en el círculo.', 'They are <strong>' + n + ' steps</strong> apart on the circle.');
      if (cambia.length && dif === n) frase += ' ' + (cambia.length > 1 ? T('Cambian ', 'These notes of the key signature change: ') : T('Cambia una nota: ', 'One note changes: ')) + (cambia.length > 1 ? T(cambia.length + ' notas de la armadura: ', '') : '') + (a.pos < b.pos ? cambia : cambia.reverse()).map(function (x) { return nom(x[0]) + ' → ' + nom(x[1]); }).join(', ') + '.';
      if (b.modo === 'm' && P.misma) frase += ' ' + T('La sensible sigue siendo ', 'The leading tone is still ') + nom(tonica(b) + 5) + T(', aunque la armadura nueva pida ', ', even though the new key signature calls for ') + nom(tonica(b) - 2) + '.';
      else if (b.modo === 'm') frase += ' ' + T('La sensible nueva es ', 'The new leading tone is ') + nom(tonica(b) + 5) + '.';
      [[S.a, a], [S.b, b]].forEach(function (z) { if (z[0].pos !== z[1].pos) frase += ' ' + nombreTon(z[1]) + T(' suena igual que ', ' sounds the same as ') + nombreTon(z[0]) + T(': se escribe así para que el acorde común sea el mismo en las dos.', ': it is spelled this way so that the common chord is the same in both keys.'); });
      h += '<p class="tm-cq-frase" aria-live="polite">' + frase + '</p>' + oye;
      if (P.directa) h += '<p class="tm-cq-t2">' + (P.comunes.length > 1 ? T('Acordes comunes: elige el que hace de puente', 'Common chords: pick the pivot') : T('Un solo acorde común', 'Only one common chord')) + '</p><div class="tm-cq-coms">' + P.comunes.map(function (x, j) {
        return '<button type="button" class="tm-cq-com" data-piv="' + j + '" aria-pressed="' + (j === S.piv) + '"><b>' + nombreAc(x.a) + '</b><span>' + x.a.notas.map(nom).join('–') + '</span><span>' + gradoC(x.a, a) + T(' de ', ' in ') + nombreTon(a) + '<br>= ' + gradoC(x.b, b) + T(' de ', ' in ') + nombreTon(b) + '</span></button>'; }).join('') + '</div>';
      else h += '<p class="tm-cq-t2">' + T('No tienen acordes comunes', 'They have no chords in common') + '</p><p>' + T('Se llega de vecina en vecina, con un acorde común en cada paso:', 'You get there through closely related keys, with a common chord at each step:') + '</p><ol class="tm-cq-cam">' + P.camino.map(function (k, i) {
        var y = P.camino[i - 1], cr = y && y.sh !== k.sh; return '<li>' + nombreTon(k) + (cr ? ' <small>(' + T('suena igual que ', 'sounds the same as ') + nom(tonica(k) + k.sh - y.sh) + (k.modo === 'M' ? T(' mayor', ' major') : T(' menor', ' minor')) + ')</small>' : '') + '</li>'; }).join('') + '</ol>';
      panel.innerHTML = h;
      var gr = [], act = null;
      P.acordes.forEach(function (x, i) { if (!act || x.k.pos !== act.pos || x.k.modo !== act.modo) { gr.push({ k: x.k, l: [] }); act = x.k; } gr[gr.length - 1].l.push([x, i]); });
      relw.innerHTML = '<div class="tm-cq-h"><p class="tm-cq-t2">' + T('Así suena, acorde a acorde', 'How it sounds, chord by chord') + '</p></div><div class="tm-cq-sec">' + gr.map(function (g) {
        return '<div class="tm-cq-gru"><p>' + nombreTon(g.k) + '</p><div>' + g.l.map(function (z) { var x = z[0]; return '<button type="button" class="tm-cq-ch' + (x.piv ? ' piv' : '') + '" data-ch="' + z[1] + '"><b>' + rom(x.c) + (x.piv ? ' = ' + rom(x.piv.c) : '') + '</b><span>' + acC(x.c) + '</span></button>'; }).join('') + '</div></div>'; }).join('') + '</div>' +
        '<div class="tm-cq-oir">' + (window.tmNotacion ? '<button type="button" data-x="part" aria-expanded="' + S.part + '">' + (S.part ? T('Ocultar partitura', 'Hide score') : T('Ver partitura', 'Show score')) + '</button>' : '') + '</div><div class="tm-cq-part"' + (S.part ? '' : ' hidden') + ' tabindex="0" role="region" aria-label="' + T('Partitura de la modulación', 'Score of the modulation') + '"></div>';
      estado(); if (S.part) partitura();
    }
    function clave(z, sh) { var f = z.f - sh, al = Math.floor((f + 1) / 7); return LET[mod(f + 1, 7)].toLowerCase() + { '-2': 'bb', '-1': 'b', 0: '', 1: '#', 2: '##' }[al] + '/' + (Math.floor((z.m - al) / 12) - 1); }
    function partitura() {
      var P = S.plan, caja = relw.querySelector('.tm-cq-part'), v = window.tmModula.voces(P.acordes), yo = ++cuenta;
      var col = function (i) { return P.acordes[i].piv ? '#1f5fa6' : null; }, nt = function (i, j) { var e = { notas: [clave(v[i][j], P.acordes[i].k.sh || 0)], d: 'w' }; if (col(i)) e.color = col(i); return e; };
      var fila = { armadura: P.a.pos, llave: true, barraFinal: 'end', pentagramas: [{ clave: 'sol', compases: v.map(function (_, i) { return [[nt(i, 3)], [nt(i, 2)]]; }) }, { clave: 'fa', compases: v.map(function (_, i) { return [[nt(i, 1)], [nt(i, 0)]]; }) }] };
      caja.innerHTML = '<p>' + T('Dibujando la partitura…', 'Drawing the score…') + '</p>';
      var div = document.createElement('div'); div.className = 'tm-cq-dib';
      window.tmNotacion.listo().then(function () {
        if (yo !== cuenta || !caja.isConnected) return;
        caja.innerHTML = ''; caja.appendChild(div);
        var res = window.tmNotacion.dibujarSync(div, fila, { escala: caja.clientWidth < 420 ? .92 : 1.05, separacion: .22, noLineal: .45, margenIzq: 45, id: 'tmcq' + yo, alt: T('A cuatro voces: ', 'In four voices: ') + P.acordes.map(function (x) { return acC(x.c); }).join(', ') });
        res.elemento.style.maxWidth = 'none';
        var g = res.geometria(), cb = g.cabezas; if (cb.length !== v.length * 4) return;
        P.acordes.forEach(function (x, i) { var s = document.createElement('span'); s.className = 'tm-cq-gp' + (x.piv ? ' piv' : ''); s.setAttribute('data-ch', i); s.innerHTML = '<b>' + rom(x.c) + '</b>' + (x.piv ? '<b>= ' + rom(x.piv.c) + '</b>' : ''); s.style.left = (cb[4 * i].x + (cb[4 * i].ancho || 0) / 2) + 'px'; div.appendChild(s); });
        if (S.seq) marcaM(S.seq.i);
      }).catch(function () { caja.innerHTML = '<p>' + T('No se ha podido dibujar la partitura.', 'The score could not be drawn.') + '</p>'; });
    }
    function marcaM(i) {
      marca(null); if (i === null) return; var x = S.plan.acordes[i], p = x.c.g === 0 ? { a: x.k.modo, i: sectorDe(x.k.pos) } : sitio(x.c, x.k), g = svg.querySelector('.tm-cq-s[data-a="' + p.a + '"][data-i="' + p.i + '"]');
      if (g) g.classList.add('suena');
      relw.querySelectorAll('[data-ch="' + i + '"]').forEach(function (e) { e.classList.add('suena'); });
      var c = relw.querySelector('.tm-cq-part'), s = relw.querySelector('.tm-cq-gp.suena'); if (c && s) { var X = s.offsetLeft - c.clientWidth / 2; if (Math.abs(X - c.scrollLeft) > c.clientWidth * .3) c.scrollTo({ left: X, behavior: 'smooth' }); }
    }
    function tempo(d) {
      S.bpm = Math.max(40, Math.min(160, S.bpm + d)); panel.querySelector('.tm-cq-tempo b').textContent = S.bpm;
      panel.querySelectorAll('[data-t]').forEach(function (b) { b.setAttribute('aria-disabled', +b.getAttribute('data-t') < 0 ? S.bpm <= 40 : S.bpm >= 160); });
      if (S.seq && S.seq.run) espera(S.seq);   // el acorde en curso sigue sonando: solo cambia cuándo entra el siguiente
    }
    function suenaM(solo) {
      var v = window.tmModula.voces(S.plan.acordes), mid = function (a) { return a.map(function (z) { return z.m; }); };
      if (solo === undefined) { secuencia('mod', v.map(function (a, i) { return { midis: mid(a), ver: function () { marcaM(i); } }; }), function () { return 60 / S.bpm; }, 1.8); return; }
      toca(mid(v[solo]).map(function (m) { return { midi: m, when: 0, dur: 1.8, vel: .55 }; }), [[0, function () { marcaM(solo); }]], 2, true);
    }
    /* ---------------- transportar ---------------- */
    function instr() { var o = null; TRANS.forEach(function (g) { g.l.forEach(function (x) { if (x[0] === S.ins) o = { g: g, n: x[1], s: x[2] }; }); }); return o || (S.ins = 'clarinete', instr()); }
    var arma = function (k, cl) { return '<svg class="tm-cq-arm" viewBox="0 0 250 150" role="img" aria-label="' + T('Armadura de ', 'Key signature of ') + nombreTon(k) + '">' + pentagrama(k.pos, cl || S.clave, 125, 75, 240) + '</svg>'; };
    function pintaT() {
      var I = instr(), d = I.g.d, tr = transporta(S.ts, d), a = S.ts, b = S.tl && S.tl.de === a ? S.tl.k : tr.k, n = Math.abs(d), x = a.modo === 'm' ? 'natural' : '', ea = escala(a, x), eb = escala(b, x), m = midisT(b, I.s), cl = S.ins === 'bombardino-fa' && S.clave === 'sol' ? 'fa4' : S.clave;
      S.plan = { a: a, b: b, camino: [a, b], comunes: [], nada: true }; rueda();
      arriba.innerHTML = '<span class="tm-cq-cl tm-cq-insw"><span aria-hidden="true">' + T('Instrumento', 'Instrument') + '</span><select class="tm-cq-ins" aria-label="' + T('Instrumento', 'Instrument') + '">' + TRANS.map(function (g) { return '<optgroup label="' + T('En ', 'In ') + g.en + '">' + g.l.map(function (y) { return '<option value="' + y[0] + '"' + (y[0] === S.ins ? ' selected' : '') + '>' + y[1] + '</option>'; }).join('') + '</optgroup>'; }).join('') + '</select></span>' +
        '<div class="tm-cq-ab tm-cq-ab2"><button type="button" data-toca="a" aria-pressed="' + (S.tq === 'a') + '"><small>1 · ' + T('Suena', 'Concert key') + '</small>' + nombreTon(a) + '</button><button type="button" data-toca="b" aria-pressed="' + (S.tq === 'b') + '"><small>2 · ' + T('Se lee', 'Written') + '</small>' + nombreTon(b) + '</button></div>' +
        '<p class="tm-cq-nota">' + (S.tq === 'a' ? T('Toca en la rueda la tonalidad que tiene que sonar.', 'Tap the concert key (the one that should sound).') : T('Toca en la rueda la tonalidad que pone en la partitura.', 'Tap the key written in the part.')) + '</p>';
      var fr = T('Para que suene ', 'To sound in ') + '<strong>' + nombreTon(a) + '</strong>, ' + T('la partitura va en ', 'the part is written in ') + '<strong>' + nombreTon(b) + '</strong>. ' + T('Suena ', 'The instrument sounds ') + DIST[I.s] + T(' de lo que lee: su ' + nom(0) + ' es un ', ' than written: a written C sounds as ') + nom(-d) + '.';
      var raro = Math.abs(tr.cual.pos) > 6 && b.pos !== tr.cual.pos ? '<p class="tm-cq-fina">' + T('Contando saldría ', 'Counting gives ') + nombreTon(tr.cual) + T(', con ', ', with ') + cuantas(tr.cual.pos) + T('; se escribe su enarmónica, ', '; it is written as its enharmonic, ') + nombreTon(b) + T(', con ', ', with ') + cuantas(b.pos) + '.</p>' : '';
      panel.innerHTML = '<p class="tm-cq-frase" aria-live="polite">' + fr + '</p><button type="button" class="tm-cq-play tm-cq-oye" data-x="oye">▶ ' + T('Escuchar la escala', 'Listen to the scale') + '</button>' +
        '<div class="tm-cq-dos"><div><p><b>' + T('Suena', 'Sounds') + '</b> ' + cuantas(a.pos) + '</p>' + arma(a, cl) + '</div><div><p><b>' + T('Se lee', 'Written') + '</b> ' + cuantas(b.pos) + '</p>' + arma(b, cl) + '</div></div>' +
        '<p class="tm-cq-regla">' + T('En el círculo son siempre <strong>' + n + (n > 1 ? ' pasos' : ' paso') + '</strong> hacia los ' + (d > 0 ? 'sostenidos' : 'bemoles') + ': ', 'On the circle it is always <strong>' + n + (n > 1 ? ' steps' : ' step') + '</strong> toward the ' + (d > 0 ? 'sharps' : 'flats') + ': ') + (d > 0 ? T('se quitan bemoles o se añaden sostenidos.', 'take away flats or add sharps.') : T('se quitan sostenidos o se añaden bemoles.', 'take away sharps or add flats.')) + '</p>' + raro +
        '<p class="tm-cq-t2 tm-cq-tn">' + T('Nota a nota', 'Note by note') + (x ? T(' (escala natural)', ' (natural minor)') : '') + '</p><div class="tm-cq-notas"><div aria-hidden="true"><span>' + T('Lee', 'Reads') + '</span><span>' + T('Suena', 'Sounds') + '</span></div>' + eb.map(function (f, i) { return '<button type="button" data-n="' + i + '" data-m="' + m[i] + '" aria-label="' + T('Lee ', 'Reads ') + nom(f) + T(', suena ', ', sounds ') + nom(ea[i]) + '"><b>' + nom(f) + '</b><span>' + nom(ea[i]) + '</span></button>'; }).join('') + '</div>';
      relw.innerHTML = '<div class="tm-cq-h"><p class="tm-cq-t2">' + T('Banda y otros transpositores, para que suene ', 'Band and other transposing instruments, concert key ') + nombreTon(a) + '</p></div><ul class="tm-cq-banda">' +
        [{ d: 0, en: T('Do', 'C'), l: [[0, T('Flauta, flautín, oboe, fagot, trombón, tuba, bombardino con papel en Do', 'Flute, piccolo, oboe, bassoon, trombone, tuba, euphonium with a C part')]] }].concat(TRANS).map(function (g) {
          var k = g === I.g ? b : transporta(a, g.d).k, u = {}; return '<li' + (g === I.g ? ' class="on"' : '') + '><p>' + T('En ', 'In ') + g.en + '</p><p><b>' + nombreTon(k) + '</b> ' + cuantas(k.pos) + '</p><p>' + g.l.map(function (y) { var z = y[0] === 'bombardino-fa' || y[0] === 'bombardino-sol' ? T('bombardino con papel en Si♭', 'euphonium with a B♭ part') : y[1]; return EN && /^([A-G]♭? |English|French)/.test(z) ? z : z.charAt(0).toLowerCase() + z.slice(1); }).filter(function (y) { return !u[y] && (u[y] = 1); }).join(', ').replace(/^./, function (c) { return c.toUpperCase(); }) + '</p></li>'; }).join('') + '</ul>';
      estado();
    }
    /* la escala tal como suena: escrita desde el Do4 (el bombardino en clave de Fa, desde el Do3) y llevada a su sonido */
    function midisT(b, s) { return midisEscala(b, 'natural').sube.map(function (m) { return m + s - (S.ins === 'bombardino-fa' ? 12 : 0); }); }
    function suenaT() {
      var m = midisT(S.plan.b, instr().s);
      secuencia('mod', m.map(function (x, i) { return { midis: [x], vel: 1, ver: function () { panel.querySelectorAll('[data-n]').forEach(function (e) { e.classList.toggle('suena', +e.getAttribute('data-n') === i % 7); }); } }; }), function () { return .5; }, 2.4);
    }
    function eligeT(p, modo, i) {
      var act = S.tq === 'a' ? S.plan.a : S.plan.b, o = OPC[i], d = instr().g.d;
      if (o.length > 1 && i === sectorDe(act.pos) && modo === act.modo) p = o[0] === act.pos ? o[1] : o[0];
      var k = { pos: p, modo: modo }; S.tl = null;
      if (S.tq === 'a') S.ts = k;
      /* la escritura tocada solo se respeta si el intervalo sale exacto; si no, se escribe la que corresponde a la que suena */
      else { S.ts = transporta(k, -d).k; if (S.ts.pos + d === p) S.tl = { de: S.ts, k: k }; }
      para(); pinta(); if (S.son && window.tmPiano) toca(midisAcorde(acorde(S.ts, 'natural', 0)).map(function (m) { return { midi: m, when: 0, dur: 1.3, vel: .6 }; }));
    }

    function estado() {
      el.classList.toggle('tm-cq-mod', S.vista !== 'explorar'); el.classList.toggle('tm-cq-tr', S.vista === 'transportar');
      el.querySelectorAll('.tm-cq-vistas button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-vista') === S.vista)); });
      el.querySelectorAll('[data-am]').forEach(function (b) { b.setAttribute('aria-pressed', String((b.getAttribute('data-am') === '1') === S.am)); });
      var bs = el.querySelector('.tm-cq-son'); bs.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9z" fill="currentColor"/><path d="' + (S.son ? 'M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12' : 'M16 9l6 6M22 9l-6 6') + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>' + (S.son ? T('Sonido al tocar: sí', 'Sound on tap: on') : T('Sonido al tocar: no', 'Sound on tap: off')) + '</span>'; bs.setAttribute('aria-pressed', S.son);
      var pa = el.querySelector('.tm-cq-pdf a'), nc = CLAVES.filter(function (c) { return c[0] === S.clave; })[0][1]; pa.href = archivoPdf(el.querySelector('.tm-cq-ver').value, S.clave); pa.innerHTML = T('Abrir el PDF', 'Open the PDF') + ' <small>' + T('clave de ' + nc, nc.toLowerCase() + ' clef') + '</small>';
      botones(); if (S.seq && S.seq.pasos[S.seq.i].ver) S.seq.pasos[S.seq.i].ver();
    }

    function pinta(soloTeclado) {
      if (S.vista !== 'explorar') { if (!soloTeclado) (S.vista === 'modular' ? pintaM : pintaT)(); return; }
      arriba.innerHTML = '';
      if (soloTeclado) {
        panel.querySelector('.tm-cq-tecw').innerHTML = teclado();
        panel.querySelectorAll('.tm-cq-ac').forEach(function (b) { b.classList.toggle('on', !!S.ac && +b.getAttribute('data-g') === S.ac.g); });
        return;
      }
      rueda();
      var k = K(), e = escala(k, S.forma), otra = OPC[sectorDe(k.pos)].filter(function (p) { return p !== k.pos; })[0];
      var alt = (k.pos > 0 ? [-1, 0, 1, 2, 3, 4, 5].slice(0, k.pos).map(function (f) { return f + 7; }) : [5, 4, 3, 2, 1, 0, -1].slice(0, -k.pos).map(function (f) { return f - 7; })).map(nom);
      var hom = homonima(k), rel = { pos: k.pos, modo: k.modo === 'M' ? 'm' : 'M' }, vec = vecinas(k), sens = pc(e[6]) === mod(pc(e[0]) - 1, 12);
      var seg = function (at, v, lista) { return lista.map(function (x) { return '<button type="button" data-' + at + '="' + x[0] + '" aria-pressed="' + (String(v) === x[0]) + '">' + x[1] + '</button>'; }).join(''); };
      panel.innerHTML =
        '<div class="tm-cq-cab"><div aria-live="polite"><p class="tm-cq-tit">' + nombreTon(k) + '</p><p class="tm-cq-sub">' + cuantas(k.pos).replace(/^s/, 'S').replace(/^n/, 'N') + (alt.length ? ': ' + alt.join(', ') : '') + '</p></div>' +
          '<svg class="tm-cq-arm" viewBox="0 0 250 150" role="img" aria-label="' + T('Armadura de ', 'Key signature of ') + nombreTon(k) + '">' + pentagrama(k.pos, S.clave, 125, 75, 240) + '</svg></div>' +
        (otra !== undefined ? '<p class="tm-cq-enh">' + T('Suena igual que ', 'Sounds the same as ') + boton({ pos: otra, modo: k.modo }, ' (' + Math.abs(otra) + (otra > 0 ? '♯' : '♭') + ')') + '</p>' : '') +
        (k.modo === 'm' ? '<div class="tm-cq-seg tm-cq-forma" role="group" aria-label="' + T('Forma de la escala menor', 'Minor scale form') + '">' + seg('forma', S.forma, [['natural', T('Natural', 'Natural')], ['armonica', T('Armónica', 'Harmonic')], ['melodica', T('Melódica', 'Melodic')]]) + '</div>' : '') +
        (k.modo === 'm' && S.forma !== 'natural' ? '<p class="tm-cq-nota">' + T('El V es mayor (', 'V is major (') + nom(e[4]) + '–' + nom(e[6]) + '–' + nom(e[1]) + T(') porque lleva la sensible, ', ') because it contains the leading tone, ') + nom(e[6]) + T(', que no está en la armadura.', ', which is not in the key signature.') + '</p>' : '') +
        '<div class="tm-cq-tecw">' + teclado() + '</div>' +
        '<div class="tm-cq-oir"><button type="button" class="tm-cq-play" data-o="escala">▶ ' + T('Escala', 'Scale') + '</button><button type="button" class="tm-cq-play" data-o="cadencia">▶ ' + T('Cadencia', 'Cadence') + '</button><button type="button" class="tm-cq-play" data-o="vuelta">▶ ' + T('Progresión por quintas', 'Circle of 5ths') + '</button></div>' +
        '<div class="tm-cq-h"><p class="tm-cq-t2">' + T('Acordes', 'Chords') + '</p><div class="tm-cq-seg" role="group" aria-label="' + T('Tipo de acordes', 'Chord type') + '">' + seg('sept', S.sept, [['false', T('Tríadas', 'Triads')], ['true', T('Séptimas', 'Sevenths')]]) + '</div></div>' +
        '<div class="tm-cq-acs">' + acordes().map(function (c, g) { return '<button type="button" class="tm-cq-ac" data-g="' + g + '"><b>' + romano7(c) + '</b><span class="tm-cq-an">' + nombreAc(c) + '</span><span class="tm-cq-no">' + c.notas.map(nom).join('–') + '</span><span class="tm-cq-gr">' + (g === 6 && !sens ? T('subtónica', 'subtonic') : GR[g]) + '</span></button>'; }).join('') + '</div>';
      relw.innerHTML = '<p class="tm-cq-t2">' + T('Tonalidades relacionadas', 'Related keys') + '</p><dl class="tm-cq-rel">' +
          '<dt>' + T('Relativa', 'Relative') + '</dt><dd>' + boton(rel) + '</dd>' +
          '<dt>' + T('Homónima', 'Parallel') + '</dt><dd>' + boton(hom) + (hom.real !== hom.pos ? ' <small>' + T('(se escribe así porque ', '(written this way because ') + nombreTon({ pos: hom.real, modo: hom.modo }) + T(' tendría ', ' would need ') + cuantas(hom.real) + ')</small>' : '') + '</dd>' +
          '<dt>' + T('Vecinas', 'Closely related') + '</dt><dd>' + vec.map(function (v) { return boton(v); }).join('') + (vec.length < 5 ? ' <small>' + T('(las otras dos pasarían de 7 alteraciones)', '(the other two would need more than 7 accidentals)') + '</small>' : '') + '</dd></dl>';
      estado();
    }

    /* ---------------- sonido ---------------- */
    function marca(c) {
      svg.querySelectorAll('.suena').forEach(function (x) { x.classList.remove('suena'); });
      el.querySelectorAll('.tm-cq-ac.suena,.tm-cq-ch.suena,.tm-cq-gp.suena,.tm-cq-notas .suena').forEach(function (x) { x.classList.remove('suena'); });
      if (!c) return;
      var p = sitio(c, K()), g = svg.querySelector('.tm-cq-s[data-a="' + p.a + '"][data-i="' + p.i + '"]'), a = panel.querySelector('.tm-cq-ac[data-g="' + c.g + '"]');
      if (g) g.classList.add('suena'); if (a) a.classList.add('suena');
    }
    /* Los botones ▶ tocan paso a paso: así se pueden pausar y cambiar de tempo sin repetir lo que está sonando */
    function secuencia(id, pasos, dura, cola) {
      var q = S.seq;
      if (q && q.id === id) {
        if (!q.run) { suena(q); return; }
        q.run = false; clearTimeout(q.r); window.tmPiano.stopAll(); botones(); return;
      }
      para(); if (window.tmPiano) suena(S.seq = { id: id, pasos: pasos, dura: dura, cola: cola, i: 0, n: 0 });
    }
    function suena(q) {
      var yo = ++q.n; q.run = true; botones();
      var ev = []; q.pasos.forEach(function (x) { x.midis.forEach(function (m) { ev.push({ midi: m, when: 0, dur: .1 }); }); });
      var carga = window.tmPiano.playEvents(ev); window.tmPiano.stopAll();   // solo carga las muestras: stopAll evita que lleguen a sonar
      carga.then(function () { if (S.seq === q && q.run && q.n === yo) golpe(q, performance.now()); });
    }
    function golpe(q, t) {
      var x = q.pasos[q.i], fin = q.i === q.pasos.length - 1; q.t = t;
      window.tmPiano.stopAll();
      window.tmPiano.playEvents(x.midis.map(function (m) { return { midi: m, when: 0, dur: fin ? q.dura() * q.cola : 3, vel: x.vel || .55 }; }));
      if (x.ver) x.ver();
      espera(q);
    }
    function espera(q) {
      clearTimeout(q.r); var fin = q.i === q.pasos.length - 1, ahora = performance.now(), cuando = q.t + q.dura() * 1000 * (fin ? q.cola : 1) + (fin ? 600 : 0);
      q.r = setTimeout(function () {
        if (S.seq !== q || !q.run) return;
        if (fin) { para(); S.ac = null; pinta(true); return; }
        q.i++; var y = performance.now(); golpe(q, y - cuando > 40 ? y : cuando);
      }, Math.max(0, cuando - ahora));
    }
    function botones() {
      el.querySelectorAll('.tm-cq-play').forEach(function (b) {
        var id = b.getAttribute('data-o') || 'mod', q = S.seq && S.seq.id === id ? S.seq : null, n = b._n || (b._n = b.textContent.replace(/^▶\s*/, '')), run = q && q.run, tx = id !== 'mod' || !q ? n : run ? T('Pausar', 'Pause') : T('Seguir', 'Resume');
        b.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="' + (run ? 'M4 2h6v20H4zM14 2h6v20h-6z' : 'M4 1l18 11L4 23z') + '"/></svg> ' + tx;
        if (q && id !== 'mod') b.setAttribute('aria-label', (run ? T('Pausar: ', 'Pause: ') : T('Seguir: ', 'Resume: ')) + n); else b.removeAttribute('aria-label');
      });
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden && S.seq && S.seq.run) secuencia(S.seq.id); });
    function para() { if (S.seq) { clearTimeout(S.seq.r); S.seq = null; botones(); } turno++; relojes.forEach(clearTimeout); relojes = []; marca(null); if (window.tmPiano) window.tmPiano.stopAll(); }
    function toca(ev, pasos, fin) {
      para(); var yo = turno; if (!window.tmPiano) return;
      window.tmPiano.playEvents(ev).then(function () {
        if (yo !== turno) return;
        (pasos || []).forEach(function (p) { relojes.push(setTimeout(function () { p[1](); }, p[0] * 1000 + 60)); });
        if (fin) relojes.push(setTimeout(function () { marca(null); S.ac = null; pinta(true); }, fin * 1000));
      });
    }
    function tocaAcorde(c) {
      var m = midisAcorde(c); toca([m[0] - 12].concat(m).map(function (x) { return { midi: x, when: 0, dur: 1.5, vel: .6 }; }), [[0, function () { marca(c); }]]);
      relojes.push(setTimeout(function () { marca(null); }, 1900));
    }
    function cadena(id, l) {
      if (!S.seq || S.seq.id !== id) { S.ac = null; pinta(true); }
      secuencia(id, l.map(function (x) { return { midis: x.midis, ver: function () { marca(x.c); } }; }), function () { return 1; }, 1.8);
    }

    function elige(pos, modo, sinSonido) {
      if (modo !== S.modo && modo === 'm') S.forma = 'armonica';
      S.pos = pos; S.modo = modo; S.ac = null; para(); pinta();
      if (S.son && !sinSonido) tocaAcorde(acorde(K(), S.forma, 0));
    }
    function eligeM(pos, modo) {
      var k = { pos: pos, modo: modo }; S[S.toca] = k; if (S.toca === 'a') S.toca = 'b'; S.piv = 0; para(); pinta();
      if (S.son) toca(window.tmPiano ? midisAcorde(acorde(k, 'natural', 0)).map(function (m) { return { midi: m, when: 0, dur: 1.3, vel: .6 }; }) : []);
    }
    function sector(g) {
      if (S.vista === 'transportar') { eligeT(+g.getAttribute('data-p'), g.getAttribute('data-a'), +g.getAttribute('data-i')); return; }
      if (S.vista === 'modular') { eligeM(+g.getAttribute('data-p'), g.getAttribute('data-a')); return; }
      var i = +g.getAttribute('data-i'), a = g.getAttribute('data-a'), p = +g.getAttribute('data-p'), o = OPC[i];
      if (o.length > 1 && i === sectorDe(S.pos) && a === S.modo) p = o[0] === S.pos ? o[1] : o[0];   // otro toque: la escritura enarmónica
      elige(p, a);
    }
    /* tras elegir desde los botones de abajo: el foco va a la rueda y, si no se ve, se sube hasta ella */
    function aLaVista() {
      svg.querySelector('.tm-cq-s.on').focus({ preventScroll: true });
      var r = svg.getBoundingClientRect(); if (r.top < -r.height * .35 || r.bottom > innerHeight + r.height * .35) el.querySelector('.tm-cq-cols').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    svg.addEventListener('click', function (e) { var g = e.target.closest('.tm-cq-s'); if (g) sector(g); });
    svg.addEventListener('keydown', function (e) {
      var g = e.target.closest('.tm-cq-s'); if (!g) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sector(g); return; }
      var i = +g.getAttribute('data-i'), a = g.getAttribute('data-a'), d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d && e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault();
      if (d) i = mod(i + d, 12); else a = a === 'M' ? 'm' : 'M';
      if (S.vista !== 'explorar') { svg.querySelector('.tm-cq-s[data-a="' + a + '"][data-i="' + i + '"]').focus(); return; }
      var t = svg.querySelector('.tm-cq-s[data-a="' + a + '"][data-i="' + i + '"]'); t.focus(); elige(+t.getAttribute('data-p'), a);
    });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'), t = e.target.closest('[data-m]'), v;
      if (t && window.tmPiano) { window.tmPiano.playMidi(+t.getAttribute('data-m')); return; }
      if (!b) return;
      if ((v = b.getAttribute('data-vista'))) {
        if (v === S.vista) return; para(); S.ac = null; if (S.vista !== 'explorar' && S.plan) { S.pos = S.plan.a.pos; S.modo = S.plan.a.modo; } S.vista = v;
        if (v === 'transportar') { S.ts = K(); S.tq = 'a'; }
        else if (v === 'modular') { S.a = K(); if (S.a.pos === S.b.pos && S.a.modo === S.b.modo) S.b = { pos: S.a.pos < 7 ? S.a.pos + 1 : 6, modo: S.a.modo }; S.piv = 0; S.toca = 'b'; }
        pinta();
      }
      else if ((v = b.getAttribute('data-toca'))) { S[S.vista === 'modular' ? 'toca' : 'tq'] = v; pinta(); arriba.querySelector('[data-toca="' + v + '"]').focus(); }
      else if ((v = b.getAttribute('data-piv'))) { S.piv = +v; para(); pinta(); panel.querySelector('[data-piv="' + v + '"]').focus(); suenaM(S.plan.acordes.findIndex(function (x) { return x.piv; })); }
      else if ((v = b.getAttribute('data-t'))) tempo(+v);
      else if ((v = b.getAttribute('data-ch'))) suenaM(+v);
      else if ((v = b.getAttribute('data-x'))) {
        if (v === 'oye') (S.vista === 'modular' ? suenaM : suenaT)();
        else if (v === 'gira') { var z = S.plan.a; S.a = S.plan.b; S.b = z; S.piv = 0; para(); pinta(); arriba.querySelector('[data-x=gira]').focus(); }
        else { S.part = !S.part; pinta(); relw.querySelector('[data-x=part]').focus(); }
      }
      else if (b.classList.contains('tm-cq-ir')) { elige(+b.getAttribute('data-pos'), b.getAttribute('data-modo')); aLaVista(); }
      else if (b.classList.contains('tm-cq-son')) { S.son = !S.son; if (!S.son) para(); pinta(); el.querySelector('.tm-cq-son').focus(); }
      else if ((v = b.getAttribute('data-am'))) { S.am = v === '1'; pinta(); }
      else if ((v = b.getAttribute('data-forma'))) { S.forma = v; S.ac = null; para(); pinta(); panel.querySelector('[data-forma="' + v + '"]').focus(); }
      else if ((v = b.getAttribute('data-sept'))) { S.sept = v === 'true'; S.ac = null; para(); pinta(); panel.querySelector('[data-sept="' + v + '"]').focus(); }
      else if ((v = b.getAttribute('data-g'))) { S.ac = acorde(K(), S.forma, +v, S.sept); pinta(true); tocaAcorde(S.ac); }
      else if ((v = b.getAttribute('data-o'))) {
        if (v === 'cadencia') cadena(v, cadencia(K()));
        else if (v === 'vuelta') cadena(v, vuelta(K()));
        else { if (!S.seq || S.seq.id !== v) { S.ac = null; pinta(true); } var m = midisEscala(K(), S.forma), l = m.sube.concat(m.baja.slice(0, -1).reverse()); secuencia(v, l.map(function (x) { return { midis: [x], vel: 1 }; }), function () { return .36; }, 3.8); }
      }
    });
    arriba.addEventListener('change', function (e) { if (!e.target.classList.contains('tm-cq-ins')) return; S.ins = e.target.value; S.tl = null; para(); pinta(); arriba.querySelector('.tm-cq-ins').focus(); });
    /* enlaces directos: …/circulo-de-quintas/#modular y #transportar (y #explorar) abren ese modo; en inglés, #explore, #modulate y #transpose */
    function porEnlace() {
      var v = (location.hash || '').slice(1), b; v = { explore: 'explorar', modulate: 'modular', transpose: 'transportar' }[v] || v; b = /^(explorar|modular|transportar)$/.test(v) && el.querySelector('[data-vista="' + v + '"]'); if (!b) return;
      if (v !== S.vista) b.click(); el.scrollIntoView({ block: 'start' });
    }
    window.addEventListener('hashchange', porEnlace);
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) setTimeout(porEnlace, 0); });   // segundo clic en el mismo enlace: no hay hashchange
    el.querySelector('.tm-cq-ver').addEventListener('change', estado);
    el.querySelector('.tm-cq-clave').addEventListener('change', function () { S.clave = this.value; pinta(); });
    pinta(); porEnlace();
  }

  var CSS =
    '.tm-cq{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:20px;margin:24px 0;color:#1a1a1a;box-shadow:0 10px 30px rgba(0,0,0,.05)}.tm-cq *{box-sizing:border-box}' +
    '.tm-cq button,.tm-cq select{font:inherit;font-weight:700;min-height:44px;border:1px solid #d8d0b8;background:#f5f2ea;color:#1a1a1a;border-radius:6px;padding:6px 12px;cursor:pointer}' +
    '.tm-cq button:hover{border-color:#8b6914}.tm-cq button:focus-visible,.tm-cq select:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}' +
    '.tm-cq-vistas{display:flex;gap:4px;border-bottom:2px solid #1a1a1a;margin-bottom:14px}.tm-cq .tm-cq-vistas button{border-radius:8px 8px 0 0;border-bottom:0;font-size:1.05rem;padding:8px 18px}.tm-cq .tm-cq-vistas button[aria-pressed=true]{background:#1a1a1a;color:#fff;border-color:#1a1a1a}' +
    '.tm-cq-s.meta .tm-cq-g{fill:#1c6b45}.tm-cq svg .tm-cq-s.meta text{fill:#fff}.tm-cq-s.meta .tm-cq-pent{color:#fff}.tm-cq-pill.meta rect{fill:#1c6b45;stroke:#fff}.tm-cq svg .tm-cq-pill.meta text{fill:#fff}.tm-cq-c4{background:#1c6b45}.tm-cq-c5{border:3px solid #1f5fa6}.tm-cq-borde{fill:none;stroke:#1f5fa6;stroke-width:7;pointer-events:none}.tm-cq svg .tm-cq-h3{font-size:34px;font-weight:800}' +
    '.tm-cq-ab{display:flex;gap:8px}.tm-cq .tm-cq-ab button{flex:1 1 0;font-size:1.08rem;line-height:1.25;text-align:left}.tm-cq .tm-cq-ab button:last-child{flex:0 0 48px;text-align:center}.tm-cq-ab small{display:block;font-size:.82rem;font-weight:600}.tm-cq .tm-cq-ab button[aria-pressed=true]{box-shadow:inset 0 0 0 3px #1a1a1a;background:#fff}' +
    '.tm-cq .tm-cq-frase{margin:12px 0 16px}.tm-cq-coms{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:8px}.tm-cq button.tm-cq-com{display:flex;flex-direction:column;align-items:flex-start;text-align:left;line-height:1.35;font-weight:500;font-size:.92rem;padding:8px 10px}.tm-cq-com b{font-size:1.02rem}.tm-cq button.tm-cq-com[aria-pressed=true]{box-shadow:inset 0 0 0 3px #1f5fa6;border-color:#1f5fa6;background:#fff}.tm-cq-cam{margin:8px 0 0;padding-left:1.4em;font-weight:700}.tm-cq-cam small{font-weight:500}' +
    '.tm-cq-sec{display:flex;flex-wrap:wrap;gap:10px 18px}.tm-cq-gru>p{font-weight:700;font-size:.92rem;margin-bottom:4px}.tm-cq-gru>div{display:flex;flex-wrap:wrap;gap:6px}.tm-cq button.tm-cq-ch{display:flex;flex-direction:column;align-items:center;line-height:1.25;min-width:54px;padding:6px 8px;font-weight:500;font-size:.92rem}.tm-cq-ch b{font-size:1.08rem;font-weight:800}.tm-cq button.tm-cq-ch.piv{border:2px solid #1f5fa6;background:#eaf2fb}.tm-cq button.tm-cq-ch.suena{background:#1f5fa6;border-color:#1f5fa6;color:#fff}' +
    '.tm-cq-part{margin-top:12px;overflow-x:auto;border:1px solid #e8e0cc;border-radius:8px;padding:8px}.tm-cq-part[hidden]{display:none}.tm-cq-part:focus-visible{outline:3px solid #1f5fa6}.tm-cq-dib{position:relative;width:max-content;padding-bottom:46px}.tm-cq-gp{position:absolute;bottom:0;height:46px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;line-height:1.3;white-space:nowrap;padding:0 4px;border-radius:4px}.tm-cq-gp.piv{color:#1f5fa6}.tm-cq-gp.suena{background:#1f5fa6;color:#fff}' +
    '.tm-cq-barra{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px}.tm-cq button.tm-cq-son{display:inline-flex;align-items:center;gap:8px}.tm-cq-arriba:not(:empty){margin-bottom:12px}.tm-cq button.tm-cq-oye{margin-bottom:18px}' +
    '.tm-cq-seg{display:inline-flex;flex:none}.tm-cq-seg button{white-space:nowrap}.tm-cq-ley span{white-space:nowrap}.tm-cq .tm-cq-seg button{border-radius:0;margin-left:-1px}.tm-cq .tm-cq-seg button:first-child{border-radius:6px 0 0 6px;margin-left:0}.tm-cq .tm-cq-seg button:last-child{border-radius:0 6px 6px 0}.tm-cq .tm-cq-seg button[aria-pressed=true]{background:#1a1a1a;color:#fff;border-color:#1a1a1a}' +
    '.tm-cq-cols{display:grid;grid-template-columns:minmax(0,1fr);gap:14px 26px}.tm-cq-cols>*{min-width:0}.tm-cq-rueda svg{display:block;width:100%;height:auto;touch-action:manipulation;user-select:none;-webkit-user-select:none}' +
    '.tm-cq svg text{font-family:Inter,Arial,sans-serif;text-anchor:middle;fill:#1a1a1a}' +
    '.tm-cq-s{cursor:pointer;outline:none}.tm-cq-g{stroke:#fff;stroke-width:3;transition:fill .15s}.tm-cq-M .tm-cq-g{fill:#f1ebdc}.tm-cq-m .tm-cq-g{fill:#e6dcc4}.tm-cq-s:hover .tm-cq-g{fill:#e9d9a8}.tm-cq-dia .tm-cq-g,.tm-cq-s.dia .tm-cq-g{fill:#f6d27a}.tm-cq-s.otra .tm-cq-g{fill:#fdf1cd;stroke:#fff}.tm-cq-s.on .tm-cq-g{fill:#6b5210}.tm-cq-s.suena .tm-cq-g{fill:#1f5fa6}' +
    '.tm-cq svg .tm-cq-s.on text,.tm-cq svg .tm-cq-s.suena text{fill:#fff}.tm-cq-s.on .tm-cq-pent,.tm-cq-s.suena .tm-cq-pent{color:#fff}.tm-cq-s:focus-visible .tm-cq-g{stroke:#1f5fa6;stroke-width:7}' +
    '.tm-cq-pent{fill:currentColor;color:#1a1a1a}.tm-cq-lin{stroke:currentColor;stroke-width:16;fill:none}' +
    '.tm-cq svg .tm-cq-nM{font-size:31px;font-weight:800}.tm-cq svg .tm-cq-nm{font-size:28px;font-weight:700}.tm-cq svg .tm-cq-nm.largo{font-size:25px}.tm-cq svg .tm-cq-otro{font-size:21px;font-weight:600}' +
    '.tm-cq-hub{fill:#fff}.tm-cq svg .tm-cq-h1{font-size:50px;font-weight:800}.tm-cq svg .tm-cq-h2{font-size:25px;font-weight:600}' +
    '.tm-cq-pill{pointer-events:none}.tm-cq-pill rect{fill:#fff;stroke:#6b5210;stroke-width:2.5}.tm-cq svg .tm-cq-pill text{font-size:23px;font-weight:800}.tm-cq-pill.on rect{fill:#1a1a1a;stroke:#1a1a1a}.tm-cq svg .tm-cq-pill.on text{fill:#fff}' +
    '.tm-cq-ley{font-size:.88rem;color:#444;margin:6px 0 0;text-align:center}.tm-cq-ley i{display:inline-block;width:13px;height:13px;border-radius:3px;vertical-align:-1px;margin:0 6px 0 14px}.tm-cq-c1{background:#6b5210}.tm-cq-c2{background:#f6d27a}.tm-cq-c3{background:#fdf1cd;box-shadow:inset 0 0 0 1px #8b6914}' +
    '.tm-cq,.tm-cq-cols,.tm-cq-pdf{scroll-margin-top:5rem}.tm-cq p{margin:0}.tm-cq .tm-cq-ley{margin-top:6px}.tm-cq-cab{display:flex;justify-content:space-between;align-items:center;gap:12px}.tm-cq-tit{font-size:1.7rem;font-weight:800;line-height:1.15}.tm-cq-sub{color:#333}.tm-cq-arm{width:190px;flex:none;height:auto}' +
    '.tm-cq-enh{font-size:.95rem}.tm-cq .tm-cq-nota{font-size:.95rem;color:#333;margin-top:8px}.tm-cq-forma{margin-top:10px}.tm-cq-tecw{margin-top:12px}.tm-cq-tec{display:block;width:100%;max-width:520px;height:auto}.tm-cq-tec rect{cursor:pointer;stroke:#333}.tm-cq-b{fill:#fff}.tm-cq-n{fill:#222}.tm-cq-b.es{fill:#f6d27a}.tm-cq-n.es{fill:#b57f12}.tm-cq-b.ac{fill:#8fb8e6}.tm-cq-n.ac{fill:#1f5fa6}.tm-cq svg .tm-cq-tn{font-size:12.5px;font-weight:700}' +
    '.tm-cq-oir{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.tm-cq-play svg{vertical-align:-1px;margin-right:3px}.tm-cq button.tm-cq-play{background:#1a1a1a;color:#fff;border-color:#1a1a1a}' +
    '.tm-cq-h{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:18px 0 8px}.tm-cq-t2{font-weight:800;font-size:1.08rem}' +
    '.tm-cq-acs{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}.tm-cq button.tm-cq-ac{display:flex;flex-direction:column;align-items:flex-start;text-align:left;padding:8px 7px;line-height:1.25;font-weight:500}.tm-cq-ac b{font-size:1.15rem;font-weight:800}.tm-cq-an{font-weight:700;font-size:.95rem}.tm-cq-no{font-size:.86rem;font-weight:600}.tm-cq-gr{font-size:.82rem;color:#444}.tm-cq button.tm-cq-ac.on{border-color:#1f5fa6;box-shadow:inset 0 0 0 2px #1f5fa6}.tm-cq button.tm-cq-ac.suena{background:#1f5fa6;color:#fff}.tm-cq-ac.suena .tm-cq-gr{color:#fff}.tm-cq-ley{line-height:1.6}' +
    '.tm-cq-rel{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 12px;margin:8px 0 0;align-items:start}.tm-cq-rel dt{font-weight:600;padding-top:10px}.tm-cq-rel dd{margin:0;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.tm-cq-rel small{font-size:.85rem;color:#444}' +
    '.tm-cq-barra{align-items:stretch}.tm-cq-cl{position:relative;display:inline-flex}.tm-cq-cl>span{position:absolute;left:10px;top:5px;font-size:.78rem;line-height:1;color:#555;pointer-events:none}.tm-cq .tm-cq-barra select.tm-cq-clave{min-height:50px;padding:18px 8px 4px 6px;width:100%}' +
    '.tm-cq button.tm-cq-oye{min-width:232px}.tm-cq-tempo{display:inline-flex;align-items:center;gap:10px;margin:0 0 0 14px;vertical-align:middle}.tm-cq .tm-cq-tempo p{margin:0;min-width:128px;text-align:center;line-height:1.2}.tm-cq-tempo small{display:block;color:#555}.tm-cq .tm-cq-tempo button{min-width:48px;min-height:48px;padding:0;font-size:1.4rem;line-height:1;touch-action:manipulation}.tm-cq-tempo [aria-disabled=true]{opacity:.45}' +
    '.tm-cq-pdf{border-top:1px solid #e0d8c4;margin-top:20px;padding-top:14px}.tm-cq-pdf>div{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.tm-cq .tm-cq-pdf .tm-cq-insw{flex:1 1 260px;max-width:420px}.tm-cq .tm-cq-pdf a{flex:0 1 auto;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:6px 18px;background:#1a1a1a;color:#fff;font-weight:700;border-radius:6px;text-decoration:none}.tm-cq-pdf a:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}.tm-cq-pdf small{font-weight:400}@media(max-width:520px){.tm-cq .tm-cq-pdf .tm-cq-insw,.tm-cq .tm-cq-pdf a{flex:1 1 100%;max-width:none}}' +
    '.tm-cq .tm-cq-insw{display:flex}.tm-cq .tm-cq-insw select{width:100%;min-height:52px;padding:20px 8px 4px 6px;text-overflow:ellipsis}.tm-cq-ab2{margin-top:8px}.tm-cq .tm-cq-ab2 button:last-child{flex:1 1 0;text-align:left}.tm-cq-dos{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0 10px}.tm-cq-dos .tm-cq-arm{width:100%;max-width:210px;display:block}.tm-cq-dos p{line-height:1.3}.tm-cq-dos b{display:block}.tm-cq-tn{padding:14px 0 6px}.tm-cq .tm-cq-fina{margin-top:8px;color:#333}' +
    '.tm-cq-notas{display:grid;grid-template-columns:auto repeat(7,minmax(0,1fr));gap:4px}.tm-cq-notas>div,.tm-cq .tm-cq-notas button{display:grid;grid-template-rows:1fr 1fr;align-items:center;min-height:64px}.tm-cq-notas>div{font-size:.84rem;color:#333;padding-right:2px}.tm-cq .tm-cq-notas button{padding:4px 0;text-align:center;line-height:1.2}.tm-cq-notas button b{color:#1c6b45}.tm-cq-notas button span{color:#6b5210}.tm-cq .tm-cq-notas button.suena{background:#1f5fa6}.tm-cq-notas button.suena b,.tm-cq-notas button.suena span{color:#fff}' +
    '.tm-cq .tm-cq-banda{list-style:none;margin:0;padding:0;display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}.tm-cq .tm-cq-banda li{margin:0;border:1px solid #e0d8c4;border-radius:8px;padding:9px 12px;display:grid;grid-template-columns:62px minmax(0,1fr);column-gap:10px;line-height:1.35}.tm-cq-banda li.on{box-shadow:inset 0 0 0 2px #1c6b45}.tm-cq-banda p:first-child{font-weight:800;grid-row:1/3}.tm-cq-banda p:last-child{font-size:.92rem;color:#444}' +
    '@media(min-width:1150px){.tm-cq .tm-cq-cols{grid-template-rows:auto auto}.tm-cq .tm-cq-panel{grid-row:1}.tm-cq .tm-cq-relw{grid-column:1/-1}.tm-cq-rel{display:flex;flex-wrap:wrap;gap:8px 10px}.tm-cq-rel dd{margin-right:14px}}' +
    '@media(min-width:700px) and (max-width:1100px){.tm-cq .tm-cq-notas button{font-size:.82rem}}@media(min-width:700px){.tm-cq-tr .tm-cq-arriba{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);column-gap:8px}.tm-cq-tr .tm-cq-ab2{margin-top:0}.tm-cq-tr .tm-cq-nota{grid-column:1/-1}}' +
    '@media(min-width:700px){.tm-cq-cols{grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);grid-template-rows:auto 1fr}.tm-cq-panel{grid-column:2;grid-row:1/3}.tm-cq-relw{grid-column:1}.tm-cq-mod .tm-cq-cols{grid-template-rows:auto auto}.tm-cq-mod .tm-cq-panel{grid-row:1}.tm-cq-mod .tm-cq-relw{grid-column:1/-1}}@media(max-width:520px){.tm-cq{padding:12px 8px}.tm-cq-barra{gap:8px;justify-content:space-between}.tm-cq-barra{flex-wrap:nowrap}.tm-cq .tm-cq-barra button,.tm-cq .tm-cq-barra select{padding:6px 9px;font-size:.92rem}.tm-cq-son span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.tm-cq button.tm-cq-son{min-width:44px;justify-content:center;flex:none}.tm-cq-cl{min-width:0;flex:1 1 auto}.tm-cq .tm-cq-vistas button{flex:1 1 auto;padding:8px 4px;font-size:1rem}.tm-cq-notas{gap:3px}.tm-cq .tm-cq-notas button{font-size:.92rem}.tm-cq-mod .tm-cq-panel{display:flex;flex-direction:column}.tm-cq button.tm-cq-oye{order:-1;width:100%;min-height:50px;margin-bottom:0}.tm-cq-tempo{order:-1;display:flex;justify-content:center;margin:10px 0 0}.tm-cq-coms{grid-template-columns:1fr 1fr}.tm-cq .tm-cq-forma{display:flex}.tm-cq .tm-cq-forma button{flex:1}.tm-cq-oir{flex-wrap:nowrap}.tm-cq .tm-cq-oir button{flex:1 1 auto;white-space:nowrap}.tm-cq-oir{gap:6px}.tm-cq button.tm-cq-play{padding:6px 4px;font-size:.9rem}.tm-cq button.tm-cq-oye{font-size:1rem}.tm-cq-arm{width:140px}.tm-cq-tit{font-size:1.45rem}}@media(max-width:520px){.tm-cq svg .tm-cq-m .tm-cq-otro{font-size:23px}}@media(max-width:350px){.tm-cq .tm-cq-forma button{padding:6px 3px;font-size:.92rem}.tm-cq .tm-cq-notas button{font-size:.8rem}.tm-cq-notas>div{font-size:.75rem}.tm-cq-barra{gap:5px}.tm-cq .tm-cq-barra button{padding:6px 5px}.tm-cq .tm-cq-barra select.tm-cq-clave{padding-right:0}}@media(max-width:374px){.tm-cq .tm-cq-h button{padding:6px 7px}}@media(max-width:430px){.tm-cq-oir{flex-wrap:wrap}}@media(prefers-reduced-motion:reduce){.tm-cq-g{transition:none}}';
  function init() {
    var els = document.querySelectorAll('.tm-cq'); if (!els.length) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    Array.prototype.forEach.call(els, monta);
  }
  if (document.readyState === 'complete') init(); else document.addEventListener('DOMContentLoaded', init);
})();
