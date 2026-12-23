/* Drone para afinar (herramientas/drone/ y /en/tools/drone/). Transpositor: eliges tu instrumento y la nota que LEES; suena el sonido real.
   Uso: <div class="tm-dr"></div> (herramienta) y <div class="tm-dr-bat"></div> (demostración de los batidos). Necesita drone-espectros.js (con defer).
   Enlaces directos: ?i=clarinete&m=58&c=q,tM,g,a&t=violonchelo&a4=442&ct=0&j=1 (i = instrumento, m = nota MIDI real, c = capas, j = 1 justa / 0 temperada).
   La URL no se reescribe al cambiar (replaceState inflaba las vistas de GA4); se guarda en localStorage tm_drone_v1. */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };
  var AC = window.AudioContext || window.webkitAudioContext;

  /* ── Notas ─────────────────────────────────────────────── */
  var LETRAS = EN ? ['C', 'D', 'E', 'F', 'G', 'A', 'B'] : ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  var NAT = [0, 2, 4, 5, 7, 9, 11];
  var SOST = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1], [6, 0]];
  var BEM = [[0, 0], [1, -1], [1, 0], [2, -1], [2, 0], [3, 0], [4, -1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]];
  var USUAL = [[0, 0], [1, -1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]];
  function mod(a, n) { return ((a % n) + n) % n; }
  function txt(n) { return LETRAS[n[0]] + ({ '1': '♯', '2': '𝄪', '-1': '♭', '-2': '♭♭' }[n[1]] || ''); }
  /* Nota del intervalo con su grafía exacta (3.ª menor de La♭ = Do♭); si no es la usual, se añade: «Do♭ (= Si)» */
  function escribe(n, grados, semis) {
    var l = mod(n[0] + grados, 7), pc = mod(NAT[n[0]] + n[1] + semis, 12), a = mod(pc - NAT[l] + 6, 12) - 6;
    return txt([l, a]) + (Math.abs(a) > 1 || (a !== 0 && NAT.indexOf(pc) >= 0) ? ' (= ' + txt(USUAL[pc]) + ')' : '');
  }
  /* n + intervalo (grados, semitonos) para el sonido real; si sale una doble alteración o un Do♭, Fa♭, Mi♯ o Si♯, el nombre usual */
  function suma(n, grados, semis) {
    var l = mod(n[0] + grados, 7), pc = mod(NAT[n[0]] + n[1] + semis, 12), a = mod(pc - NAT[l] + 6, 12) - 6;
    if (Math.abs(a) > 1 || (a !== 0 && NAT.indexOf(pc) >= 0)) return USUAL[pc];
    return [l, a];
  }

  /* ── Instrumentos: [id, nombre, grados, semitonos] de lo escrito a lo que suena, sin contar octavas ── */
  var GRUPOS = [
    [T('En Do (suena la nota que lees; en algunos, a otra octava)', 'In C (sounds the note you read; some in another octave)'), [
      ['do', T('Voz, piano o cualquiera en Do', 'Voice, piano or any C instrument'), 0, 0],
      ['flauta', T('Flauta', 'Flute'), 0, 0], ['flautin', T('Flautín', 'Piccolo'), 0, 0], ['oboe', 'Oboe', 0, 0],
      ['fagot', T('Fagot', 'Bassoon'), 0, 0], ['contrafagot', T('Contrafagot', 'Contrabassoon'), 0, 0],
      ['violin', T('Violín', 'Violin'), 0, 0], ['viola', 'Viola', 0, 0], ['violonchelo', T('Violonchelo', 'Cello'), 0, 0], ['contrabajo', T('Contrabajo', 'Double bass'), 0, 0],
      ['guitarra', T('Guitarra, bajo, ukelele', 'Guitar, bass, ukulele'), 0, 0],
      ['trompeta-do', T('Trompeta en Do', 'C trumpet'), 0, 0, 'trompeta'], ['trombon', T('Trombón', 'Trombone'), 0, 0], ['trombon-bajo', T('Trombón bajo', 'Bass trombone'), 0, 0],
      ['bombardino-do', T('Bombardino (partitura en Do)', 'Euphonium (part in C)'), 0, 0, 'bombardino'], ['tuba', T('Tuba (sonido real)', 'Tuba (concert pitch)'), 0, 0]]],
    [T('En Si♭', 'In B♭'), [
      ['clarinete', T('Clarinete en Si♭', 'B♭ clarinet'), -1, -2],
      ['clarinete-bajo', T('Clarinete bajo', 'Bass clarinet'), -1, -2],
      ['clarinete-contrabajo', T('Clarinete contrabajo en Si♭', 'B♭ contrabass clarinet'), -1, -2],
      ['saxo-soprano', T('Saxofón soprano', 'Soprano saxophone'), -1, -2, 'saxofon-soprano'],
      ['saxo-tenor', T('Saxofón tenor', 'Tenor saxophone'), -1, -2, 'saxofon-tenor'],
      ['trompeta', T('Trompeta en Si♭, corneta', 'B♭ trumpet, cornet'), -1, -2],
      ['fliscorno', T('Fliscorno', 'Flugelhorn'), -1, -2],
      ['bombardino', T('Bombardino (partitura en Si♭)', 'Euphonium (part in B♭)'), -1, -2]]],
    [T('En Mi♭', 'In E♭'), [
      ['saxo-alto', T('Saxofón alto', 'Alto saxophone'), 2, 3, 'saxofon'],
      ['saxo-baritono', T('Saxofón barítono', 'Baritone saxophone'), 2, 3, 'saxofon-tenor'],
      ['requinto', T('Requinto', 'E♭ clarinet'), 2, 3, 'clarinete'],
      ['clarinete-alto', T('Clarinete alto', 'Alto clarinet'), 2, 3]]],
    [T('En Fa', 'In F'), [
      ['trompa', T('Trompa en Fa', 'French horn in F'), 3, 5],
      ['corno-ingles', T('Corno inglés', 'English horn'), 3, 5]]],
    [T('En La y en Sol', 'In A and in G'), [
      ['clarinete-la', T('Clarinete en La', 'Clarinet in A'), -2, -3, 'clarinete'],
      ['flauta-sol', T('Flauta en Sol', 'Alto flute'), 4, 7, 'flauta']]]
  ];
  /* Nota real (MIDI) del Do escrito con el que empieza cada uno: una octava cómoda de su registro */
  var DO = { flauta: 72, flautin: 72, oboe: 60, contrafagot: 36, violin: 60, viola: 60, contrabajo: 36, 'trompeta-do': 60, tuba: 36,
    clarinete: 58, 'clarinete-bajo': 46, 'clarinete-contrabajo': 34, 'saxo-soprano': 58, 'saxo-tenor': 46, trompeta: 58, fliscorno: 58, bombardino: 46,
    'saxo-alto': 51, 'saxo-baritono': 39, requinto: 63, 'clarinete-alto': 51, trompa: 53, 'corno-ingles': 53, 'clarinete-la': 57, 'flauta-sol': 67 };
  function doDe(ins) { return DO[ins] || 48; }
  var INS = {};
  GRUPOS.forEach(function (g) { g[1].forEach(function (i) { INS[i[0]] = { nombre: i[1], g: i[2], s: i[3], tim: i[4] || i[0] }; /* tim: su timbre, si está en FAMILIAS */ }); });

  /* ── Intervalos sobre el drone: [nombre, grados, razón pura o null] ── */
  var INTERV = [
    [T('Unísono u octava', 'Unison or octave'), 0, [1, 1]], [T('2.ª menor', 'Minor 2nd'), 1, null], [T('2.ª mayor', 'Major 2nd'), 1, null],
    [T('3.ª menor', 'Minor 3rd'), 2, [6, 5]], [T('3.ª mayor', 'Major 3rd'), 2, [5, 4]], [T('4.ª justa', 'Perfect 4th'), 3, [4, 3]],
    [T('4.ª aumentada', 'Augmented 4th'), 3, null], [T('5.ª justa', 'Perfect 5th'), 4, [3, 2]], [T('6.ª menor', 'Minor 6th'), 5, [8, 5]],
    [T('6.ª mayor', 'Major 6th'), 5, [5, 3]], [T('7.ª menor', 'Minor 7th'), 6, null], [T('7.ª mayor', 'Major 7th'), 6, null]
  ];
  function centsPuros(r) { return 1200 * Math.log(r[0] / r[1]) / Math.LN2; }

  /* ── Timbres ───────────────────────────────────────────── */
  var FAMILIAS = [
    [T('Cuerda frotada', 'Bowed strings'), [['violin', T('Violín', 'Violin')], ['viola', 'Viola'], ['violonchelo', T('Violonchelo', 'Cello')], ['contrabajo', T('Contrabajo', 'Double bass')]]],
    [T('Viento madera', 'Woodwinds'), [['flautin', T('Flautín', 'Piccolo')], ['flauta', T('Flauta', 'Flute')], ['oboe', 'Oboe'], ['corno-ingles', T('Corno inglés', 'English horn')], ['clarinete', T('Clarinete', 'Clarinet')], ['clarinete-alto', T('Clarinete alto', 'Alto clarinet')], ['clarinete-bajo', T('Clarinete bajo', 'Bass clarinet')], ['clarinete-contrabajo', T('Clarinete contrabajo', 'Contrabass clarinet')], ['fagot', T('Fagot', 'Bassoon')], ['contrafagot', T('Contrafagot', 'Contrabassoon')], ['saxofon-soprano', T('Saxofón soprano', 'Soprano saxophone')], ['saxofon', T('Saxofón alto', 'Alto saxophone')], ['saxofon-tenor', T('Saxofón tenor', 'Tenor saxophone')]]],
    [T('Viento metal', 'Brass'), [['trompeta', T('Trompeta', 'Trumpet')], ['fliscorno', T('Fliscorno', 'Flugelhorn')], ['trompa', T('Trompa', 'French horn')], ['trombon', T('Trombón', 'Trombone')], ['trombon-bajo', T('Trombón bajo', 'Bass trombone')], ['bombardino', T('Bombardino', 'Euphonium')], ['tuba', 'Tuba']]]
  ];
  var TIM = { puro: T('Puro', 'Pure'), organo: T('Órgano', 'Organ') };
  FAMILIAS.forEach(function (f) { f[1].forEach(function (x) { TIM[x[0]] = x[1]; }); });
  var ORGANO = [1, 0.65, 0.42, 0.36, 0.2, 0.18, 0.05, 0.14];
  function espectro(t, midi) { /* → [clave, espectro A, espectro B] */
    if (t === 'puro') return ['puro', [1], null];
    var tabla = (window.tmDroneEspectros || {})[t];
    if (t === 'organo' || !tabla) return ['organo', ORGANO, null];
    var m = tabla[0];
    tabla.forEach(function (x) { if (Math.abs(x[0] - midi) < Math.abs(m[0] - midi)) m = x; });
    var d = midi - m[0];
    if (d <= 4) return [t + m[0], m[1], m[2]];
    /* por encima del registro del instrumento: menos armónicos cuanto más agudo, para que se oiga bien la fundamental */
    var suave = function (e) { return e.map(function (x, i) { return x * Math.pow(i + 1, -d / 8); }); };
    return [t + m[0] + '+' + d, suave(m[1]), suave(m[2])];
  }
  function pesoA(f) { var q = f * f, k = 148693636; return 1.2589 * k * q * q / ((q + 424.36) * Math.sqrt((q + 11599.29) * (q + 544496.41)) * (q + k)); }

  /* ── Audio ─────────────────────────────────────────────── */
  var ctx = null, master, seco, sala, ondas = {}, lfo, lfoInv;
  function audio() {
    if (!ctx) {
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      seco = ctx.createGain(); seco.connect(master);
      /* sala corta: solo suaviza los cambios de nota; no altera la afinación */
      var n = Math.round(ctx.sampleRate * 1.4), b = ctx.createBuffer(2, n, ctx.sampleRate), semilla = 7;
      for (var c = 0; c < 2; c++) for (var d = b.getChannelData(c), i = 0; i < n; i++) { semilla = (semilla * 16807) % 2147483647; d[i] = (semilla / 1073741823.5 - 1) * Math.pow(1 - i / n, 3); }
      var conv = ctx.createConvolver(); conv.buffer = b;
      sala = ctx.createGain(); sala.gain.value = 0.1; sala.connect(conv); conv.connect(master);
      var osc = ctx.createOscillator(); osc.frequency.value = 0.13;
      lfo = ctx.createGain(); lfo.gain.value = 0.45; lfoInv = ctx.createGain(); lfoInv.gain.value = -0.45;
      osc.connect(lfo); osc.connect(lfoInv); osc.start();
    }
    if (ctx.state !== 'running') ctx.resume();
    return ctx;
  }
  /* iPhone: que suene aunque el interruptor de silencio esté puesto, y que el micrófono pueda convivir con el drone */
  var micActivo = false;
  function sesion(tipo) { if (micActivo && tipo === 'playback') return; try { if (navigator.audioSession) navigator.audioSession.type = tipo; } catch (e) {} }

  function onda(clave, esp) {
    if (ondas[clave]) return ondas[clave];
    var H = esp.length, re = new Float32Array(H + 1), im = new Float32Array(H + 1), pico = 0, h, k;
    for (h = 1; h <= H; h++) { var fase = -Math.PI * h * (h - 1) / 40; /* fases iguales en A y B: el fundido no cancela armónicos */ re[h] = esp[h - 1] * Math.sin(fase); im[h] = esp[h - 1] * Math.cos(fase); }
    for (k = 0; k < 1024; k++) { var y = 0; for (h = 1; h <= H; h++) y += re[h] * Math.cos(2 * Math.PI * h * k / 1024) + im[h] * Math.sin(2 * Math.PI * h * k / 1024); pico = Math.max(pico, Math.abs(y)); }
    return (ondas[clave] = { w: ctx.createPeriodicWave(re, im, { disableNormalization: true }), pico: pico, esp: esp });
  }
  /* ganancia para que todas las notas y timbres suenen igual de fuerte (ponderación A), sin pasar de pico tope */
  function ganancia(o, f) {
    var s = 0; o.esp.forEach(function (a, i) { var p = a * pesoA(f * (i + 1)); s += p * p; });
    return Math.min(0.11 / Math.sqrt(s / 2), 0.42 / o.pico);
  }
  function Voz(esp, f, rel, fund) {
    var t = ctx.currentTime, yo = this;
    this.clave = esp[0]; this.osc = [];
    this.g = ctx.createGain(); this.g.gain.setValueAtTime(0, t); this.g.gain.linearRampToValueAtTime(rel, t + fund);
    this.g.connect(seco); if (esp[0] !== 'puro') this.g.connect(sala);
    [esp[1], esp[2]].forEach(function (e, i) {
      if (!e) return;
      var o = onda(esp[0] + (i ? 'b' : 'a'), e), osc = ctx.createOscillator(), mez = ctx.createGain(), niv = ctx.createGain();
      osc.setPeriodicWave(o.w); osc.frequency.setValueAtTime(f, t);
      niv.gain.value = ganancia(o, f); mez.gain.value = esp[2] ? 0.5 : 1;
      if (esp[2]) (i ? lfoInv : lfo).connect(mez.gain);
      osc.connect(niv); niv.connect(mez); mez.connect(yo.g); osc.start(t);
      yo.osc.push({ osc: osc, niv: niv, mez: mez, o: o, inv: i });
    });
  }
  Voz.prototype.afina = function (f, rapido) {
    var t = ctx.currentTime;
    this.osc.forEach(function (x) { x.osc.frequency.setTargetAtTime(f, t, rapido ? 0.012 : 0.03); x.niv.gain.setTargetAtTime(ganancia(x.o, f), t, 0.05); });
  };
  /* corta una rampa a medias sin salto (sin esto se oye un clic) */
  function congela(g, t) { if (g.cancelAndHoldAtTime) g.cancelAndHoldAtTime(t); else { var v = g.value; g.cancelScheduledValues(t); g.setValueAtTime(v, t); } }
  Voz.prototype.nivel = function (v) { congela(this.g.gain, ctx.currentTime); this.g.gain.setTargetAtTime(v, ctx.currentTime, 0.05); };
  Voz.prototype.fin = function (fund) {
    var t = ctx.currentTime, yo = this, g = this.g.gain;
    congela(g, t); g.linearRampToValueAtTime(0, t + fund);
    this.osc.forEach(function (x) { x.osc.stop(t + fund + 0.05); });
    this.osc[0].osc.onended = function () { yo.osc.forEach(function (x) { if (yo.osc.length > 1) try { (x.inv ? lfoInv : lfo).disconnect(x.mez.gain); } catch (e) {} }); yo.g.disconnect(); };
  };
  var parar = []; /* al arrancar un reproductor se paran los demás */
  function num(x, d) { var s = x.toFixed(d); return EN ? s : s.replace('.', ','); }
  function cts(c) { return Math.abs(c) === 1 ? ' cent' : ' cents'; }
  function signo(c) { return (c > 0 ? '+' : c < 0 ? '−' : '') + Math.abs(c); }

  /* ── Estilos ───────────────────────────────────────────── */
  var CSS = '.tm-dr,.tm-dr-bat{--dr-b:#8b6914;font-family:var(--font-body);color:var(--text);margin:1.25rem 0 2rem}'
    + '.tm-dr *,.tm-dr-bat *{box-sizing:border-box}'
    + '.tm-dr{border:1px solid var(--border-strong);border-radius:var(--radius);background:var(--surface);box-shadow:var(--shadow);overflow:hidden}'
    + '.tm-dr-ins{display:flex;flex-wrap:wrap;gap:.4rem .8rem;align-items:center;padding:.85rem 1.1rem;background:var(--bg-alt);border-bottom:1px solid var(--border)}'
    + '.tm-dr-ins label{font-weight:600;color:var(--heading)}'
    + '.tm-dr select{font:inherit;color:var(--text);background:#fff;border:1px solid var(--border-strong);border-radius:8px;padding:.5rem .6rem;min-height:44px;max-width:100%}'
    + '.tm-dr-ins select{flex:1 1 230px;min-width:0}'
    + '.tm-dr-cols{display:grid;grid-template-columns:minmax(250px,5fr) 7fr}'
    + '.tm-dr-izq{padding:1.3rem 1rem;text-align:center;border-right:1px solid var(--border);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:.9rem}'
    + '.tm-dr-der{padding:1.1rem 1.1rem 1.2rem;min-width:0}'
    + '.tm-dr-disco{width:196px;height:196px;border-radius:50%;border:3px solid var(--dr-b);background:#fff;color:var(--heading);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.1rem;padding:0;font-family:inherit;transition:background .25s,color .25s,box-shadow .25s}'
    + '.tm-dr-disco:hover{background:var(--bg-alt)}.tm-dr-disco small{font-size:.85rem;color:var(--text-muted)}'
    + '.tm-dr-nota{font-family:var(--font-display);font-size:3.6rem;line-height:1.05;font-weight:700}'
    + '.tm-dr-acc{font-size:.95rem;font-weight:600;margin-top:.25rem}'
    + '.tm-dr-disco.on{background:#6b5210;color:#fff;box-shadow:0 0 0 9px rgba(139,105,20,.2)}.tm-dr-disco.on:hover{background:#5d470d}.tm-dr-disco.on small{color:#fff}'
    + '.tm-dr-real{margin:0;font-size:1rem;line-height:1.45}.tm-dr-real strong{color:var(--heading)}'
    + '.tm-dr button{font-family:inherit}.tm-dr :focus-visible,.tm-dr-bat :focus-visible{outline:3px solid #2a7a6e;outline-offset:2px}'
    + '.tm-dr-pasos{display:flex;gap:.5rem;align-items:center;justify-content:center;flex-wrap:wrap}'
    + '.tm-dr-b{min-height:44px;min-width:44px;padding:.4rem .8rem;border:1px solid var(--border-strong);border-radius:8px;background:#fff;color:var(--text);font-size:.95rem;cursor:pointer;line-height:1.2}'
    + '.tm-dr-b:hover{border-color:var(--dr-b)}.tm-dr-b[aria-pressed=true]{background:#6b5210;border-color:#6b5210;color:#fff}'
    + '.tm-dr-b small{display:block;font-size:.8rem;opacity:.9}'
    + '.tm-dr-t{display:flex;justify-content:space-between;align-items:baseline;gap:.6rem;font-weight:600;color:var(--heading);margin:1.1rem 0 .45rem;font-size:.98rem}.tm-dr-der>.tm-dr-t:first-child{margin-top:0}'
    + '.tm-dr-t button{border:0;background:none;color:#6b5210;text-decoration:underline;font-size:.9rem;cursor:pointer;padding:.3rem 0;min-height:24px}'
    + '.tm-dr-fila{display:flex;flex-wrap:wrap;gap:.45rem}.tm-dr-fila .tm-dr-b{flex:1 1 auto}'
    + '.tm-dr-cinco{display:grid;grid-template-columns:repeat(6,1fr);gap:.45rem}.tm-dr-cinco .tm-dr-b{grid-column:span 2;padding:.4rem .3rem}.tm-dr-cinco .tm-dr-b:nth-child(n+4){grid-column:span 3}'
    + '.tm-dr-tec{position:relative;height:138px;display:flex;user-select:none}'
    + '.tm-dr-tec button{cursor:pointer;padding:0 0 .5rem;display:flex;align-items:flex-end;justify-content:center;font-weight:600;touch-action:manipulation}'
    + '.tm-dr-bl{flex:1;background:#fff;border:1px solid #9c8f76;border-left-width:0;color:var(--heading);font-size:.95rem;border-radius:0 0 6px 6px}.tm-dr-bl:first-child{border-left-width:1px}'
    + '.tm-dr-ng{position:absolute;top:0;width:10.4%;height:60%;background:#2c2416;color:#fff;border:1px solid #2c2416;border-radius:0 0 5px 5px;font-size:.76rem;line-height:1.25;z-index:1;text-align:center}'
    + '.tm-dr-tec button.capa{box-shadow:inset 0 -7px 0 #2a7a6e}.tm-dr-tec button.sel{background:#d4af37;color:#1a1208}'
    + '.tm-dr-atajos{margin-top:.45rem}'
    + '.tm-dr-des{display:flex;align-items:center;gap:.7rem}.tm-dr input[type=range],.tm-dr-bat input[type=range]{flex:1;min-width:0;width:100%;height:32px;accent-color:#8b6914}'
    + '.tm-dr-des output{min-width:4.6rem;text-align:right;font-variant-numeric:tabular-nums}'
    + '.tm-dr-av{margin:.6rem 0 0;font-size:.92rem;color:var(--text-muted);line-height:1.45}'
    + '.tm-dr details{border-top:1px solid var(--border)}.tm-dr summary{cursor:pointer;padding:.95rem 1.1rem;font-weight:600;color:var(--heading);min-height:48px}'
    + '.tm-dr-mb .tm-dr-b{padding-left:.6rem;padding-right:.6rem}.tm-dr .tm-dr-mic{border:1px solid var(--border-strong);border-radius:10px;margin-top:1rem}.tm-dr-mic.on .tm-dr-exp{display:none}'
    + '.tm-dr summary span{font-weight:400;color:var(--text-muted)}.tm-dr-cu{padding:0 1.1rem 1.2rem}.tm-dr-cu>p{margin:0 0 .8rem;font-size:.97rem;line-height:1.5}'
    + '.tm-dr-dos{display:grid;grid-template-columns:1fr 1fr;gap:.3rem 1.6rem}'
    + '.tm-dr-barra{height:8px;border-radius:4px;background:var(--border);overflow:hidden;margin:.9rem 0 .45rem}.tm-dr-barra i{display:block;height:100%;width:100%;background:#8b6914;transform-origin:left;transform:scaleX(0)}'
    + '.tm-dr-aguja{position:relative;height:46px;margin:.9rem 0 .2rem;border-radius:8px;background:linear-gradient(90deg,#f5f2ea 0 45%,#cfe8dc 45% 55%,#f5f2ea 55%);border:1px solid var(--border-strong)}'
    + '.tm-dr-aguja i{position:absolute;top:0;bottom:0;left:50%;width:4px;margin-left:-2px;background:#1a1208;border-radius:2px;transition:left .1s linear}.tm-dr-aguja[data-v="0"] i{opacity:.2}'
    + '.tm-dr-esc{display:flex;justify-content:space-between;font-size:.85rem;color:var(--text-muted)}'
    + '.tm-dr-lee{min-height:3.4rem;margin:.6rem 0 0!important;font-size:1.05rem!important}'
    + '.tm-dr-err{color:#a93226}.tm-dr-voz{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}'
    + '.tm-dr-pie{display:flex;flex-wrap:wrap;gap:.5rem 1rem;align-items:center;justify-content:space-between;padding:.75rem 1.1rem;border-top:1px solid var(--border);background:var(--bg-alt);font-size:.9rem;color:var(--text-muted)}'
    + '.tm-dr kbd{font:inherit;font-size:.85em;border:1px solid var(--border-strong);border-radius:4px;padding:0 .35em;background:#fff}'
    + '.tm-dr-bat{border:1px solid var(--border-strong);border-radius:var(--radius);padding:1.1rem;background:var(--surface)}'
    + '.tm-dr-bat canvas{display:block;width:100%;height:90px;margin:.8rem 0 .3rem;background:var(--bg-alt);border-radius:8px}'
    + '.tm-dr-bat p{margin:.4rem 0;line-height:1.5}'
    + '@media(max-width:760px){.tm-dr-cols{grid-template-columns:minmax(0,1fr)}.tm-dr-izq{border-right:0;border-bottom:1px solid var(--border)}.tm-dr-disco{width:172px;height:172px}.tm-dr-nota{font-size:3.1rem}.tm-dr-dos{grid-template-columns:minmax(0,1fr)}.tm-dr-kb{display:none}.tm-dr-bl{font-size:.88rem}.tm-dr-ng{font-size:.68rem;width:11.6%}}'
    + '@media(prefers-reduced-motion:reduce){.tm-dr *{transition:none!important}}';
  function estilos() { if (!document.getElementById('tm-dr-css')) { var s = document.createElement('style'); s.id = 'tm-dr-css'; s.textContent = CSS; document.head.appendChild(s); } }

  /* ── Herramienta ───────────────────────────────────────── */
  function monta(el) {
    var S = { ins: 'do', m: 48, enh: 0, q: 0, t: 0, g: 0, a: 0, justa: 1, tim: 'violonchelo', vol: 70, a4: EN ? 440 : 442, ct: 0 };
    (function carga() {
      try { var af = JSON.parse(localStorage.getItem('tm_afin_v1') || '{}'); if (af.a4 >= 415 && af.a4 <= 466) S.a4 = af.a4; } catch (e) {}
      var o = {};
      try { o = JSON.parse(localStorage.getItem('tm_drone_v1') || '{}') || {}; } catch (e) {}
      var p = new URLSearchParams(location.search), c;
      if (p.has('i')) { o.ins = p.get('i'); if (!p.has('m')) o.m = null; }
      if (p.has('m')) o.m = +p.get('m');
      if (p.has('c')) { c = p.get('c').split(','); o.q = c.indexOf('q') >= 0; o.g = c.indexOf('g') >= 0; o.a = c.indexOf('a') >= 0; o.t = c.indexOf('tM') >= 0 ? 'M' : c.indexOf('tm') >= 0 ? 'm' : 0; }
      if (p.has('t')) o.tim = p.get('t');
      if (p.has('a4')) o.a4 = +p.get('a4');
      if (p.has('ct')) o.ct = +p.get('ct');
      if (p.has('j')) o.justa = p.get('j') !== '0';
      if (p.has('e')) o.enh = p.get('e') === '1';
      if (INS.hasOwnProperty(o.ins)) S.ins = o.ins;
      if (o.m === null || o.m === undefined) S.m = doDe(S.ins);
      else if (o.m >= 24 && o.m <= 83) S.m = Math.round(o.m);
      ['q', 'g', 'a', 'justa', 'enh'].forEach(function (k) { if (o[k] !== undefined) S[k] = o[k] ? 1 : 0; });
      if (o.t === 'M' || o.t === 'm') S.t = o.t;
      if (TIM.hasOwnProperty(o.tim)) S.tim = o.tim;
      if (o.vol >= 0 && o.vol <= 100) S.vol = +o.vol;
      if (o.a4 >= 415 && o.a4 <= 466) S.a4 = Math.round(o.a4);
      if (o.ct >= -50 && o.ct <= 50) S.ct = Math.round(o.ct);
    })();
    function guarda() { try { localStorage.setItem('tm_drone_v1', JSON.stringify(S)); } catch (e) {} }

    var op = GRUPOS.map(function (g) { return '<optgroup label="' + g[0] + '">' + g[1].map(function (i) { return '<option value="' + i[0] + '">' + i[1] + '</option>'; }).join('') + '</optgroup>'; }).join('');
    var tec = '', NEG = { 1: 14.29, 3: 28.57, 6: 57.14, 8: 71.43, 10: 85.71 };
    [0, 2, 4, 5, 7, 9, 11].forEach(function (pc) { tec += '<button type="button" class="tm-dr-bl" data-pc="' + pc + '">' + txt(SOST[pc]) + '</button>'; });
    Object.keys(NEG).forEach(function (pc) { tec += '<button type="button" class="tm-dr-ng" data-pc="' + pc + '" style="left:' + NEG[pc] + '%;transform:translateX(-50%)" aria-label="' + txt(SOST[pc]) + ' / ' + txt(BEM[pc]) + '">' + txt(SOST[pc]) + '<br>' + txt(BEM[pc]) + '</button>'; });
    el.innerHTML =
      '<div class="tm-dr-ins"><label for="tm-dr-i">' + T('Tu instrumento', 'Your instrument') + '</label><select id="tm-dr-i">' + op + '</select></div>'
      + '<div class="tm-dr-cols"><div class="tm-dr-izq">'
      + '<button type="button" class="tm-dr-disco" data-k="play"><small data-o="lees"></small><span class="tm-dr-nota" data-o="nota"></span><span class="tm-dr-acc" data-o="acc"></span></button>'
      + '<p class="tm-dr-real" data-o="real" aria-live="polite"></p>'
      + '<div class="tm-dr-pasos"><button type="button" class="tm-dr-b" data-k="st-" aria-label="' + T('Bajar un semitono', 'Down a half step') + '">−½</button><button type="button" class="tm-dr-b" data-k="st+" aria-label="' + T('Subir un semitono', 'Up a half step') + '">+½</button>'
      + '<button type="button" class="tm-dr-b" data-k="oc-">' + T('8.ª abajo', 'Octave ↓') + '</button><button type="button" class="tm-dr-b" data-k="oc+">' + T('8.ª arriba', 'Octave ↑') + '</button></div>'
      + '</div><div class="tm-dr-der">'
      + '<div class="tm-dr-t"><span data-o="tnota"></span><button type="button" data-k="enh" hidden></button></div><div class="tm-dr-tec" role="group" aria-label="' + T('Nota del drone', 'Drone note') + '">' + tec + '</div>'
      + '<details class="tm-dr-mic" data-d="mic"><summary>' + T('Comprobar mi afinación', 'Check my intonation') + ' <span>' + T('con el micrófono, sin auriculares', 'with the microphone, no headphones needed') + '</span></summary><div class="tm-dr-cu">'
      + '<p class="tm-dr-exp">' + T('Toca o canta sobre el drone: verás qué intervalo haces y cuántos cents te desvías. <strong>No hacen falta auriculares:</strong> al empezar, y cada vez que cambies la nota del drone, espera unos 2 segundos sin tocar, hasta que ponga «Ya puedes tocar». Si tocas o cantas flojo, baja el volumen del drone. El sonido no se graba ni sale de tu dispositivo.', 'Play or sing over the drone to see which interval you are playing or singing and how many cents off you are. <strong>You don’t need headphones:</strong> at the start, and each time you change the drone note, wait about 2 seconds without playing until you see “You can play now.” If you play or sing softly, turn the drone down. The sound is not recorded and never leaves your device.') + '</p>'
      + '<div class="tm-dr-fila tm-dr-mb"><button type="button" class="tm-dr-b" data-k="mic"></button><button type="button" class="tm-dr-b" data-k="play" data-o="play2" hidden></button><button type="button" class="tm-dr-b" data-k="otra" data-o="otra" hidden>' + T('Volver a aprender', 'Relearn drone') + '</button></div><div class="tm-dr-aguja" data-v="0" aria-hidden="true"><i></i></div><div class="tm-dr-esc" aria-hidden="true"><span>−50</span><span>' + T('baja', 'flat') + '</span><span>0</span><span>' + T('alta', 'sharp') + '</span><span>+50</span></div><p class="tm-dr-lee" data-o="mic"></p><span class="tm-dr-voz" role="status" data-o="micav"></span></div></details>'
      + '<div class="tm-dr-t"><span>' + T('Añadir al drone', 'Add to the drone') + '</span></div><div class="tm-dr-cinco">'
      + [['g', T('8.ª grave', 'Octave below')], ['q', T('Quinta', 'Fifth')], ['tM', T('3.ª mayor', 'Major 3rd')], ['tm', T('3.ª menor', 'Minor 3rd')], ['a', T('8.ª aguda', 'Octave above')]].map(function (x) { return '<button type="button" class="tm-dr-b" data-capa="' + x[0] + '">' + x[1] + '<small></small></button>'; }).join('') + '</div>'
      + '<div class="tm-dr-t"><label for="tm-dr-ti">' + T('Timbre', 'Sound') + '</label></div><select id="tm-dr-ti" style="width:100%"><optgroup label="' + T('Sintéticos', 'Synthetic') + '"><option value="puro">' + TIM.puro + '</option><option value="organo">' + TIM.organo + '</option></optgroup>' + FAMILIAS.map(function (f) { return '<optgroup label="' + f[0] + '">' + f[1].map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('') + '</optgroup>'; }).join('') + '</select>'
      + '<div class="tm-dr-fila tm-dr-atajos"><button type="button" class="tm-dr-b" data-tim="puro">' + TIM.puro + '</button><button type="button" class="tm-dr-b" data-tim="organo">' + TIM.organo + '</button><button type="button" class="tm-dr-b" data-tim="" hidden></button></div>'
      + '<div class="tm-dr-t"><label for="tm-dr-v">' + T('Volumen', 'Volume') + '</label></div><div class="tm-dr-des"><input type="range" id="tm-dr-v" min="0" max="100"><output data-o="vol"></output></div>'
      + '<p class="tm-dr-av" data-o="aviso" hidden></p>'
      + '</div></div>'
      + '<details data-d="afi"><summary>' + T('Afinación', 'Tuning') + ' <span data-o="rafi"></span></summary><div class="tm-dr-cu"><div class="tm-dr-dos">'
      + '<div><div class="tm-dr-t"><label for="tm-dr-a4">' + T('La4 de referencia', 'A4 reference') + '</label></div><div class="tm-dr-des"><input type="range" id="tm-dr-a4" min="415" max="466"><output data-o="a4"></output></div><div class="tm-dr-fila">' + [415, 440, 442].map(function (x) { return '<button type="button" class="tm-dr-b" data-a4="' + x + '">' + x + ' Hz</button>'; }).join('') + '</div></div>'
      + '<div><div class="tm-dr-t"><label for="tm-dr-ct">' + T('Ajuste fino', 'Fine tuning') + '</label><button type="button" data-k="ct0">' + T('Volver a 0', 'Reset to 0') + '</button></div><div class="tm-dr-des"><input type="range" id="tm-dr-ct" min="-50" max="50"><output data-o="ct"></output></div></div></div>'
      + '<div class="tm-dr-t"><span>' + T('Quinta y tercera', 'Fifth and third') + '</span></div><div class="tm-dr-fila"><button type="button" class="tm-dr-b" data-j="1">' + T('Justas', 'Just') + '<small>' + T('sin batidos: conjunto, coro, cuerda', 'no beats: ensemble, choir, strings') + '</small></button><button type="button" class="tm-dr-b" data-j="0">' + T('Temperadas', 'Equal-tempered') + '<small>' + T('como el piano', 'like the piano') + '</small></button></div></div></details>'
      + '<details data-d="rec"><summary>' + T('Recorrido por las doce notas', 'Cycle through all twelve notes') + ' <span>' + T('el drone cambia solo', 'the drone changes by itself') + '</span></summary><div class="tm-dr-cu">'
      + '<div class="tm-dr-dos"><div><div class="tm-dr-t"><label for="tm-dr-or">' + T('Orden', 'Order') + '</label></div><select id="tm-dr-or" style="width:100%"><option value="5">' + T('Por cuartas (Do, Fa, Si♭…)', 'By fourths (C, F, B♭…)') + '</option><option value="7">' + T('Por quintas (Do, Sol, Re…)', 'By fifths (C, G, D…)') + '</option><option value="1">' + T('Por semitonos', 'By half steps') + '</option><option value="0">' + T('Al azar', 'Random') + '</option></select></div>'
      + '<div><div class="tm-dr-t"><label for="tm-dr-se">' + T('Tiempo en cada nota', 'Time on each note') + '</label></div><select id="tm-dr-se" style="width:100%"><option value="15">15 s</option><option value="30" selected>30 s</option><option value="60">1 min</option><option value="120">2 min</option></select></div></div>'
      + '<div class="tm-dr-barra"><i></i></div><p data-o="rec" aria-live="polite"></p><button type="button" class="tm-dr-b" data-k="rec"></button></div></details>'
      + '<div class="tm-dr-pie"><button type="button" class="tm-dr-b" data-k="link">' + T('Copiar enlace con estos ajustes', 'Copy a link to these settings') + '</button><span class="tm-dr-kb"><kbd>P</kbd> ' + T('sonar', 'play') + ' · <kbd>←</kbd> <kbd>→</kbd> ' + T('semitono', 'half step') + ' · <kbd>↑</kbd> <kbd>↓</kbd> ' + T('octava', 'octave') + '</span></div>';

    var $ = function (s) { return el.querySelector(s); }, o = {};
    [].forEach.call(el.querySelectorAll('[data-o]'), function (x) { o[x.getAttribute('data-o')] = x; });
    var sonando = false, voces = {}, wake = null, suspender = 0;

    function escrita() { var pc = mod(S.m - INS[S.ins].s, 12); var u = USUAL[pc]; return S.enh && u[1] ? (u[1] > 0 ? BEM : SOST)[pc] : u; }
    function f0() { return S.a4 * Math.pow(2, (S.m - 69) / 12 + S.ct / 1200); }
    function capas() {
      var j = S.justa, v = [['r', 1, 1, 0]];
      if (S.g) v.push(['g', 0.5, 0.6, -12]);
      if (S.q) v.push(['q', j ? 1.5 : Math.pow(2, 7 / 12), 0.6, 7]);
      if (S.t) v.push(['t', S.t === 'M' ? (j ? 1.25 : Math.pow(2, 1 / 3)) : (j ? 1.2 : Math.pow(2, 0.25)), 0.5, S.t === 'M' ? 4 : 3]);
      if (S.a) v.push(['a', 2, 0.4, 12]);
      return v;
    }
    function sonido(rapido) {
      if (!sonando) return;
      var hay = {}, base = f0(), lista = capas(), total = lista.reduce(function (s, c) { return s + c[2]; }, 0), k = Math.min(1, 2.1 / total);
      lista.forEach(function (c) {
        var f = base * c[1], e = espectro(S.tim, S.m + c[3]), v = voces[c[0]];
        hay[c[0]] = 1;
        if (v && v.clave === e[0]) { v.afina(f, rapido); v.nivel(c[2] * k); }
        else { if (v) v.fin(0.18); voces[c[0]] = new Voz(e, f, c[2] * k, v ? 0.18 : 0.12); }
      });
      Object.keys(voces).forEach(function (n) { if (!hay[n]) { voces[n].fin(0.15); delete voces[n]; } });
      volumen();
    }
    function volumen() { if (ctx && sonando) { congela(master.gain, ctx.currentTime); master.gain.setTargetAtTime(2 * Math.pow(S.vol / 100, 1.7), ctx.currentTime, 0.03); } }
    function pantalla(si) {
      if (si && navigator.wakeLock && !(wake && !wake.released)) navigator.wakeLock.request('screen').then(function (w) { if ((sonando || mic) && !(wake && !wake.released)) wake = w; else w.release(); }).catch(function () {});
      else if (!si && wake) { wake.release().catch(function () {}); wake = null; }
    }
    function arranca() {
      if (!AC) return;
      parar.forEach(function (f) { if (f !== detiene) f(); });
      if (!mic) sesion('playback');
      clearTimeout(suspender); audio(); sonando = true; sonido(); pantalla(true); pinta();
    }
    function detiene() {
      if (!sonando) return;
      sonando = false; recPara();
      Object.keys(voces).forEach(function (n) { voces[n].fin(0.25); }); voces = {};
      if (!mic) { pantalla(false); suspender = setTimeout(function () { if (ctx && !sonando && !mic && !otro) ctx.suspend(); }, 2500); }
      pinta();
    }
    parar.push(detiene);

    function nota(m, manual) { while (m < 24) m += 12; while (m > 83) m -= 12; S.m = m; if (manual && rec) recReinicia(); cambio(); }
    function cambio(rapido) { sonido(rapido); pinta(); guarda(); }

    function pinta() {
      var I = INS[S.ins], w = escrita(), r = suma(w, I.g, I.s), transp = I.s !== 0, f = f0(), oct = Math.floor(S.m / 12) - 1, pcw = mod(S.m - I.s, 12);
      $('#tm-dr-i').value = S.ins;
      o.lees.textContent = transp ? T('Tú lees', 'You read') : '';
      o.nota.textContent = txt(w);
      o.acc.textContent = sonando ? T('■ Parar', '■ Stop') : T('▶ Sonar', '▶ Play');
      o.play2.hidden = !mic; o.otra.hidden = !(mic && sonando); o.play2.textContent = sonando ? T('Parar drone', 'Stop drone') : T('Sonar drone', 'Play drone'); $('.tm-dr-mic').classList.toggle('on', !!mic); /* con el micrófono encendido sobra la explicación */
      var d = $('[data-k=play]'); d.classList.toggle('on', sonando);
      d.setAttribute('aria-label', (sonando ? T('Parar el drone', 'Stop the drone') : T('Hacer sonar el drone', 'Play the drone')) + ', ' + txt(w));
      o.real.innerHTML = (transp ? T('Suena', 'Sounds') + ' <strong>' + txt(r) + oct + '</strong>' + T(' (sonido real)', ' (concert pitch)') : T('Suena', 'Sounds') + ' <strong>' + txt(r) + oct + '</strong>') + '<br>' + num(f, 1) + ' Hz';
      o.tnota.textContent = transp ? T('Nota que lees', 'Note you read') : T('Nota', 'Note');
      var e = $('[data-k=enh]'), u = USUAL[pcw]; e.hidden = !u[1];
      if (u[1]) e.textContent = T('Escribir ', 'Write as ') + txt((w[1] > 0 ? BEM : SOST)[pcw]);
      var suenan = {}; capas().forEach(function (c) { if (c[0] === 'q' || c[0] === 't') suenan[mod(pcw + c[3], 12)] = 1; });
      [].forEach.call(el.querySelectorAll('[data-pc]'), function (b) { var pc = +b.getAttribute('data-pc'); b.classList.toggle('sel', pc === pcw); b.classList.toggle('capa', !!suenan[pc] && pc !== pcw); b.setAttribute('aria-pressed', pc === pcw); });
      var nom = { g: txt(w), a: txt(w), q: escribe(w, 4, 7), tM: escribe(w, 2, 4), tm: escribe(w, 2, 3) };
      [].forEach.call(el.querySelectorAll('[data-capa]'), function (b) { var c = b.getAttribute('data-capa'); b.querySelector('small').textContent = nom[c]; b.setAttribute('aria-pressed', c[0] === 't' ? S.t === c[1] : !!S[c]); });
      var mio = $('.tm-dr-atajos').lastChild; mio.hidden = !TIM.hasOwnProperty(I.tim);
      if (!mio.hidden) { mio.setAttribute('data-tim', I.tim); mio.textContent = (!/^(saxo-baritono|requinto|flauta-sol)$/.test(S.ins) ? T('Como el mío: ', 'Like mine: ') : T('El más parecido: ', 'Closest to mine: ')) + (EN ? TIM[I.tim] : TIM[I.tim].toLowerCase()); }
      $('#tm-dr-ti').value = S.tim;
      [].forEach.call(el.querySelectorAll('[data-tim]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tim') === S.tim); });
      [].forEach.call(el.querySelectorAll('[data-a4]'), function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-a4') === S.a4); });
      [].forEach.call(el.querySelectorAll('[data-j]'), function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-j') === S.justa); });
      $('#tm-dr-v').value = S.vol; o.vol.textContent = S.vol + (EN ? '%' : ' %');
      $('#tm-dr-a4').value = S.a4; o.a4.textContent = S.a4 + ' Hz';
      $('#tm-dr-ct').value = S.ct; o.ct.textContent = signo(S.ct) + cts(S.ct);
      o.rafi.textContent = T('La4 = ', 'A4 = ') + S.a4 + ' Hz' + (S.ct ? ' · ' + signo(S.ct) + cts(S.ct) : '') + ' · ' + (S.justa ? T('justa', 'just') : T('temperada', 'equal temperament'));
      var grave = S.tim === 'puro' && f < 160; o.aviso.hidden = !grave;
      if (grave) o.aviso.textContent = T('El altavoz de un móvil casi no reproduce una nota tan grave con el timbre Puro. Usa auriculares, sube una octava o cambia de timbre.', 'A phone speaker can barely reproduce a note this low with the Pure sound. Use headphones, go up an octave or choose another sound.');
      recPinta(); micBoton();
    }

    /* Recorrido */
    var rec = null;
    function recSig() {
      if (rec.paso) { var n = S.m + rec.paso; while (n > rec.base + 6) n -= 12; return n; }
      if (!rec.cola.length) { for (var i = 0; i < 12; i++) if (rec.base - 5 + i !== S.m) rec.cola.push(rec.base - 5 + i); for (var j = rec.cola.length - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)), x = rec.cola[j]; rec.cola[j] = rec.cola[k]; rec.cola[k] = x; } }
      return rec.cola[0];
    }
    function recReinicia() { rec.t0 = performance.now(); rec.base = Math.max(29, Math.min(77, S.m)); rec.cola = []; rec.sig = recSig(); }
    function recPon() {
      rec = { paso: +$('#tm-dr-or').value, seg: +$('#tm-dr-se').value, cola: [] }; recReinicia();
      rec.id = setInterval(function () {
        var p = (performance.now() - rec.t0) / 1000 / rec.seg;
        if (p >= 1) { S.m = rec.sig; if (!rec.paso) rec.cola.shift(); rec.t0 = performance.now(); rec.sig = recSig(); p = 0; cambio(); }
        $('.tm-dr-barra i').style.transform = 'scaleX(' + p.toFixed(3) + ')';
      }, 200);
    }
    function recPara() { if (rec) { clearInterval(rec.id); rec = null; $('.tm-dr-barra i').style.transform = 'scaleX(0)'; } }
    function recPinta() {
      $('[data-k=rec]').textContent = rec ? T('Parar el recorrido', 'Stop the cycle') : T('Empezar el recorrido', 'Start the cycle');
      var t = '';
      if (rec) { var real = S.m; S.m = rec.sig; t = T('Ahora ', 'Now ') + '<strong>'; var sig = txt(escrita()); S.m = real; t += txt(escrita()) + '</strong> · ' + T('después ', 'next ') + '<strong>' + sig + '</strong>'; }
      else t = T('Empieza en la nota elegida y pasa por las doce. Sirve para hacer escalas o notas largas en todos los tonos sin soltar el instrumento.', 'It starts on the chosen note and goes through all twelve, so you can play scales or long tones in every key without putting your instrument down.');
      if (o.rec.innerHTML !== t) o.rec.innerHTML = t;
    }

    /* Micrófono: un AudioWorklet entrega a la vez lo que entra por él y lo que suena, muestra a muestra */
    var DOS = 'registerProcessor("tm-dos",class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0;this.v=true;this.port.onmessage=()=>{this.v=false}}process(i){var y=i[0][0],x=i[1][0];for(var k=0;k<128;k++){this.b[this.n]=y?y[k]:0;this.b[1024+this.n]=x?x[k]:0;if(++this.n===1024){this.port.postMessage(this.b);this.n=0}}return this.v}})';
    var dosListo = null;
    var mic = null, hist = [];
    function micBoton() { var b = $('[data-k=mic]'); b.textContent = mic ? T('Apagar micrófono', 'Turn off mic') : T('Encender el micrófono', 'Turn on the microphone'); b.setAttribute('aria-pressed', !!mic); }
    function micTexto(h, err) { o.mic.classList.toggle('tm-dr-err', !!err); if (err) o.mic.setAttribute('role', 'alert'); else o.mic.removeAttribute('role'); if (o.mic.innerHTML !== h) o.mic.innerHTML = h; }
    var ESPERA = T('<strong>Espera sin tocar…</strong> Estoy aprendiendo cómo suena aquí el drone.', '<strong>Wait, don’t play yet…</strong> Learning how the drone sounds in this room.');
    /* los avisos se leen también en voz alta; las medidas no, que cambian sin parar */
    function micAviso(h) { micTexto(h); var t = o.mic.textContent; if (o.micav.textContent !== t) o.micav.textContent = t; }
    var micPide = false;
    function micOn() {
      if (micPide) return;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !AC) return micTexto(T('Este navegador no permite usar el micrófono.', 'This browser does not allow microphone access.'), 1);
      micPide = micActivo = true; sesion('play-and-record');
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(function (st) {
        micPide = false; clearTimeout(suspender); audio();
        var N = 16384 * diezmo(ctx.sampleRate), src = ctx.createMediaStreamSource(st), yo;
        mic = yo = { st: st, src: src, x: new Float32Array(N), y: new Float32Array(N), R: new Resta(N, ctx.sampleRate), ult: 0, n: 0 }; hist = [];
        if (!dosListo) dosListo = ctx.audioWorklet ? ctx.audioWorklet.addModule(URL.createObjectURL(new Blob([DOS], { type: 'text/javascript' }))) : Promise.reject(new Error('AudioWorklet'));
        dosListo.then(function () {
          if (mic !== yo) return;
          var nd = yo.nd = new AudioWorkletNode(ctx, 'tm-dos', { numberOfInputs: 2, numberOfOutputs: 1, channelCount: 1, channelCountMode: 'explicit' }), mudo = ctx.createGain();
          mudo.gain.value = 0; src.connect(nd, 0, 0); master.connect(nd, 0, 1); nd.connect(mudo); mudo.connect(ctx.destination); yo.mudo = mudo;
          nd.port.onmessage = function (m) { [yo.y, yo.x].forEach(function (b, i) { b.copyWithin(0, 1024); b.set(m.data.subarray(i * 1024, i * 1024 + 1024), N - 1024); }); yo.n++; };
          (function sigue() { /* en un móvil lento se mide menos veces, para no atascar la pantalla */
            var t = performance.now(); escucha(); t = performance.now() - t;
            if (mic === yo) yo.id = setTimeout(sigue, Math.max(70 - t, t));
          })();
        }).catch(function () { dosListo = null; if (mic !== yo) return; micOff(); micTexto(T('Este navegador es antiguo y no permite medir la afinación. Actualízalo y vuelve a probar.', 'This browser is too old to measure your pitch. Update it and try again.'), 1); });
        pantalla(true); pinta();
        micAviso(sonando ? ESPERA : T('Te escucho. Haz sonar el drone y toca una nota larga.', 'Listening. Start the drone and play a long note.'));
      }).catch(function (e) {
        micPide = micActivo = false; sesion('playback');
        micTexto(e.name === 'NotAllowedError' ? T('No hay permiso para usar el micrófono. Actívalo en el icono que hay junto a la dirección de la página.', 'Microphone permission was denied. Turn it on from the icon next to the page address.') : e.name === 'NotFoundError' ? T('No se ha encontrado ningún micrófono.', 'No microphone was found.') : T('No se ha podido abrir el micrófono. Comprueba que no lo esté usando otra aplicación.', 'The microphone could not be opened. Check that no other app is using it.'), 1);
      });
    }
    function micOff() {
      if (!mic) return;
      clearTimeout(mic.id); mic.src.disconnect(); if (mic.nd) { mic.nd.port.onmessage = null; mic.nd.port.postMessage(0); master.disconnect(mic.nd); mic.nd.disconnect(); mic.mudo.disconnect(); } mic.st.getTracks().forEach(function (t) { t.stop(); }); mic = null; micActivo = false;
      sesion('playback'); $('.tm-dr-aguja').setAttribute('data-v', 0); micAviso('');
      if (!sonando) { pantalla(false); if (ctx && !otro) ctx.suspend(); }
      pinta();
    }
    function escucha() {
      if (mic.n * 1024 < mic.y.length) return; /* aún no hay una ventana entera */
      var ah = performance.now(), ag = $('.tm-dr-aguja'), sr = ctx.sampleRate, cl = [S.m, S.g, S.q, S.t, S.a, S.justa, S.tim, S.a4, S.ct].join();
      if (mic.R.clave !== cl) { mic.R.pon(cl); hist = []; }
      var p = mic.R.pasa(mic.x, mic.y, ah, !sonando);
      if (p.estado === 'cola') { hist = []; return; }
      if (!p.b) {
        hist = []; ag.setAttribute('data-v', 0); mic.av = 1;
        return micAviso(p.estado === 'ruido' ? T('<strong>Oigo algo más que el drone.</strong> Quédate un momento en silencio.', '<strong>I hear something besides the drone.</strong> Stay quiet for a moment.') : ESPERA);
      }
      if (mic.av) { mic.av = 0; micAviso(T('<strong>Ya puedes tocar.</strong> Haz una nota larga.', '<strong>You can play now.</strong> Hold a long note.')); }
      var f = altura(p.b, sr, p.estado === 'listo' ? 0.001 : 0);
      if (p.estado === 'listo') {
        f = mic.R.limpia(f, function (b) { return altura(b, sr, 0.001); });
        if (!mic.R.sigue(f, capas().map(function (c) { return f0() * c[1]; }))) f = 0;
      }
      if (!f) { if (ah - mic.ult > 900) { hist = []; ag.setAttribute('data-v', 0); } return; }
      if (hist.length && Math.abs(Math.log(f / hist[hist.length - 1]) / Math.LN2) > 0.04) hist = [];
      hist.push(f); if (hist.length > 7) hist.shift();
      if (hist.length < 3) return;
      mic.ult = ah;
      var fm = hist.slice().sort(function (a, b) { return a - b; })[hist.length >> 1], r = analiza(fm, f0(), S.justa);
      var w = escribe(escrita(), INTERV[r.i][1], r.i), d = Math.round(r.d), I = INS[S.ins];
      /* semitonos desde el drone, con sus octavas, y nota real (la que marca un afinador) */
      var sem = 12 * Math.round((1200 * Math.log(fm / f0()) / Math.LN2 - r.i * 100) / 1200) + r.i;
      var real = txt(suma(suma(escrita(), INTERV[r.i][1], r.i), I.g, I.s)) + (Math.floor((S.m + sem) / 12) - 1);
      var notas = I.s ? T('Tú lees', 'You read') + ' <strong>' + w + '</strong> · ' + T('suena', 'sounds') + ' <strong>' + real + '</strong>' : '<strong>' + real + '</strong>';
      var nomInt = r.i === 6 && sem < 0 ? T('5.ª disminuida', 'Diminished 5th') : r.i ? INTERV[sem < 0 ? 12 - r.i : r.i][0] : sem ? T('Octava', 'Octave') : T('Unísono', 'Unison');
      if (sem < 0) nomInt += T(' por debajo', ' below'); /* bajo el drone, el intervalo es el inverso: Sol bajo Do es una 4.ª */
      ag.setAttribute('data-v', 1); ag.querySelector('i').style.left = Math.max(1, Math.min(99, 50 + r.d)) + '%';
      micTexto(notas + '<br>' + nomInt + ' · ' + (Math.abs(d) <= 5 ? T('afinada', 'in tune') : Math.abs(d) + cts(d) + ' ' + (d > 0 ? T('alta', 'sharp') : T('baja', 'flat'))) + (r.bat !== null && r.bat < 15 && (S.tim !== 'puro' || r.p === 1) ? /* sin armónicos en el drone, solo baten el unísono y las octavas graves */ ' · ' + num(r.bat, 1) + T(' batidos por segundo', ' beats per second') : ''));
    }

    /* Controles */
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b)) return;
      var k = b.getAttribute('data-k'), v;
      if (k === 'play') sonando ? detiene() : arranca();
      else if (k === 'st-') nota(S.m - 1, 1); else if (k === 'st+') nota(S.m + 1, 1);
      else if (k === 'oc-') nota(S.m - 12 < 24 ? S.m : S.m - 12, 1); else if (k === 'oc+') nota(S.m + 12 > 83 ? S.m : S.m + 12, 1);
      else if (k === 'enh') { S.enh = S.enh ? 0 : 1; cambio(); }
      else if (k === 'ct0') { S.ct = 0; cambio(); }
      else if (k === 'mic') mic ? micOff() : micOn();
      else if (k === 'otra') { if (mic) mic.R.olvida(); }
      else if (k === 'rec') { if (rec) { recPara(); pinta(); } else { if (!sonando) arranca(); recPon(); pinta(); } }
      else if (k === 'link') enlace(b);
      else if ((v = b.getAttribute('data-pc')) !== null) { var tr = INS[S.ins].s; nota(12 * Math.floor((S.m - tr) / 12) + +v + tr, 1); /* octava contada en lo escrito */ }
      else if ((v = b.getAttribute('data-capa'))) { if (v[0] === 't') S.t = S.t === v[1] ? 0 : v[1]; else S[v] = S[v] ? 0 : 1; cambio(); }
      else if ((v = b.getAttribute('data-tim'))) { S.tim = v; cambio(); }
      else if ((v = b.getAttribute('data-a4'))) { S.a4 = +v; cambio(); }
      else if ((v = b.getAttribute('data-j')) !== null) { S.justa = +v; cambio(); }
    });
    $('#tm-dr-i').addEventListener('change', function () { /* se conserva la nota que se lee, en una octava cómoda del instrumento nuevo */
      var pc = mod(S.m - INS[S.ins].s, 12);
      S.ins = this.value; nota(doDe(S.ins) + pc, 1);
    });
    $('#tm-dr-ti').addEventListener('change', function () { S.tim = this.value; cambio(); });
    $('#tm-dr-v').addEventListener('input', function () { S.vol = +this.value; o.vol.textContent = S.vol + (EN ? '%' : ' %'); volumen(); guarda(); });
    $('#tm-dr-a4').addEventListener('input', function () { S.a4 = +this.value; cambio(1); });
    $('#tm-dr-ct').addEventListener('input', function () { S.ct = +this.value; cambio(1); });
    ['#tm-dr-or', '#tm-dr-se'].forEach(function (s) { $(s).addEventListener('change', function () { if (rec) { recPara(); recPon(); pinta(); } }); });
    /* El teclado solo actúa con el foco dentro de la herramienta y el botón de sonar a la vista: fuera, las flechas desplazan la página */
    el.addEventListener('keydown', function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey || ev.shiftKey || /^(SELECT|INPUT)$/.test(ev.target.tagName)) return;
      var caja = $('[data-k=play]').getBoundingClientRect(); if (caja.bottom < 0 || caja.top > window.innerHeight) return;
      var h = { p: function () { if (!ev.repeat) sonando ? detiene() : arranca(); }, ArrowLeft: function () { nota(S.m - 1, 1); }, ArrowRight: function () { nota(S.m + 1, 1); }, ArrowUp: function () { if (S.m + 12 <= 83) nota(S.m + 12, 1); }, ArrowDown: function () { if (S.m - 12 >= 24) nota(S.m - 12, 1); } }[ev.key === 'P' ? 'p' : ev.key];
      if (h) { ev.preventDefault(); h(); }
    });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && (sonando || mic)) { if (ctx.state !== 'running') ctx.resume(); pantalla(true); } });
    function enlace(b) {
      var c = []; ['g', 'q', 'a'].forEach(function (k) { if (S[k]) c.push(k); }); if (S.t) c.push('t' + S.t);
      var u = location.origin + location.pathname + '?i=' + S.ins + '&m=' + S.m + '&c=' + c.join(',') + '&t=' + S.tim + '&a4=' + S.a4 + '&ct=' + S.ct + '&j=' + S.justa + '&e=' + S.enh;
      var t = b.textContent, ok = function () { b.textContent = T('Enlace copiado', 'Link copied'); setTimeout(function () { b.textContent = t; }, 1800); }, mal = function () { window.prompt(T('Copia este enlace:', 'Copy this link:'), u); };
      if (navigator.clipboard) navigator.clipboard.writeText(u).then(ok, mal); else mal();
    }
    pinta();
    if (!window.tmDroneEspectros) window.addEventListener('load', function () { sonido(); }); /* los espectros llegan con defer */
  }

  /* ── Resta del drone, para medir sin auriculares ───────────
     x = lo que sale por el altavoz, y = lo que entra por el micrófono. Aprende H = Y/X en cada frecuencia y resta H·X;
     no se decide por armónicos porque en el unísono y la octava los del drone y los del músico coinciden. */
  function fft(re, im, inv) {
    var n = re.length, i, j = 0, k, L; 
    for (i = 1; i < n; i++) { k = n >> 1; for (; j & k; k >>= 1) j ^= k; j ^= k; if (i < j) { var t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    if (!fft.c || fft.n !== n) { fft.n = n; fft.c = new Float64Array(n / 2); fft.s = new Float64Array(n / 2); for (i = 0; i < n / 2; i++) { fft.c[i] = Math.cos(2 * Math.PI * i / n); fft.s[i] = -Math.sin(2 * Math.PI * i / n); } }
    for (L = 2; L <= n; L <<= 1) { var h = L >> 1, p = n / L; for (i = 0; i < n; i += L) for (k = 0; k < h; k++) { var c = fft.c[k * p], s = inv ? -fft.s[k * p] : fft.s[k * p], a = i + k, b = a + h, xr = re[b] * c - im[b] * s, xi = re[b] * s + im[b] * c; re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi; } }
  }
  function Resta(N, sr) {
    this.N = N; this.sr = sr; this.M = N / 2; this.w = new Float64Array(N);
    for (var i = 0; i < N; i++) this.w[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N);
    this.ini = Math.floor(N * 0.63); this.sal = N / 4; this.memo = {}; this.G = null; this.pon('');
  }
  Resta.prototype.nuevo = function () { var M = this.M; return { yr: new Float64Array(M), yi: new Float64Array(M), xx: new Float64Array(M), hr: new Float64Array(M), hi: new Float64Array(M), n: 0, listo: false, suelo: 0, malos: 0 }; };
  Resta.prototype.pon = function (clave) { if (Object.keys(this.memo).length > 14) this.memo = {}; this.clave = clave; this.e = this.memo[clave] || (this.memo[clave] = this.nuevo()); this.espera = null; };
  Resta.prototype.olvida = function () { this.memo = {}; this.G = null; this.pon(this.clave); };
  /* x, y: últimas N muestras; ms: hora; parado: el drone no suena. → {estado: 'solo' (sin drone) | 'cola' | 'espera' | 'aprende' | 'ruido' | 'listo', b: trozo limpio, resto (rms)} */
  Resta.prototype.pasa = function (x, y, ms, parado) {
    var N = this.N, M = this.M, w = this.w, re = new Float64Array(N), im = new Float64Array(N), i, sx = 0, sy = 0, e = this.e, out = new Float32Array(this.sal);
    for (i = 0; i < N; i++) { re[i] = y[i] * w[i]; im[i] = x[i] * w[i]; sx += x[i] * x[i]; sy += y[i] * y[i]; }
    var ry = Math.sqrt(sy / N), rx = Math.sqrt(sx / N);
    if (parado && rx > 0.002) { this.espera = null; return { estado: 'cola' }; } /* el drone se está apagando: ni medir ni aprender */
    if (parado || rx < 1e-4) { this.espera = null; for (i = 0; i < this.sal; i++) out[i] = y[N - this.sal + i]; return { estado: 'solo', b: out, eco: 0, resto: ry, db: 0 }; }
    /* G = cuánto del drone llega al micro. Con auriculares no llega nada: no hay que aprender */
    if (!e.listo && this.G !== null && this.G * rx < 0.0008) { e.listo = true; e.suelo = 0.0008; this.espera = -1e9; }
    if (this.espera === null) this.espera = ms;
    if (ms - this.espera < 650) return { estado: 'espera', eco: ry, resto: ry, db: 0 }; /* el drone aún está entrando en la ventana */
    fft(re, im);
    var Yr = new Float64Array(M), Yi = new Float64Array(M), Xr = new Float64Array(M), Xi = new Float64Array(M), mx = 0;
    for (i = 1; i < M; i++) { var j = N - i; Yr[i] = (re[i] + re[j]) / 2; Yi[i] = (im[i] - im[j]) / 2; Xr[i] = (im[i] + im[j]) / 2; Xi[i] = (re[j] - re[i]) / 2; mx = Math.max(mx, Xr[i] * Xr[i] + Xi[i] * Xi[i]); }
    var eps = mx * 1e-9, rs = 0, yy = 0, hz = this.sr / N, b0 = Math.ceil(30 / hz);
    if (!e.listo) {
      for (i = 1; i < M; i++) { e.yr[i] += Yr[i] * Xr[i] + Yi[i] * Xi[i]; e.yi[i] += Yi[i] * Xr[i] - Yr[i] * Xi[i]; e.xx[i] += Xr[i] * Xr[i] + Xi[i] * Xi[i]; }
      e.n++; if (e.t0 === undefined) e.t0 = ms;
      for (i = 1; i < M; i++) { e.hr[i] = e.yr[i] / (e.xx[i] + eps * e.n); e.hi[i] = e.yi[i] / (e.xx[i] + eps * e.n); }
    }
    var Rr = new Float64Array(N), Ri = new Float64Array(N), Dr = new Float64Array(M), Di = new Float64Array(M);
    for (i = b0; i < M; i++) {
      Dr[i] = Yr[i] - (e.hr[i] * Xr[i] - e.hi[i] * Xi[i]); Di[i] = Yi[i] - (e.hr[i] * Xi[i] + e.hi[i] * Xr[i]);
      rs += Dr[i] * Dr[i] + Di[i] * Di[i]; yy += Yr[i] * Yr[i] + Yi[i] * Yi[i];
      Rr[i] = Dr[i]; Ri[i] = Di[i]; Rr[N - i] = Dr[i]; Ri[N - i] = -Di[i];
    }
    var k = Math.sqrt(2 / (N * N * 0.375)), resto = Math.sqrt(rs) * k, eco = Math.sqrt(yy) * k, r = { eco: eco, resto: resto, db: 10 * Math.log10(yy / (rs + 1e-20)) };
    if (!e.listo) {
      e.max = Math.max(e.max || 0, resto);
      if (ms - e.t0 < 1300) { r.estado = 'aprende'; return r; }
      if (resto > 0.004 && resto > eco * 0.3) {
        if (this.G === null) { this.memo[this.clave] = this.e = this.nuevo(); r.estado = 'ruido'; return r; }
        /* Ha cambiado la nota con el músico tocando: lo aprendido vale salvo donde coinciden sus armónicos y los del drone. Ahí se le
           pone un tope, lo que suele llegar del drone, y se corrige sobre la marcha */
        e.prov = true; e.suelo = this.G * rx * 0.1; rs = 0;
        for (i = b0; i < M; i++) {
          var c = 2 * this.G / (Math.sqrt(e.hr[i] * e.hr[i] + e.hi[i] * e.hi[i]) + 1e-12); if (c < 1) { e.hr[i] *= c; e.hi[i] *= c; }
          Dr[i] = Yr[i] - (e.hr[i] * Xr[i] - e.hi[i] * Xi[i]); Di[i] = Yi[i] - (e.hr[i] * Xi[i] + e.hi[i] * Xr[i]); rs += Dr[i] * Dr[i] + Di[i] * Di[i];
          Rr[i] = Rr[N - i] = Dr[i]; Ri[i] = Di[i]; Ri[N - i] = -Di[i];
        }
        r.resto = resto = Math.sqrt(rs) * k;
      }
      e.listo = true; if (!e.prov) e.suelo = Math.max(resto, 0.0005);
    }
    fft(Rr, Ri, true);
    for (i = 0; i < this.sal; i++) { var q = this.ini + i; out[i] = Rr[q] / N / w[q]; }
    r.estado = 'listo'; r.b = out; r.toca = resto > Math.max(0.0012, e.suelo * 2.2);
    var hx = 0; for (i = b0; i < M; i++) { var hh = (e.hr[i] * e.hr[i] + e.hi[i] * e.hi[i]) * (Xr[i] * Xr[i] + Xi[i] * Xi[i]); hx += hh; }
    r.previsto = Math.sqrt(hx) * k;
    if (e.prov) { r.previsto = this.G * rx; if (resto < r.previsto * 0.3) e.prov = false; }
    else if (e.n && !r.toca) this.G = r.previsto / rx; this.u = { Xr: Xr, Xi: Xi, Dr: Dr, Di: Di, mx: mx, b0: b0, r: r };
    return r;
  };
  /* Una octava o una quinta sobre un resto del drone dan un período común más grave (8.ª → «unísono»). Si los armónicos que sobran
     no pasan de lo que dejaría el drone, se quitan y se vuelve a medir. mide(b) → altura */
  Resta.prototype.limpia = function (f, mide) {
    if (!f || !this.u.r.toca) return f;
    var u = this.u, e = this.e, N = this.N, hz = this.sr / N, i, z, V = [2, 3];
    for (z = 0; z < 2; z++) {
      var n = V[z], En = 0, Pn = 0, Em = 0, quita = [];
      for (i = u.b0; i < this.M; i++) {
        var h = Math.round(i * hz / f), E = u.Dr[i] * u.Dr[i] + u.Di[i] * u.Di[i], cerca = Math.abs(i * hz - h * f) < 3 * hz + 0.004 * h * f;
        if (h && h % n === 0 && cerca) Em += E;
        else { quita.push(i); if (h && cerca) { En += E; Pn += (e.hr[i] * e.hr[i] + e.hi[i] * e.hi[i]) * (u.Xr[i] * u.Xr[i] + u.Xi[i] * u.Xi[i]); } }
      }
      if (En < (e.prov ? 0.05 : u.r.resto > 1.2 * u.r.previsto ? 0.5 : 0.15) * Pn && Em > 3 * En) {
        var re = new Float64Array(N), im = new Float64Array(N), out = new Float32Array(this.sal), q;
        for (i = u.b0; i < this.M; i++) { re[i] = re[N - i] = u.Dr[i]; im[i] = u.Di[i]; im[N - i] = -u.Di[i]; }
        quita.forEach(function (i) { re[i] = im[i] = re[N - i] = im[N - i] = 0; });
        fft(re, im, true);
        for (i = 0; i < this.sal; i++) { q = this.ini + i; out[i] = re[q] / N / this.w[q]; }
        q = mide(out); return q > f * 1.5 ? q : f;
      }
    }
    return f;
  };
  /* Después de medir la altura f (0 si no hay): decide si es el músico y sigue aprendiendo donde él no suena, porque al moverse cambian los rebotes de la sala.
     vs = frecuencias de las voces del drone. → true si lo medido es el músico */
  Resta.prototype.sigue = function (f, vs) {
    var u = this.u, e = this.e, r = u.r, hz = this.sr / this.N, i, es = r.toca && f > 0;
    if (es && r.resto < r.previsto * (e.prov ? 1.5 : 0.55)) for (i = 0; i < vs.length; i++) { /* flojo y clavado en un armónico (o submúltiplo) del drone: es un resto del drone */
      var q = f / vs[i], n = q >= 1 ? q / Math.round(q) : Math.round(1 / q) * q;
      if (Math.abs(1200 * Math.log(n) / Math.LN2) < 4) es = false;
    }
    if (r.toca && !es) { if (!this.dudas) this.dudas = 0; this.dudas++; } else this.dudas = 0;
    if (r.toca && !es && !f && this.dudas < 8) return false; /* un ataque o un ruido suelto: ni caso */
    var mu = es ? 0.06 : 0.1;
    for (i = u.b0; i < this.M; i++) {
      if (es) { var h = Math.round(i * hz / f); if (h && Math.abs(i * hz - h * f) < 4 * hz + 0.004 * h * f) continue; }
      var d = u.Xr[i] * u.Xr[i] + u.Xi[i] * u.Xi[i] + u.mx * 1e-6;
      e.hr[i] += mu * (u.Dr[i] * u.Xr[i] + u.Di[i] * u.Xi[i]) / d; e.hi[i] += mu * (u.Di[i] * u.Xr[i] - u.Dr[i] * u.Xi[i]) / d;
    }
    if (!r.toca) e.suelo += 0.03 * (Math.max(r.resto, 0.0004) - e.suelo);
    return es;
  };

  /* ── Altura (YIN) e intervalo respecto al drone ────────── */
  /* Las interfaces de audio a 88-192 kHz se reducen a 44-48: si no, en la ventana no caben las notas graves */
  function diezmo(sr) { for (var q = 1; sr / q > 50000;) q *= 2; return q; }
  function altura(b, sr, umbral) { /* umbral: rms por debajo del cual no hay nota */
    var q = diezmo(sr);
    if (q > 1) {
      var r = new Float32Array(Math.floor(b.length / q));
      for (var k = 0; k < r.length; k++) { for (var j = 0; j < q; j++) r[k] += b[k * q + j]; r[k] /= q; }
      b = r; sr /= q;
    }
    var W = 2048, tmin = Math.floor(sr / 4700), tmax = Math.min(W - 1, Math.floor(sr / 38)), i, t, s = 0;
    for (i = 0; i < b.length; i++) s += b[i] * b[i];
    if (Math.sqrt(s / b.length) < (umbral || 0.005)) return 0;
    var d = new Float32Array(tmax + 1), e = new Float32Array(tmax + 1), ac = 0; d[0] = 1;
    for (t = 1; t <= tmax; t++) { s = 0; for (i = 0; i < W; i++) { var x = b[i] - b[i + t]; s += x * x; } ac += s; e[t] = s; d[t] = ac ? s * t / ac : 1; }
    /* Un umbral fijo toma por buena la mitad del período si la nota tiene mucho 2.º armónico (tuba, fagot…) y la lee
       una octava alta. Se elige el primer mínimo casi tan bueno como el mejor, ya interpolado para no fallar en los agudos. */
    var min = [], mejor = 0.35;
    for (t = Math.max(2, tmin); t < tmax; t++) if (d[t] <= d[t - 1] && d[t] < d[t + 1]) {
      var den = d[t - 1] - 2 * d[t] + d[t + 1], dt = (d[t - 1] - d[t + 1]) / (2 * den), v = d[t] - (d[t - 1] - d[t + 1]) * dt / 4;
      min.push([t + dt, v]); if (v < mejor) mejor = v;
    }
    if (mejor === 0.35) return 0;
    for (i = 0; i < min.length; i++) if (min[i][1] <= mejor + 0.03 + 12 / (min[i][0] * min[i][0])) return sr / afina(e, min[i][0], tmax); /* en los agudos el período son pocas muestras: más margen */
    return 0;
  }
  /* Medida fina: el mismo mínimo, buscado 2, 4, 8… períodos más allá, reparte el error de medida entre todos ellos */
  function afina(e, t0, tmax) {
    for (var k = 1, t = t0; ; k *= 2) {
      var j = Math.round(t * k);
      if (j + 2 > tmax) return t;
      if (e[j - 1] < e[j]) j--; else if (e[j + 1] < e[j]) j++;
      var den = e[j - 1] - 2 * e[j] + e[j + 1], dt = den > 0 ? (e[j - 1] - e[j + 1]) / (2 * den) : 9;
      if (Math.abs(dt) > 1 || Math.abs((j + dt) / k / t - 1) > 0.02) return t;
      t = (j + dt) / k;
    }
  }
  function analiza(f, base, justa) {
    var c = 1200 * Math.log(f / base) / Math.LN2, r = mod(c, 1200), mejor = null;
    INTERV.forEach(function (x, i) {
      var obj = justa && x[2] ? centsPuros(x[2]) : i * 100, d = mod(r - obj + 600, 1200) - 600;
      if (!mejor || Math.abs(d) < Math.abs(mejor.d)) mejor = { i: i, d: d };
    });
    var z = INTERV[mejor.i][2]; mejor.bat = null;
    if (z) { /* batidos entre el armónico p del drone y el q de la nota, contando la octava */
      var k = Math.round((c - centsPuros(z)) / 1200), p = z[0] * (k > 0 ? Math.pow(2, k) : 1), q = z[1] * (k < 0 ? Math.pow(2, -k) : 1);
      while (p % 2 === 0 && q % 2 === 0) { p /= 2; q /= 2; }
      if (p <= 8 && q <= 8) { mejor.bat = Math.abs(q * f - p * base); mejor.p = p; }
    }
    return mejor;
  }

  /* ── Demostración de los batidos ───────────────────────── */
  var otro = false;
  function montaBat(el) {
    var BASE = 220, D = { r: [1, 1], c: 12 }, voces = null;
    var OPS = [[T('Unísono', 'Unison'), [1, 1], 0], [T('Quinta', 'Fifth'), [3, 2], 700], [T('Tercera mayor', 'Major third'), [5, 4], 400]];
    el.innerHTML = '<div class="tm-dr-fila">' + OPS.map(function (x, i) { return '<button type="button" class="tm-dr-b" data-i="' + i + '">' + x[0] + '</button>'; }).join('') + '</div>'
      + '<canvas width="800" height="180" aria-hidden="true"></canvas><p data-o="t" aria-live="polite"></p>'
      + '<label for="tm-dr-bc">' + T('Desafina la segunda nota', 'Detune the second note') + '</label><input type="range" id="tm-dr-bc" min="-30" max="30" step="1" value="12">'
      + '<div class="tm-dr-fila"><button type="button" class="tm-dr-b" data-k="p"></button><button type="button" class="tm-dr-b" data-k="0">' + T('Afinarla del todo', 'Tune it exactly') + '</button><button type="button" class="tm-dr-b" data-k="t">' + T('Ponerla como en el piano', 'Tune it like a piano') + '</button></div>';
    var sel = 0, cv = el.querySelector('canvas'), g = cv.getContext('2d'), ran = el.querySelector('input');
    function piano() { return OPS[sel][2] - centsPuros(D.r); }
    function f2() { return BASE * D.r[0] / D.r[1] * Math.pow(2, D.c / 1200); }
    function pinta() {
      var b = Math.abs(D.r[1] * f2() - D.r[0] * BASE), n = Math.round(D.c * 10) / 10;
      [].forEach.call(el.querySelectorAll('[data-i]'), function (x) { x.setAttribute('aria-pressed', +x.getAttribute('data-i') === sel); });
      el.querySelector('[data-k=p]').textContent = otro ? T('■ Parar', '■ Stop') : T('▶ Escuchar', '▶ Listen');
      el.querySelector('[data-k=t]').hidden = sel === 0;
      ran.setAttribute('aria-valuetext', n + cts(n));
      el.querySelector('p').innerHTML = '<strong>' + (b < 0.05 ? T('Sin batidos', 'No beats') : num(b, 1) + T(' batidos por segundo', ' beats per second')) + '</strong> · ' + (n ? num(Math.abs(n), n % 1 ? 1 : 0) + ' cents ' + (n > 0 ? T('alta', 'sharp') : T('baja', 'flat')) : T('afinada', 'in tune'));
      g.clearRect(0, 0, 800, 180); g.fillStyle = '#8b6914'; g.beginPath(); g.moveTo(0, 90);
      var x, a; for (x = 0; x <= 800; x += 2) { a = 12 + 66 * Math.abs(Math.cos(Math.PI * b * x / 800 * 2)); g.lineTo(x, 90 - a); }
      for (x = 800; x >= 0; x -= 2) { a = 12 + 66 * Math.abs(Math.cos(Math.PI * b * x / 800 * 2)); g.lineTo(x, 90 + a); }
      g.fill();
      if (voces) voces[1].afina(f2(), 1);
    }
    function suena() {
      parar.forEach(function (f) { if (f !== calla) f(); });
      sesion('playback'); audio(); otro = true;
      var e = ['organo', ORGANO, null]; voces = [new Voz(e, BASE, 0.9, 0.1), new Voz(e, f2(), 0.9, 0.1)];
      congela(master.gain, ctx.currentTime); master.gain.setTargetAtTime(1.1, ctx.currentTime, 0.03); pinta();
    }
    function calla() { if (!voces) return; voces.forEach(function (v) { v.fin(0.15); }); voces = null; otro = false; pinta(); }
    parar.push(calla);
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return; var k = b.getAttribute('data-k'), i = b.getAttribute('data-i');
      if (i !== null) { sel = +i; D.r = OPS[sel][1]; D.c = sel ? piano() : 12; }
      else if (k === 'p') { if (AC) otro ? calla() : suena(); return; }
      else D.c = k === '0' ? 0 : piano();
      ran.value = D.c; pinta();
    });
    ran.addEventListener('input', function () { D.c = +this.value; pinta(); });
    pinta();
  }

  window.tmDrone = { altura: altura, Resta: Resta, analiza: analiza, suma: suma, escribe: escribe, txt: txt, INS: INS, USUAL: USUAL, ctx: function () { return ctx; }, salida: function () { return master; } };
  estilos();
  [].forEach.call(document.querySelectorAll('.tm-dr'), monta);
  function resto() { [].forEach.call(document.querySelectorAll('.tm-dr-bat'), montaBat); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', resto); else resto();
})();
