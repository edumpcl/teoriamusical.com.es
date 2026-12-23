/* Motor — Ejercicio auditivo «Reconocer intervalos de oído».
   El alumno elige qué intervalos entran, si suenan ascendentes, descendentes o armónicos y con qué instrumento. Test de 10, hasta 3 escuchas.
   - Si falla, suenan seguidos el intervalo que era y el que ha dicho, desde la misma nota, y se ven los dos escritos.
   - Los dos intervalos que ha confundido vuelven a salir en el mismo test (y pesan algo más en el siguiente: se guardan en el navegador).
   - Cada intervalo lleva, si lo hay, el principio de una obra conocida para recordarlo (transcrito de la partitura de Mutopia, no del MIDI).
   La partitura va siempre en sonido real, también con los instrumentos transpositores.
   Depende de tm-piano-audio.js (piano) y de tm-mei.js + tm-notacion.js (la partitura). */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en', T = function (es, en) { return EN ? en : es; };
  var TOTAL = 10, MAX_ESCUCHAS = 3, CLAVE_LS = 'tm_intervalos_v1';

  /* ---------- Teoría ---------- */
  /* n: grados que abarca menos uno; st: semitonos. El tritono se escribe como 4.ª aumentada o 5.ª disminuida, según convenga. */
  var IV = [
    { id: '2m', n: 1, st: 1, t: T('2.ª menor', 'Minor 2nd'), mide: T('un semitono', '1 half step') },
    { id: '2M', n: 1, st: 2, t: T('2.ª mayor', 'Major 2nd'), mide: T('un tono', '2 half steps') },
    { id: '3m', n: 2, st: 3, t: T('3.ª menor', 'Minor 3rd'), mide: T('un tono y un semitono', '3 half steps') },
    { id: '3M', n: 2, st: 4, t: T('3.ª mayor', 'Major 3rd'), mide: T('dos tonos', '4 half steps') },
    { id: '4J', n: 3, st: 5, t: T('4.ª justa', 'Perfect 4th'), mide: T('dos tonos y un semitono', '5 half steps') },
    { id: 'TT', n: 3, st: 6, t: T('Tritono', 'Tritone'), sub: T('4.ª aum. / 5.ª dim.', 'aug. 4th / dim. 5th'), mide: T('tres tonos', '6 half steps'), mide5: T('dos tonos y dos semitonos', '6 half steps') },
    { id: '5J', n: 4, st: 7, t: T('5.ª justa', 'Perfect 5th'), mide: T('tres tonos y un semitono', '7 half steps') },
    { id: '6m', n: 5, st: 8, t: T('6.ª menor', 'Minor 6th'), mide: T('tres tonos y dos semitonos', '8 half steps') },
    { id: '6M', n: 5, st: 9, t: T('6.ª mayor', 'Major 6th'), mide: T('cuatro tonos y un semitono', '9 half steps') },
    { id: '7m', n: 6, st: 10, t: T('7.ª menor', 'Minor 7th'), mide: T('cuatro tonos y dos semitonos', '10 half steps') },
    { id: '7M', n: 6, st: 11, t: T('7.ª mayor', 'Major 7th'), mide: T('cinco tonos y un semitono', '11 half steps') },
    { id: '8J', n: 7, st: 12, t: T('8.ª justa', 'Perfect octave'), mide: T('cinco tonos y dos semitonos', '12 half steps') }
  ];
  var POR_ID = {}; IV.forEach(function (x) { POR_ID[x.id] = x; });
  var DIR = { asc: T('ascendente', 'ascending'), desc: T('descendente', 'descending'), arm: T('armónico', 'harmonic') };
  var DIR_BTN = { asc: T('Ascendentes', 'Ascending'), desc: T('Descendentes', 'Descending'), arm: T('Armónicos', 'Harmonic') };
  var NIVELES = [
    { t: T('Para empezar', 'Getting started'), d: T('3.ª mayor, 5.ª y 8.ª', 'major 3rd, 5th and octave'), ids: ['3M', '5J', '8J'] },
    { t: T('Segundas y terceras', '2nds and 3rds'), d: T('mayores y menores', 'major and minor'), ids: ['2m', '2M', '3m', '3M'] },
    { t: T('Cuartas, quintas y octava', '4ths, 5ths and octave'), d: T('con el tritono', 'with the tritone'), ids: ['4J', 'TT', '5J', '8J'] },
    { t: T('Sextas y séptimas', '6ths and 7ths'), d: T('mayores y menores', 'major and minor'), ids: ['6m', '6M', '7m', '7M'] },
    { t: T('Todos', 'All'), d: T('los 12, de la 2.ª menor a la 8.ª', 'all 12, from minor 2nd to octave'), ids: IV.map(function (x) { return x.id; }) }
  ];
  var LET = ['c', 'd', 'e', 'f', 'g', 'a', 'b'], NAT = [0, 2, 4, 5, 7, 9, 11];
  var NOM = EN ? { c: 'C', d: 'D', e: 'E', f: 'F', g: 'G', a: 'A', b: 'B' } : { c: 'Do', d: 'Re', e: 'Mi', f: 'Fa', g: 'Sol', a: 'La', b: 'Si' };
  /* nota = { l: letra 0-6, a: alteración, o: octava } */
  function midi(x) { return 12 * (x.o + 1) + NAT[x.l] + x.a; }
  function key(x) { return LET[x.l] + (x.a > 0 ? '#' : x.a < 0 ? 'b' : '') + '/' + x.o; }
  function nombre(x) { return NOM[LET[x.l]] + (x.a > 0 ? '♯' : x.a < 0 ? '♭' : ''); }
  function mover(x, grados, st) {
    var p = x.o * 7 + x.l + grados, y = { l: ((p % 7) + 7) % 7, o: Math.floor(p / 7), a: 0 };
    y.a = midi(x) + st - midi(y); return y;
  }
  /* La segunda nota de un intervalo desde `x`, o null si pediría un doble sostenido o un doble bemol. */
  function otra(x, iv, dir) {
    var s = dir === 'desc' ? -1 : 1, ops = (iv.id === 'TT' ? [3, 4] : [iv.n]).map(function (n) { return mover(x, s * n, s * iv.st); });
    ops = ops.filter(function (y) { return Math.abs(y.a) <= 1; });
    ops.sort(function (p, q) { return (Math.abs(p.a) + rara(p)) - (Math.abs(q.a) + rara(q)); });
    return ops[0] || null;
  }
  function rara(y) { return (y.a === 1 && (y.l === 2 || y.l === 6)) || (y.a === -1 && (y.l === 0 || y.l === 3)) ? 2 : 0; }   // Mi♯, Si♯, Do♭, Fa♭
  function es5(a, b) { return Math.abs((b.o * 7 + b.l) - (a.o * 7 + a.l)) === 4; }
  function mideIv(iv, a, b) { return iv.id === 'TT' && es5(a, b) ? iv.mide5 : iv.mide; }
  function nombreIv(iv, a, b) {
    if (iv.id !== 'TT') return iv.t;
    return !es5(a, b) ? T('4.ª aumentada (tritono)', 'Augmented 4th (tritone)') : T('5.ª disminuida (tritono)', 'Diminished 5th (tritone)');
  }

  /* ---------- Instrumentos ---------- */
  /* s: semitonos entre la nota que da nombre al archivo (la escrita) y la que suena; lo, hi: registro que se usa, en sonido real (MIDI);
     c: corrección de afinación en cents (medida en las muestras). */
  var PHIL = T('muestras de la ', 'samples by the ') + '<a href="https://philharmonia.co.uk/resources/sound-samples/" rel="nofollow noopener">Philharmonia Orchestra</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/" rel="nofollow noopener">CC BY-SA 3.0</a>)';
  var FLUID = T('banco ', '') + '<a href="https://ftp.osuosl.org/pub/musescore/soundfont/MuseScore_General/MuseScore_General_License.md" rel="nofollow noopener">FluidR3 GM</a>' + T(' de Frank Wen, adaptado en MuseScore_General por Michael Cowgill y S. Christian Collins (licencia MIT)', ' soundfont by Frank Wen, adapted for MuseScore_General by Michael Cowgill and S. Christian Collins (MIT license)');
  var MUSE = T('sonido de ', 'sound from ') + '<a href="https://musescore.org/" rel="nofollow noopener">MuseScore</a> (Muse Sounds)';
  var INS = [
    { id: 'piano', t: 'Piano', lo: 50, hi: 81, cr: T('muestras <em>Salamander Grand Piano</em>, de', '<em>Salamander Grand Piano</em> samples by') + ' Alexander Holm (<a href="https://creativecommons.org/licenses/by/3.0/" rel="nofollow noopener">CC BY 3.0</a>)' },
    { id: 'flauta', t: T('Flauta', 'Flute'), s: 0, c: 10, lo: 62, hi: 89, cr: PHIL },
    { id: 'clarinete', t: T('Clarinete', 'Clarinet'), s: -2, c: 10, lo: 53, hi: 81, cr: PHIL },
    { id: 'saxofon', t: T('Saxofón alto', 'Alto sax'), s: -9, c: 0, lo: 50, hi: 77, cr: PHIL },
    { id: 'trompeta', t: T('Trompeta', 'Trumpet'), s: -2, c: 0, lo: 55, hi: 80, cr: FLUID },
    { id: 'trompa', t: T('Trompa', 'French horn'), s: -7, c: 0, lo: 46, hi: 72, cr: FLUID },
    { id: 'trombon', t: T('Trombón', 'Trombone'), s: 0, c: 15, lo: 42, hi: 67, cr: PHIL },
    { id: 'bombardino', t: T('Bombardino', 'Euphonium'), s: 0, c: 0, lo: 42, hi: 67, cr: MUSE },
    { id: 'violin', t: T('Violín', 'Violin'), s: 0, c: 0, lo: 57, hi: 83, cr: MUSE },
    { id: 'violonchelo', t: T('Violonchelo', 'Cello'), s: 0, c: 0, lo: 40, hi: 66, cr: MUSE },
    { id: 'guitarra', t: T('Guitarra', 'Guitar'), s: 0, c: 0, lo: 45, hi: 72, cr: MUSE }
  ];
  var INS_ID = {}; INS.forEach(function (x) { INS_ID[x.id] = x; });

  var actx = null, bus = null, cache = {}, genS = 0, alSonarOtro = null;   // alSonarOtro: lo que hace el ejercicio cuando suena algo de fuera
  var ARCH = ['C', 'Cs', 'D', 'Ds', 'E', 'F', 'Fs', 'G', 'Gs', 'A', 'As', 'B'];
  function ctx() { if (!actx) { var AC = window.AudioContext || window.webkitAudioContext; if (AC) actx = new AC(); } return actx; }
  function archivo(ins, m) { var w = m - ins.s; return '/assets/audio/' + ins.id + '/' + ARCH[w % 12] + (Math.floor(w / 12) - 1) + '.mp3'; }
  /* Muestra lista para sonar: dónde empieza el sonido y qué ganancia la deja al mismo nivel que las demás. */
  function cargar(url) {
    if (cache[url]) return cache[url];
    cache[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error(url); return r.arrayBuffer(); })
      .then(function (a) { return new Promise(function (ok, ko) { ctx().decodeAudioData(a, ok, ko); }); })
      .then(function (buf) {
        var x = buf.getChannelData(0), pk = 0, i, i0 = 0, e = 0;
        for (i = 0; i < x.length; i++) if (Math.abs(x[i]) > pk) pk = Math.abs(x[i]);
        while (i0 < x.length && Math.abs(x[i0]) < pk * 0.06) i0++;
        var fin = Math.min(x.length, i0 + Math.floor(buf.sampleRate * 0.8));
        for (i = i0; i < fin; i++) e += x[i] * x[i];
        var rms = Math.sqrt(e / Math.max(1, fin - i0)) || 1;
        return { buf: buf, ini: Math.max(0, i0 / buf.sampleRate - 0.012), g: Math.min(0.12 / rms, 0.8 / (pk || 1)) };
      });
    cache[url].catch(function () { delete cache[url]; });
    return cache[url];
  }
  function callar() {
    genS++;
    if (window.tmPiano) window.tmPiano.stopAll();
    var b = bus; bus = null;
    if (!b) return;
    var t = actx.currentTime;
    b.gain.setValueAtTime(b.gain.value, t); b.gain.linearRampToValueAtTime(0, t + 0.04);
    setTimeout(function () { b.disconnect(); }, 200);
  }
  /* ev = [{ midi, when, dur, vel? }]. Promesa de la duración total, o 0 si no se ha podido (o se ha parado mientras cargaba). */
  function tocarEv(insId, ev) {
    var ins = INS_ID[insId];
    if (insId === 'piano') return window.tmPiano.playEvents(ev);
    var c = ctx(); if (!c) return Promise.resolve(0);
    if (c.state === 'suspended') c.resume();   // en el propio clic: en iPhone, si no, no suena
    var g0 = genS;
    return Promise.all(ev.map(function (e) { return cargar(archivo(ins, e.midi)); })).then(function (ms) {
      if (g0 !== genS) return 0;
      if (!bus) { bus = c.createGain(); bus.connect(c.destination); }
      var t0 = c.currentTime + 0.06, fin = 0, rate = Math.pow(2, -(ins.c || 0) / 1200);
      ev.forEach(function (e, i) {
        var m = ms[i], src = c.createBufferSource(), g = c.createGain(), t = t0 + e.when;
        var dur = Math.min(e.dur, (m.buf.duration - m.ini) / rate - 0.1), pico = m.g * (e.vel || 1);
        src.buffer = m.buf; src.playbackRate.value = rate;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pico, t + 0.012);
        g.gain.setValueAtTime(pico, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + 0.09);
        src.connect(g).connect(bus); src.start(t, m.ini); src.stop(t + dur + 0.1);
        fin = Math.max(fin, e.when + dur + 0.1);
      });
      return fin;
    }).catch(function () { return 0; });
  }
  function evIntervalo(a, b, dir) {
    return dir === 'arm' ? [{ midi: midi(a), when: 0, dur: 1.7, vel: 0.7 }, { midi: midi(b), when: 0, dur: 1.7, vel: 0.7 }]
      : [{ midi: midi(a), when: 0, dur: 0.95 }, { midi: midi(b), when: 0.95, dur: 1.15 }];
  }

  /* ---------- Fragmentos conocidos ---------- */
  /* Transcritos de los .ly de Mutopia (solo la melodía, en su tono). ev: [nota o null (silencio), figura, puntillo, barra]; m: [compás, nota] de las dos
     notas que forman el intervalo, contando notas y silencios; q: negras por minuto.
     Un sexto dato en la nota (número) es un calderón: se dibuja y la nota dura ese número de veces más. */
  var F = {
    elisa: { t: T('«Para Elisa», de Beethoven', 'Beethoven’s “Für Elise”'), arm: 0, num: 3, den: 8, q: 66, src: 'BeethovenLv/WoO59/fur_Elise_WoO59',
      c: [[['e/5', 16, 0, 1], ['d#/5', 16, 0, 1]], [['e/5', 16, 0, 1], ['d#/5', 16, 0, 1], ['e/5', 16, 0, 1], ['b/4', 16, 0, 1], ['d/5', 16, 0, 1], ['c/5', 16, 0, 1]], [['a/4', 8]]] },
    // el .ly escribe la armadura de Do, pero la melodía está en Sol mayor: aquí va con su armadura (Fa♯)
    noche: { t: T('«Noche de paz», de Gruber', 'Gruber’s “Silent Night”'), arm: 1, num: 3, den: 4, q: 84, src: 'GruberFX/stille-nacht',
      c: [[['d/5', 'q', 1], ['e/5', 8], ['d/5', 'q']], [['b/4', 'h', 1]]] },
    canon: { t: T('Canon de Pachelbel', 'Pachelbel’s Canon'), arm: 2, num: 4, den: 4, q: 60, src: 'PachelbelJ/Canon_per_3_Violini_e_Basso',
      c: [[['f#/5', 'q'], ['e/5', 'q'], ['d/5', 'q'], ['c#/5', 'q']], [['b/4', 'q'], ['a/4', 'q'], ['b/4', 'q'], ['c#/5', 'q']]] },
    green: { t: T('«Greensleeves», tradicional inglesa', '“Greensleeves” (traditional English)'), arm: 1, num: 6, den: 8, q: 84, src: 'Traditional/greensleeves',
      c: [[['e/4', 8]], [['g/4', 'q'], ['a/4', 8], ['b/4', 8, 1, 1], ['c/5', 16, 0, 1], ['b/4', 8, 0, 1]], [['a/4', 'q'], ['f#/4', 8], ['d/4', 8, 1, 1], ['e/4', 16, 0, 1], ['f#/4', 8, 0, 1]]] },
    // blanca = 92, lo habitual en las grabaciones (la indicación de Beethoven es blanca = 108)
    quinta: { t: T('5.ª sinfonía de Beethoven', 'Beethoven’s Symphony No. 5'), arm: -3, num: 2, den: 4, q: 184, src: 'BeethovenLv/O67/Symphony5_1',
      c: [[[null, 8], ['g/4', 8, 0, 1], ['g/4', 8, 0, 1], ['g/4', 8, 0, 1]], [['eb/4', 'h', 0, undefined, undefined, 2.5]], [[null, 8], ['f/4', 8, 0, 1], ['f/4', 8, 0, 1], ['f/4', 8, 0, 1]], [['d/4', 'h', 0, undefined, 'i']], [['d/4', 'h', 0, undefined, 't', 2.5]]] },
    k545: { t: T('Sonata en Do mayor K. 545, de Mozart', 'Mozart’s Sonata in C major, K. 545'), arm: 0, num: 4, den: 4, q: 126, src: 'MozartWA/KV545/K545-1',
      c: [[['c/5', 'h'], ['e/5', 'q'], ['g/5', 'q']], [['b/4', 'q', 1], ['c/5', 16, 0, 1], ['d/5', 16, 0, 1], ['c/5', 'q'], [null, 'q']]] },
    mars: { t: T('«La Marsellesa», de Rouget de Lisle', 'Rouget de Lisle’s “La Marseillaise”'), arm: 0, num: 2, den: 2, q: 112, src: 'RougetdeLisleCJ/Marseillaise1792',
      c: [[['g/4', 16]], [['c/5', 'q'], ['c/5', 'q'], ['d/5', 'q'], ['d/5', 'q']], [['g/5', 'q', 1], ['f/5', 8], ['e/5', 8]]] },
    k525: { t: T('«Pequeña serenata nocturna», de Mozart', 'Mozart’s “Eine kleine Nachtmusik”'), arm: 1, num: 4, den: 4, q: 132, src: 'MozartWA/KV525',
      c: [[['g/5', 'q'], [null, 8], ['d/5', 8], ['g/5', 'q'], [null, 8], ['d/5', 8]], [['g/5', 8, 0, 1], ['d/5', 8, 0, 1], ['g/5', 8, 0, 2], ['b/5', 8, 0, 2], ['d/6', 'q'], [null, 'q']]] },
    // el .ly de Mutopia es el arreglo para dos guitarras del tema de Mozart
    k265: { t: T('«Estrellita» («Ah! vous dirai-je, maman»), K. 265 de Mozart', '“Twinkle, Twinkle, Little Star” (Mozart’s K. 265)'), arm: 0, num: 2, den: 4, q: 108, src: 'MozartWA/KV265',
      c: [[['c/5', 'q'], ['c/5', 'q']], [['g/5', 'q'], ['g/5', 'q']], [['a/5', 'q'], ['a/5', 'q']], [['g/5', 'q'], ['g/5', 'q']]] },
    minueto: { t: T('«Minueto de Bach» en Sol mayor (en realidad, de Petzold)', '“Bach’s” Minuet in G (actually by Petzold)'), arm: 1, num: 3, den: 4, q: 120, src: 'BachJS/BWVAnh114/anna-magdalena-04',
      c: [[['d/5', 'q'], ['g/4', 8, 0, 1], ['a/4', 8, 0, 1], ['b/4', 8, 0, 1], ['c/5', 8, 0, 1]], [['d/5', 'q'], ['g/4', 'q'], ['g/4', 'q']]] },
    joplin: { t: T('«The Entertainer», de Joplin', 'Joplin’s “The Entertainer”'), arm: 0, num: 2, den: 4, q: 76, src: 'JoplinS/entertainer',
      c: [[['d/4', 16, 0, 1], ['d#/4', 16, 0, 1]], [['e/4', 16, 0, 1], ['c/5', 8, 0, 1], ['e/4', 16, 0, 1], ['c/5', 8, 0, 2], ['e/4', 16, 0, 2], ['c/5', 16, 0, 2]]] },
    chopin: { t: T('Nocturno op. 9 n.º 2, de Chopin', 'Chopin’s Nocturne, Op. 9 No. 2'), arm: -3, num: 12, den: 8, q: 66, src: 'ChopinFF/O9/chopin_nocturne_op9_n2',
      c: [[['bb/4', 8]], [['g/5', 'q', 1, undefined, 'i'], ['g/5', 8, 0, 1, 't'], ['f/5', 8, 0, 1], ['g/5', 8, 0, 1], ['f/5', 'q', 1], ['eb/5', 'q'], ['bb/4', 8]]] }
  };
  /* intervalo + dirección → [fragmento, [compás, nota], [compás, nota], aclaración] */
  var FRAG = {
    '2m_desc': ['elisa', [0, 0], [0, 1]], '2m_asc': ['elisa', [0, 1], [1, 0], T('de la segunda nota a la tercera', 'from the second note to the third')],
    '2M_asc': ['noche', [0, 0], [0, 1]], '2M_desc': ['canon', [0, 0], [0, 1]],
    '3m_asc': ['green', [0, 0], [1, 0]], '3m_desc': ['quinta', [2, 3], [3, 0], T('el segundo motivo', 'the second motif')],
    '3M_asc': ['k545', [0, 0], [0, 1]], '3M_desc': ['quinta', [0, 3], [1, 0], T('el primer motivo', 'the first motif')],
    '4J_asc': ['mars', [0, 0], [1, 0], T('del final de la anacrusa al primer tiempo', 'from the end of the pickup to the downbeat')], '4J_desc': ['k525', [0, 0], [0, 2]],
    '5J_asc': ['k265', [0, 1], [1, 0], T('de la segunda nota a la tercera', 'from the second note to the third')], '5J_desc': ['minueto', [0, 0], [0, 1]],
    '6m_asc': ['joplin', [1, 0], [1, 1], T('el primer salto', 'the first leap')], '6m_desc': ['joplin', [1, 1], [1, 2], T('la vuelta del primer salto', 'back down from the first leap')],
    '6M_asc': ['chopin', [0, 0], [1, 0]]
  };
  /* Melodías con derechos de autor (o sin partitura contrastada): solo se NOMBRAN, sin pentagrama ni audio. */
  var NOMB = EN ? {
    'TT_asc': 'the opening of the theme from “The Simpsons” or “Maria” from “West Side Story”. In both, the next note goes up a half step and lands on the perfect 5th',
    '6M_desc': 'the spiritual “Nobody Knows the Trouble I’ve Seen”',
    '7m_asc': '“Somewhere” from “West Side Story”',
    '7M_asc': 'the chorus of A-ha’s “Take On Me”',
    '8J_asc': '“Over the Rainbow”'
  } : {
    'TT_asc': 'el principio de la sintonía de «Los Simpson» o «María», de «West Side Story». En las dos, la nota siguiente sube un semitono y llega a la 5.ª justa',
    '6M_desc': 'el espiritual «Nobody Knows the Trouble I’ve Seen»',
    '7m_asc': '«Somewhere», de «West Side Story»',
    '7M_asc': 'el estribillo de «Take On Me», de A-ha',
    '8J_asc': 'la sintonía de «D’Artacán y los tres mosqueperros» u «Over the Rainbow»',
    '8J_desc': 'la sintonía de «D’Artacán y los tres mosqueperros»'
  };
  var DUR = { h: 2, q: 1, 8: 0.5, 16: 0.25 };   // en negras
  function filaFrag(fr) {
    var f = F[fr[0]], es = function (p, i, j) { return p[0] === i && p[1] === j; };
    return { armadura: f.arm, num: f.num, den: f.den, pentagramas: [{ clave: 'sol', compases: f.c.map(function (c, i) {
      return c.map(function (e, j) {
        var x = { d: String(e[1]) }; if (e[2]) x.puntillo = true; if (e[3] !== undefined && e[3]) x.barra = e[3]; if (e[4]) x.union = e[4]; if (e[5]) x.calderon = true;
        if (!e[0]) { x.silencio = true; return x; }
        x.notas = [e[0]]; if (es(fr[1], i, j) || es(fr[2], i, j)) x.color = '#c62828';
        return x;
      });
    }) }] };
  }
  function midiKey(k) { var m = /^([a-g])(#|b)?\/(\d)$/.exec(k); return midi({ l: LET.indexOf(m[1]), a: m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0, o: +m[3] }); }
  function evFrag(id) {
    var f = F[id], t = 0, neg = 60 / f.q, ev = [];
    f.c.forEach(function (c) { c.forEach(function (e) {
      var d = DUR[e[1]] * (e[2] ? 1.5 : 1) * neg * (e[5] || 1);
      if (e[0]) { if (e[4] === 't') ev[ev.length - 1].dur += d; else ev.push({ midi: midiKey(e[0]), when: t, dur: d }); }
      t += d;
    }); });
    return ev;
  }

  /* ---------- Preguntas ---------- */
  function rnd(n) { return Math.floor(Math.random() * n); }
  function mezclar(l) { var a = l.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function crearBolsa(lista) { var cola = [], ult; return function () { if (!cola.length) { cola = mezclar(lista); if (cola.length > 1 && cola[0] === ult) cola.push(cola.shift()); } return (ult = cola.shift()); }; }
  /* Notas de salida: las que dejan escribir y tocar CUALQUIERA de los intervalos elegidos (así, si falla, se comparan los dos desde la misma nota). */
  function salidas(ids, dir, ins) {
    var out = [];
    for (var o = 1; o < 8; o++) for (var l = 0; l < 7; l++) for (var a = -1; a <= 1; a++) {
      var x = { l: l, a: a, o: o };
      if (rara(x) || midi(x) < ins.lo || midi(x) > ins.hi) continue;
      if (ids.every(function (id) { var y = otra(x, POR_ID[id], dir); return y && midi(y) >= ins.lo && midi(y) <= ins.hi; })) out.push(x);
    }
    return out;
  }
  function claveDe(notas) { var s = 0; notas.forEach(function (x) { s += midi(x); }); return s / notas.length < 57 ? 'fa' : 'sol'; }
  function filaIv(a, b, dir, clave) {
    var ev = dir === 'arm' ? [{ d: 'w', notas: [key(a), key(b)] }] : [{ d: 'w', notas: [key(a)] }, { d: 'w', notas: [key(b)] }];
    return { armadura: 0, pentagramas: [{ clave: clave, compases: [ev] }] };
  }

  /* ---------- Memoria de los fallos (solo en este navegador) ---------- */
  function leer() { try { return JSON.parse(localStorage.getItem(CLAVE_LS)) || {}; } catch (e) { return {}; } }
  function guardar(o) { try { localStorage.setItem(CLAVE_LS, JSON.stringify(o)); } catch (e) {} }

  var CSS = [
    '.tm-ivo,.tm-ivo *{box-sizing:border-box}',
    '.tm-ivo,.tm-ivf{margin-bottom:1.5rem}',
    '.tm-ivo .tm-card,.tm-ivf .tm-card{background:#fff;border:1px solid #d8d0b8;border-top:4px solid #8b6914;border-radius:12px;padding:22px;box-shadow:0 10px 30px rgba(0,0,0,.05)}',
    '.tm-ivo fieldset{border:0;padding:0;margin:0 0 18px;min-width:0}',
    '.tm-ivo legend{font-weight:700;color:#1a1a2e;margin-bottom:8px;padding:0}',
    '.tm-ivo button,.tm-ivo select,.tm-ivf button{font:inherit;cursor:pointer}',
    '.tm-ivo button:focus-visible,.tm-ivo select:focus-visible,.tm-ivf button:focus-visible{outline:3px solid #1a5fb4;outline-offset:2px}',
    '.tm-ivo .niv{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:12px}',
    '.tm-ivo .niv button{padding:10px 12px;text-align:left;border:1px solid #d8d0b8;border-radius:10px;background:#faf8f3;color:#1a1a2e;font-weight:700;line-height:1.25}',
    '.tm-ivo .niv small{display:block;font-weight:400;color:#555;font-size:.82rem;margin-top:2px}',
    '.tm-ivo .chips{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}',
    '.tm-ivo .chips.dir{grid-template-columns:repeat(3,1fr);max-width:520px}',
    '.tm-ivo .chips button{min-height:44px;padding:6px 4px;border:2px solid #d8d0b8;border-radius:10px;background:#fff;color:#555;font-weight:600;font-size:.92rem;line-height:1.2}',
    '.tm-ivo [aria-pressed=true]{border-color:#8b6914!important;background:#fdf3d9!important;color:#1a1a2e!important}',
    '.tm-ivo select{min-height:44px;padding:8px 12px;border:2px solid #d8d0b8;border-radius:10px;background:#fff;color:#1a1a2e;width:100%;max-width:260px}',
    '.tm-ivo .fila{display:flex;gap:10px;flex-wrap:wrap;align-items:center}',
    '.tm-ivo .pri{padding:14px 28px;border:0;border-radius:999px;background:#8b6914;color:#fff;font-weight:800;min-height:50px}',
    '.tm-ivo .sec,.tm-ivf .sec{padding:11px 16px;border:1px solid #cbbf9c;border-radius:999px;background:#f8f4e8;color:#1a1a2e;font-weight:700;min-height:44px}',
    '.tm-ivo button[disabled],.tm-ivo button[aria-disabled=true]{cursor:default;opacity:.55}',
    '.tm-ivo .aviso{color:#b71c1c;font-weight:600;min-height:1.5em;margin:6px 0 0;font-size:.92rem}',
    '.tm-ivo{scroll-margin-top:105px}.tm-ivo .cab .lnk{margin:-10px -6px -10px 0;padding:10px 6px;min-height:44px;border:0;background:none;color:#6b5010;text-decoration:underline;font-size:.9rem}.tm-ivo .rep{margin:0 0 8px;font-weight:700;color:#1a1a2e}',
    '.tm-ivo .cab{display:flex;align-items:center;gap:12px;font-size:.9rem;color:#555;margin-bottom:14px}',
    '.tm-ivo .cab i{flex:1;height:6px;border-radius:3px;background:#e4e9f2;overflow:hidden}.tm-ivo .cab i b{display:block;height:100%;width:0;background:#8b6914;transition:width .3s}',
    '.tm-ivo .oir{text-align:center;margin-bottom:14px}.tm-ivo .oir p{margin:8px 0 0;color:#555;font-size:.92rem;min-height:1.5em}',
    '.tm-ivo .ops{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}',
    '.tm-ivo .ops button{min-height:54px;padding:8px 4px;border:2px solid #d8d0b8;border-radius:10px;background:#faf8f3;color:#1a1a2e;font-weight:700;line-height:1.2}',
    '.tm-ivo .ops small{display:block;font-weight:400;font-size:.75rem;color:#555}',
    '.tm-ivo .ops button.ok{background:#2e7d32;border-color:#2e7d32;color:#fff;opacity:1}.tm-ivo .ops button.ko{background:#c62828;border-color:#c62828;color:#fff;opacity:1}.tm-ivo .ops .ok small,.tm-ivo .ops .ko small{color:#fff}',
    '.tm-ivo .fb{margin-top:14px;padding:12px 14px;border-radius:8px;line-height:1.5}.tm-ivo .fb.ok{background:#e8f5e9;color:#1b5e20}.tm-ivo .fb.ko{background:#ffebee;color:#8e1616}',
    '.tm-ivo .duo{display:grid;grid-template-columns:1fr;gap:10px;margin-top:12px}.tm-ivo .duo.dos{grid-template-columns:1fr 1fr}',
    '.tm-ivo .hoja,.tm-ivf .hoja{border:2px solid #e8e0cc;border-radius:10px;background:#fdfcf9;padding:10px;text-align:center;min-width:0}',
    '.tm-ivo .hoja.on{border-color:#8b6914;background:#fdf3d9}',
    '.tm-ivo .hoja strong,.tm-ivf .hoja strong{display:block;line-height:1.3}.tm-ivo .hoja span,.tm-ivf .hoja span{font-size:.88rem;color:#555}',
    '.tm-ivo .pt{min-height:104px;display:flex;align-items:center;justify-content:center}.tm-ivo svg,.tm-ivf svg{display:block;max-width:100%;height:auto;margin:0 auto}',
    '.tm-ivo .fr{margin-top:10px}.tm-ivo .fr .pf{margin-top:8px;overflow:hidden}',
    '.tm-ivo .pie{display:flex;justify-content:flex-end;margin-top:12px;scroll-margin:90px}',
    '.tm-ivo .nota{text-align:center;font-size:1.15rem;margin:0 0 16px}.tm-ivo .nota b{display:block;font-size:2.6rem;line-height:1.1;color:#8b6914}',
    '.tm-ivo ul.res{list-style:none;padding:0;margin:0 0 16px;display:grid;gap:6px}.tm-ivo ul.res li{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:0;padding:8px 12px;border-radius:8px;background:#faf8f3}',
    '.tm-ivo .fin{justify-content:center;margin-bottom:18px}.tm-ivo .conf{margin:0 0 8px}',
    '.tm-ivo .cred{font-size:.8rem;color:#686868;margin:14px 0 0}',
    '.tm-ivf{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px}.tm-ivf .pf{min-height:96px;display:flex;align-items:center;justify-content:center;margin:6px 0;overflow:hidden}',
    '.tm-ivo .duo .hoja{display:flex;flex-direction:column;align-items:center}.tm-ivo .duo .pt{width:100%}.tm-ivo .duo .sec{margin-top:auto}',
    '@media(max-width:700px){.tm-ivo .ops.hecho{grid-template-columns:1fr 1fr}.tm-ivo .ops.hecho button:not(.ok):not(.ko){display:none}.tm-ivo .chips{grid-template-columns:repeat(3,1fr)}.tm-ivo .ops{grid-template-columns:repeat(3,1fr)}}',
    '@media(max-width:359px){.tm-ivo .chips.dir{grid-template-columns:1fr 1fr}.tm-ivo .duo .sec{padding:8px 8px;font-size:.86rem}}',
    '@media(max-width:480px){.tm-ivo .tm-card{padding:16px 12px}.tm-ivo .niv{grid-template-columns:1fr 1fr}.tm-ivo .oir .pri{width:100%}.tm-ivo .pie .pri{width:100%}.tm-ivo .hoja{padding:8px 4px}.tm-ivf{grid-template-columns:1fr}.tm-ivo .chips button,.tm-ivo .ops button{font-size:.88rem}}'
  ].join('\n');
  function css() { if (!document.getElementById('tm-ivo-css')) { var s = document.createElement('style'); s.id = 'tm-ivo-css'; s.textContent = CSS; document.head.appendChild(s); } }

  var nDib = 0;
  function dibujar(el, fila, alt, esc) {
    window.tmNotacion.listo().then(function () {
      window.tmNotacion.trasPintar(function () {
        if (!el.isConnected) return;
        window.tmNotacion.dibujarAAncho(el, fila, Math.max(110, Math.min(el.clientWidth, 460)), { escala: esc || 1, id: 'ivo' + (++nDib), alt: alt });
      });
    }).catch(function () { el.textContent = T('No se ha podido dibujar el pentagrama.', 'The staff could not be drawn.'); });
  }
  function min(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function ivDir(x, d) { return EN ? (d === 'arm' ? 'Harmonic ' : d === 'asc' ? 'Ascending ' : 'Descending ') + min(x) : x + ' ' + (d === 'arm' ? 'armónica' : DIR[d]); }
  function altFrag(fr, iv, dir) { return T('Comienzo de la obra: ' + F[fr[0]].t + ', con la ' + POR_ID[iv].t + ' ' + DIR[dir] + ' en rojo', 'Opening of ' + F[fr[0]].t + ', with the ' + DIR[dir] + ' ' + min(POR_ID[iv].t) + ' in red'); }

  /* ---------- Ejercicio ---------- */
  function motor(contId) {
    var wrap = document.getElementById(contId); if (!wrap) return;
    css(); wrap.className = 'tm-ivo';
    var mem = leer(), cfg = { ids: ['3M', '5J', '8J'], dirs: ['asc'], ins: 'piano' };
    if (mem.cfg && Array.isArray(mem.cfg.ids) && Array.isArray(mem.cfg.dirs) && INS.some(function (x) { return x.id === mem.cfg.ins; })) {
      var ids0 = mem.cfg.ids.filter(function (x) { return POR_ID[x]; }), d0 = mem.cfg.dirs.filter(function (x) { return DIR[x]; });
      if (ids0.length > 1 && d0.length) cfg = { ids: ids0, dirs: d0, ins: mem.cfg.ins };
    }
    var conf = {};   // 'era>dijo': veces
    if (mem.conf && typeof mem.conf === 'object') Object.keys(mem.conf).forEach(function (k) { if (typeof mem.conf[k] === 'number') conf[k] = mem.conf[k]; });
    var juego = null, reloj = [], usadas = {};   // usadas: lo ya preguntado, también entre un test y el siguiente
    var q = function (s) { return wrap.querySelector(s); };
    function salvar() { guardar({ cfg: cfg, conf: conf }); }
    function parar() { reloj.forEach(clearTimeout); reloj = []; callar(); wrap.querySelectorAll('.hoja.on').forEach(function (h) { h.classList.remove('on'); }); }
    /* Si el ejercicio ha quedado por encima de la pantalla (móviles bajos), se sube hasta él. */
    function aLaVista() { if (wrap.getBoundingClientRect().top < 85) wrap.scrollIntoView({ block: 'start', behavior: 'instant' }); }
    alSonarOtro = function () { parar(); if (juego && juego.p && !juego.p.resp) pintarOir(false); };
    function luego(fn, s) { reloj.push(setTimeout(fn, s * 1000)); }

    function inicio(foco) {
      parar(); juego = null;
      wrap.innerHTML = '<div class="tm-card">' +
        '<fieldset><legend>' + T('1. ¿Qué intervalos quieres practicar?', '1. Which intervals do you want to practice?') + '</legend><div class="niv">' +
        NIVELES.map(function (n, i) { return '<button type="button" data-niv="' + i + '">' + n.t + '<small>' + n.d + '</small></button>'; }).join('') +
        '</div><div class="chips iv">' + IV.map(function (x) { return '<button type="button" data-iv="' + x.id + '">' + x.t + '</button>'; }).join('') + '</div></fieldset>' +
        '<fieldset><legend>' + T('2. ¿Cómo suenan?', '2. How do they sound?') + '</legend><div class="chips dir">' + Object.keys(DIR).map(function (d) { return '<button type="button" data-dir="' + d + '">' + DIR_BTN[d] + '</button>'; }).join('') + '</div></fieldset>' +
        '<fieldset><legend><label for="' + contId + '_ins">' + T('3. ¿Con qué instrumento?', '3. Which instrument?') + '</label></legend><select id="' + contId + '_ins">' + INS.map(function (x) { return '<option value="' + x.id + '">' + x.t + '</option>'; }).join('') + '</select></fieldset>' +
        '<div class="fila"><button type="button" class="pri" data-go>' + T('Empezar', 'Start') + '</button></div><p class="aviso" role="status"></p></div>';
      q('select').value = cfg.ins;
      pintarCfg();
      if (foco) { q('[data-go]').focus({ preventScroll: true }); aLaVista(); }
    }
    function pintarCfg() {
      wrap.querySelectorAll('[data-iv]').forEach(function (b) { b.setAttribute('aria-pressed', cfg.ids.indexOf(b.dataset.iv) > -1); });
      wrap.querySelectorAll('[data-dir]').forEach(function (b) { b.setAttribute('aria-pressed', cfg.dirs.indexOf(b.dataset.dir) > -1); });
      wrap.querySelectorAll('[data-niv]').forEach(function (b) { b.setAttribute('aria-pressed', NIVELES[b.dataset.niv].ids.join() === cfg.ids.join()); });
      var falta = cfg.ids.length < 2 ? T('Elige al menos dos intervalos.', 'Choose at least two intervals.') : !cfg.dirs.length ? T('Elige cómo suenan: ascendentes, descendentes o armónicos.', 'Choose how they sound: ascending, descending or harmonic.') : '';
      q('.aviso').textContent = falta; q('[data-go]').disabled = !!falta;
      if (!falta) salvar();
    }
    function alternar(lista, x, orden) { var s = lista.indexOf(x) > -1 ? lista.filter(function (y) { return y !== x; }) : lista.concat(x); return orden.filter(function (y) { return s.indexOf(y) > -1; }); }

    function empezar(ids, repaso) {
      if (window.tmNotacion) window.tmNotacion.listo().catch(function () {});   // Verovio se va cargando mientras se escucha
      var bIv = crearBolsa(ids), bDir = crearBolsa(cfg.dirs), orden = [];
      for (var i = 0; i < TOTAL; i++) orden.push({ iv: bIv(), dir: bDir() });
      // lo que más confundió en días anteriores entra seguro, dos veces como mucho
      var par = Object.keys(conf).filter(function (k) { var p = k.split('>'); return conf[k] >= 1 && ids.indexOf(p[0]) > -1 && ids.indexOf(p[1]) > -1; }).sort(function (a, b) { return conf[b] - conf[a]; })[0];
      if (par && ids.length > 2) { orden[2].iv = par.split('>')[0]; orden[5].iv = par.split('>')[1]; }
      juego = { ids: ids, ins: INS_ID[cfg.ins], orden: orden, n: 0, ok: 0, usadas: usadas, porIv: {}, fallos: {}, pares: {}, fijas: {}, repaso: !!repaso, menos: ids.join() !== cfg.ids.join(), sal: {} };
      cfg.dirs.forEach(function (d) { juego.sal[d] = salidas(ids, d, juego.ins); });
      wrap.innerHTML = '<div class="tm-card">' + (juego.repaso ? '<p class="rep">' + T('Repaso de tus fallos', 'Reviewing your mistakes') + '</p>' : '') +
        '<div class="cab"><span class="cnt"></span><i><b></b></i><span class="pts"></span><button type="button" class="lnk" data-ini aria-label="' + T('Opciones: dejar el test y cambiarlas', 'Options: leave the test and change them') + '">' + T('Opciones', 'Options') + '</button></div>' +
        '<div class="oir"><button type="button" class="pri" data-oir></button><p role="status"></p></div>' +
        '<div class="ops" role="group" aria-label="' + T('¿Qué intervalo es?', 'Which interval is it?') + '">' + ids.map(function (id) { var x = POR_ID[id]; return '<button type="button" data-r="' + id + '">' + x.t + (x.sub ? '<small>' + x.sub + '</small>' : '') + '</button>'; }).join('') + '</div>' +
        '<div class="vivo" role="status"></div><div class="sol"></div><p class="cred">' + juego.ins.t + ': ' + juego.ins.cr + '.</p></div>';
      siguiente();
    }
    function siguiente() {
      parar();
      var J = juego;
      if (J.n >= TOTAL) return resultado();
      var o = J.orden[J.n++], iv = POR_ID[o.iv];
      var libres = J.sal[o.dir].filter(function (x) { return !J.usadas[o.iv + o.dir + midi(x)] && (!J.p || midi(x) !== midi(J.p.a)); });
      var a = (libres.length ? libres : J.sal[o.dir])[rnd(libres.length || J.sal[o.dir].length)];
      J.usadas[o.iv + o.dir + midi(a)] = 1;
      J.p = { iv: iv, dir: o.dir, a: a, b: otra(a, iv, o.dir), esc: 0, resp: null };
      q('.cnt').textContent = T('Intervalo ', 'Interval ') + J.n + T(' de ', ' of ') + TOTAL; q('.cab i b').style.width = (J.n - 1) / TOTAL * 100 + '%'; q('.pts').textContent = '✓ ' + J.ok;
      q('.vivo').innerHTML = q('.sol').innerHTML = ''; q('.ops').classList.remove('hecho');
      wrap.querySelectorAll('[data-r]').forEach(function (b) { b.className = ''; b.disabled = false; });
      q('.oir').style.display = '';
      escuchar();
      q('[data-oir]').focus({ preventScroll: true }); aLaVista();
    }
    function pintarOir(sonando) {
      var p = juego.p, quedan = MAX_ESCUCHAS - p.esc, b = q('[data-oir]');
      b.setAttribute('aria-disabled', quedan <= 0 || !!sonando);   // no «disabled»: con teclado se perdería el foco
      b.textContent = p.esc === 0 ? T('▶ Escuchar', '▶ Listen') : quedan > 0 ? T('▶ Otra vez (' + (quedan === 1 ? 'queda 1' : 'quedan ' + quedan) + ')', '▶ Again (' + quedan + ' left)') : T('Sin más escuchas', 'No listens left');
    }
    function escuchar() {
      var p = juego.p; if (p.resp || p.esc >= MAX_ESCUCHAS) return;
      parar(); p.esc++; pintarOir(true);
      var est = q('.oir p'), pregunta = p.dir === 'arm' ? T('Suena un intervalo armónico (las dos notas a la vez). ¿Cuál es?', 'A harmonic interval is playing (both notes together). Which one is it?') : T('Suena un intervalo ' + DIR[p.dir] + '. ¿Cuál es?', 'An ' + DIR[p.dir] + ' interval is playing. Which one is it?').replace('An desc', 'A desc');
      est.textContent = pregunta;
      var g = genS;
      tocarEv(cfg.ins, evIntervalo(p.a, p.b, p.dir)).then(function (d) {
        if (g !== genS || p !== juego.p || p.resp) return;
        if (!d) { p.esc--; est.textContent = T('No se ha podido reproducir el sonido. Comprueba la conexión y vuelve a pulsar.', 'The sound could not be played. Check your connection and press again.'); pintarOir(false); return; }
        luego(function () { pintarOir(false); }, d);
      });
    }
    function hoja(clase, rot, iv, a, b, dir) {
      return '<div class="hoja ' + clase + '">' + (rot ? '<span>' + rot + '</span>' : '') + '<strong>' + nombreIv(iv, a, b) + '</strong><div class="pt"></div><span>' + nombre(a) + T('-', '–') + nombre(b) + ' · ' + mideIv(iv, a, b) + '</span><i style="height:8px"></i><button type="button" class="sec" data-toca="' + clase + '">' + T('▶ Escuchar', '▶ Listen') + '</button></div>';
    }
    function tocarHoja(cl) {
      var p = juego.p, b = cl === 'era' ? p.b : p.c, g = genS;
      return tocarEv(cfg.ins, evIntervalo(p.a, b, p.dir)).then(function (d) {
        if (g !== genS || !d) return 0;
        var h = q('.hoja.' + cl); if (h) { h.classList.add('on'); luego(function () { h.classList.remove('on'); }, d); }
        return d;
      });
    }
    function comparar() { parar(); tocarHoja('era').then(function (d) { if (d) luego(function () { tocarHoja('dijo'); }, d + 0.45); }); }
    function responder(id) {
      var J = juego, p = J.p; if (p.resp) return;
      parar(); p.resp = id;
      var ok = id === p.iv.id, r = J.porIv[p.iv.id] = J.porIv[p.iv.id] || [0, 0], dijo = POR_ID[id];
      r[1]++; if (ok) { r[0]++; J.ok++; }
      q('.pts').textContent = '✓ ' + J.ok; q('.cab i b').style.width = J.n / TOTAL * 100 + '%'; q('.oir').style.display = 'none';
      wrap.querySelectorAll('[data-r]').forEach(function (b) { b.disabled = true; b.className = b.dataset.r === p.iv.id ? 'ok' : b.dataset.r === id ? 'ko' : ''; });
      var txt, vuelven = [];
      if (ok) {
        Object.keys(conf).forEach(function (k) { if (k.indexOf(id + '>') === 0) { conf[k] -= 0.5; if (conf[k] <= 0) delete conf[k]; } });
        txt = T('<strong>✓ ¡Correcto!</strong> ', '<strong>✓ Correct!</strong> ') + ivDir(nombreIv(p.iv, p.a, p.b), p.dir) + '.';
      } else {
        var k = p.iv.id + '>' + id, kd; conf[k] = Math.min(6, (conf[k] || 0) + 1); kd = k + '>' + p.dir; J.pares[k] = (J.pares[k] || 0) + 1; J.fallos[kd] = (J.fallos[kd] || 0) + 1;
        p.c = otra(p.a, dijo, p.dir);
        // los dos que ha confundido vuelven a salir, con otra nota de salida
        if (J.pares[k] === 1) [[J.n + 1, p.iv.id], [J.n + 3, id]].forEach(function (x) {
          var h = x[0]; while (J.fijas[h]) h++;   // sin pisar el hueco de un fallo anterior
          if (h < TOTAL) { J.orden[h] = { iv: x[1], dir: p.dir }; J.fijas[h] = 1; vuelven.push(x[1]); }
        });
        var uno = vuelven[0] && POR_ID[vuelven[0]].t, vuelve = vuelven.length > 1 ? T(' Volverán a salir los dos.', ' Both will come up again.') : !uno ? '' : vuelven[0] === 'TT' ? T(' El tritono volverá a salir.', ' The tritone will come up again.') : T(' La ' + uno + ' volverá a salir.', ' The ' + min(uno) + ' will come up again.');
        var dif = Math.abs(p.iv.st - dijo.st), t = Math.floor(dif / 2), cuanto = dif === 1 ? 'un semitono' : (t === 1 ? 'un tono' : ['', '', 'dos', 'tres', 'cuatro', 'cinco'][t] + ' tonos') + (dif % 2 ? ' y un semitono' : '');
        txt = '<strong>✗ Era una ' + nombreIv(p.iv, p.a, p.b) + '.</strong> Mide ' + cuanto + (p.iv.st > dijo.st ? ' más' : ' menos') + ' que la ' + nombreIv(dijo, p.a, p.c) + '. Escucha los dos seguidos, desde la misma nota.' + vuelve;
        if (EN) txt = '<strong>✗ It was ' + (/^[AEIOU]/.test(nombreIv(p.iv, p.a, p.b)) ? 'an ' : 'a ') + min(nombreIv(p.iv, p.a, p.b)) + '.</strong> It is ' + dif + (dif === 1 ? ' half step ' : ' half steps ') + (p.iv.st > dijo.st ? 'larger' : 'smaller') + ' than the ' + min(nombreIv(dijo, p.a, p.c)) + '. Listen to both in a row, from the same note.' + vuelve;
        txt = txt.replace('Era una 4.ª aumentada (tritono)', 'Era un tritono (4.ª aumentada)').replace('Era una 5.ª disminuida (tritono)', 'Era un tritono (5.ª disminuida)');
      }
      salvar();
      var fd = p.dir !== 'arm' ? p.dir : FRAG[p.iv.id + '_asc'] || NOMB[p.iv.id + '_asc'] ? 'asc' : 'desc', fr = FRAG[p.iv.id + '_' + fd], nb = NOMB[p.iv.id + '_' + fd];
      q('.vivo').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'ko') + '">' + txt + '</div>';
      q('.sol').innerHTML = '<div class="pie"><button type="button" class="pri" data-sig>' + (J.n >= TOTAL ? T('Ver resultado →', 'See results →') : T('Siguiente →', 'Next →')) + '</button></div>' +
        '<div class="duo' + (ok ? '' : ' dos') + '">' + hoja('era', ok ? '' : T('Sonaba', 'You heard'), p.iv, p.a, p.b) + (ok ? '' : hoja('dijo', T('Has dicho', 'You answered'), dijo, p.a, p.c)) + '</div>' +
        '<div class="fila" style="margin-top:12px">' + (ok ? '' : '<button type="button" class="sec" data-comp>' + T('▶ Comparar los dos', '▶ Compare both') + '</button>') +
        (fr ? '<button type="button" class="sec" data-fr>' + T('▶ Para recordarlo: ', '▶ Memory tune: ') + F[fr[0]].t + '</button>' : '') + (nb && p.iv.id === 'TT' ? '<button type="button" class="sec" data-resol>' + T('▶ El tritono y, un semitono más arriba, la 5.ª justa', '▶ The tritone and, a half step higher, the perfect 5th') + '</button>' : '') + '</div>' +
        (nb ? '<p style="margin:12px 0 0"><strong>' + T('Para recordarlo', 'To help you remember it') + (p.dir === 'arm' ? T(' (una nota tras otra)', ' (one note after the other)') : '') + ':</strong> ' + nb + '.</p>' : '') + '<div class="fr"></div>';
      p.fr = fr; p.fd = fd;
      var clave = claveDe(ok ? [p.a, p.b] : [p.a, p.b, p.c]), hs = wrap.querySelectorAll('.pt');
      dibujar(hs[0], filaIv(p.a, p.b, p.dir, clave), nombre(p.a) + '-' + nombre(p.b) + T(' en el pentagrama', ' on the staff'));
      if (!ok) { dibujar(hs[1], filaIv(p.a, p.c, p.dir, clave), nombre(p.a) + '-' + nombre(p.c) + T(' en el pentagrama', ' on the staff')); comparar(); }
      q('.ops').classList.add('hecho');
      q('[data-sig]').focus({ preventScroll: true }); q('.pie').scrollIntoView({ block: 'nearest' });
    }
    /* tritono ascendente y un semitono más: Do-Fa♯-Sol */
    function resolucion() {
      var a = midi(juego.p.a); parar();
      tocarEv(cfg.ins, [{ midi: a, when: 0, dur: 0.7 }, { midi: a + 6, when: 0.7, dur: 0.7 }, { midi: a + 7, when: 1.4, dur: 1.15 }]);
    }
    function fragmento() {
      var p = juego.p, c = q('.fr');
      parar(); window.tmPiano.playEvents(evFrag(p.fr[0]));
      if (c.firstChild) return;
      c.innerHTML = '<div class="hoja"><span>' + (p.dir === 'arm' ? T('En rojo, las dos notas, una tras otra', 'In red, the two notes, one after the other') : T('En rojo, la ' + p.iv.t + ' ' + DIR[p.fd], 'In red, the ' + DIR[p.fd] + ' ' + min(p.iv.t))) + (p.fr[3] ? ' (' + p.fr[3] + ')' : '') + '</span><div class="pf"></div></div>';
      dibujar(c.querySelector('.pf'), filaFrag(p.fr), altFrag(p.fr, p.iv.id, p.fd), 0.9);
    }
    function resultado() {
      parar();
      var J = juego, fallos = Object.keys(J.fallos).sort(function (a, b) { return J.fallos[b] - J.fallos[a]; }), malos = {};
      fallos.forEach(function (k) { k.split('>').slice(0, 2).forEach(function (x) { malos[x] = 1; }); });
      J.malos = J.ids.filter(function (x) { return malos[x]; });
      wrap.innerHTML = '<div class="tm-card"><p class="nota" role="status"><b>' + J.ok + '/' + TOTAL + '</b>' + (fallos.length ? '' : J.menos ? T('¡Todos bien! Ya puedes volver a tus intervalos.', 'All correct! You can go back to your intervals now.') : T('¡Todos bien! Prueba a añadir intervalos o a oírlos de otra manera.', 'All correct! Try adding intervals or hearing them another way.')) + '</p>' +
        '<div class="fila fin">' + (fallos.length ? '<button type="button" class="pri" data-malos>' + T('Practicar solo mis fallos', 'Practice only my mistakes') + '</button>' : '') +
        (J.menos ? '<button type="button" class="' + (fallos.length ? 'sec' : 'pri') + '" data-mis>' + T('Volver a mis intervalos', 'Back to my intervals') + '</button>' : '') +
        '<button type="button" class="' + (fallos.length || J.menos ? 'sec' : 'pri') + '" data-rep>' + T('Otros 10', 'Another 10') + '</button><button type="button" class="sec" data-ini>' + T('Cambiar opciones', 'Change options') + '</button></div>' +
        (fallos.length ? '<p class="conf"><strong>' + T('Lo que has confundido', 'What you mixed up') + '.</strong> ' + T('Al comparar, suena primero el que era y después el que has dicho.', 'When you compare, the correct one plays first, then the one you answered.') + '</p><ul class="res">' + fallos.map(function (k) { var x = k.split('>'); return '<li><span>' + T('Era', 'Correct answer:') + ' <strong>' + ivDir(POR_ID[x[0]].t, x[2]).replace('Tritono armónica', 'Tritono armónico') + '</strong> ' + T('y has dicho', '· you answered:') + ' <strong>' + POR_ID[x[1]].t + '</strong>' + (J.fallos[k] > 1 ? ' (' + J.fallos[k] + T(' veces)', ' times)') : '') + '</span><button type="button" class="sec" data-par="' + k + '">' + T('▶ Comparar', '▶ Compare') + '</button></li>'; }).join('') + '</ul>' : '') +
        '<p><strong>' + T('Aciertos por intervalo:', 'Correct answers by interval:') + '</strong> ' + J.ids.filter(function (id) { return J.porIv[id]; }).map(function (id) { return POR_ID[id].t + ' ' + J.porIv[id][0] + '/' + J.porIv[id][1]; }).join(' · ') + '</p></div>';
      q('.fin .pri').focus({ preventScroll: true }); aLaVista();
    }
    function comparaPar(k) {
      parar();
      var x = k.split('>'), dir = x[2], sal = juego.sal[dir], a = sal[rnd(sal.length)];
      var e1 = evIntervalo(a, otra(a, POR_ID[x[0]], dir), dir), e2 = evIntervalo(a, otra(a, POR_ID[x[1]], dir), dir);
      tocarEv(cfg.ins, e1.concat(e2.map(function (e) { return { midi: e.midi, when: e.when + 2.6, dur: e.dur, vel: e.vel }; })));
    }

    wrap.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
      var d = b.dataset;
      if ('niv' in d) { cfg.ids = NIVELES[d.niv].ids.slice(); pintarCfg(); }
      else if (d.iv) { cfg.ids = alternar(cfg.ids, d.iv, IV.map(function (x) { return x.id; })); pintarCfg(); }
      else if (d.dir) { cfg.dirs = alternar(cfg.dirs, d.dir, Object.keys(DIR)); pintarCfg(); }
      else if ('go' in d) empezar(cfg.ids.slice());
      else if ('oir' in d) escuchar();
      else if (d.r) responder(d.r);
      else if (d.toca) { parar(); tocarHoja(d.toca); }
      else if ('comp' in d) comparar();
      else if ('fr' in d) fragmento();
      else if ('resol' in d) resolucion();
      else if ('sig' in d) siguiente();
      else if (d.par) comparaPar(d.par);
      else if ('malos' in d) empezar(juego.malos, true);
      else if ('mis' in d) empezar(cfg.ids.slice());
      else if ('rep' in d) empezar(juego.ids, juego.repaso);
      else if ('ini' in d) inicio(true);
    });
    wrap.addEventListener('change', function (ev) { if (ev.target.tagName === 'SELECT') { cfg.ins = ev.target.value; salvar(); } });
    inicio();
    return { estado: function () { return juego; } };
  }

  /* ---------- Lista de fragmentos (en el texto de la página) ---------- */
  function lista(contId) {
    var w = document.getElementById(contId); if (!w) return;
    css(); w.className = 'tm-ivf';
    var claves = []; IV.forEach(function (x) { ['asc', 'desc'].forEach(function (d) { if (FRAG[x.id + '_' + d]) claves.push([x.id, d]); }); });
    w.innerHTML = claves.map(function (k, i) { var fr = FRAG[k[0] + '_' + k[1]]; return '<div class="hoja"><strong>' + ivDir(POR_ID[k[0]].t, k[1]) + '</strong><span>' + F[fr[0]].t + (fr[3] ? ' (' + fr[3] + ')' : '') + '</span><div class="pf" data-i="' + i + '"></div><button type="button" class="sec" data-i="' + i + '" aria-label="' + T('Escuchar: ', 'Listen: ') + F[fr[0]].t.replace(/"/g, '') + '">' + T('▶ Escuchar', '▶ Listen') + '</button></div>'; }).join('');
    var ul = document.createElement('ul'); IV.forEach(function (x) { ['asc', 'desc'].forEach(function (d) { var n = NOMB[x.id + '_' + d]; if (n) ul.innerHTML += '<li><strong>' + ivDir(x.t, d) + ':</strong> ' + n + '.</li>'; }); });
    var p0 = document.createElement('p'); p0.textContent = T('Estas otras melodías solo las nombramos, sin partitura ni audio; si las conoces, también te sirven:', 'We only name these other tunes, with no score or audio. If you know them, they work too:');
    w.after(p0, ul);
    w.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b) return; var k = claves[b.dataset.i]; if (alSonarOtro) alSonarOtro(); callar(); window.tmPiano.playEvents(evFrag(FRAG[k[0] + '_' + k[1]][0])); });
    var pinta = function (el) { var k = claves[el.dataset.i], fr = FRAG[k[0] + '_' + k[1]]; dibujar(el, filaFrag(fr), altFrag(fr, k[0], k[1]), 0.85); };
    var els = w.querySelectorAll('.pf');
    if (!('IntersectionObserver' in window)) { els.forEach(pinta); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); pinta(e.target); } }); }, { rootMargin: '200px' });
    els.forEach(function (e) { io.observe(e); });
  }

  window.tmAudIntervalosEngine = motor;
  window.tmAudIntervalosLista = lista;
  window.tmAudIntervalos = { IV: IV, INS: INS, F: F, FRAG: FRAG, NOMB: NOMB, midi: midi, midiKey: midiKey, otra: otra, salidas: salidas, archivo: archivo, nombreIv: nombreIv, filaFrag: filaFrag, evFrag: evFrag, filaIv: filaIv };   // para las pruebas
})();
