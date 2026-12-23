/* Audio de piano reutilizable (muestras Salamander afinadas con Web Audio).
   API:  window.tmPiano.playScale(['Do','Re',...], {step,baseOct})
         window.tmPiano.playMidi(midi)
   Auto-cablea un botón ▶ en cada fila de las tablas con clase "tm-scales"
   (reproduce las notas de la última celda) y en elementos con [data-tm-scale]. */
(function () {
  'use strict';

  var AUDIO_BASE = '/assets/audio/piano/';
  // Por cada clase cromática: [muestra, desplazamiento de octava, semitonos a afinar]
  var SAMP = { 0: ['C', 0, 0], 1: ['C', 0, 1], 2: ['Ds', 0, -1], 3: ['Ds', 0, 0], 4: ['Ds', 0, 1], 5: ['Fs', 0, -1], 6: ['Fs', 0, 0], 7: ['Fs', 0, 1], 8: ['A', 0, -1], 9: ['A', 0, 0], 10: ['A', 0, 1], 11: ['C', 1, -1] };
  var BASE = { Do: 0, Re: 2, Mi: 4, Fa: 5, Sol: 7, La: 9, Si: 11 };
  /* Idioma: en <html lang="en"> se leen también letras (C D E F G A B), palabras «sharp/flat» e intervalos y escalas en inglés, y los textos
     visibles salen en inglés. Las páginas en castellano no cambian: todo lo inglés está detrás de EN. */
  var EN = document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };
  var EN_BASE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var EN_NOTE = /^([A-G])(♯♯|♭♭|##|bb|𝄪|𝄫|♯|♭|#|b)?(?![A-Za-z])/;                       // «C», «F♯», «Bb», «B♭♭»; no «Dorian» ni «Be»
  var ES_ENTERO = /^(Do|Re|Mi|Fa|Sol|La|Si)([♯♭#b]?)(?![A-Za-zá-úñ])/;                   // nombre español ENTERO (en inglés no valen prefijos: «Minor» no es Mi)
  var EN_ACC = { '♯': 1, '#': 1, '♯♯': 2, '##': 2, '𝄪': 2, '♭': -1, b: -1, '♭♭': -2, bb: -2, '𝄫': -2 };
  /* Expresión que en español es `es` y en inglés `es|en` (los textos ingleses solo se buscan en las páginas inglesas). */
  function rx(es, en) { return EN ? new RegExp(es.source + '|' + en.source) : es; }

  var actx = null, cache = {}, bus = null, gen = 0;
  function ctx() { if (!actx) { var AC = window.AudioContext || window.webkitAudioContext; if (AC) actx = new AC(); } return actx; }
  function loadBuf(file) {
    if (cache[file]) return cache[file];
    cache[file] = fetch(AUDIO_BASE + file + '.ogg')
      .then(function (r) { if (!r.ok) throw new Error(file); return r.arrayBuffer(); })
      .then(function (a) { return new Promise(function (res, rej) { ctx().decodeAudioData(a, res, rej); }); });
    cache[file].catch(function () { delete cache[file]; });   // si falla la red, el siguiente intento la vuelve a pedir
    return cache[file];
  }
  /* Todas las notas salen por un «bus» común: stopAll() lo apaga con un fundido corto y crea otro, así se puede cortar lo que suena
     (y lo que aún estaba cargando) sin tocar el resto del módulo. */
  function salida(c) { if (!bus) { bus = c.createGain(); bus.connect(c.destination); } return bus; }
  function stopAll() {
    gen++;
    var b = bus, c = actx; bus = null;
    if (!b || !c) return;
    try { var t = c.currentTime; b.gain.cancelScheduledValues(t); b.gain.setValueAtTime(b.gain.value, t); b.gain.linearRampToValueAtTime(0, t + 0.04); } catch (e) {}
    setTimeout(function () { try { b.disconnect(); } catch (e) {} }, 250);
  }
  function sampOf(m) { var s = ((m % 12) + 12) % 12, oct = Math.floor(m / 12) - 1, map = SAMP[s]; return { file: map[0] + (oct + map[1]), rate: Math.pow(2, map[2] / 12) }; }
  /* Envolvente: la nota sostiene hasta que entra la siguiente y luego hace un
     release corto que solapa con ella (ligado, sin silencios y sin que se amontonen). */
  function startAt(c, m, when, bmap, hold, isLast, vel) {
    var sp = sampOf(m), src = c.createBufferSource();
    src.buffer = bmap[sp.file]; src.playbackRate.value = sp.rate;
    var g = c.createGain();
    var peak = 0.85 * (vel == null ? 1 : vel), rel = isLast ? 0.6 : 0.07, end = when + (hold || 0.34);   // vel: volumen relativo (acentos)
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(peak, when + 0.012);   // ataque rápido
    g.gain.setValueAtTime(peak, end);                          // sostiene hasta el relevo
    g.gain.exponentialRampToValueAtTime(0.0008, end + rel);    // release breve que solapa la siguiente
    src.connect(g).connect(salida(c));
    src.start(when); src.stop(end + rel + 0.03);
  }

  function nameToPc(n) {
    var m;
    if (EN) {
      var t = (n || '').trim(), e = EN_NOTE.exec(t);
      if (e) return (((EN_BASE[e[1]] + (e[2] ? EN_ACC[e[2]] : 0)) % 12) + 12) % 12;
      m = ES_ENTERO.exec(t);
    } else m = /^(Do|Re|Mi|Fa|Sol|La|Si)([♯♭#b]?)/.exec((n || '').trim());
    if (!m) return null;
    var pc = BASE[m[1]];
    if (m[2] === '♯' || m[2] === '#') pc += 1;
    else if (m[2] === '♭' || m[2] === 'b') pc -= 1;
    return ((pc % 12) + 12) % 12;
  }
  function scaleToMidis(names, baseOct) {
    baseOct = baseOct || 4;
    var out = [], prev = -1;
    names.forEach(function (nm) {
      var pc = nameToPc(nm); if (pc == null) return;
      var midi = (baseOct + 1) * 12 + pc;
      while (midi <= prev) midi += 12;
      out.push(midi); prev = midi;
    });
    if (out.length) out.push(out[0] + 12);   // octava de la tónica al final
    return out;
  }
  /* Como scaleToMidis pero SIN añadir la octava: reproduce exactamente las notas dadas, ascendentes. */
  function seqMidis(names, baseOct) {
    baseOct = (baseOct == null) ? 4 : baseOct;
    var out = [], prev = -1;
    names.forEach(function (nm) {
      var pc = nameToPc(nm); if (pc == null) return;
      var midi = (baseOct + 1) * 12 + pc;
      while (midi <= prev) midi += 12;
      out.push(midi); prev = midi;
    });
    return out;
  }

  function playMidi(m) {
    var c = ctx(); if (!c) return;
    if (c.state === 'suspended') c.resume();
    var sp = sampOf(m);
    loadBuf(sp.file).then(function (buf) { var b = {}; b[sp.file] = buf; startAt(c, m, c.currentTime + 0.02, b, 0.9, true); }).catch(function () {});
  }

  /* Reproduce una secuencia de notas MIDI ya calculada (permite escalas que bajan, p. ej. la menor melódica). */
  function playMidis(midis, opts) {
    opts = opts || {};
    var step = opts.step || 0.34;
    var c = ctx(); if (!c) return Promise.resolve();
    if (c.state === 'suspended') c.resume();
    if (!midis || !midis.length) return Promise.resolve();
    var files = {}; midis.forEach(function (m) { files[sampOf(m).file] = 1; });
    return Promise.all(Object.keys(files).map(function (f) { return loadBuf(f).then(function (buf) { return [f, buf]; }); }))
      .then(function (arr) {
        var bmap = {}; arr.forEach(function (o) { bmap[o[0]] = o[1]; });
        var t0 = c.currentTime + 0.06, last = midis.length - 1;
        if (opts.chord) {   // todas a la vez (intervalo/acorde armónico)
          midis.forEach(function (m) { startAt(c, m, t0, bmap, 1.3, true); });
          return 1.6;
        }
        midis.forEach(function (m, i) { startAt(c, m, t0 + i * step, bmap, step, i === last); });
        return midis.length * step;
      }).catch(function () {});
  }

  function playScale(names, opts) {
    opts = opts || {};
    return playMidis(scaleToMidis(names, opts.baseOct), opts);
  }

  /* Reproduce una secuencia de acordes (cada uno = lista de MIDIs sonando a la vez). Para cadencias. */
  function playChords(chordList, opts) {
    opts = opts || {};
    var step = opts.chordStep || 1.0;
    var c = ctx(); if (!c) return Promise.resolve();
    if (c.state === 'suspended') c.resume();
    if (!chordList || !chordList.length) return Promise.resolve();
    var all = {}; chordList.forEach(function (ch) { ch.forEach(function (m) { all[sampOf(m).file] = 1; }); });
    return Promise.all(Object.keys(all).map(function (f) { return loadBuf(f).then(function (buf) { return [f, buf]; }); }))
      .then(function (arr) {
        var bmap = {}; arr.forEach(function (o) { bmap[o[0]] = o[1]; });
        var t0 = c.currentTime + 0.06, last = chordList.length - 1;
        chordList.forEach(function (ch, ci) { var when = t0 + ci * step; ch.forEach(function (m) { startAt(c, m, when, bmap, ci === last ? 1.3 : step, true); }); });
        return chordList.length * step + 0.5;
      }).catch(function () {});
  }

  /* MIDI a partir de una clave estilo VexFlow ("c/4", "f#/4", "eb/5", "c##/4"). */
  function midiFromKey(p) {
    var m = /^([a-gA-G])(##|bb|#|b)?\/(-?\d+)$/.exec((p || '').trim());
    if (!m) return null;
    var L = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }[m[1].toLowerCase()];
    if (L == null) return null;
    var acc = m[2] || '';
    if (acc === '#') L += 1; else if (acc === 'b') L -= 1;
    else if (acc === '##') L += 2; else if (acc === 'bb') L -= 2;
    return (parseInt(m[3], 10) + 1) * 12 + L;
  }
  /* Las que acaban en «t» son de TRESILLO (3 en el tiempo de 2): negra 2/3, corchea 1/3, semicorchea 1/6. */
  var DURBEATS = { w: 4, h: 2, q: 1, '8': 0.5, '16': 0.25, '32': 0.125, qt: 2 / 3, '8t': 1 / 3, '16t': 1 / 6 };
  /* Reproduce una melodía con ritmo real. tokens: lista de "clave:duración" (p. ej. "g/4:8",
     "c/4:q.", barra "|" se ignora, "r:q" = silencio). bpm = pulsos de negra por minuto. */
  function playMelody(tokens, bpm) {
    var c = ctx(); if (!c) return Promise.resolve();
    if (c.state === 'suspended') c.resume();
    var spb = 60 / (bpm || 96), ev = [], t = 0;
    tokens.forEach(function (tok) {
      if (!tok || tok === '|') return;
      var parts = tok.split(':'), dp = parts[1] || 'q', dots = 0;
      var dd = dp.replace(/\./g, function () { dots++; return ''; });
      var beats = DURBEATS[dd]; if (beats == null) beats = 1;
      var durSecs = beats * (2 - Math.pow(2, -dots)) * spb;   // puntillo(s)
      var midi = parts[0] === 'r' ? null : midiFromKey(parts[0]);
      if (midi != null) ev.push({ midi: midi, when: t, dur: durSecs });
      t += durSecs;
    });
    if (!ev.length) return Promise.resolve();
    var files = {}; ev.forEach(function (e) { files[sampOf(e.midi).file] = 1; });
    var g0 = gen;   // si se llama a stopAll() mientras cargan las muestras, esta melodía ya no arranca
    return Promise.all(Object.keys(files).map(function (f) { return loadBuf(f).then(function (b) { return [f, b]; }); }))
      .then(function (arr) {
        var bmap = {}; arr.forEach(function (o) { bmap[o[0]] = o[1]; });
        if (g0 !== gen) return 0;
        var t0 = c.currentTime + 0.06, last = ev.length - 1;
        ev.forEach(function (e, i) { startAt(c, e.midi, t0 + e.when, bmap, e.dur, i === last); });
        return t + 0.6;
      }).catch(function () {});
  }

  /* El clic del metrónomo (el sonido «clásico» de /herramientas/metronomo/, sintetizado igual): un golpe de ruido muy corto y un
     tono que cae; más agudo en el tiempo fuerte (acento). */
  var ruido = null;
  function clickAt(c, when, acento, vel) {
    if (!ruido) { ruido = c.createBuffer(1, Math.round(c.sampleRate * 0.01), c.sampleRate); var d = ruido.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    var v = vel == null ? 1 : vel, f = acento ? 3000 : 2200, s = acento ? 0.042 : 0.028;
    var n = c.createBufferSource(); n.buffer = ruido;
    var hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.setValueAtTime(4000, when);
    var gn = c.createGain(); gn.gain.setValueAtTime(0.9 * v, when); gn.gain.exponentialRampToValueAtTime(0.001, when + 0.004);
    n.connect(hp).connect(gn).connect(salida(c)); n.start(when); n.stop(when + 0.006);
    var o = c.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(f, when); o.frequency.exponentialRampToValueAtTime(0.45 * f, when + s);
    var go = c.createGain(); go.gain.setValueAtTime(1.1 * v, when); go.gain.exponentialRampToValueAtTime(0.001, when + s);
    o.connect(go).connect(salida(c)); o.start(when); o.stop(when + s + 0.01);
  }
  /* Reproduce notas con su momento y su duración exactos: ev = [{midi, when, dur, vel?}] (segundos desde ahora; vel = volumen relativo, 1 por defecto). Cada nota sostiene su duración
     (la última, con su cola), lo que permite acordes que se mantienen sonando mientras entran otras notas (arpegiados) o notas repetidas.
     Un evento { click: true, acento?, when, vel? } es un clic de metrónomo (el compás de entrada de los dictados rítmicos). */
  function playEvents(ev) {
    var c = ctx(); if (!c) return Promise.resolve(0);
    if (c.state === 'suspended') c.resume();
    if (!ev || !ev.length) return Promise.resolve(0);
    var files = {}, fin = 0, notas = ev.filter(function (e) { return !e.click; });
    notas.forEach(function (e) { files[sampOf(e.midi).file] = 1; fin = Math.max(fin, e.when + e.dur); });
    var g0 = gen;   // si se llama a stopAll() mientras cargan las muestras, no arranca
    return Promise.all(Object.keys(files).map(function (f) { return loadBuf(f).then(function (b) { return [f, b]; }); }))
      .then(function (arr) {
        if (g0 !== gen) return 0;
        var bmap = {}; arr.forEach(function (o) { bmap[o[0]] = o[1]; });
        var t0 = c.currentTime + 0.06;
        ev.forEach(function (e) {
          if (e.click) clickAt(c, t0 + e.when, e.acento, e.vel);
          else startAt(c, e.midi, t0 + e.when, bmap, e.dur, e.when + e.dur >= fin - 1e-9, e.vel);
        });
        return fin + 0.6;
      }).catch(function () { return 0; });
  }

  /* Extrae los nombres de nota de un texto libre, con alteraciones por símbolo o palabra
     ("Fa sostenido" -> Fa♯, "Re bemol" -> Re♭). No confunde notas dentro de otras palabras. */
  function extractNotes(str) {
    if (EN) return extractNotesEN(str);
    var re = /(Do|Re|Mi|Fa|Sol|La|Si)(?![a-záéíóúñ])(\s+doble\s+sostenido|\s+doble\s+bemol|\s+sostenido|\s+bemol|[♯♭#b])?/g;
    var m, out = [];
    while ((m = re.exec(str || ''))) {
      var n = m[1], a = (m[2] || '').trim();
      if (/sostenido/.test(a)) n += /doble/.test(a) ? '♯♯' : '♯';
      else if (/bemol/.test(a)) n += /doble/.test(a) ? '♭♭' : '♭';
      else if (a === '#' || a === '♯') n += '♯';
      else if (a === 'b' || a === '♭') n += '♭';
      out.push(n);
    }
    return out;
  }
  /* Versión inglesa: letras mayúsculas sueltas con «♯ ♭ # b» o «sharp / flat / double sharp / double flat». Una «A» sola seguida de
     una palabra en minúscula es el artículo ("A major third…") y no cuenta; «A4» es el intervalo (cuarta aumentada), no la nota. */
  function extractNotesEN(str) {
    var re = /(^|[^A-Za-z0-9])([A-G])(\s+double\s+sharp|\s+double\s+flat|\s+sharp|\s+flat|♯♯|♭♭|##|bb|𝄪|𝄫|♯|♭|#|b(?![A-Za-z]))?(?![A-Za-z])/g;
    var s = str || '', m, out = [];
    while ((m = re.exec(s))) {
      var L = m[2], a = (m[3] || '').trim();
      if (L === 'A') {
        var rest = s.slice(m.index + m[0].length), prev = s.slice(0, m.index + m[1].length).replace(/\s+$/, ''), sig = /^\s+([a-z]+)/.exec(rest);
        // artículo: abre la frase y le sigue una palabra en minúscula que no sea «to / and / on…» («from C to A on the staff» sí es la nota)
        if (!a && sig && (!prev || /[.!?:;("“]$/.test(prev)) && !/^(to|and|or|on|in|at|up|down)$/.test(sig[1])) continue;
        if (/^\d/.test(rest)) continue;
      }
      if (/sharp/.test(a)) L += /double/.test(a) ? '♯♯' : '♯';
      else if (/flat/.test(a)) L += /double/.test(a) ? '♭♭' : '♭';
      else if (a) L += a;
      out.push(L);
    }
    return out;
  }
  /* Intervalo en inglés, calidad primero: "Major 3rd", "minor 3rd", "Perfect 5th", "Augmented 4th", "Diminished 5th", "Perfect unison",
     "Perfect octave"; también "3rd Major" y las abreviaturas M3 m3 P5 A4 d5. Devuelve los semitonos o null. */
  var ORD = /(\d+)(?:st|nd|rd|th)|(unison)|(octave)/.source, CAL = /(major|minor|perfect|augmented|diminished)/.source;
  function intervalSemitonesEN(text) {
    var s = text || '', hits = [], mm;
    var q1 = new RegExp('\\b' + CAL + '\\s+(?:' + ORD + ')', 'gi');
    var q2 = new RegExp('(?:' + ORD + ')\\s+' + CAL + '\\b', 'gi');
    var q3 = /(?:^|[^A-Za-z0-9])([MmPAd])(\d{1,2})(?![0-9A-Za-z])/g;
    var Q = { M: 'major', m: 'minor', P: 'perfect', A: 'augmented', d: 'diminished' };
    function num(a, uni, oct) { return a ? parseInt(a, 10) : uni ? 1 : oct ? 8 : null; }
    while ((mm = q1.exec(s))) hits.push({ i: mm.index, q: mm[1].toLowerCase(), n: num(mm[2], mm[3], mm[4]) });
    while ((mm = q2.exec(s))) hits.push({ i: mm.index, q: mm[4].toLowerCase(), n: num(mm[1], mm[2], mm[3]) });
    while ((mm = q3.exec(s))) hits.push({ i: mm.index, q: Q[mm[1]], n: parseInt(mm[2], 10) });
    if (!hits.length) return null;
    hits.sort(function (a, b) { return a.i - b.i; });
    var h = /reduc|result/i.test(s) ? hits[hits.length - 1] : hits[0], num2 = h.n, octaves = 0;   // en una reducción, el resultado es el último
    if (!num2) return null;
    while (num2 > 8) { num2 -= 7; octaves++; }
    var base = [null, 0, 2, 4, 5, 7, 9, 11, 12][num2];
    if (base == null) return null;
    var perfectable = (num2 === 1 || num2 === 4 || num2 === 5 || num2 === 8);
    if (h.q === 'augmented') base += 1;
    else if (h.q === 'diminished') base += perfectable ? -1 : -2;
    else if (h.q === 'minor') base += perfectable ? 0 : -1;
    return base + octaves * 12;
  }
  /* Semitonos de un intervalo a partir de su nombre ("2ª Aumentada", "5ª Justa", "3ª menor"). */
  function intervalSemitones(text) {
    if (EN) return intervalSemitonesEN(text);
    var s = (text || '').toLowerCase(), num = null;
    // Debe nombrar una calidad: descarta movimientos como "subir una 15ª" o "una octava".
    if (!/aumentad|mayor|menor|just|disminuid/.test(s)) return null;
    // Solo cifra ordinal ("2ª", "8ª", "12ª"): evita falsos positivos con "una octava" (movimiento), etc.
    var nums = [], re = /(\d+)\s*ª/g, mm;
    while ((mm = re.exec(s))) nums.push(parseInt(mm[1], 10));
    if (!nums.length) return null;
    num = /reduc|resultado/.test(s) ? nums[nums.length - 1] : nums[0];   // en una reducción, el resultado es el último
    var octaves = 0;
    while (num > 8) { num -= 7; octaves++; }   // reduce el compuesto a intervalo simple + octavas
    var base = [null, 0, 2, 4, 5, 7, 9, 11, 12][num];
    if (base == null) return null;
    var perfectable = (num === 1 || num === 4 || num === 5 || num === 8);
    if (/aumentad/.test(s)) base += 1;
    else if (/disminuid/.test(s)) base += perfectable ? -1 : -2;
    else if (/men/.test(s)) base += perfectable ? 0 : -1;
    return base + octaves * 12;   // mayor / justa por defecto
  }
  /* MIDIs colocando cada nota en la octava más cercana según la dirección (+1 asc, -1 desc, 0 al unísono). */
  function dirMidis(names, baseOct, dir) {
    baseOct = (baseOct == null) ? 4 : baseOct;
    var out = [], prev = null;
    names.forEach(function (nm) {
      var pc = nameToPc(nm); if (pc == null) return;
      var midi = (baseOct + 1) * 12 + pc;
      if (prev != null) {
        if (dir > 0) { while (midi <= prev) midi += 12; }
        else if (dir < 0) { while (midi >= prev) midi -= 12; }
      }
      out.push(midi); prev = midi;
    });
    return out;
  }

  var CSS = '.tm-play-scale{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;border:none;background:#8b6914;color:#fff;font-size:.72rem;cursor:pointer;margin-left:8px;vertical-align:middle;line-height:1;flex:0 0 auto;}.tm-play-scale:hover{background:#6b5010;}.tm-play-scale.tm-playing{background:#1c7e46;}.tm-play-scale.tm-loading{background:#b08a2e;cursor:progress;}'
    + 'figure.tm-has-play{position:relative;padding-left:44px;}figure.tm-has-play img{max-width:100%;}.tm-play-scale--fig{position:absolute;left:4px;top:50%;transform:translateY(-50%);margin:0;width:34px;height:34px;font-size:.8rem;box-shadow:0 1px 4px rgba(0,0,0,.3);z-index:2;}';
  function injectCSS() { if (document.getElementById('tm-piano-css')) return; var s = document.createElement('style'); s.id = 'tm-piano-css'; s.textContent = CSS; document.head.appendChild(s); }

  function makeBtnFromPlay(starter, label, extraClass) {
    var btn = document.createElement('button');
    btn.className = 'tm-play-scale' + (extraClass ? ' ' + extraClass : ''); btn.type = 'button';
    btn.setAttribute('aria-label', label || T('Escuchar', 'Listen')); btn.textContent = '▶';
    btn.addEventListener('click', function () {
      if (btn.classList.contains('tm-loading') || btn.classList.contains('tm-playing')) return;   // ignora reclics mientras carga/suena
      btn.classList.add('tm-loading'); btn.textContent = '⏳';   // feedback durante la 1ª descarga del sample
      Promise.resolve(starter()).then(function (dur) {
        btn.classList.remove('tm-loading'); btn.classList.add('tm-playing'); btn.textContent = '▶';
        setTimeout(function () { btn.classList.remove('tm-playing'); }, ((dur || 1) * 1000) + 200);
      }, function () { btn.classList.remove('tm-loading'); btn.textContent = '▶'; });
    });
    return btn;
  }
  function makeBtn(names, label, extraClass) { return makeBtnFromPlay(function () { return playScale(names); }, label, extraClass); }
  function makeBtnMidis(midis, label, extraClass) { return makeBtnFromPlay(function () { return playMidis(midis); }, label, extraClass); }

  /* Notas (MIDI) de una escala a partir de su nombre completo: "Do Mayor Mixolidia", "La menor melódica"…
     Solo se usa en las páginas de comparar (acotado con [data-scale-compare]). */
  function comparativeMidis(alt) {
    if (EN) return comparativeMidisEN(alt);
    var root = normRoot(alt), pc = root == null ? null : nameToPc(root);
    if (pc == null) return null;
    var s = alt.toLowerCase(), iv = null, seq = null;
    if (/menor/.test(s)) {
      if (/mel[oó]dica/.test(s)) seq = [0, 2, 3, 5, 7, 9, 11, 12, 10, 8, 7, 5, 3, 2, 0]; // asc + desc (15 notas)
      else if (/arm[oó]nica/.test(s)) iv = [0, 2, 3, 5, 7, 8, 11];
      else if (/d[oó]rica/.test(s)) iv = [0, 2, 3, 5, 7, 9, 10];
      else if (/natural/.test(s)) iv = [0, 2, 3, 5, 7, 8, 10];
    } else if (/mayor/.test(s)) {
      if (/mixolidia/.test(s)) iv = [0, 2, 4, 5, 7, 9, 10];
      else if (/mixta principal/.test(s)) iv = [0, 2, 4, 5, 7, 8, 11];
      else if (/mixta secundaria/.test(s)) iv = [0, 2, 4, 5, 7, 8, 10];
      else if (/natural/.test(s)) iv = [0, 2, 4, 5, 7, 9, 11];
    }
    if (!iv && !seq) return null;
    var base = 60 + pc;                          // tónica en la 4ª octava
    if (seq) return seq.map(function (o) { return base + o; });
    var midis = iv.map(function (o) { return base + o; }); midis.push(base + 12); // añade la octava
    return midis;
  }

  /* racha inicial de tokens que son notas válidas */
  function leadingNotes(str) {
    if (EN) str = (str || '').replace(/\b([A-G])\s+double\s+sharp\b/g, '$1♯♯').replace(/\b([A-G])\s+double\s+flat\b/g, '$1♭♭').replace(/\b([A-G])\s+sharp\b/g, '$1♯').replace(/\b([A-G])\s+flat\b/g, '$1♭');   // "F sharp" -> F♯
    var raw = (str || '').trim().split(/[\s,·]+/);
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      var t = raw[i].replace(/[().;]+$/, '').replace(/^[(]+/, '');
      if (nameToPc(t) != null) out.push(t); else break;
    }
    return out;
  }

  /* Tónica (con su escritura: Fa♯ y Sol♭ son distintas) a partir de un texto libre,
     ya sea con símbolos ("Fa♯ menor") o con palabras ("Escala de Fa sostenido menor"). */
  function normRoot(str) {
    if (!str) return null;
    if (EN) return normRootEN(str);
    var s = String(str)
      .replace(/(Do|Re|Mi|Fa|Sol|La|Si)\s+sostenido/gi, '$1♯')
      .replace(/(Do|Re|Mi|Fa|Sol|La|Si)\s+bemol/gi, '$1♭')
      .replace(/(Do|Re|Mi|Fa|Sol|La|Si)#/g, '$1♯')
      .replace(/(Do|Re|Mi|Fa|Sol|La|Si)b/g, '$1♭');
    var m = /(Do|Re|Mi|Fa|Sol|La|Si)([♯♭]?)/.exec(s);
    return m ? m[1] + m[2] : null;
  }

  /* Tónica en inglés: «C♯ minor», «F sharp minor», «Bb major»… Una «A» sola es la nota si la sigue un nombre de escala o de modo
     ("A major", "A harmonic minor", "A blues") y es el artículo si no ("A staff showing C major"). */
  var ESCALA_EN = /^\s+(?:major|minor|natural|harmonic|melodic|dorian|phrygian|lydian|mixolydian|locrian|ionian|aeolian|pentatonic|whole|chromatic|blues|mixed|scale)\b/i;
  function normRootEN(str) {
    var re = /(^|[^A-Za-z0-9])([A-G])(\s+sharp|\s+flat|♯|♭|#|b(?![A-Za-z]))?(?![A-Za-z])/g, s = String(str), m;
    while ((m = re.exec(s))) {
      var rest = s.slice(m.index + m[0].length);
      if (m[2] === 'A' && !m[3] && !ESCALA_EN.test(rest)) continue;
      if (/^\d/.test(rest)) continue;
      var a = (m[3] || '').trim();
      return m[2] + (/sharp|♯|#/.test(a) ? '♯' : /flat|♭|b/.test(a) ? '♭' : '');
    }
    return null;
  }
  /* Notas (MIDI) de una escala a partir de su nombre en inglés: "C major", "A natural minor", "A harmonic minor", "A melodic minor",
     "D Dorian", "G Mixolydian", "C pentatonic", "C whole-tone", "C chromatic", "A blues"… */
  function comparativeMidisEN(alt) {
    var root = normRootEN(alt), pc = root == null ? null : nameToPc(root);
    if (pc == null) return null;
    var s = alt.toLowerCase(), iv = null, seq = null;
    if (/melodic minor/.test(s)) seq = [0, 2, 3, 5, 7, 9, 11, 12, 10, 8, 7, 5, 3, 2, 0];
    else if (/harmonic minor/.test(s)) iv = [0, 2, 3, 5, 7, 8, 11];
    else if (/harmonic major|mixed.*(?:main|principal|primary)/.test(s)) iv = [0, 2, 4, 5, 7, 8, 11];
    else if (/melodic major|mixed.*secondary|mixolydian\s*(?:♭|b)6/.test(s)) iv = [0, 2, 4, 5, 7, 8, 10];
    else if (/mixolydian/.test(s)) iv = [0, 2, 4, 5, 7, 9, 10];
    else if (/dorian/.test(s)) iv = [0, 2, 3, 5, 7, 9, 10];
    else if (/phrygian/.test(s)) iv = [0, 1, 3, 5, 7, 8, 10];
    else if (/lydian/.test(s)) iv = [0, 2, 4, 6, 7, 9, 11];
    else if (/locrian/.test(s)) iv = [0, 1, 3, 5, 6, 8, 10];
    else if (/aeolian|natural minor/.test(s)) iv = [0, 2, 3, 5, 7, 8, 10];
    else if (/pentatonic/.test(s)) iv = /minor/.test(s) ? [0, 3, 5, 7, 10] : [0, 2, 4, 7, 9];
    else if (/whole[- ]?tone/.test(s)) iv = [0, 2, 4, 6, 8, 10];
    else if (/chromatic/.test(s)) iv = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    else if (/blues/.test(s)) iv = [0, 3, 5, 6, 7, 10];
    else if (/ionian|major/.test(s) && !/minor/.test(s)) iv = [0, 2, 4, 5, 7, 9, 11];
    if (!iv && !seq) return null;
    var base = 60 + pc;
    if (seq) return seq.map(function (o) { return base + o; });
    var midis = iv.map(function (o) { return base + o; }); midis.push(base + 12);
    return midis;
  }

  /* Rejillas de pentagramas por tónica: el contenedor lleva data-scale-grid="<tipo>"
     y cada <figure> tiene un figcaption con solo la tónica. Se calculan las notas desde ella
     (el sonido solo depende de la altura, así que la escritura del nombre es indiferente). */
  var GRIDS = {
    cromatica: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    'tonos-enteros': [0, 2, 4, 6, 8, 10],
    blues: [0, 3, 5, 6, 7, 10]
  };
  var PCNAME = EN ? ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'] : ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
  var CLEF_OCT = { sol2: 4, sol: 4, do1: 4, do2: 4, do3: 4, do4: 3, fa3: 3, fa4: 3 };
  function notesFromRoot(rootPc, intervals) { return intervals.map(function (iv) { return PCNAME[(rootPc + iv) % 12]; }); }

  function wire() {
    injectCSS();
    /* Tablas marcadas con .tm-scales: ▶ por fila. data-notes-col fija la columna (0-based); por defecto la última.
       Las tablas con data-figures NO llevan botón: solo aportan las notas a los pentagramas (ver abajo). */
    document.querySelectorAll('table.tm-scales:not([data-figures])').forEach(function (tbl) {
      var colAttr = tbl.getAttribute('data-notes-col');
      var colsAttr = tbl.getAttribute('data-notes-cols');   // rango "1-7": una nota por columna
      var range = null;
      if (colsAttr) { var mm = colsAttr.split('-'); range = [parseInt(mm[0], 10), parseInt(mm[1], 10)]; }
      tbl.querySelectorAll('tbody tr').forEach(function (tr) {
        if (tr.querySelector('.tm-play-scale')) return;
        var cells = tr.querySelectorAll('td');
        if (!cells.length) return;
        var names, target;
        if (range) {
          names = [];
          for (var ci = range[0]; ci <= range[1] && ci < cells.length; ci++) {
            var tk = leadingNotes(cells[ci].textContent);
            if (tk.length) names.push(tk[0]);
          }
          target = cells[Math.min(range[1], cells.length - 1)];
        } else {
          target = (colAttr != null) ? cells[parseInt(colAttr, 10)] : cells[cells.length - 1];
          if (!target) return;
          names = leadingNotes(target.textContent);
        }
        if (names.length < 2) return;
        target.appendChild(document.createTextNode(' '));
        target.appendChild(makeBtn(names, T('Escuchar la escala', 'Listen to the scale')));
      });
    });
    /* Elementos con data-tm-scale="Do Re Mi…" */
    document.querySelectorAll('[data-tm-scale]').forEach(function (el) {
      if (el.querySelector && el.querySelector('.tm-play-scale')) return;
      var names = leadingNotes(el.getAttribute('data-tm-scale'));
      if (names.length < 2) return;
      el.appendChild(makeBtn(names, T('Escuchar la escala', 'Listen to the scale')));
    });
    /* Pentagramas emparejados con una tabla .tm-scales[data-figures]:
       se construye un mapa tónica->notas desde la tabla y se cablea un ▶ sobre cada <figure>
       cuyo alt de imagen empiece por esa tónica (incluye las versiones "con armadura"). */
    document.querySelectorAll('table.tm-scales[data-figures]').forEach(function (tbl) {
      var colsAttr = tbl.getAttribute('data-notes-cols');
      var range = null;
      if (colsAttr) { var mm = colsAttr.split('-'); range = [parseInt(mm[0], 10), parseInt(mm[1], 10)]; }
      var map = {};
      tbl.querySelectorAll('tbody tr').forEach(function (tr) {
        var cells = tr.querySelectorAll('td');
        if (!cells.length) return;
        var root = normRoot(cells[0].textContent);
        if (!root) return;
        var names = [];
        if (range) {
          for (var ci = range[0]; ci <= range[1] && ci < cells.length; ci++) {
            var tk = leadingNotes(cells[ci].textContent);
            if (tk.length) names.push(tk[0]);
          }
        } else {
          names = leadingNotes(cells[cells.length - 1].textContent);
        }
        if (names.length >= 2 && !map[root]) map[root] = names;
      });
      var matchWord = (tbl.getAttribute('data-fig-match') || '').toLowerCase();
      document.querySelectorAll('figure').forEach(function (fig) {
        if (fig.querySelector('.tm-play-scale')) return;
        var img = fig.querySelector('img');
        if (!img) return;
        var alt = img.getAttribute('alt') || '';
        if (matchWord && alt.toLowerCase().indexOf(matchWord) < 0) return;   // solo figuras del tipo indicado
        var root = normRoot(alt);
        if (!root || !map[root]) return;
        fig.classList.add('tm-has-play');
        fig.appendChild(makeBtn(map[root], T('Escuchar la escala', 'Listen to the scale'), 'tm-play-scale--fig'));
      });
    });
    /* Acordes/cadencias con notas explícitas: data-tm-chord-notes="Sol Si Re Fa | Do Mi Sol".
       Un solo grupo = acorde (a la vez); varios grupos separados por '|' = secuencia (cadencia). */
    document.querySelectorAll('[data-tm-chord-notes]').forEach(function (el) {
      if (el.querySelector && el.querySelector('.tm-play-scale')) return;
      var chords = (el.getAttribute('data-tm-chord-notes') || '').split('|')
        .map(function (part) { return dirMidis(extractNotes(part), 4, 1); })
        .filter(function (ch) { return ch.length; });
      if (!chords.length) return;
      var isFig = el.tagName === 'FIGURE', single = chords.length === 1;
      if (isFig) el.classList.add('tm-has-play');
      el.appendChild(makeBtnFromPlay(function () {
        return single ? playMidis(chords[0], { chord: true }) : playChords(chords);
      }, single ? T('Escuchar el acorde', 'Listen to the chord') : T('Escuchar la cadencia', 'Listen to the cadence'), isFig ? 'tm-play-scale--fig' : ''));
    });
    /* Páginas de acordes ([data-tm-chords]): ▶ en cada pentagrama cuyo alt liste las notas tras los ':'
       ("…: Do, Mi y Sol", "…: Do Mi Sol Si bemol"). Suenan a la vez (acorde), apiladas de grave a agudo. */
    document.querySelectorAll('[data-tm-chords] img').forEach(function (img) {
      var alt = img.getAttribute('alt') || '';
      var ci = alt.lastIndexOf(':');
      if (ci < 0) return;
      var names = extractNotes(alt.slice(ci + 1));
      if (names.length < 2) return;
      var host = (img.closest && (img.closest('figure') || img.closest('td'))) || img.parentElement;
      if (!host || host.querySelector('.tm-play-scale')) return;
      var midis = dirMidis(names, 4, 1);
      if (!midis.length) return;
      var isFig = host.tagName === 'FIGURE';
      if (isFig) host.classList.add('tm-has-play');
      host.appendChild(makeBtnFromPlay(function () { return playMidis(midis, { chord: true }); }, T('Escuchar el acorde', 'Listen to the chord'), isFig ? 'tm-play-scale--fig' : ''));
    });
    /* Páginas de intervalos ([data-tm-intervals]): ▶ en cada pentagrama de intervalo, sea <figure> o
       celda de tabla. Lee las notas y el tipo del alt; armónico (a la vez) si dice "armónico/simultáneo",
       descendente o unísono según el texto; melódico ascendente por defecto. Ignora el teclado. */
    document.querySelectorAll('[data-tm-intervals] img').forEach(function (img) {
      var alt = img.getAttribute('alt') || '', s = alt.toLowerCase();
      if (img.closest && img.closest('[data-tm-noplay]')) return;   // exclusión explícita (tablas resumen, pósters…)
      if (rx(/teclado/, /keyboard/).test(s) || rx(/melod[ií]a/, /melody/).test(s)) return;   // teclado no es pentagrama; melodías = contorno desconocido
      var host = (img.closest && (img.closest('figure') || img.closest('td'))) || img.parentElement;
      if (!host || host.querySelector('.tm-play-scale')) return;
      var unison = rx(/un[ií]sono/, /unison/).test(s), enh = rx(/enarm[oó]nic/, /enharmonic/).test(s);
      var names = extractNotes(alt), midis, chord;
      if (names.length >= 2 || ((unison || enh) && (!EN || names.length))) {           // el alt nombra las notas (en inglés, «Perfect unison» sin notas va por el nombre del intervalo)
        chord = !enh && rx(/\barm[oó]nic|simult/, /\bharmonic|simultaneous/).test(s);   // "enarmónicas" NO es acorde
        var dir = (unison || enh) ? 0 : (/descend/.test(s) ? -1 : 1);   // unísono y enarmónicos suenan a la misma altura
        midis = dirMidis(names, 4, dir);
        if (rx(/compuest|novena|d[eé]cima|oncena|docena|trecena|una octava m[aá]s/, /compound|ninth|tenth|eleventh|twelfth|thirteenth|an octave (?:higher|more)/).test(s) && midis.length >= 2) {
          midis[midis.length - 1] += 12;   // intervalos compuestos: la última nota una octava más
        }
      } else {                                            // solo el nombre del intervalo (figuras por especie)
        var semi = intervalSemitones(alt);
        if (semi == null) return;
        chord = true;                                     // se dibujan como intervalo armónico sobre Do
        midis = (semi === 0) ? [60] : [60, 60 + semi];
      }
      if (!midis || !midis.length) return;
      var isFig = host.tagName === 'FIGURE';
      if (isFig) host.classList.add('tm-has-play');
      host.appendChild(makeBtnFromPlay(function () { return playMidis(midis, { chord: chord }); }, T('Escuchar el intervalo', 'Listen to the interval'), isFig ? 'tm-play-scale--fig' : ''));
    });
    /* Elementos con data-tm-notes="Mi Fa Sol…": reproduce exactamente esas notas ascendentes
       desde data-tm-baseoct (octava de la 1ª nota; por defecto 4). Útil para claves e intervalos melódicos. */
    document.querySelectorAll('[data-tm-notes]').forEach(function (el) {
      if (el.querySelector && el.querySelector('.tm-play-scale')) return;
      var raw = el.getAttribute('data-tm-notes') || '';
      if (!raw.trim()) {   // vacío: leer las notas del alt de la imagen, tras los ':'
        var img = el.querySelector && el.querySelector('img');
        var alt = img ? (img.getAttribute('alt') || '') : '';
        var ci = alt.lastIndexOf(':'); raw = ci >= 0 ? alt.slice(ci + 1) : '';
      }
      var names = raw.trim().split(/[\s,]+/).filter(function (t) { return nameToPc(t) != null; });
      if (!names.length) return;
      var oct = parseInt(el.getAttribute('data-tm-baseoct'), 10); if (isNaN(oct)) oct = 4;
      var midis = seqMidis(names, oct);
      if (!midis.length) return;
      var isFig = el.tagName === 'FIGURE';
      if (isFig) el.classList.add('tm-has-play');
      el.appendChild(makeBtnMidis(midis, T('Escuchar', 'Listen'), isFig ? 'tm-play-scale--fig' : ''));
    });
    /* Melodías con ritmo (figure[data-tm-melody]="g/4:8 a/4:8 … | c/4:q."): ▶ que reproduce
       la secuencia exacta con su ritmo, al tempo de data-tm-bpm (negra; por defecto 96). */
    document.querySelectorAll('figure[data-tm-melody]').forEach(function (fig) {
      if (fig.querySelector('.tm-play-scale')) return;
      var seq = (fig.getAttribute('data-tm-melody') || '').trim().split(/\s+/).filter(Boolean);
      if (!seq.length) return;
      var bpm = parseInt(fig.getAttribute('data-tm-bpm'), 10) || 96;
      fig.classList.add('tm-has-play');
      fig.appendChild(makeBtnFromPlay(function () { return playMelody(seq, bpm); }, T('Escuchar la melodía', 'Listen to the melody'), 'tm-play-scale--fig'));
    });
    /* Pentagramas de claves (figure[data-tm-clef]): reproducen Do Re Mi Fa Sol La Si Do
       en el registro propio de la clave (Sol/soprano/mezzo/alto en 4ª octava; tenor/barítono/Fa en 3ª). */
    document.querySelectorAll('figure[data-tm-clef]').forEach(function (fig) {
      if (fig.querySelector('.tm-play-scale')) return;
      var oct = CLEF_OCT[fig.getAttribute('data-tm-clef')] || 4;
      fig.classList.add('tm-has-play');
      fig.appendChild(makeBtnFromPlay(function () {
        return playScale(EN ? ['C', 'D', 'E', 'F', 'G', 'A', 'B'] : ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'], { baseOct: oct });
      }, T('Escuchar las notas', 'Listen to the notes'), 'tm-play-scale--fig'));
    });
    /* Páginas de comparar: ▶ sobre cada pentagrama, notas calculadas desde el nombre completo del alt. */
    document.querySelectorAll('[data-scale-compare]').forEach(function (box) {
      box.querySelectorAll('figure').forEach(function (fig) {
        if (fig.querySelector('.tm-play-scale')) return;
        var img = fig.querySelector('img');
        if (!img) return;
        var midis = comparativeMidis(img.getAttribute('alt') || '');
        if (!midis) return;
        fig.classList.add('tm-has-play');
        fig.appendChild(makeBtnMidis(midis, T('Escuchar la escala', 'Listen to the scale'), 'tm-play-scale--fig'));
      });
    });
    /* Rejillas data-scale-grid: ▶ sobre cada pentagrama, notas calculadas desde la tónica del figcaption. */
    document.querySelectorAll('[data-scale-grid]').forEach(function (box) {
      var ivs = GRIDS[box.getAttribute('data-scale-grid')];
      if (!ivs) return;
      box.querySelectorAll('figure').forEach(function (fig) {
        if (fig.querySelector('.tm-play-scale')) return;
        var cap = fig.querySelector('figcaption');
        var rootPc = cap ? nameToPc(cap.textContent) : null;
        if (rootPc == null) return;
        fig.classList.add('tm-has-play');
        fig.appendChild(makeBtn(notesFromRoot(rootPc, ivs), T('Escuchar la escala', 'Listen to the scale'), 'tm-play-scale--fig'));
      });
    });
    /* Pentagramas con figcaption "…: Do Re Mi…" -> ▶ si tras los : empieza una lista de notas */
    document.querySelectorAll('figure.tm-staff figcaption').forEach(function (cap) {
      if (cap.querySelector('.tm-play-scale')) return;
      var txt = cap.textContent || '';
      var idx = txt.lastIndexOf(':');
      if (idx < 0) return;
      var tokens = leadingNotes(txt.slice(idx + 1));
      if (tokens.length < 3) return;
      cap.appendChild(document.createTextNode(' '));
      cap.appendChild(makeBtn(tokens, T('Escuchar la escala', 'Listen to the scale')));
    });
    creditoPiano();
  }

  /* Las muestras de piano son las del Salamander Grand Piano de Alexander Holm, con licencia CC BY 3.0: obliga a CITAR al
     autor. En toda página que lleve botones ▶ de este módulo se añade, una sola vez, una línea al final del artículo. Si la
     página ya lo cita por su cuenta (contiene «Salamander»), no se repite. */
  function creditoPiano() {
    if (!document.querySelector('.tm-play-scale')) return;
    if (document.querySelector('.tm-credito-piano') || (document.body.textContent || '').indexOf('Salamander') > -1) return;
    var art = document.querySelector('article.tm-article') || document.querySelector('main');
    if (!art) return;
    var p = document.createElement('p');
    p.className = 'tm-credito-piano';
    p.style.cssText = 'font-size:.8rem;color:#686868;margin-top:1.5rem';
    p.innerHTML = T('Audio de piano: muestras <em>Salamander Grand Piano</em>, de Alexander Holm, bajo licencia <a href="https://creativecommons.org/licenses/by/3.0/" rel="nofollow noopener">CC BY 3.0</a>.',
      'Piano audio: <em>Salamander Grand Piano</em> samples by Alexander Holm, licensed under <a href="https://creativecommons.org/licenses/by/3.0/" rel="nofollow noopener">CC BY 3.0</a>.');
    art.appendChild(p);
  }

  window.tmPiano = { playScale: playScale, playMidi: playMidi, playMelody: playMelody, nameToPc: nameToPc, stopAll: stopAll, playEvents: playEvents };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
