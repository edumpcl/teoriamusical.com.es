/* Motor — Construir Escala CON ARMADURA (2 fases: armadura + escala)
   Fase 1: el alumno dibuja la armadura a mano (herramienta ♯/♭ + clic en el
           pentagrama, en orden), como en el ejercicio de Dibujar la armadura.
   Fase 2: con la armadura ya puesta, escribe la escala; las notas heredan la
           armadura y solo se marca con ♮/♯/♭ lo que se desvía de ella. */
(function () {
  'use strict';

  /* Reparte los elementos barajados y no repite ninguno hasta que han salido todos. Al volver a barajar,
     los últimos que han salido (un tercio) no pueden estar entre los primeros. */
  function mezclar(lista) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function crearBolsa(lista) {
    var cola = [], ultimos = [], n = Math.floor(lista.length / 3);
    return function () {
      if (!cola.length) {
        var a = mezclar(lista);
        var otros = a.filter(function (x) { return ultimos.indexOf(x) === -1; });
        var recientes = a.filter(function (x) { return ultimos.indexOf(x) !== -1; });
        cola = otros.slice(0, n).concat(mezclar(otros.slice(n).concat(recientes)));
      }
      var x = cola.shift();
      ultimos.push(x); if (ultimos.length > n) ultimos.shift();
      return x;
    };
  }


  const EN = document.documentElement.lang === 'en';
  const T = (es, en) => EN ? en : es;
  /* Los nombres de escala siguen siendo internos en castellano (claves de la lógica);
     solo se traducen al mostrarlos (dispName) */
  const NOTE_EN = { Do: 'C', Re: 'D', Mi: 'E', Fa: 'F', Sol: 'G', La: 'A', Si: 'B' };
  const REST_EN = {
    'mayor': 'major', 'mayor mixta principal': 'harmonic major', 'mayor mixta secundaria': 'melodic major',
    'mixolidia': 'Mixolydian', 'menor natural': 'natural minor', 'menor armónica': 'harmonic minor',
    'menor melódica': 'melodic minor', 'menor dórica': 'Dorian',
    'cromática (ascendente)': 'chromatic (ascending)', 'cromática (descendente)': 'chromatic (descending)'
  };
  function dispNote(n) { return EN && NOTE_EN[n] ? NOTE_EN[n] : n; }
  function dispName(name) {
    if (!EN) return name;
    const m = /^(Do|Re|Mi|Fa|Sol|La|Si)([#b\u266f\u266d]?)\s+(.+)$/.exec(name);
    if (!m) return name;
    const rest = REST_EN[m[3].toLowerCase()] || m[3];
    return NOTE_EN[m[1]] + (m[2] === '#' || m[2] === '\u266f' ? '\u266f' : m[2] ? '\u266d' : '') + ' ' + rest;
  }

  const TITULO_EN = {
    'Escala mayor': 'Major scale', 'Escala mayor mixta principal': 'Harmonic major scale',
    'Escala mayor mixta secundaria': 'Melodic major scale', 'Escala menor natural': 'Natural minor scale',
    'Escala menor armónica': 'Harmonic minor scale', 'Escala menor melódica': 'Melodic minor scale',
    'Escala dórica': 'Dorian scale', 'Escala mixolidia': 'Mixolydian scale'
  };
  /* armadura en texto: '3 sharps (F♯ C♯ G♯)' */
  function armTxt(arm) {
    if (arm.n === 0) return 'no sharps or flats';
    return arm.n + (arm.acc === '#' ? (arm.n === 1 ? ' sharp' : ' sharps') : (arm.n === 1 ? ' flat' : ' flats')) +
      ' (' + arm.pitches.map(function (p) { return p.vfn.toUpperCase() + (arm.acc === '#' ? '\u266f' : '\u266d'); }).join(' ') + ')';
  }

  var NS         = [0, 2, 4, 5, 7, 9, 11];
  var VF_NAMES   = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
  var NOTE_NAMES = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  var ACC_SYM    = { '-2': '♭♭', '-1': '♭', '0': '', '1': '♯', '2': '♯♯' };

  function glyphFor(a) { return a === 2 ? '##' : a === 1 ? '#' : a === -1 ? 'b' : a === -2 ? 'bb' : 'n'; }
  function accNum(s)   { return s === '##' ? 2 : s === '#' ? 1 : s === 'b' ? -1 : s === 'bb' ? -2 : 0; }
  function pitchVal(p) { return p.oct * 12 + NS[VF_NAMES.indexOf(p.vfn)]; }

  var SVG_W = 520, SVG_H = 172, TOPE = 52;   /* TOPE: altura (px) de la línea superior del pentagrama dentro del dibujo */

  /* Registro ampliado por arriba (hasta mi6): más sitio del que hace falta para poder equivocarse. */
  var ROWS = [
    { vfn:'e', oct:6, line:-3   }, { vfn:'d', oct:6, line:-2.5 }, { vfn:'c', oct:6, line:-2   },
    { vfn:'b', oct:5, line:-1.5 }, { vfn:'a', oct:5, line:-1   }, { vfn:'g', oct:5, line:-0.5 },
    { vfn:'f', oct:5, line: 0   }, { vfn:'e', oct:5, line: 0.5 }, { vfn:'d', oct:5, line: 1   },
    { vfn:'c', oct:5, line: 1.5 }, { vfn:'b', oct:4, line: 2   }, { vfn:'a', oct:4, line: 2.5 },
    { vfn:'g', oct:4, line: 3   }, { vfn:'f', oct:4, line: 3.5 }, { vfn:'e', oct:4, line: 4   },
    { vfn:'d', oct:4, line: 4.5 }, { vfn:'c', oct:4, line: 5   }, { vfn:'b', oct:3, line: 5.5 },
    { vfn:'a', oct:3, line: 6   }, { vfn:'g', oct:3, line: 6.5 }, { vfn:'f', oct:3, line: 7   },
    { vfn:'e', oct:3, line: 7.5 }, { vfn:'d', oct:3, line: 8   }, { vfn:'c', oct:3, line: 8.5 }
  ];

  /* posiciones canónicas de la armadura en clave de Sol */
  var SHARP_ORDER = [{vfn:'f',oct:5},{vfn:'c',oct:5},{vfn:'g',oct:5},{vfn:'d',oct:5},{vfn:'a',oct:4},{vfn:'e',oct:5},{vfn:'b',oct:4}];
  var FLAT_ORDER  = [{vfn:'b',oct:4},{vfn:'e',oct:5},{vfn:'a',oct:4},{vfn:'d',oct:5},{vfn:'g',oct:4},{vfn:'c',oct:5},{vfn:'f',oct:4}];
  /* armadura por tónica: nº de alteraciones y tipo (relativo menor y mayor) */
  var KSIG_MIN = {
    'La': {acc:'#', n:0},
    'Mi': {acc:'#', n:1}, 'Si': {acc:'#', n:2}, 'Fa♯': {acc:'#', n:3}, 'Do♯': {acc:'#', n:4}, 'Sol♯': {acc:'#', n:5}, 'Re♯': {acc:'#', n:6}, 'La♯': {acc:'#', n:7},
    'Re': {acc:'b', n:1}, 'Sol': {acc:'b', n:2}, 'Do': {acc:'b', n:3}, 'Fa': {acc:'b', n:4}, 'Si♭': {acc:'b', n:5}, 'Mi♭': {acc:'b', n:6}, 'La♭': {acc:'b', n:7}
  };
  var KSIG_MAJ = {
    'Do': {acc:'#', n:0},
    'Sol': {acc:'#', n:1}, 'Re': {acc:'#', n:2}, 'La': {acc:'#', n:3}, 'Mi': {acc:'#', n:4}, 'Si': {acc:'#', n:5}, 'Fa♯': {acc:'#', n:6}, 'Do♯': {acc:'#', n:7},
    'Fa': {acc:'b', n:1}, 'Si♭': {acc:'b', n:2}, 'Mi♭': {acc:'b', n:3}, 'La♭': {acc:'b', n:4}, 'Re♭': {acc:'b', n:5}, 'Sol♭': {acc:'b', n:6}, 'Do♭': {acc:'b', n:7}
  };
  var MAJ_SHARP = ['C','G','D','A','E','B','F#','C#'];
  var MAJ_FLAT  = ['C','F','Bb','Eb','Ab','Db','Gb','Cb'];

  function armaduraFor(scale) {
    var tonic = scale.name.split(' ')[0];
    /* mayor y mixolidia/mixtas → armadura mayor; menor y dórica → armadura menor */
    var tabla = /Mayor|Mixolidia/.test(scale.name) ? KSIG_MAJ : KSIG_MIN;
    var ks = tabla[tonic] || { acc:'#', n:0 };
    var pitches = (ks.acc === '#' ? SHARP_ORDER : FLAT_ORDER).slice(0, ks.n);
    var altByLetter = {};
    pitches.forEach(function (p) { altByLetter[p.vfn] = ks.acc === '#' ? 1 : -1; });
    var vex = ks.acc === '#' ? MAJ_SHARP[ks.n] : MAJ_FLAT[ks.n];
    return { acc: ks.acc, n: ks.n, pitches: pitches, altByLetter: altByLetter, vex: vex };
  }

  function isSeqScale(s) { return !!(s && s.seq); }

  /* notas de la escala en orden (secuencia asc+desc, o escala ascendente) */
  function scaleNotes(scale) {
    if (scale.seq) return scale.seq.map(function (t) { return { vfn: t[0], oct: parseInt(t[1], 10), alt: t[2] }; });
    return scale.notes.map(function (key) {
      var pr = key.split('/');
      return { vfn: pr[0], oct: parseInt(pr[1], 10), alt: accNum(scale.acc[key] || '') };
    });
  }

  /* recorre las notas en orden aplicando la persistencia de alteraciones del
     compás, partiendo de la armadura. Devuelve por nota la alteración efectiva
     y si el glifo escrito era redundante. cb(note, expAlt) decide el glifo. */
  function walk(notes, arm, glyphOf) {
    var active = {};
    return notes.map(function (n) {
      var key = n.vfn + n.oct;
      var cur = (key in active) ? active[key] : (arm.altByLetter[n.vfn] || 0);
      var r = glyphOf(n, cur);   // {alt, glyph, redundant}
      active[key] = r.alt;
      return { vfn: n.vfn, oct: n.oct, alt: r.alt, glyph: r.glyph, redundant: r.redundant };
    });
  }

  /* notas esperadas con el glifo canónico (null = hereda lo activo en el compás) */
  function expectedScale(scale, arm) {
    return walk(scaleNotes(scale), arm, function (n, cur) {
      return { alt: n.alt, glyph: n.alt === cur ? null : glyphFor(n.alt), redundant: false };
    });
  }

  /* evalúa las notas colocadas por el alumno: altura efectiva + redundancia */
  function evalPlaced(placed, arm) {
    return walk(placed, arm, function (n, cur) {
      if (n.glyph == null) return { alt: cur, glyph: null, redundant: false };
      var a = accNum(n.glyph);
      return { alt: a, glyph: n.glyph, redundant: a === cur };
    });
  }

  /* escalas mayores (no están en TM_CONSTRUIR_SCALES; viven en el motor) */
  var SCALES_MAYOR = [
    { name: 'Do Mayor',   numAlts: 0, notes: ['c/4','d/4','e/4','f/4','g/4','a/4','b/4','c/5'], acc: {} },
    { name: 'Sol Mayor',  numAlts: 1, notes: ['g/4','a/4','b/4','c/5','d/5','e/5','f/5','g/5'], acc: {'f/5':'#'} },
    { name: 'Re Mayor',   numAlts: 2, notes: ['d/4','e/4','f/4','g/4','a/4','b/4','c/5','d/5'], acc: {'f/4':'#','c/5':'#'} },
    { name: 'La Mayor',   numAlts: 3, notes: ['a/4','b/4','c/5','d/5','e/5','f/5','g/5','a/5'], acc: {'c/5':'#','f/5':'#','g/5':'#'} },
    { name: 'Mi Mayor',   numAlts: 4, notes: ['e/4','f/4','g/4','a/4','b/4','c/5','d/5','e/5'], acc: {'f/4':'#','g/4':'#','c/5':'#','d/5':'#'} },
    { name: 'Si Mayor',   numAlts: 5, notes: ['b/3','c/4','d/4','e/4','f/4','g/4','a/4','b/4'], acc: {'c/4':'#','d/4':'#','f/4':'#','g/4':'#','a/4':'#'} },
    { name: 'Fa♯ Mayor', numAlts: 6, notes: ['f/4','g/4','a/4','b/4','c/5','d/5','e/5','f/5'], acc: {'f/4':'#','g/4':'#','a/4':'#','c/5':'#','d/5':'#','e/5':'#','f/5':'#'} },
    { name: 'Do♯ Mayor', numAlts: 7, notes: ['c/4','d/4','e/4','f/4','g/4','a/4','b/4','c/5'], acc: {'c/4':'#','d/4':'#','e/4':'#','f/4':'#','g/4':'#','a/4':'#','b/4':'#','c/5':'#'} },
    { name: 'Fa Mayor',   numAlts: 1, notes: ['f/4','g/4','a/4','b/4','c/5','d/5','e/5','f/5'], acc: {'b/4':'b'} },
    { name: 'Si♭ Mayor', numAlts: 2, notes: ['b/3','c/4','d/4','e/4','f/4','g/4','a/4','b/4'], acc: {'b/3':'b','e/4':'b','b/4':'b'} },
    { name: 'Mi♭ Mayor', numAlts: 3, notes: ['e/4','f/4','g/4','a/4','b/4','c/5','d/5','e/5'], acc: {'e/4':'b','a/4':'b','b/4':'b','e/5':'b'} },
    { name: 'La♭ Mayor', numAlts: 4, notes: ['a/3','b/3','c/4','d/4','e/4','f/4','g/4','a/4'], acc: {'a/3':'b','b/3':'b','d/4':'b','e/4':'b','a/4':'b'} },
    { name: 'Re♭ Mayor', numAlts: 5, notes: ['d/4','e/4','f/4','g/4','a/4','b/4','c/5','d/5'], acc: {'d/4':'b','e/4':'b','g/4':'b','a/4':'b','b/4':'b','d/5':'b'} },
    { name: 'Sol♭ Mayor',numAlts: 6, notes: ['g/3','a/3','b/3','c/4','d/4','e/4','f/4','g/4'], acc: {'g/3':'b','a/3':'b','b/3':'b','c/4':'b','d/4':'b','e/4':'b','g/4':'b'} },
    { name: 'Do♭ Mayor', numAlts: 7, notes: ['c/4','d/4','e/4','f/4','g/4','a/4','b/4','c/5'], acc: {'c/4':'b','d/4':'b','e/4':'b','f/4':'b','g/4':'b','a/4':'b','b/4':'b','c/5':'b'} }
  ];

  /* dificultad por armadura (igual criterio que el ejercicio sin armadura) */
  var DIFF_LBL = [T('F\xe1cil', 'Easy'), T('Medio', 'Medium'), T('Dif\xedcil', 'Hard')];
  var DIFF_BASE = [2, 4, 99];
  var ICONOS = ['☀️', '⚡', '🔥'];
  function buildDifficulties(scales) {
    var minA = Math.min.apply(null, scales.map(function (s) { return armaduraFor(s).n; }));
    return DIFF_BASE.map(function (b, i) {
      var last = i === DIFF_BASE.length - 1;
      var maxA = last ? b : Math.max(b, minA);
      var desc = last ? T('Todas las tonalidades', 'All keys') : maxA <= 1 ? T('Sin alteraciones o con 1', 'No sharps or flats, or 1') : T('Hasta ' + maxA + ' alteraciones', 'Up to ' + maxA + ' sharps or flats');
      return { lbl: DIFF_LBL[i], desc: desc, maxAlts: maxA };
    });
  }

  var CSS = [
    '.tm-esa-wrap *{box-sizing:border-box;margin:0;padding:0;}',
    '.tm-esa-wrap .tm-card{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:24px;position:relative;box-shadow:0 10px 30px rgba(0,0,0,0.05);}',
    '.tm-esa-wrap .tm-card::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#8b6914;border-radius:12px 12px 0 0;}',
    '.tm-esa-wrap .tm-submit{width:100%;margin-top:20px;padding:15px;background:#d8d0b8;color:#fff;border:none;border-radius:6px;font-weight:800;cursor:not-allowed;font-family:inherit;}',
    '.tm-esa-wrap .tm-submit.tm-ready{background:#8b6914;cursor:pointer;}',
    '.tm-esa-wrap .tm-fb{display:none;margin-top:15px;padding:15px;border-radius:6px;font-weight:600;line-height:1.5;}',
    '.tm-esa-wrap .tm-fb.tm-show{display:block;}',
    '.tm-esa-wrap .tm-fb.tm-ok{background:#e8f5e9;color:#2e7d32;}',
    '.tm-esa-wrap .tm-fb.tm-ko{background:#ffebee;color:#c62828;}',
    '.tm-esa-wrap .tm-nxt{display:none;width:100%;margin-top:10px;padding:15px;background:#1a1a1a;color:#fff;border:none;border-radius:6px;cursor:pointer;font-family:inherit;}',
    '.tm-esa-wrap .tm-nxt.tm-show{display:block;}',
    '.tm-esa-wrap .tm-iv-mode-screen{text-align:center;padding:.5rem 0 1rem;}',
    '.tm-esa-wrap .tm-iv-title{font-size:1.35rem;font-weight:700;margin:0 0 .3rem;color:#1a1a2e;}',
    '.tm-esa-wrap .tm-iv-subtitle{color:#666;margin:0 0 1.5rem;font-size:.92rem;}',
    '.tm-esa-wrap .tm-iv-modes{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;}',
    '.tm-esa-wrap .tm-iv-mode-btn{background:#fff;border:2px solid #d8d0b8;border-radius:12px;padding:1.2rem 1.8rem;cursor:pointer;transition:all .2s;display:flex;flex-direction:column;align-items:center;gap:.4rem;min-width:120px;font-family:inherit;}',
    '.tm-esa-wrap .tm-iv-mode-btn:hover{border-color:#8b6914;background:#fdf8ee;}',
    '.tm-esa-wrap .tm-iv-mode-icon{font-size:1.5rem;line-height:1;}',
    '.tm-esa-wrap .tm-iv-mode-lbl{font-size:.88rem;font-weight:700;color:#1a1a2e;}',
    '.tm-esa-wrap .tm-iv-mode-desc{font-size:.75rem;color:#888;text-align:center;line-height:1.3;}',
    '.tm-esa-wrap .tm-iv-header{display:flex;align-items:center;gap:1rem;margin-bottom:1rem;flex-wrap:wrap;}',
    '.tm-esa-wrap .tm-iv-progress-wrap{flex:1;display:flex;flex-direction:column;gap:.3rem;min-width:0;}',
    '.tm-esa-wrap .tm-iv-bar{height:6px;background:#e4e9f2;border-radius:3px;overflow:hidden;}',
    '.tm-esa-wrap .tm-iv-fill{height:100%;background:#8b6914;border-radius:3px;transition:width .4s ease;width:0%;}',
    '.tm-esa-wrap .tm-iv-counter{font-size:.82rem;color:#666;font-weight:500;}',
    '.tm-esa-wrap .tm-iv-badge{font-size:.92rem;font-weight:700;color:#8b6914;background:#fdf8ee;padding:.2rem .7rem;border-radius:8px;white-space:nowrap;}',
    '.tm-esa-wrap .tm-iv-score-box{text-align:center;padding:2rem;background:linear-gradient(135deg,#8b6914,#6b5010);border-radius:16px;color:#fff;margin-bottom:1.5rem;}',
    '.tm-esa-wrap .tm-iv-score-num{font-size:3rem;font-weight:800;line-height:1;}',
    '.tm-esa-wrap .tm-iv-score-pct{font-size:1.3rem;font-weight:600;opacity:.9;margin:.3rem 0;}',
    '.tm-esa-wrap .tm-step{text-align:center;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#8b6914;margin:6px 0 0;}',
    '.tm-esa-wrap .tm-construir-q{text-align:center;font-size:1.05rem;margin:4px 0 10px;}',
    '.tm-esa-wrap .tm-staff-construir{position:relative;background:#fdfcf9;border:1px solid #e8e0cc;border-radius:8px;margin:15px 0;cursor:crosshair;user-select:none;touch-action:none;overflow:hidden;}',
    '.tm-esa-wrap .tm-staff-construir.tm-answered{cursor:default;}',
    '.tm-esa-wrap .tm-high{position:absolute;left:0;right:0;height:2px;background:rgba(139,105,20,0.45);pointer-events:none;display:none;}',
    '.tm-esa-wrap .tm-tools-row{display:flex;align-items:center;gap:8px;margin:10px 0;flex-wrap:wrap;}',
    '.tm-esa-wrap .tm-tools-acc{display:flex;gap:6px;flex-wrap:wrap;}',
    '.tm-esa-wrap .tm-tool{font-size:1rem;padding:8px 14px;border:1px solid #d8d0b8;background:#f5f2ea;cursor:pointer;border-radius:6px;font-family:inherit;transition:.15s;}',
    '.tm-esa-wrap .tm-tool.tm-active{background:#8b6914;color:#fff;border-color:#8b6914;}',
    '.tm-esa-wrap .tm-tool-hint{font-size:.74rem;color:#888;align-self:center;line-height:1.3;max-width:260px;}',
    '.tm-esa-wrap .tm-tools-edit{display:flex;gap:6px;margin-left:auto;}',
    '.tm-esa-wrap .tm-tool-edit{font-size:.82rem;padding:8px 12px;border:1px solid #d8d0b8;background:#f5f2ea;cursor:pointer;border-radius:6px;font-family:inherit;color:#555;transition:.15s;}',
    '.tm-esa-wrap .tm-tool-edit:hover{border-color:#8b6914;color:#8b6914;}',
    '.tm-esa-wrap .tm-note-count{font-size:.82rem;color:#666;margin:4px 0 0;text-align:center;}',
    '.tm-esa-wrap .tm-iv-loupe{position:fixed;display:none;width:max-content;pointer-events:none;z-index:9999;background:#fdfcf9;border:2px solid #333;border-radius:12px;padding:6px 8px;box-shadow:0 8px 28px rgba(0,0,0,0.35);transform:translate(-50%,calc(-100% - 18px));max-width:calc(100vw - 16px);}',
    '.tm-esa-wrap .tm-iv-loupe::after{content:"";position:absolute;bottom:-13px;left:50%;transform:translateX(-50%);border:11px solid transparent;border-top-color:#333;border-bottom:none;}',
    '.tm-esa-wrap .tm-iv-loupe::before{content:"";position:absolute;bottom:-9px;left:50%;transform:translateX(-50%);border:9px solid transparent;border-top-color:#fdfcf9;border-bottom:none;z-index:1;}',
    '.tm-esa-wrap .tm-iv-loupe-staff{line-height:0;display:flow-root;overflow:hidden;}.tm-esa-wrap .tm-iv-loupe-staff svg{max-width:none!important;}',
    '.tm-esa-wrap .tm-iv-loupe-staff svg{display:block;max-width:100%;height:auto;}',
    '@media(max-width:500px){.tm-esa-wrap .tm-iv-modes{flex-direction:column;align-items:center;}.tm-esa-wrap .tm-iv-mode-btn{width:100%;max-width:220px;}}'
  ].join('');

  function injectCSS() {
    if (document.getElementById('tm-esa-css')) return;
    var s = document.createElement('style');
    s.id = 'tm-esa-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function tmEsArmaduraEngine(containerId, config) {
    injectCSS();
    config = config || {};
    var wrap = document.getElementById(containerId);
    if (!wrap) return;
    wrap.className = 'tm-esa-wrap';
    var uid = containerId;

    var totalQ = 10;
    var SCALES = config.scales || SCALES_MAYOR;
    var tipo = config.tipo || 'escala';
    var DIFICULTADES = buildDifficulties(SCALES);

    var currentQ, score, maxAlts, cQ, arm, expNotes, phase, armOk;
    var placedAcc, placedNotes, activeTool, answered, currentSvg, lastLoupeKey;
    var vW = SVG_W;
    function seqMode() { return isSeqScale(cQ); }
    function target() { return expNotes ? expNotes.length : 8; }

    function showModeScreen() {
      wrap.innerHTML = [
        '<div class="tm-card"><div class="tm-iv-mode-screen">',
          '<h2 class="tm-iv-title">' + T('Test — Armadura + ' + (config.titulo || 'Escala'), 'Quiz — Key signature + ' + (TITULO_EN[config.titulo] || 'Scale')) + '</h2>',
          '<p class="tm-iv-subtitle">' + T('Primero la armadura, luego la escala — ' + totalQ + ' preguntas', 'First the key signature, then the scale — ' + totalQ + ' questions') + '</p>',
          '<div class="tm-iv-modes">',
            DIFICULTADES.map(function (d, i) {
              return '<button class="tm-iv-mode-btn" data-i="' + i + '"><span class="tm-iv-mode-icon">' + ICONOS[i] + '</span><span class="tm-iv-mode-lbl">' + d.lbl + '</span><span class="tm-iv-mode-desc">' + d.desc + '</span></button>';
            }).join(''),
          '</div>',
        '</div></div>'
      ].join('');
      wrap.querySelectorAll('.tm-iv-mode-btn').forEach(function (btn) {
        btn.addEventListener('click', window.tmNotacion.diferido(function () {
          maxAlts = DIFICULTADES[parseInt(btn.dataset.i, 10)].maxAlts;
          currentQ = 0; score = 0; startQuiz();
        }));
      });
    }

    function startQuiz() {
      wrap.innerHTML = [
        '<div class="tm-card" id="' + uid + '_card">',
          '<div class="tm-iv-header">',
            '<div class="tm-iv-progress-wrap">',
              '<div class="tm-iv-bar"><div class="tm-iv-fill" id="' + uid + '_fill"></div></div>',
              '<span class="tm-iv-counter" id="' + uid + '_cnt">1 / ' + totalQ + '</span>',
            '</div>',
            '<span class="tm-iv-badge" id="' + uid + '_badge">✓ 0</span>',
          '</div>',
          '<p class="tm-step" id="' + uid + '_step"></p>',
          '<p class="tm-construir-q" id="' + uid + '_q"></p>',
          '<div class="tm-staff-construir" id="' + uid + '_wrap">',
            '<div id="' + uid + '_not"></div>',
            '<div class="tm-high" id="' + uid + '_high"></div>',
          '</div>',
          '<p class="tm-note-count" id="' + uid + '_nc"></p>',
          '<div class="tm-tools-row">',
            '<div class="tm-tools-acc" id="' + uid + '_tools"></div>',
            '<div class="tm-tools-edit">',
              '<button class="tm-tool-edit" id="' + uid + '_undo">' + T('↩ Deshacer', '↩ Undo') + '</button>',
              '<button class="tm-tool-edit" id="' + uid + '_clear">' + T('\xd7 Limpiar', '\xd7 Clear') + '</button>',
            '</div>',
          '</div>',
          '<button class="tm-submit" id="' + uid + '_btn"></button>',
          '<div class="tm-fb" id="' + uid + '_fb"></div>',
          '<button class="tm-nxt" id="' + uid + '_nxt">' + T('Siguiente →', 'Next →') + '</button>',
        '</div>',
        '<div class="tm-iv-loupe" id="' + uid + '_loupe"><div class="tm-iv-loupe-staff" id="' + uid + '_lstaff"></div></div>'
      ].join('');

      document.getElementById(uid + '_undo').addEventListener('click', window.tmNotacion.diferido(function () {
        if (answered) return;
        var arr = phase === 'arm' ? placedAcc : placedNotes;
        if (arr.length) { arr.pop(); draw(); updateBtn(); }
      }));
      document.getElementById(uid + '_clear').addEventListener('click', window.tmNotacion.diferido(function () {
        if (answered) return;
        if (phase === 'arm') placedAcc = []; else placedNotes = [];
        draw(); updateBtn();
      }));
      document.getElementById(uid + '_btn').addEventListener('click', window.tmNotacion.diferido(onSubmit));
      document.getElementById(uid + '_nxt').addEventListener('click', window.tmNotacion.diferido(nextQ));
      attachInteraction();
      nextQ();
    }

    function syncTools() {
      var elT = document.getElementById(uid + '_tools');
      if (elT) elT.querySelectorAll('.tm-tool').forEach(function (b) {
        b.classList.toggle('tm-active', String(b.dataset.tool) === String(activeTool));
      });
    }
    function renderTools() {
      var defs = phase === 'arm'
        ? [['#', T('♯ Sostenido', '♯ Sharp')], ['b', T('♭ Bemol', '♭ Flat')]]
        : [[-1, '♭'], [0, '♮'], [1, '♯']];
      var elT = document.getElementById(uid + '_tools');
      var hint = phase === 'esc'
        ? '<span class="tm-tool-hint">' + T('Coloca la nota; pulsa ♭ ♮ ♯ solo si la necesitas', 'Place the note; press ♭ ♮ ♯ only if you need it') + '</span>'
        : '';
      elT.innerHTML = defs.map(function (t) {
        return '<button class="tm-tool" data-tool="' + t[0] + '">' + t[1] + '</button>';
      }).join('') + hint;
      /* armadura: por defecto ♯ (como en Dibujar la armadura). escala: ninguna activa → hereda */
      activeTool = phase === 'arm' ? '#' : 'inherit';
      elT.querySelectorAll('.tm-tool').forEach(function (b) {
        b.addEventListener('click', window.tmNotacion.diferido(function () {
          if (answered) return;
          var val = phase === 'arm' ? b.dataset.tool : parseInt(b.dataset.tool, 10);
          if (phase === 'esc' && activeTool === val) activeTool = 'inherit'; // re-clic = deseleccionar
          else activeTool = val;
          syncTools(); lastLoupeKey = null;
        }));
      });
      syncTools();
    }

    var bolsa = null, altsBolsa = null;   /* una bolsa por nivel; sigue de un test al siguiente */
    function fondo() {
      var pool = SCALES.filter(function (s) { return armaduraFor(s).n <= maxAlts; });
      if (!pool.length) {
        var minA = Math.min.apply(null, SCALES.map(function (s) { return armaduraFor(s).n; }));
        pool = SCALES.filter(function (s) { return armaduraFor(s).n === minA; });
      }
      return pool;
    }
    function genQ() {
      if (altsBolsa !== maxAlts) { bolsa = crearBolsa(fondo()); altsBolsa = maxAlts; }
      cQ = bolsa();
      arm = armaduraFor(cQ);
      expNotes = expectedScale(cQ, arm);
      vW = isSeqScale(cQ) ? 940 : SVG_W;   // las secuencias (15 notas) necesitan más ancho
    }

    function sortedByPitch(a) { return a.slice().sort(function (x, y) { return pitchVal(x) - pitchVal(y); }); }

    /* ── DIBUJO (Verovio) ── */
    /* la armadura puesta por el alumno (cada alteración donde la colocó) -> armadura libre de tm-mei.js */
    function libre(p, color) {
      var o = { acc: p.acc === '#' ? 's' : 'f', loc: Math.round((4 - lineFor(p.vfn, p.oct)) * 2) };
      if (color) o.color = color;
      return o;
    }
    /* la escala puesta: cada nota con su alteración REAL (la que escribió el alumno, o la que ya valía: armadura / misma altura antes en el compás);
       el signo escrito por el alumno se dibuja siempre, aunque sea redundante (becuadro:true) */
    function eventos(lista) {
      var estado = {};
      return lista.map(function (p) {
        var id = p.vfn + p.oct;
        var alt = p.glyph ? accNum(p.glyph) : (id in estado ? estado[id] : (arm.altByLetter[p.vfn] || 0));
        estado[id] = alt;
        var ev = { key: p.vfn + (alt > 0 ? '##'.slice(0, alt) : alt < 0 ? 'bb'.slice(0, -alt) : '') + '/' + p.oct, d: 'w' };
        if (p.glyph) ev.becuadro = true;
        return ev;
      });
    }
    function filaDe(acc, notas, extra) {
      var f = { clave: 'sol', compases: [notas] };
      if (phase === 'esc') f.armadura = arm.acc === '#' ? arm.n : -arm.n; else f.armaduraLibre = acc;
      return f;
    }
    function draw() {
      var elNot = document.getElementById(uid + '_not');
      if (!elNot) return;
      elNot.style.height = SVG_H + 'px';
      var acc = phase === 'arm' ? placedAcc.map(function (p) { return libre(p); }) : [];
      var notas = [];
      if (phase === 'esc' && placedNotes.length > 0) {
        /* en secuencia (melódica) se respeta el orden de colocación; si no, por altura */
        notas = eventos(seqMode() ? placedNotes.slice() : sortedByPitch(placedNotes));
      }
      var res = window.tmNotacion.dibujarAAncho(elNot, filaDe(acc, notas), vW - 40, { escala: 1.0, id: uid, alt: T('Pentagrama donde se escribe la armadura y la escala', 'Staff where the key signature and the scale are written') });
      var svg = res.elemento;
      svg.style.display = 'block'; svg.style.margin = Math.round(TOPE - window.tmNotacion.geometria(svg).lineas[0]) + 'px auto 0';
      currentSvg = svg;
    }

    function lineFor(vfn, oct) {
      for (var i = 0; i < ROWS.length; i++) if (ROWS[i].vfn === vfn && ROWS[i].oct === oct) return ROWS[i].line;
      return 2;
    }

    /* ── LUPA ── */
    function drawLoupe(row) {
      var elL = document.getElementById(uid + '_lstaff');
      if (!elL) return;
      var k = phase + '|' + placedAcc.length + '|' + placedNotes.length + '|' + row.vfn + row.oct + activeTool;
      if (k === lastLoupeKey) return;
      lastLoupeKey = k;
      /* la lupa AUMENTA (~1,8 veces); con muchas notas que no caben en pantalla, baja la escala hasta que quepa */
      function lupaDe(fila) {
        var LG = window.tmNotacion.lupaAjustada(fila, 1.0, ROWS[0].line - 0.9, ROWS[ROWS.length - 1].line + 0.5, { separacion: 0.2, noLineal: 0.25, margenIzq: 10 });
        elL.style.width = 'auto'; elL.style.height = LG.alto + 'px';
        var r = window.tmNotacion.dibujarAlineado(elL, fila, { escala: LG.escala, separacion: 0.2, noLineal: 0.25, margenIzq: 10, top: LG.top, id: uid + 'l', alt: '' });
        r.elemento.style.maxWidth = 'none';
        return r;
      }
      if (phase === 'arm') {
        var libres = placedAcc.map(function (p) { return libre(p); });
        libres.push(libre({ vfn: row.vfn, oct: row.oct, acc: activeTool }));
        lupaDe({ clave: 'sol', armaduraLibre: libres, compases: [[]] });
        /* la alteración en preview, en dorado (Verovio no colorea las de una armadura: se tiñe en el SVG) */
        var kacc = elL.querySelectorAll('.keySig .keyAccid');
        if (kacc.length) {
          var u = kacc[kacc.length - 1];
          u.setAttribute('fill', '#8b6914');
          Array.prototype.forEach.call(u.querySelectorAll('*'), function (x) { x.setAttribute('fill', '#8b6914'); });
        }
      } else {
        var preview = { vfn: row.vfn, oct: row.oct, glyph: activeTool === 'inherit' ? null : glyphFor(activeTool), _h: true };
        var all = seqMode() ? placedNotes.concat([preview]) : sortedByPitch(placedNotes.concat([preview]));
        if (seqMode() && all.length > 8) all = all.slice(all.length - 8);
        var ev = eventos(all);
        all.forEach(function (p, i) { if (p._h) ev[i].color = '#8b6914'; });
        /* si con todas las notas la lupa casi no aumentaría o no cabría, enseña solo las de alrededor de la que se coloca */
        var filaV = function (n) {
          var k = all.indexOf(preview), ini = Math.max(0, Math.min(k - Math.floor(n / 2), ev.length - n));
          return { clave: 'sol', armadura: arm.acc === '#' ? arm.n : -arm.n, compases: [ev.slice(ini, ini + n)] };
        };
        var n = ev.length, tope = Math.min(560, window.innerWidth - 48);
        while (n > 2 && window.tmNotacion.svgSync(filaV(n), { escala: 1.3, separacion: 0.2, noLineal: 0.25, margenIzq: 10, id: 'lupa-medida' }).ancho > tope) n--;
        lupaDe(filaV(n));
      }
    }

    /* La fila bajo el puntero, medida sobre el pentagrama dibujado */
    function medida() {
      var sr = currentSvg.getBoundingClientRect(), g = window.tmNotacion.geometria(currentSvg);
      return { sr: sr, top: g.lineas[0], sp: (g.lineas[4] - g.lineas[0]) / 4 };
    }
    function getRow(clientY) {
      if (!currentSvg) return ROWS[13];
      var m = medida();
      if (!m.sr.width) return ROWS[13];
      var L = (clientY - m.sr.top - m.top) / m.sp;
      var idx = Math.round((L - ROWS[0].line) * 2);
      return ROWS[Math.max(0, Math.min(ROWS.length - 1, idx))];
    }

    function attachInteraction() {
      var elWrap = document.getElementById(uid + '_wrap');
      var elHigh = document.getElementById(uid + '_high');
      var elLoupe = document.getElementById(uid + '_loupe');
      var dragging = false, best = null;

      function update(e) {
        if (!dragging || answered || !currentSvg) return;
        var cy = e.touches ? e.changedTouches[0].clientY : e.clientY;
        var cx = e.touches ? e.changedTouches[0].clientX : e.clientX;
        var row = getRow(cy); best = row;
        var m = medida(), wr = elWrap.getBoundingClientRect();
        var lineY = (m.sr.top - wr.top) + m.top + row.line * m.sp;
        elHigh.style.display = 'block'; elHigh.style.top = (lineY - 1) + 'px';
        elLoupe.style.transform = ''; elLoupe.style.left = cx + 'px'; elLoupe.style.top = cy + 'px';
        elLoupe.style.display = 'block';
        drawLoupe(row);
        var lr = elLoupe.getBoundingClientRect(), pad = 8;
        if (lr.left < pad) elLoupe.style.left = (cx - lr.left + pad) + 'px';
        else if (lr.right > window.innerWidth - pad) elLoupe.style.left = (cx - (lr.right - window.innerWidth + pad)) + 'px';
        if (lr.top < pad) elLoupe.style.transform = 'translate(-50%,18px)';
      }
      function start(e) { if (answered) return; dragging = true; update(e); }
      function end() {
        if (!dragging) return; dragging = false;
        if (best && !answered) {
          if (phase === 'arm') {
            if (placedAcc.length < 7) placedAcc.push({ vfn: best.vfn, oct: best.oct, acc: activeTool });
          } else {
            var glyph = activeTool === 'inherit' ? null : glyphFor(activeTool);
            if (seqMode()) {
              if (placedNotes.length < target()) placedNotes.push({ vfn: best.vfn, oct: best.oct, glyph: glyph });
            } else {
              var ex = -1;
              for (var i = 0; i < placedNotes.length; i++) if (placedNotes[i].vfn === best.vfn && placedNotes[i].oct === best.oct) { ex = i; break; }
              if (ex >= 0) placedNotes[ex].glyph = glyph;
              else if (placedNotes.length < target()) placedNotes.push({ vfn: best.vfn, oct: best.oct, glyph: glyph });
            }
            if (activeTool !== 'inherit') { activeTool = 'inherit'; syncTools(); } // vuelve a 'heredar'
          }
          draw(); updateBtn(); lastLoupeKey = null;
        }
        best = null; elHigh.style.display = 'none'; elLoupe.style.display = 'none';
      }
      elWrap.addEventListener('mousedown', start);
      elWrap.addEventListener('mousemove', function (e) { if (dragging) update(e); });
      window.addEventListener('mouseup', end);
      elWrap.addEventListener('touchstart', function (e) { e.preventDefault(); start(e); }, { passive: false });
      elWrap.addEventListener('touchmove', function (e) { e.preventDefault(); update(e); }, { passive: false });
      elWrap.addEventListener('touchend', function (e) { e.preventDefault(); end(); }, { passive: false });
    }

    function updateBtn() {
      var b = document.getElementById(uid + '_btn');
      var nc = document.getElementById(uid + '_nc');
      if (phase === 'arm') {
        b.classList.add('tm-ready');   // la armadura se puede comprobar siempre
        b.textContent = T('Comprobar armadura', 'Check key signature');
        nc.textContent = T('Alteraciones colocadas: ', 'Accidentals placed: ') + placedAcc.length;
      } else {
        b.classList.toggle('tm-ready', placedNotes.length === target());
        b.textContent = T('Comprobar escala', 'Check scale');
        nc.textContent = T('Notas colocadas: ', 'Notes placed: ') + placedNotes.length + ' / ' + target();
      }
    }

    function setPhase(p) {
      phase = p;
      document.getElementById(uid + '_step').textContent = p === 'arm' ? T('Paso 1 de 2 — Armadura', 'Step 1 of 2 — Key signature') : T('Paso 2 de 2 — Escala', 'Step 2 of 2 — Scale');
      document.getElementById(uid + '_q').innerHTML = p === 'arm'
        ? T('Escribe la <strong>armadura</strong> de: <strong>' + cQ.name + '</strong>', 'Write the <strong>key signature</strong> of: <strong>' + dispName(cQ.name) + '</strong>')
        : T('Ahora escribe la <strong>escala</strong>: <strong>' + cQ.name + '</strong>', 'Now write the <strong>scale</strong>: <strong>' + dispName(cQ.name) + '</strong>');
      renderTools(); draw(); updateBtn();
    }

    function onSubmit() {
      var b = document.getElementById(uid + '_btn');
      if (!b.classList.contains('tm-ready') || answered) return;
      if (phase === 'arm') {
        armOk = placedAcc.length === arm.n && arm.pitches.every(function (e, i) {
          return placedAcc[i] && placedAcc[i].vfn === e.vfn && placedAcc[i].oct === e.oct && placedAcc[i].acc === arm.acc;
        });
        if (!armOk) {
          placedAcc = arm.pitches.map(function (e) { return { vfn: e.vfn, oct: e.oct, acc: arm.acc }; });
        }
        setPhase('esc');
        var fb = document.getElementById(uid + '_fb');
        if (!armOk) {
          fb.className = 'tm-fb tm-ko tm-show';
          fb.innerHTML = T('<strong>✗ Armadura incorrecta.</strong> La correcta es ' + (arm.n === 0 ? 'sin alteraciones' : arm.n + (arm.acc === '#' ? ' ♯' : ' ♭')) + '. Continúa con la escala.', '<strong>✗ Incorrect key signature.</strong> The correct one is ' + armTxt(arm) + '. Continue with the scale.');
        } else {
          fb.className = 'tm-fb'; fb.innerHTML = '';
        }
        return;
      }
      // fase escala
      answered = true;
      /* secuencia (melódica): orden de colocación; si no: ascendente por altura */
      var ordered = seqMode() ? placedNotes.slice() : sortedByPitch(placedNotes);
      var asc = seqMode() ? true : ordered.every(function (p, i) { return i === 0 || pitchVal(p) > pitchVal(ordered[i - 1]); });
      /* altura efectiva y redundancia con la persistencia de alteraciones del compás */
      var ev = evalPlaced(ordered, arm);
      var scaleOk = asc && ordered.length === expNotes.length;
      var redundant = [];
      if (scaleOk) {
        for (var i = 0; i < expNotes.length; i++) {
          var e = expNotes[i], pl = ordered[i];
          if (pl.vfn !== e.vfn || (seqMode() && pl.oct !== e.oct) || ev[i].alt !== e.alt) { scaleOk = false; break; }
          if (ev[i].redundant) {
            var lab = dispNote(NOTE_NAMES[VF_NAMES.indexOf(e.vfn)]) + ACC_SYM[String(e.alt)];
            if (redundant.indexOf(lab) < 0) redundant.push(lab);
          }
        }
      }
      var ok = armOk && scaleOk;
      document.getElementById(uid + '_btn').style.display = 'none';
      document.getElementById(uid + '_nxt').className = 'tm-nxt tm-show';
      var lbl = expNotes.map(function (e) { return dispNote(NOTE_NAMES[VF_NAMES.indexOf(e.vfn)]) + ACC_SYM[String(e.alt)]; }).join(' — ');
      var fb = document.getElementById(uid + '_fb');
      if (ok) {
        score++;
        fb.className = 'tm-fb tm-ok tm-show';
        var tip = redundant.length
          ? T('<br><span style="font-weight:400">No hacía falta escribir la alteración de ' + redundant.join(', ') + ': ya queda definida por la armadura.</span>', '<br><span style="font-weight:400">There was no need to write the accidental on ' + redundant.join(', ') + ': the key signature already defines it.</span>')
          : '';
        fb.innerHTML = T('<strong>✓ ¡Correcto!</strong> ', '<strong>✓ Correct!</strong> ') + lbl + '.' + tip;
      } else {
        placedNotes = expNotes.map(function (e) { return { vfn: e.vfn, oct: e.oct, glyph: e.glyph }; });
        draw();
        fb.className = 'tm-fb tm-ko tm-show';
        fb.innerHTML = T('<strong>✗ Incorrecto.</strong> ' + (armOk ? '' : 'La armadura estaba mal. ') + 'La escala correcta: ' + lbl + '.', '<strong>✗ Incorrect.</strong> ' + (armOk ? '' : 'The key signature was wrong. ') + 'The correct scale: ' + lbl + '.');
      }
      document.getElementById(uid + '_badge').textContent = '✓ ' + score;
      document.getElementById(uid + '_wrap').classList.add('tm-answered');
    }

    function nextQ() {
      if (currentQ >= totalQ) { showResults(); return; }
      currentQ++; answered = false; armOk = false;
      placedAcc = []; placedNotes = []; currentSvg = null; lastLoupeKey = null;
      document.getElementById(uid + '_fill').style.width = ((currentQ - 1) / totalQ * 100) + '%';
      document.getElementById(uid + '_cnt').textContent = currentQ + ' / ' + totalQ;
      var b = document.getElementById(uid + '_btn');
      b.style.display = ''; b.classList.remove('tm-ready');
      document.getElementById(uid + '_fb').className = 'tm-fb';
      document.getElementById(uid + '_nxt').className = 'tm-nxt';
      document.getElementById(uid + '_wrap').classList.remove('tm-answered');
      genQ();
      setPhase('arm');
    }

    function showResults() {
      var pct = Math.round(score / totalQ * 100);
      var loupe = document.getElementById(uid + '_loupe');
      if (loupe) loupe.style.display = 'none';
      wrap.innerHTML = [
        '<div class="tm-card"><div class="tm-iv-score-box">',
          '<div class="tm-iv-score-num">' + score + '/' + totalQ + '</div>',
          '<div class="tm-iv-score-pct">' + pct + '%</div>',
        '</div>',
        '<button class="tm-nxt tm-show" id="' + uid + '_restart">' + T('Volver a empezar', 'Start over') + '</button></div>'
      ].join('');
      document.getElementById(uid + '_restart').addEventListener('click', window.tmNotacion.diferido(showModeScreen));
    }

    /* Verovio se carga bajo demanda: el motor arranca cuando ya está. */
    window.tmNotacion.listo().then(showModeScreen);
  }

  window.tmEsArmaduraEngine = tmEsArmaduraEngine;
})();
