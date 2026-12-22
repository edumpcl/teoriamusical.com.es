/* Motor — Construir Escalas Mayores v1 */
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


  var EN = document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };
  /* Inglés: letras en vez de Do Re Mi…; los datos (nombres de escalas, claves del config) siguen en castellano y solo se traducen al mostrarlos. */
  var NOTE_EN = { 'Do': 'C', 'Re': 'D', 'Mi': 'E', 'Fa': 'F', 'Sol': 'G', 'La': 'A', 'Si': 'B' };
  var TIPO_EN = {
    'Mayor': 'major', 'Menor Natural': 'natural minor', 'Menor Armónica': 'harmonic minor', 'Menor Melódica': 'melodic minor',
    'Menor Dórica': 'Dorian', 'Mixolidia': 'Mixolydian', 'Mayor Mixta Principal': 'harmonic major', 'Mayor Mixta Secundaria': 'melodic major',
    'Cromática (ascendente)': 'chromatic (ascending)', 'Cromática (descendente)': 'chromatic (descending)',
    'Hexátona': 'whole-tone'
  };
  var UI_EN = {
    'Escalas Mayores': 'major scales', 'la Escala Cromática': 'the chromatic scale', 'la Escala Menor Natural': 'the natural minor scale',
    'la Escala Menor Armónica': 'the harmonic minor scale', 'la Escala Menor Melódica': 'the melodic minor scale', 'la Escala Menor Dórica': 'the Dorian scale',
    'la Escala Mixolidia': 'the Mixolydian scale', 'la Escala Mayor Mixta Principal': 'the harmonic major scale', 'la Escala Mayor Mixta Secundaria': 'the melodic major scale',
    'Elige el nivel de dificultad': 'Choose a difficulty level', 'Elige el sentido': 'Choose the direction',
    'Ascendente': 'Ascending', 'Descendente': 'Descending', 'Mezcladas': 'Mixed',
    'Con sostenidos': 'With sharps', 'Con bemoles': 'With flats', 'Las dos, al azar': 'Both, at random',
    'la Escala Hexátona': 'the whole-tone scale', 'Elige la tónica': 'Choose the tonic',
    'Tónica natural': 'Natural tonic', 'Tónica alterada': 'Altered tonic', 'Mezcladas (las 12)': 'Mixed (all 12)',
    'Do, Re, Mi, Fa, Sol, La, Si': 'C, D, E, F, G, A, B', 'Do♯, Mi♭, Fa♯, La♭, Si♭': 'C♯, E♭, F♯, A♭, B♭', 'Cualquier tónica': 'Any tonic'
  };
  function ui(s) { return EN && UI_EN[s] ? UI_EN[s] : s; }
  /* 'Sol♯ Menor Melódica' -> 'G♯ melodic minor' */
  function nombreEscala(name) {
    if (!EN) return name;
    var m = /^(Do|Re|Mi|Fa|Sol|La|Si)([♯♭]*)\s+(.+)$/.exec(name);
    if (!m || !TIPO_EN[m[3]]) return name;
    return NOTE_EN[m[1]] + m[2] + ' ' + TIPO_EN[m[3]];
  }

  var NS       = [0, 2, 4, 5, 7, 9, 11];
  var VF_NAMES = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
  var NOTE_NAMES = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  var ACC_SYM  = { '-2': '♭♭', '-1': '♭', '0': '', '1': '♯', '2': '♯♯' };

  function accStr(a) {
    if (a ===  2) return '##';
    if (a ===  1) return '#';
    if (a === -1) return 'b';
    if (a === -2) return 'bb';
    return null;
  }
  function accNum(s) {
    if (s === '##') return 2;
    if (s === '#')  return 1;
    if (s === 'b')  return -1;
    if (s === 'bb') return -2;
    return 0;
  }
  /* Para una secuencia ordenada en un solo compás (sin armadura), calcula el
     glifo de alteración a dibujar en cada nota según la persistencia dentro del
     compás: '#','b','##','bb','n' (becuadro que cancela) o null (sin glifo). */
  function measureAccidentals(seq) {
    var active = {};
    return seq.map(function (p) {
      var k = p.vfn + p.oct;
      var cur = (k in active) ? active[k] : 0;
      if (p.acc === cur) return null;
      active[k] = p.acc;
      return p.acc === 2 ? '##' : p.acc === 1 ? '#' : p.acc === -1 ? 'b' : p.acc === -2 ? 'bb' : 'n';
    });
  }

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

  function parseScale(scale) {
    if (scale.seq) {
      /* secuencia ordenada (p. ej. melódica ascendente+descendente): [vfn, oct, accNum] */
      return scale.seq.map(function (t) {
        return { vfn: t[0], oct: parseInt(t[1], 10), acc: t[2] };
      });
    }
    return scale.notes.map(function (key) {
      var p = key.split('/');
      return { vfn: p[0], oct: parseInt(p[1], 10), acc: accNum(scale.acc[key] || '') };
    });
  }

  function pitchVal(p) {
    return p.oct * 12 + NS[VF_NAMES.indexOf(p.vfn)];
  }

  var PREGUNTAS = 10;
  var ICONOS = ['☀️', '⚡', '🔥'];
  var DIFF_LBL = [T('F\xe1cil', 'Easy'), T('Medio', 'Medium'), T('Dif\xedcil', 'Hard')];
  var DIFF_BASE = [2, 4, 99];
  /* Alteraciones de la ARMADURA del relativo menor, por tónica. La melódica y la
     armónica añaden alteraciones (6ª/7ª) que NO van en la armadura, así que su
     dificultad se mide por la armadura, no por el total de alteraciones dibujadas. */
  var KSIG_MINOR = {
    'La': 0, 'Mi': 1, 'Si': 2, 'Fa♯': 3, 'Do♯': 4, 'Sol♯': 5, 'Re♯': 6, 'La♯': 7,
    'Re': 1, 'Sol': 2, 'Do': 3, 'Fa': 4, 'Si♭': 5, 'Mi♭': 6, 'La♭': 7
  };
  /* métrica de dificultad: nº de alteraciones de la armadura (en melódica/armónica)
     o, para el resto, el total de alteraciones dibujadas (que ya coincide con la armadura) */
  function diffMetric(s) {
    if (/Mel[oó]dica|Arm[oó]nica/.test(s.name)) {
      var tonic = s.name.split(' ')[0];
      if (tonic in KSIG_MINOR) return KSIG_MINOR[tonic];
    }
    return s.numAlts;
  }
  /* Construye los 3 niveles adaptándose al juego de escalas: si el umbral base
     dejaría el grupo vacío se sube al mínimo disponible. Las descripciones
     reflejan el umbral real (en alteraciones de armadura). Cada nivel expone
     un filtro(s) -> bool; es lo único que usa genQ() para elegir el fondo.

     Si se pasan `grupos` (p.ej. ascendente/descendente/mezcladas para la
     cromática, donde la dificultad real no depende de la tonalidad) se usan
     tal cual en vez de calcular umbrales por nº de alteraciones. */
  function buildDifficulties(scales, gruposCfg) {
    if (gruposCfg) return gruposCfg;
    var minA = Math.min.apply(null, scales.map(diffMetric));
    return DIFF_BASE.map(function (b, i) {
      var last = i === DIFF_BASE.length - 1;
      var maxA = last ? b : Math.max(b, minA);
      var desc = last ? T('Todas las tonalidades', 'All keys')
               : maxA <= 1 ? T('Sin alteraciones o con 1', 'No accidentals or 1')
               : T('Hasta ' + maxA + ' alteraciones', 'Up to ' + maxA + ' accidentals');
      return { lbl: DIFF_LBL[i], desc: desc, filtro: function (s) { return diffMetric(s) <= maxA; } };
    });
  }

  var SVG_W = 520, SVG_H = 172, STAVE_W = 480, TOPE = 52;   /* TOPE: altura (px) de la línea superior del pentagrama dentro del dibujo */

  /* Registro ampliado por arriba (hasta mi6) y por abajo hasta do3: más sitio del que hace falta para poder equivocarse. */
  var ROWS = [
    { vfn:'e', n:2, oct:6, line:-3   },
    { vfn:'d', n:1, oct:6, line:-2.5 },
    { vfn:'c', n:0, oct:6, line:-2   },
    { vfn:'b', n:6, oct:5, line:-1.5 },
    { vfn:'a', n:5, oct:5, line:-1   },
    { vfn:'g', n:4, oct:5, line:-0.5 },
    { vfn:'f', n:3, oct:5, line: 0   },
    { vfn:'e', n:2, oct:5, line: 0.5 },
    { vfn:'d', n:1, oct:5, line: 1   },
    { vfn:'c', n:0, oct:5, line: 1.5 },
    { vfn:'b', n:6, oct:4, line: 2   },
    { vfn:'a', n:5, oct:4, line: 2.5 },
    { vfn:'g', n:4, oct:4, line: 3   },
    { vfn:'f', n:3, oct:4, line: 3.5 },
    { vfn:'e', n:2, oct:4, line: 4   },
    { vfn:'d', n:1, oct:4, line: 4.5 },
    { vfn:'c', n:0, oct:4, line: 5   },
    { vfn:'b', n:6, oct:3, line: 5.5 },
    { vfn:'a', n:5, oct:3, line: 6   },
    { vfn:'g', n:4, oct:3, line: 6.5 },
    { vfn:'f', n:3, oct:3, line: 7   },
    { vfn:'e', n:2, oct:3, line: 7.5 },
    { vfn:'d', n:1, oct:3, line: 8   },
    { vfn:'c', n:0, oct:3, line: 8.5 }
  ];

  var CSS = [
    '.tm-ec-wrap *{box-sizing:border-box;margin:0;padding:0;}',
    '.tm-ec-wrap .tm-card{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:24px;position:relative;box-shadow:0 10px 30px rgba(0,0,0,0.05);}',
    '.tm-ec-wrap .tm-card::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#8b6914;border-radius:12px 12px 0 0;}',
    '.tm-ec-wrap .tm-submit{width:100%;margin-top:20px;padding:15px;background:#d8d0b8;color:#fff;border:none;border-radius:6px;font-weight:800;cursor:not-allowed;font-family:inherit;}',
    '.tm-ec-wrap .tm-submit.tm-ready{background:#8b6914;cursor:pointer;}',
    '.tm-ec-wrap .tm-fb{display:none;margin-top:15px;padding:15px;border-radius:6px;font-weight:600;line-height:1.5;}',
    '.tm-ec-wrap .tm-fb.tm-show{display:block;}',
    '.tm-ec-wrap .tm-fb.tm-ok{background:#e8f5e9;color:#2e7d32;}',
    '.tm-ec-wrap .tm-fb.tm-ko{background:#ffebee;color:#c62828;}',
    '.tm-ec-wrap .tm-nxt{display:none;width:100%;margin-top:10px;padding:15px;background:#1a1a1a;color:#fff;border:none;border-radius:6px;cursor:pointer;font-family:inherit;}',
    '.tm-ec-wrap .tm-nxt.tm-show{display:block;}',
    '.tm-ec-wrap .tm-iv-mode-screen{text-align:center;padding:.5rem 0 1rem;}',
    '.tm-ec-wrap .tm-iv-title{font-size:1.35rem;font-weight:700;margin:0 0 .3rem;color:#1a1a2e;}',
    '.tm-ec-wrap .tm-iv-subtitle{color:#666;margin:0 0 1.5rem;font-size:.92rem;}',
    '.tm-ec-wrap .tm-iv-modes{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;}',
    '.tm-ec-wrap .tm-iv-mode-btn{background:#fff;border:2px solid #d8d0b8;border-radius:12px;padding:1.2rem 1.8rem;cursor:pointer;transition:all .2s;display:flex;flex-direction:column;align-items:center;gap:.4rem;min-width:120px;font-family:inherit;}',
    '.tm-ec-wrap .tm-iv-mode-btn:hover{border-color:#8b6914;background:#fdf8ee;}',
    '.tm-ec-wrap .tm-iv-mode-icon{font-size:1.5rem;line-height:1;}',
    '.tm-ec-wrap .tm-iv-mode-lbl{font-size:.88rem;font-weight:700;color:#1a1a2e;}',
    '.tm-ec-wrap .tm-iv-mode-desc{font-size:.75rem;color:#888;text-align:center;line-height:1.3;}',
    '.tm-ec-wrap .tm-iv-header{display:flex;align-items:center;gap:1rem;margin-bottom:1rem;flex-wrap:wrap;}',
    '.tm-ec-wrap .tm-iv-progress-wrap{flex:1;display:flex;flex-direction:column;gap:.3rem;min-width:0;}',
    '.tm-ec-wrap .tm-iv-bar{height:6px;background:#e4e9f2;border-radius:3px;overflow:hidden;}',
    '.tm-ec-wrap .tm-iv-fill{height:100%;background:#8b6914;border-radius:3px;transition:width .4s ease;width:0%;}',
    '.tm-ec-wrap .tm-iv-counter{font-size:.82rem;color:#666;font-weight:500;}',
    '.tm-ec-wrap .tm-iv-badge{font-size:.92rem;font-weight:700;color:#8b6914;background:#fdf8ee;padding:.2rem .7rem;border-radius:8px;white-space:nowrap;}',
    '.tm-ec-wrap .tm-iv-score-box{text-align:center;padding:2rem;background:linear-gradient(135deg,#8b6914,#6b5010);border-radius:16px;color:#fff;margin-bottom:1.5rem;}',
    '.tm-ec-wrap .tm-iv-score-num{font-size:3rem;font-weight:800;line-height:1;}',
    '.tm-ec-wrap .tm-iv-score-pct{font-size:1.3rem;font-weight:600;opacity:.9;margin:.3rem 0;}',
    '.tm-ec-wrap .tm-construir-q{text-align:center;font-size:1.05rem;margin:10px 0;}',
    '.tm-ec-wrap .tm-staff-construir{position:relative;background:#fdfcf9;border:1px solid #e8e0cc;border-radius:8px;margin:15px 0;cursor:crosshair;user-select:none;touch-action:none;overflow:hidden;}',
    '.tm-ec-wrap .tm-staff-construir.tm-answered{cursor:default;}',
    '.tm-ec-wrap .tm-high{position:absolute;left:0;right:0;height:2px;background:rgba(139,105,20,0.45);pointer-events:none;display:none;}',
    '.tm-ec-wrap .tm-tools-row{display:flex;align-items:center;gap:8px;margin:10px 0;flex-wrap:wrap;}',
    '.tm-ec-wrap .tm-tools-acc{display:flex;gap:6px;}',
    '.tm-ec-wrap .tm-tool{font-size:1.1rem;padding:8px 14px;border:1px solid #d8d0b8;background:#f5f2ea;cursor:pointer;border-radius:6px;font-family:inherit;transition:.15s;}',
    '.tm-ec-wrap .tm-tool.tm-active{background:#8b6914;color:#fff;border-color:#8b6914;}',
    '.tm-ec-wrap .tm-tools-edit{display:flex;gap:6px;margin-left:auto;}',
    '.tm-ec-wrap .tm-tool-edit{font-size:.82rem;padding:8px 12px;border:1px solid #d8d0b8;background:#f5f2ea;cursor:pointer;border-radius:6px;font-family:inherit;color:#555;transition:.15s;}',
    '.tm-ec-wrap .tm-tool-edit:hover{border-color:#8b6914;color:#8b6914;}',
    '.tm-ec-wrap .tm-note-count{font-size:.82rem;color:#666;margin:4px 0 0;text-align:center;}',
    '.tm-ec-wrap .tm-iv-loupe{position:fixed;display:none;pointer-events:none;z-index:9999;background:#fdfcf9;border:2px solid #333;border-radius:12px;padding:6px 8px;box-shadow:0 8px 28px rgba(0,0,0,0.35);transform:translate(-50%,calc(-100% - 18px));width:min(300px,calc(100vw - 16px));box-sizing:border-box;}',   /* ancho fijo: si no, se encoge cerca del borde derecho */
    '.tm-ec-wrap .tm-iv-loupe::after{content:"";position:absolute;bottom:-13px;left:50%;transform:translateX(-50%);border:11px solid transparent;border-top-color:#333;border-bottom:none;}',
    '.tm-ec-wrap .tm-iv-loupe::before{content:"";position:absolute;bottom:-9px;left:50%;transform:translateX(-50%);border:9px solid transparent;border-top-color:#fdfcf9;border-bottom:none;z-index:1;}',
    '.tm-ec-wrap .tm-iv-loupe-staff{line-height:0;display:flow-root;overflow:hidden;}',
    '.tm-ec-wrap .tm-iv-loupe-staff svg{display:block;max-width:100%;height:auto;margin-left:auto;margin-right:auto;}',
    '@media(max-width:500px){.tm-ec-wrap .tm-iv-modes{flex-direction:column;align-items:center;}.tm-ec-wrap .tm-iv-mode-btn{width:100%;max-width:220px;}}'
  ].join('');

  function injectCSS() {
    if (document.getElementById('tm-ec-css')) return;
    var s = document.createElement('style');
    s.id = 'tm-ec-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function tmEsConstrEngine(containerId, config) {
    injectCSS();
    config = config || {};

    var wrap = document.getElementById(containerId);
    if (!wrap) return;
    wrap.className = 'tm-ec-wrap';
    var uid = containerId;

    var totalQ = PREGUNTAS;
    var TITULO = ui(config.titulo || 'Escalas Mayores');
    var SUBTITULO = ui(config.subtitulo || 'Elige el nivel de dificultad');
    var SCALES = config.scales || SCALES_MAYOR;
    var DIFICULTADES = buildDifficulties(SCALES, config.grupos);
    var currentQ, score, poolFiltro, cQ, answered, placedNotes, activeTool, lastLoupeKey, currentSvg;
    var vW = SVG_W, vSW = STAVE_W;            // ancho del lienzo/pentagrama (mayor en secuencias)
    function targetLen() { return (cQ && cQ.seq) ? cQ.seq.length : 8; }
    function isSeq() { return !!(cQ && cQ.seq); }

    function showModeScreen() {
      wrap.innerHTML = [
        '<div class="tm-card">',
          '<div class="tm-iv-mode-screen">',
            '<h2 class="tm-iv-title">' + T('Test — Construir ' + TITULO, 'Test — Write ' + TITULO) + '</h2>',
            '<p class="tm-iv-subtitle">' + SUBTITULO + ' — ' + totalQ + T(' preguntas', ' questions') + '</p>',
            '<div class="tm-iv-modes">',
              DIFICULTADES.map(function (d, i) {
                return '<button class="tm-iv-mode-btn" data-i="' + i + '"><span class="tm-iv-mode-icon">' + ICONOS[i] + '</span><span class="tm-iv-mode-lbl">' + ui(d.lbl) + '</span><span class="tm-iv-mode-desc">' + ui(d.desc) + '</span></button>';
              }).join(''),
            '</div>',
          '</div>',
        '</div>'
      ].join('');
      wrap.querySelectorAll('.tm-iv-mode-btn').forEach(function (btn) {
        btn.addEventListener('click', window.tmNotacion.diferido(function () {
          poolFiltro = DIFICULTADES[parseInt(btn.dataset.i, 10)].filtro;
          currentQ = 0; score = 0;
          startQuiz();
        }));
      });
    }

    function startQuiz() {
      var tools = [[-1,'♭'],[0,'♮'],[1,'♯']].map(function (t) {
        return '<button class="tm-tool" data-acc="' + t[0] + '">' + t[1] + '</button>';
      }).join('');

      wrap.innerHTML = [
        '<div class="tm-card" id="' + uid + '_card">',
          '<div class="tm-iv-header">',
            '<div class="tm-iv-progress-wrap">',
              '<div class="tm-iv-bar"><div class="tm-iv-fill" id="' + uid + '_fill"></div></div>',
              '<span class="tm-iv-counter" id="' + uid + '_cnt">1 / ' + totalQ + '</span>',
            '</div>',
            '<span class="tm-iv-badge" id="' + uid + '_badge">✓ 0</span>',
          '</div>',
          '<p class="tm-construir-q" id="' + uid + '_q"></p>',
          '<div class="tm-staff-construir" id="' + uid + '_wrap">',
            '<div id="' + uid + '_not"></div>',
            '<div class="tm-high" id="' + uid + '_high"></div>',
          '</div>',
          '<p class="tm-note-count" id="' + uid + '_nc">' + T('Notas colocadas: 0 / 8', 'Notes placed: 0 / 8') + '</p>',
          '<div class="tm-tools-row">',
            '<div class="tm-tools-acc">' + tools + '</div>',
            '<div class="tm-tools-edit">',
              '<button class="tm-tool-edit" id="' + uid + '_undo">' + T('↩ Deshacer', '↩ Undo') + '</button>',
              '<button class="tm-tool-edit" id="' + uid + '_clear">' + T('\xd7 Limpiar', '\xd7 Clear') + '</button>',
            '</div>',
          '</div>',
          '<button class="tm-submit" id="' + uid + '_btn">' + T('Comprobar', 'Check') + '</button>',
          '<div class="tm-fb" id="' + uid + '_fb"></div>',
          '<button class="tm-nxt" id="' + uid + '_nxt">' + T('Siguiente →', 'Next →') + '</button>',
        '</div>',
        '<div class="tm-iv-loupe" id="' + uid + '_loupe">',
          '<div class="tm-iv-loupe-staff" id="' + uid + '_lstaff"></div>',
        '</div>'
      ].join('');

      activeTool = 0; placedNotes = []; currentSvg = null; lastLoupeKey = null;

      wrap.querySelectorAll('.tm-tool').forEach(function (btn) {
        btn.addEventListener('click', window.tmNotacion.diferido(function () {
          activeTool = parseInt(btn.dataset.acc, 10);
          lastLoupeKey = null;
          wrap.querySelectorAll('.tm-tool').forEach(function (b) { b.classList.remove('tm-active'); });
          btn.classList.add('tm-active');
        }));
      });
      var nat = wrap.querySelector('.tm-tool[data-acc="0"]');
      if (nat) nat.classList.add('tm-active');

      document.getElementById(uid + '_undo').addEventListener('click', window.tmNotacion.diferido(function () {
        if (answered || !placedNotes.length) return;
        placedNotes.pop(); drawStaff(); updateBtn();
      }));
      document.getElementById(uid + '_clear').addEventListener('click', window.tmNotacion.diferido(function () {
        if (answered) return;
        placedNotes = []; drawStaff(); updateBtn();
      }));
      document.getElementById(uid + '_btn').addEventListener('click', window.tmNotacion.diferido(checkAnswer));
      document.getElementById(uid + '_nxt').addEventListener('click', window.tmNotacion.diferido(nextQ));

      attachInteraction();
      nextQ();
    }

    var bolsa = null, filtroBolsa = null;   /* una bolsa por nivel; sigue de un test al siguiente */
    function genQ() {
      if (filtroBolsa !== poolFiltro) {
        var pool = SCALES.filter(poolFiltro);
        if (!pool.length) pool = SCALES; /* salvaguarda: nunca quedarse sin fondo */
        bolsa = crearBolsa(pool); filtroBolsa = poolFiltro;
      }
      cQ = bolsa();
      /* las secuencias (15 notas asc+desc) necesitan un pentagrama más ancho */
      /* (la hexátona, de 7 notas, cabe en el ancho normal: en el móvil el pentagrama sale más grande) */
      if (cQ.seq && cQ.seq.length > 8) { vW = 940; vSW = 900; } else { vW = SVG_W; vSW = STAVE_W; }
    }

    function sortedByPitch(arr) {
      return arr.slice().sort(function (a, b) { return pitchVal(a) - pitchVal(b); });
    }

    /* Las notas puestas, cada una con su alteración. En secuencia (asc+desc en un solo compás) llevan signo las que dice measureAccidentals
       (♯/♭ y los becuadros que cancelan una alteración anterior del compás); si no, cada nota con alteración lleva SIEMPRE su signo. */
    function eventos(lista, seq) {
      var glifos = seq ? measureAccidentals(lista) : null;
      return lista.map(function (p, i) {
        return { key: p.vfn + (accStr(p.acc) || '') + '/' + p.oct, d: 'w', mostrar: seq ? glifos[i] !== null : !!p.acc };
      });
    }

    function drawStaff() {
      var elNot = document.getElementById(uid + '_not');
      if (!elNot) return;
      elNot.style.height = SVG_H + 'px';
      /* en modo secuencia se respeta el orden de colocación (asc + desc) */
      var sorted = isSeq() ? placedNotes.slice() : sortedByPitch(placedNotes);
      /* el ancho máximo es el que hay de verdad: en el móvil las notas se juntan en lugar de dibujarse a 900 px y encogerse
         (la cromática y la melódica salían a ~3 px entre líneas; Eduardo, nov-2026) */
      var disponible = Math.max(200, elNot.parentNode.clientWidth - 12);
      var res = window.tmNotacion.dibujarAAncho(elNot, { clave: 'sol', compases: [eventos(sorted, isSeq())] }, Math.min(vSW - 20, disponible), { escala: 1.0, id: uid, alt: T('Pentagrama donde se escribe la escala', 'Staff where the scale is written') });
      var svg = res.elemento;
      /* Si ni con las notas juntas cabe (15 redondas en un móvil), se dibuja a tamaño normal y el pentagrama se desplaza de lado:
         al escribir se va solo a la última nota; al corregir vuelve al principio y se puede deslizar con el dedo. */
      var elWrap = document.getElementById(uid + '_wrap');
      var desborda = res.ancho * 0.8 > disponible;   /* si basta con encoger hasta un 20 %, se encoge (dibujarAAncho ya lo ha hecho) */
      if (desborda) { svg.style.width = res.ancho + 'px'; svg.style.maxWidth = 'none'; }
      svg.style.display = 'block'; svg.style.margin = Math.round(TOPE - window.tmNotacion.geometria(svg).lineas[0]) + 'px auto 0';
      elWrap.style.overflowX = desborda ? 'auto' : '';
      elWrap.style.touchAction = (desborda && answered) ? 'pan-x' : '';
      if (desborda) elWrap.scrollLeft = answered ? 0 : elWrap.scrollWidth;
      currentSvg = svg;
    }

    function drawLoupe(row) {
      var elLstaff = document.getElementById(uid + '_lstaff');
      if (!elLstaff) return;
      /* la clave incluye lo ya escrito para refrescar al añadir/quitar notas */
      var key = placedNotes.map(function (p) { return p.vfn + p.oct + p.acc; }).join(',') +
                '|' + row.vfn + row.oct + activeTool;
      if (key === lastLoupeKey) return;
      lastLoupeKey = key;

      /* notas ya escritas (negro) + la nota bajo el cursor (dorado).
         En secuencia (asc+desc) se conserva el orden de colocación; si no, por altura. */
      var seqL = isSeq();
      var preview = { vfn: row.vfn, oct: row.oct, acc: activeTool, _hover: true };
      var all = seqL ? placedNotes.concat([preview]) : sortedByPitch(placedNotes.concat([preview]));
      /* En secuencia la lupa muestra solo una ventana de las últimas notas: las alteraciones se deciden sobre la secuencia COMPLETA
         (así el becuadro que cancela una alteración previa se dibuja aunque esa alteración haya quedado fuera de la ventana). */
      var ev = eventos(all, seqL);
      all.forEach(function (p, i) { if (p._hover) ev[i].color = '#8b6914'; });
      var shown = ev.slice(seqL ? Math.max(0, all.length - 8) : 0);
      /* la lupa AUMENTA (~1,8 veces); si hay muchas notas y no cabe en pantalla, baja la escala hasta que quepa. Cabe todo el registro: de mi6 a do3 */
      var filaL = { clave: 'sol', compases: [shown] };
      var LG = window.tmNotacion.lupaAjustada(filaL, 1.0, ROWS[0].line, ROWS[ROWS.length - 1].line, { separacion: 0.2, noLineal: 0.25, margenIzq: 10 });
      elLstaff.style.width = 'auto'; elLstaff.style.height = LG.alto + 'px';
      var rl = window.tmNotacion.dibujarAlineado(elLstaff, filaL, { escala: LG.escala, separacion: 0.2, noLineal: 0.25, margenIzq: 10, top: LG.top, id: uid + 'l', alt: '' });
      rl.elemento.style.maxWidth = 'none';
    }

    /* La fila bajo el puntero, medida sobre el pentagrama dibujado */
    function medida() {
      var sr = currentSvg.getBoundingClientRect(), g = window.tmNotacion.geometria(currentSvg);
      return { sr: sr, top: g.lineas[0], sp: (g.lineas[4] - g.lineas[0]) / 4 };
    }
    function getRow(clientY) {
      if (!currentSvg) return ROWS[12];
      var m = medida();
      if (!m.sr.width) return ROWS[12];
      var L = (clientY - m.sr.top - m.top) / m.sp;
      var idx = Math.round((L - ROWS[0].line) * 2);
      return ROWS[Math.max(0, Math.min(ROWS.length - 1, idx))];
    }

    function attachInteraction() {
      var elWrap  = document.getElementById(uid + '_wrap');
      var elHigh  = document.getElementById(uid + '_high');
      var elLoupe = document.getElementById(uid + '_loupe');
      var isDragging = false, currentBest = null;

      function updatePreview(e) {
        if (!isDragging || answered || !currentSvg) return;
        var clientX = e.touches ? e.changedTouches[0].clientX : e.clientX;
        var clientY = e.touches ? e.changedTouches[0].clientY : e.clientY;
        var row = getRow(clientY);
        currentBest = row;
        var m = medida();
        var wr = elWrap.getBoundingClientRect();
        var lineY = (m.sr.top - wr.top) + m.top + row.line * m.sp;
        elHigh.style.display = 'block';
        elHigh.style.top = (lineY - 1) + 'px';
        elLoupe.style.transform = '';
        elLoupe.style.left = clientX + 'px';
        elLoupe.style.top  = clientY + 'px';
        elLoupe.style.display = 'block';
        drawLoupe(row);
        var lr = elLoupe.getBoundingClientRect();
        var pad = 8;
        if (lr.left < pad) elLoupe.style.left = (clientX - lr.left + pad) + 'px';
        else if (lr.right > window.innerWidth - pad) elLoupe.style.left = (clientX - (lr.right - window.innerWidth + pad)) + 'px';
        if (lr.top < pad) elLoupe.style.transform = 'translate(-50%,18px)';
      }

      function startAction(e) {
        if (answered || placedNotes.length >= targetLen()) return;
        isDragging = true;
        updatePreview(e);
      }

      function endAction() {
        if (!isDragging) return;
        isDragging = false;
        if (currentBest && !answered && placedNotes.length < targetLen()) {
          var newNote = { vfn: currentBest.vfn, oct: currentBest.oct, acc: activeTool };
          var existingIdx = -1;
          if (!isSeq()) {
            for (var i = 0; i < placedNotes.length; i++) {
              if (placedNotes[i].vfn === newNote.vfn && placedNotes[i].oct === newNote.oct) {
                existingIdx = i; break;
              }
            }
          }
          if (existingIdx >= 0) {
            placedNotes[existingIdx].acc = activeTool;
          } else {
            placedNotes.push(newNote);
          }
          drawStaff(); updateBtn(); lastLoupeKey = null;
        }
        currentBest = null;
        elHigh.style.display = 'none';
        elLoupe.style.display = 'none';
      }

      elWrap.addEventListener('mousedown', startAction);
      elWrap.addEventListener('mousemove', function (e) { if (isDragging) updatePreview(e); });
      window.addEventListener('mouseup', endAction);
      /* ya corregido, el dedo desliza el pentagrama (si es más ancho que la pantalla) en lugar de escribir */
      elWrap.addEventListener('touchstart', function (e) { if (answered) return; e.preventDefault(); startAction(e); }, { passive: false });
      elWrap.addEventListener('touchmove',  function (e) { if (answered) return; e.preventDefault(); updatePreview(e); }, { passive: false });
      elWrap.addEventListener('touchend',   function (e) { if (answered) return; e.preventDefault(); endAction(); }, { passive: false });
    }

    function updateBtn() {
      var b  = document.getElementById(uid + '_btn');
      var nc = document.getElementById(uid + '_nc');
      if (b)  b.classList.toggle('tm-ready', placedNotes.length === targetLen());
      if (nc) nc.textContent = T('Notas colocadas: ', 'Notes placed: ') + placedNotes.length + ' / ' + targetLen();
    }

    function checkAnswer() {
      var elBtn = document.getElementById(uid + '_btn');
      if (!elBtn || !elBtn.classList.contains('tm-ready') || answered) return;
      answered = true;

      var expected = parseScale(cQ);
      var ok, otraOrtografia = false;
      if (cQ.tonos) {
        /* Escala hexátona (de tonos enteros): 6 notas en 7 letras, así que siempre se salta una letra y cada libro se salta una distinta.
           Vale cualquier ortografía que empiece y acabe en la tónica escrita, con cada nota un tono por encima de la anterior y sin
           repetir letra (cada paso avanza una o dos letras). */
        var pl = placedNotes.slice(), t0 = expected[0];
        var diaN = function (p) { return p.oct * 7 + VF_NAMES.indexOf(p.vfn); };
        var semN = function (p) { return pitchVal(p) + p.acc; };
        ok = pl.length === expected.length
          && pl[0].vfn === t0.vfn && pl[0].acc === t0.acc
          && pl[pl.length - 1].vfn === t0.vfn && pl[pl.length - 1].acc === t0.acc
          && pl.every(function (p, i) {
            if (!i) return true;
            var dl = diaN(p) - diaN(pl[i - 1]);
            return (dl === 1 || dl === 2) && semN(p) - semN(pl[i - 1]) === 2;
          });
        otraOrtografia = ok && pl.some(function (p, i) { return p.vfn !== expected[i].vfn; });
      } else if (isSeq()) {
        /* Secuencia: importa el orden de colocación y en qué punto exacto se
           sube (o baja) de octava, pero NO en qué octava concreta se empiece
           — la misma escala vale empezando en cualquier registro. Se compara
           la octava de cada nota relativa a la de la primera. */
        var placedS = placedNotes.slice();
        ok = placedS.length === expected.length && expected.every(function (e, i) {
          return placedS[i].vfn === e.vfn
              && placedS[i].acc === e.acc
              && (placedS[i].oct - placedS[0].oct) === (e.oct - expected[0].oct);
        });
      } else {
        /* Escala de 8 notas ordenada por altura: la nota+alteración de cada
           grado, en orden ascendente, ya determina en qué punto sube la
           octava — no hace falta fijar en qué registro concreto se empiece. */
        var placed = sortedByPitch(placedNotes);
        var ascending = placed.every(function (p, i) {
          return i === 0 || pitchVal(placed[i]) > pitchVal(placed[i - 1]);
        });
        ok = ascending && placed.length === expected.length && expected.every(function (e, i) {
          return placed[i].vfn === e.vfn && placed[i].acc === e.acc;
        });
      }

      elBtn.style.display = 'none';
      document.getElementById(uid + '_nxt').className = 'tm-nxt tm-show';

      var etiqueta = function (lista) {
        return lista.map(function (e) {
          var i = VF_NAMES.indexOf(e.vfn);
          return (EN ? 'CDEFGAB'.charAt(i) : NOTE_NAMES[i]) + ACC_SYM[String(e.acc)];
        }).join(' — ');
      };
      var scaleLbl = etiqueta(expected);

      var elFb = document.getElementById(uid + '_fb');
      if (ok) {
        score++;
        drawStaff();   /* ya corregido: si el pentagrama es más ancho que la pantalla, vuelve al principio y se puede deslizar */
        elFb.className = 'tm-fb tm-ok tm-show';
        elFb.innerHTML = '<strong>' + T('✓ \xa1Correcto!', '✓ Correct!') + '</strong> ' + (otraOrtografia
          ? etiqueta(placedNotes) + '. ' + T('Tambi\xe9n se escribe: ', 'It is also spelled: ') + scaleLbl
          : scaleLbl) + '.';
      } else {
        placedNotes = expected.slice();
        drawStaff();
        elFb.className = 'tm-fb tm-ko tm-show';
        elFb.innerHTML = '<strong>' + T('✗ Incorrecto.', '✗ Incorrect.') + '</strong> ' + T('La escala correcta: ', 'The correct scale: ') + scaleLbl + '.';
      }

      document.getElementById(uid + '_badge').textContent = '✓ ' + score;
      document.getElementById(uid + '_wrap').classList.add('tm-answered');
    }

    function nextQ() {
      if (currentQ >= totalQ) { showResults(); return; }
      currentQ++; answered = false; placedNotes = []; lastLoupeKey = null; currentSvg = null;
      document.getElementById(uid + '_fill').style.width = ((currentQ - 1) / totalQ * 100) + '%';
      document.getElementById(uid + '_cnt').textContent = currentQ + ' / ' + totalQ;
      var elBtn = document.getElementById(uid + '_btn');
      elBtn.style.display = ''; elBtn.classList.remove('tm-ready');
      document.getElementById(uid + '_fb').className = 'tm-fb';
      document.getElementById(uid + '_nxt').className = 'tm-nxt';
      document.getElementById(uid + '_wrap').classList.remove('tm-answered');
      genQ();
      document.getElementById(uid + '_nc').textContent = T('Notas colocadas: 0 / ', 'Notes placed: 0 / ') + targetLen();
      document.getElementById(uid + '_q').innerHTML =
        T('Dibuja la escala completa: ', 'Write the complete scale: ') + '<strong>' + nombreEscala(cQ.name) + '</strong>';
      drawStaff();
    }

    function showResults() {
      var pct = Math.round(score / totalQ * 100);
      var loupe = document.getElementById(uid + '_loupe');
      if (loupe) loupe.style.display = 'none';
      wrap.innerHTML = [
        '<div class="tm-card">',
          '<div class="tm-iv-score-box">',
            '<div class="tm-iv-score-num">' + score + '/' + totalQ + '</div>',
            '<div class="tm-iv-score-pct">' + pct + '%</div>',
          '</div>',
          '<button class="tm-submit tm-ready" id="' + uid + '_restart">' + T('Hacer otro test', 'Take another test') + '</button>',
        '</div>'
      ].join('');
      document.getElementById(uid + '_restart').addEventListener('click', window.tmNotacion.diferido(function () {
        currentQ = 0; score = 0; showModeScreen();
      }));
    }

    function init() { showModeScreen(); }
    /* Verovio se carga bajo demanda: el motor arranca cuando ya está. */
    window.tmNotacion.listo().then(init);
  }

  window.tmEsConstrEngine = tmEsConstrEngine;
})();
