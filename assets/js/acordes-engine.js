/* Motor de ejercicios de acordes tríada — v3 construir inversiones (se dibuja con Verovio: tm-mei.js + tm-notacion.js) */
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

  /* Todos los acordes que caben en la dificultad (los mismos que antes salían del sorteo), en una bolsa por nivel.
     Si un acorde vuelve a salir en «todas las inversiones», sale en otra inversión. */
  function acordesPosibles(maxAlt, maxRes) {
    var out = [];
    TRIADS.forEach(function (triad) {
      for (var n1 = 0; n1 < 7; n1++) for (var a1 = -maxAlt; a1 <= maxAlt; a1++) {
        var n2 = (n1 + 2) % 7, n3 = (n1 + 4) % 7;
        var a2 = triad.third - (NS[n2] - NS[n1] + 12) % 12 + a1, a3 = triad.fifth - (NS[n3] - NS[n1] + 12) % 12 + a1;
        if (Math.abs(a2) <= maxRes && Math.abs(a3) <= maxRes) out.push({ n1: n1, a1: a1, n2: n2, a2: a2, n3: n3, a3: a3, triad: triad });
      }
    });
    return out;
  }
  function otraInversion(previas, clave, total) {
    var i = Math.floor(Math.random() * total);
    if (previas[clave] === i) i = (i + 1 + Math.floor(Math.random() * (total - 1))) % total;
    previas[clave] = i;
    return i;
  }

  const EN = document.documentElement.lang === 'en';
  const T = (es, en) => EN ? en : es;

  var NS = [0, 2, 4, 5, 7, 9, 11]; /* C D E F G A B */
  var VF_NAMES = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];

  /* label/short en castellano tal cual (tools/verificar-fichas-acordes.js los lee de aquí); en inglés se sustituyen justo debajo. */
  var TRIADS = [
    { id: 'mayor', third: 4, fifth: 7, label: 'Perfecta Mayor', short: 'PM'   },
    { id: 'menor', third: 3, fifth: 7, label: 'Perfecta menor', short: 'Pm'   },
    { id: 'dis',   third: 3, fifth: 6, label: '5\xaa Disminuida', short: '5dis' },
    { id: 'aum',   third: 4, fifth: 8, label: '5\xaa Aumentada',  short: '5Aum' }
  ];
  if (EN) {
    var TRIADS_EN = { mayor: 'major', menor: 'minor', dis: 'diminished', aum: 'augmented' };
    TRIADS.forEach(function (t) {
      t.label = TRIADS_EN[t.id].charAt(0).toUpperCase() + TRIADS_EN[t.id].slice(1) + ' triad';
      t.short = TRIADS_EN[t.id] + ' triad';
    });
  }

  var DIFICULTADES = [
    { lbl: T('F\xe1cil', 'Easy'),    maxAlt: 0, id: 'easy'   },
    { lbl: T('Medio', 'Medium'),     maxAlt: 1, id: 'medium' },
    { lbl: T('Dif\xedcil', 'Hard'), maxAlt: 2, id: 'hard'   }
  ];

  var INV_LABEL = [T('Fundamental', 'Root position'), T('1\xaa inversi\xf3n', '1st inversion'), T('2\xaa inversi\xf3n', '2nd inversion')];

  var INV_TITLES = {
    'fundamental': T('Tr\xedadas en Fundamental', 'Triads in Root Position'),
    '1a':          T('Tr\xedadas en 1\xaa Inversi\xf3n', 'Triads in 1st Inversion'),
    '2a':          T('Tr\xedadas en 2\xaa Inversi\xf3n', 'Triads in 2nd Inversion'),
    'todas':       T('Tr\xedadas — Las tres posiciones', 'Triads — All Three Positions')
  };

  var PREGUNTAS_POR_TEST = 10;
  var ICONOS = ['☀️', '⚡', '🔥'];
  var DESCS  = [T('Solo acordes con notas naturales', 'Only chords with natural notes'), T('Con sostenidos y bemoles', 'With sharps and flats'), T('Con dobles alteraciones', 'With double accidentals')];

  var CSS = [
    '.tm-iv-wrap .tm-card{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:24px;position:relative;box-shadow:0 10px 30px rgba(0,0,0,0.05);}',
    '.tm-iv-wrap .tm-card::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#8b6914;border-radius:12px 12px 0 0;}',
    '.tm-iv-wrap .tm-staff{background:#fdfcf9;border:1px solid #e8e0cc;border-radius:8px;margin:15px 0;min-height:140px;display:flex;justify-content:center;}',
    '.tm-iv-wrap .tm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:10px;margin-top:10px;}',
    '.tm-iv-wrap .tm-opt{font-size:.85rem;font-weight:700;padding:12px;border:1px solid #d8d0b8;background:#f5f2ea;cursor:pointer;border-radius:6px;transition:0.2s;text-align:center;font-family:inherit;}',
    '.tm-iv-wrap .tm-opt.tm-sel{background:#8b6914!important;color:#fff!important;border-color:#8b6914!important;box-shadow:0 4px 10px rgba(139,105,20,0.3);}',
    '.tm-iv-wrap .tm-opt.tm-ok{background:#1c7e46!important;color:#fff!important;border-color:#1c7e46!important;}',
    '.tm-iv-wrap .tm-opt.tm-ko{background:#c0392b!important;color:#fff!important;border-color:#c0392b!important;}',
    '.tm-iv-wrap .tm-submit{width:100%;margin-top:20px;padding:15px;background:#d8d0b8;color:#fff;border:none;border-radius:6px;font-weight:800;cursor:not-allowed;font-family:inherit;}',
    '.tm-iv-wrap .tm-submit.tm-ready{background:#8b6914;cursor:pointer;}',
    '.tm-iv-wrap .tm-fb{display:none;margin-top:15px;padding:15px;border-radius:6px;font-weight:600;}',
    '.tm-iv-wrap .tm-fb.tm-show{display:block;}',
    '.tm-iv-wrap .tm-fb.tm-ok{background:#e8f5e9;color:#2e7d32;}',
    '.tm-iv-wrap .tm-fb.tm-ko{background:#ffebee;color:#c62828;}',
    '.tm-iv-wrap .tm-nxt{display:none;width:100%;margin-top:10px;padding:15px;background:#1a1a1a;color:#fff;border:none;border-radius:6px;cursor:pointer;font-family:inherit;}',
    '.tm-iv-wrap .tm-nxt.tm-show{display:block;}',
    '.tm-iv-wrap .tm-iv-mode-screen{text-align:center;padding:.5rem 0 1rem;}',
    '.tm-iv-wrap .tm-iv-title{font-size:1.35rem;font-weight:700;margin:0 0 .3rem;color:#1a1a2e;}',
    '.tm-iv-wrap .tm-iv-subtitle{color:#666;margin:0 0 1.5rem;font-size:.92rem;}',
    '.tm-iv-wrap .tm-iv-modes{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;}',
    '.tm-iv-wrap .tm-iv-mode-btn{background:#fff;border:2px solid #d8d0b8;border-radius:12px;padding:1.2rem 1.8rem;cursor:pointer;transition:all .2s;display:flex;flex-direction:column;align-items:center;gap:.4rem;min-width:120px;font-family:inherit;}',
    '.tm-iv-wrap .tm-iv-mode-btn:hover{border-color:#8b6914;background:#fdf8ee;}',
    '.tm-iv-wrap .tm-iv-mode-icon{font-size:1.5rem;line-height:1;}',
    '.tm-iv-wrap .tm-iv-mode-lbl{font-size:.88rem;font-weight:700;color:#1a1a2e;}',
    '.tm-iv-wrap .tm-iv-mode-desc{font-size:.75rem;color:#888;text-align:center;line-height:1.3;}',
    '.tm-iv-wrap .tm-iv-header{display:flex;align-items:center;gap:1rem;margin-bottom:1rem;flex-wrap:wrap;}',
    '.tm-iv-wrap .tm-iv-progress-wrap{flex:1;display:flex;flex-direction:column;gap:.3rem;min-width:0;}',
    '.tm-iv-wrap .tm-iv-bar{height:6px;background:#e4e9f2;border-radius:3px;overflow:hidden;}',
    '.tm-iv-wrap .tm-iv-fill{height:100%;background:#8b6914;border-radius:3px;transition:width .4s ease;width:0%;}',
    '.tm-iv-wrap .tm-iv-counter{font-size:.82rem;color:#666;font-weight:500;}',
    '.tm-iv-wrap .tm-iv-badge{font-size:.92rem;font-weight:700;color:#8b6914;background:#fdf8ee;padding:.2rem .7rem;border-radius:8px;white-space:nowrap;}',
    '.tm-iv-wrap .tm-iv-score-box{text-align:center;padding:2rem;background:linear-gradient(135deg,#8b6914,#6b5010);border-radius:16px;color:#fff;margin-bottom:1.5rem;}',
    '.tm-iv-wrap .tm-iv-score-num{font-size:3rem;font-weight:800;line-height:1;}',
    '.tm-iv-wrap .tm-iv-score-pct{font-size:1.3rem;font-weight:600;opacity:.9;margin:.3rem 0;}',
    '@media(max-width:500px){.tm-iv-wrap .tm-iv-modes{flex-direction:column;align-items:center;}.tm-iv-wrap .tm-iv-mode-btn{width:100%;max-width:220px;}}',
    /* Loupe */
    '.tm-iv-wrap .tm-iv-loupe{position:fixed;display:none;width:max-content;pointer-events:none;z-index:9999;background:#fdfcf9;border:2px solid #333;border-radius:12px;padding:6px 8px;box-shadow:0 8px 28px rgba(0,0,0,0.35);transform:translate(-50%,calc(-100% - 18px));}',
    '.tm-iv-wrap .tm-iv-loupe::after{content:"";position:absolute;bottom:-13px;left:50%;transform:translateX(-50%);border:11px solid transparent;border-top-color:#333;border-bottom:none;}',
    '.tm-iv-wrap .tm-iv-loupe::before{content:"";position:absolute;bottom:-9px;left:50%;transform:translateX(-50%);border:9px solid transparent;border-top-color:#fdfcf9;border-bottom:none;z-index:1;}',
    '.tm-iv-wrap .tm-iv-loupe-staff{line-height:0;display:flow-root;overflow:hidden;}.tm-iv-wrap .tm-iv-loupe-staff svg{max-width:none!important;}',
    /* Construir triadas */
    '.tm-iv-wrap .tm-construir-q{text-align:center;font-size:1.05rem;margin:10px 0;}',
    '.tm-iv-wrap .tm-staff-construir{position:relative;background:#fdfcf9;border:1px solid #e8e0cc;border-radius:8px;margin:15px 0;cursor:crosshair;user-select:none;touch-action:none;overflow:hidden;}',
    '.tm-iv-wrap .tm-staff-construir.tm-answered{cursor:default;}',
    '.tm-iv-wrap .tm-high{position:absolute;left:0;right:0;height:2px;background:rgba(139,105,20,0.45);pointer-events:none;display:none;}',
    '.tm-iv-wrap .tm-tools-row{display:flex;align-items:center;gap:8px;margin:10px 0;flex-wrap:wrap;}',
    '.tm-iv-wrap .tm-tools-acc{display:flex;gap:6px;}',
    '.tm-iv-wrap .tm-tool{font-size:1.1rem;padding:8px 14px;border:1px solid #d8d0b8;background:#f5f2ea;cursor:pointer;border-radius:6px;font-family:inherit;transition:.15s;}',
    '.tm-iv-wrap .tm-tool.tm-active{background:#8b6914;color:#fff;border-color:#8b6914;}',
    '.tm-iv-wrap .tm-tools-edit{display:flex;gap:6px;margin-left:auto;}',
    '.tm-iv-wrap .tm-tool-edit{font-size:.82rem;padding:8px 12px;border:1px solid #d8d0b8;background:#f5f2ea;cursor:pointer;border-radius:6px;font-family:inherit;color:#555;transition:.15s;}',
    '.tm-iv-wrap .tm-tool-edit:hover{border-color:#8b6914;color:#8b6914;}'
  ].join('');

  function injectCSS() {
    if (document.getElementById('tm-iv-css')) return;
    var s = document.createElement('style');
    s.id = 'tm-iv-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* La nota en el formato de tm-mei.js: letra + alteración + / + octava ('f##/4'). */
  function claveMEI(vfn, acc, oct) {
    return vfn + (acc === 2 ? '##' : acc === 1 ? '#' : acc === -1 ? 'b' : acc === -2 ? 'bb' : '') + '/' + oct;
  }
  /* Un acorde de redonda en clave de sol (sin armadura): una fila de tm-mei.js. notas = ['c/4', { key: 'e/4', color }, ...] */
  function filaAcorde(notas) {
    return { pentagramas: [{ clave: 'sol', compases: [[{ notas: notas, d: 'w' }]] }] };
  }
  /* Verovio se carga bajo demanda: el motor arranca cuando ya está. */
  function cargarVerovio(wrap, init) {
    wrap.innerHTML = '<div class="tm-card"><p class="tm-iv-subtitle">' + T('Cargando el ejercicio…', 'Loading the exercise…') + '</p></div>';
    window.tmNotacion.listo().then(init).catch(function () {
      wrap.innerHTML = '<div class="tm-card"><p class="tm-iv-subtitle">' + T('No se ha podido cargar el ejercicio. Recarga la página.', 'The exercise could not be loaded. Reload the page.') + '</p></div>';
    });
  }

  /* ================================================================
     Motor principal
     config.inversion: 'fundamental' | '1a' | '2a' | 'todas'
     ================================================================ */
  function tmAcEngine(containerId, config) {
    injectCSS();
    config = config || {};
    if (config.test === 'construir') { startConstruirMode(containerId, config.inversion || 'fundamental'); return; }
    var invType = config.inversion || 'fundamental';

    var wrap = document.getElementById(containerId);
    if (!wrap) return;
    wrap.className = 'tm-iv-wrap';
    var uid = containerId;

    var totalQ = PREGUNTAS_POR_TEST;
    var currentQ, score, cQ, selAns, answered, maxAlt;

    /* ---- Pantalla de selección de dificultad ---- */
    function showModeScreen() {
      var btns = DIFICULTADES.map(function (d, i) {
        return [
          '<button class="tm-iv-mode-btn" data-i="' + i + '">',
            '<span class="tm-iv-mode-icon">' + ICONOS[i] + '</span>',
            '<span class="tm-iv-mode-lbl">' + d.lbl + '</span>',
            '<span class="tm-iv-mode-desc">' + DESCS[i] + '</span>',
          '</button>'
        ].join('');
      }).join('');

      wrap.innerHTML = [
        '<div class="tm-card">',
          '<div class="tm-iv-mode-screen">',
            '<h2 class="tm-iv-title">Test &mdash; ' + (INV_TITLES[invType] || T('Tr\xedadas', 'Triads')) + '</h2>',
            '<p class="tm-iv-subtitle">' + T('Elige el nivel de dificultad &mdash; ' + totalQ + ' preguntas', 'Choose the difficulty level &mdash; ' + totalQ + ' questions') + '</p>',
            '<div class="tm-iv-modes">' + btns + '</div>',
          '</div>',
        '</div>'
      ].join('');

      wrap.querySelectorAll('.tm-iv-mode-btn').forEach(function (btn) {
        btn.addEventListener('click', window.tmNotacion.diferido(function () {
          var d = DIFICULTADES[parseInt(btn.dataset.i, 10)];
          maxAlt   = d.maxAlt;
          currentQ = 0;
          score    = 0;
          startQuiz();
        }));
      });
    }

    /* ---- Pantalla de quiz ---- */
    function startQuiz() {
      wrap.innerHTML = [
        '<div class="tm-card">',
          '<div class="tm-iv-header">',
            '<div class="tm-iv-progress-wrap">',
              '<div class="tm-iv-bar"><div class="tm-iv-fill" id="' + uid + '_fill"></div></div>',
              '<span class="tm-iv-counter" id="' + uid + '_cnt">1 / ' + totalQ + '</span>',
            '</div>',
            '<span class="tm-iv-badge" id="' + uid + '_badge">✓ 0</span>',
          '</div>',
          '<div class="tm-staff"><div id="' + uid + '_not"></div></div>',
          '<div class="tm-grid" id="' + uid + '_opts"></div>',
          '<button class="tm-submit" id="' + uid + '_btn">' + T('Comprobar', 'Check') + '</button>',
          '<div id="' + uid + '_fb" class="tm-fb"></div>',
          '<button id="' + uid + '_nxt" class="tm-nxt">' + T('Siguiente →', 'Next →') + '</button>',
        '</div>'
      ].join('');

      document.getElementById(uid + '_btn').addEventListener('click', window.tmNotacion.diferido(checkAnswer));
      document.getElementById(uid + '_nxt').addEventListener('click', window.tmNotacion.diferido(nextQ));
      nextQ();
    }

    /* ---- Genera una pregunta válida para la dificultad actual ---- */
    var bolsas = {}, invPrevias = {};
    function genQ() {
      if (!bolsas[maxAlt]) bolsas[maxAlt] = crearBolsa(acordesPosibles(maxAlt, maxAlt));
      var c = bolsas[maxAlt]();

      /* Inversión para esta pregunta */
      var inv;
      if      (invType === 'fundamental') inv = 0;
      else if (invType === '1a')          inv = 1;
      else if (invType === '2a')          inv = 2;
      else                                inv = otraInversion(invPrevias, [c.triad.id, c.n1, c.a1].join(), 3);

      cQ = { n1: c.n1, a1: c.a1, n2: c.n2, a2: c.a2, n3: c.n3, a3: c.a3, triad: c.triad, inv: inv };
    }

    /* ---- Dibuja el acorde con la inversión correcta ---- */
    function drawStaff() {
      var elNot = document.getElementById(uid + '_not');
      elNot.style.width = '100%'; elNot.style.height = '150px';

      /*
       * Orden de notas según inversión:
       *   Fundamental (0): [fundamental, 3ª, 5ª]
       *   1ª inversión (1): [3ª, 5ª, fundamental]
       *   2ª inversión (2): [5ª, fundamental, 3ª]
       */
      var order = [
        [cQ.n1, cQ.a1, cQ.n2, cQ.a2, cQ.n3, cQ.a3],
        [cQ.n2, cQ.a2, cQ.n3, cQ.a3, cQ.n1, cQ.a1],
        [cQ.n3, cQ.a3, cQ.n1, cQ.a1, cQ.n2, cQ.a2]
      ][cQ.inv];

      var bn  = order[0], ba  = order[1];
      var mn  = order[2], ma  = order[3];
      var tn  = order[4], ta  = order[5];

      /* Octavas — cada nota debe estar por encima de la anterior */
      var boct = 4;
      var moct = (mn > bn) ? boct : boct + 1;
      var toct = (tn > mn) ? moct : moct + 1;

      tmNotacion.dibujarAlineado(elNot, filaAcorde([claveMEI(VF_NAMES[bn], ba, boct), claveMEI(VF_NAMES[mn], ma, moct), claveMEI(VF_NAMES[tn], ta, toct)]), {
        escala: 1.4, separacion: 0.5, top: 62, id: uid, alt: T('Acorde de tres notas en clave de sol', 'Three-note chord in treble clef')
      });
    }

    /* ---- Renderiza los 4 botones de opción (orden aleatorio) ---- */
    function renderOptions() {
      var elOpts = document.getElementById(uid + '_opts');
      var shuffled = TRIADS.slice().sort(function () { return Math.random() - 0.5; });
      elOpts.innerHTML = shuffled.map(function (t) {
        return '<button class="tm-opt" data-v="' + t.id + '">' + t.label + '</button>';
      }).join('');
      selAns = null;
      document.getElementById(uid + '_btn').classList.remove('tm-ready');
      elOpts.querySelectorAll('.tm-opt').forEach(function (btn) {
        btn.addEventListener('click', window.tmNotacion.diferido(function () { selectOpt(btn); }));
      });
    }

    function selectOpt(btn) {
      if (answered) return;
      document.getElementById(uid + '_opts').querySelectorAll('.tm-opt').forEach(function (b) {
        b.classList.remove('tm-sel');
      });
      btn.classList.add('tm-sel');
      selAns = btn.dataset.v;
      document.getElementById(uid + '_btn').classList.add('tm-ready');
    }

    function checkAnswer() {
      var elBtn = document.getElementById(uid + '_btn');
      if (!elBtn.classList.contains('tm-ready')) return;
      answered = true;
      elBtn.style.display = 'none';
      document.getElementById(uid + '_nxt').className = 'tm-nxt tm-show';

      var correct = selAns === cQ.triad.id;
      if (correct) score++;

      var elFb = document.getElementById(uid + '_fb');
      elFb.className = 'tm-fb tm-show ' + (correct ? 'tm-ok' : 'tm-ko');

      if (correct) {
        elFb.textContent = T('¡Correcto!', 'Correct!');
      } else {
        /* En el ejercicio combinado, también se indica la inversión */
        var extra = invType === 'todas' ? ' (' + INV_LABEL[cQ.inv] + ')' : '';
        elFb.textContent = T('Incorrecto. La respuesta es: ', 'Incorrect. The answer is: ') + cQ.triad.label + extra + '.';
      }

      document.getElementById(uid + '_badge').textContent = '✓ ' + score;

      document.getElementById(uid + '_opts').querySelectorAll('.tm-opt').forEach(function (b) {
        b.disabled = true;
        if (b.dataset.v === cQ.triad.id) b.classList.add('tm-ok');
        else if (b.classList.contains('tm-sel')) b.classList.add('tm-ko');
      });
    }

    function nextQ() {
      if (currentQ >= totalQ) { showResults(); return; }
      currentQ++;
      answered = false;

      document.getElementById(uid + '_fill').style.width = ((currentQ - 1) / totalQ * 100) + '%';
      document.getElementById(uid + '_cnt').textContent  = currentQ + ' / ' + totalQ;
      var elBtn = document.getElementById(uid + '_btn');
      elBtn.style.display = '';
      elBtn.classList.remove('tm-ready');
      document.getElementById(uid + '_fb').className = 'tm-fb';
      document.getElementById(uid + '_nxt').className = 'tm-nxt';

      genQ();
      renderOptions();
      drawStaff();
    }

    function showResults() {
      var pct = Math.round(score / totalQ * 100);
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
        currentQ = 0; score = 0;
        showModeScreen();
      }));
    }

    function init() { showModeScreen(); }

    cargarVerovio(wrap, init);
  }

  /* ================================================================
     Modo construir tríadas
     ================================================================ */
  function startConstruirMode(containerId, invType) {
    var wrap = document.getElementById(containerId);
    if (!wrap) return;
    wrap.className = 'tm-iv-wrap';
    var uid = containerId;

    var NOTE_NAMES = T(['Do','Re','Mi','Fa','Sol','La','Si'], ['C','D','E','F','G','A','B']);
    var ACC_SYM = {'-2':'♭♭','-1':'♭','0':'','1':'♯','2':'♯♯'};


    /* Filas del pentagrama, de do6 a sol3 (la línea es la posición desde la línea superior: fa5 = 0). Registro ampliado: dejamos más sitio
       del que hace falta para que el alumno pueda equivocarse. */
    var ROWS = (function () {
      var L = ['c', 'd', 'e', 'f', 'g', 'a', 'b'], r = [];
      for (var p = 42; p >= 25; p--) r.push({ vfn: L[p % 7], n: p % 7, oct: Math.floor(p / 7), line: -0.5 + (39 - p) * 0.5 });
      return r;
    })();

    var totalQ = PREGUNTAS_POR_TEST;
    var currentQ, score, maxAlt, cQ, answered, placedNotes, activeTool, lastLoupeKey, currentSvg;

    /* ---- Mode selection ---- */
    function showModeScreen() {
      wrap.innerHTML = [
        '<div class="tm-card">',
          '<div class="tm-iv-mode-screen">',
            '<h2 class="tm-iv-title">Test — ' + T('Construir ', 'Build ') + (INV_TITLES[invType] || T('Tr\xedadas', 'Triads')) + '</h2>',
            '<p class="tm-iv-subtitle">' + T('Elige el nivel de dificultad — ' + totalQ + ' preguntas', 'Choose the difficulty level — ' + totalQ + ' questions') + '</p>',
            '<div class="tm-iv-modes">',
              DIFICULTADES.map(function(d,i){
                return '<button class="tm-iv-mode-btn" data-i="'+i+'"><span class="tm-iv-mode-icon">'+ICONOS[i]+'</span><span class="tm-iv-mode-lbl">'+d.lbl+'</span><span class="tm-iv-mode-desc">'+DESCS[i]+'</span></button>';
              }).join(''),
            '</div>',
          '</div>',
        '</div>'
      ].join('');
      wrap.querySelectorAll('.tm-iv-mode-btn').forEach(function(btn) {
        btn.addEventListener('click', window.tmNotacion.diferido(function() {
          var d = DIFICULTADES[parseInt(btn.dataset.i, 10)];
          maxAlt = d.maxAlt; currentQ = 0; score = 0;
          startQuiz();
        }));
      });
    }

    /* ---- Quiz UI ---- */
    function startQuiz() {
      var tools = (maxAlt >= 2
        ? [[-2,'♭♭'],[-1,'♭'],[0,'♮'],[1,'♯'],[2,'♯♯']]
        : [[-1,'♭'],[0,'♮'],[1,'♯']]
      ).map(function(t){
        return '<button class="tm-tool" data-acc="'+t[0]+'">'+t[1]+'</button>';
      }).join('');

      wrap.innerHTML = [
        '<div class="tm-card" id="'+uid+'_card">',
          '<div class="tm-iv-header">',
            '<div class="tm-iv-progress-wrap">',
              '<div class="tm-iv-bar"><div class="tm-iv-fill" id="'+uid+'_fill"></div></div>',
              '<span class="tm-iv-counter" id="'+uid+'_cnt">1 / '+totalQ+'</span>',
            '</div>',
            '<span class="tm-iv-badge" id="'+uid+'_badge">✓ 0</span>',
          '</div>',
          '<p class="tm-construir-q" id="'+uid+'_q"></p>',
          '<div class="tm-staff-construir" id="'+uid+'_wrap">',
            '<div id="'+uid+'_not"></div>',
            '<div class="tm-high" id="'+uid+'_high"></div>',
          '</div>',
          '<div class="tm-tools-row">',
            '<div class="tm-tools-acc">'+tools+'</div>',
            '<div class="tm-tools-edit">',
              '<button class="tm-tool-edit" id="'+uid+'_undo">↩ '+T('Deshacer', 'Undo')+'</button>',
              '<button class="tm-tool-edit" id="'+uid+'_clear">× '+T('Limpiar', 'Clear')+'</button>',
            '</div>',
          '</div>',
          '<button class="tm-submit" id="'+uid+'_btn">'+T('Comprobar', 'Check')+'</button>',
          '<div class="tm-fb" id="'+uid+'_fb"></div>',
          '<button class="tm-nxt" id="'+uid+'_nxt">'+T('Siguiente →', 'Next →')+'</button>',
        '</div>',
        '<div class="tm-iv-loupe" id="'+uid+'_loupe">',
          '<div class="tm-iv-loupe-staff" id="'+uid+'_lstaff"></div>',
        '</div>'
      ].join('');

      activeTool = 0; placedNotes = []; currentSvg = null; lastLoupeKey = null;

      wrap.querySelectorAll('.tm-tool').forEach(function(btn) {
        btn.addEventListener('click', window.tmNotacion.diferido(function() {
          activeTool = parseInt(btn.dataset.acc, 10);
          lastLoupeKey = null;
          wrap.querySelectorAll('.tm-tool').forEach(function(b){ b.classList.remove('tm-active'); });
          btn.classList.add('tm-active');
        }));
      });
      var nat = wrap.querySelector('.tm-tool[data-acc="0"]');
      if (nat) nat.classList.add('tm-active');

      document.getElementById(uid+'_undo').addEventListener('click', window.tmNotacion.diferido(function() {
        if (answered || !placedNotes.length) return;
        placedNotes.pop(); drawStaff(); updateBtn();
      }));
      document.getElementById(uid+'_clear').addEventListener('click', window.tmNotacion.diferido(function() {
        if (answered) return;
        placedNotes = []; drawStaff(); updateBtn();
      }));
      document.getElementById(uid+'_btn').addEventListener('click', window.tmNotacion.diferido(checkAnswer));
      document.getElementById(uid+'_nxt').addEventListener('click', window.tmNotacion.diferido(nextQ));

      attachInteraction();
      nextQ();
    }

    /* ---- Generate question ---- */
    var bolsas = {}, invPrevias = {};
    function genQ() {
      if (!bolsas[maxAlt]) bolsas[maxAlt] = crearBolsa(acordesPosibles(maxAlt, Math.max(1, maxAlt)));
      var c = bolsas[maxAlt]();
      var n1 = c.n1, a1 = c.a1, n2 = c.n2, a2 = c.a2, n3 = c.n3, a3 = c.a3, triad = c.triad;
      var inv_use = invType === 'todas' ? ['fundamental','1a','2a'][otraInversion(invPrevias, [triad.id, n1, a1].join(), 3)] : invType;
      var bass, exp1, exp2;
      if (inv_use === 'fundamental') {
        bass = {n:n1,a:a1,vfn:VF_NAMES[n1],oct:4};
        exp1 = {n:n2,a:a2,vfn:VF_NAMES[n2],oct:n2>n1?4:5};
        exp2 = {n:n3,a:a3,vfn:VF_NAMES[n3],oct:n3>n1?4:5};
      } else if (inv_use === '1a') {
        var o3 = n3>n2?4:5;
        bass = {n:n2,a:a2,vfn:VF_NAMES[n2],oct:4};
        exp1 = {n:n3,a:a3,vfn:VF_NAMES[n3],oct:o3};
        exp2 = {n:n1,a:a1,vfn:VF_NAMES[n1],oct:n1>n3?o3:o3+1};
      } else {
        var o1 = n1>n3?4:5;
        bass = {n:n3,a:a3,vfn:VF_NAMES[n3],oct:4};
        exp1 = {n:n1,a:a1,vfn:VF_NAMES[n1],oct:o1};
        exp2 = {n:n2,a:a2,vfn:VF_NAMES[n2],oct:n2>n1?o1:o1+1};
      }
      cQ = {n1:n1,a1:a1,n2:n2,a2:a2,n3:n3,a3:a3,triad:triad,inv:inv_use,bass:bass,exp1:exp1,exp2:exp2};
    }

    /* ---- Draw main staff (bass + placed notes, sorted by pitch) ---- */
    function drawStaff() {
      var elNot = document.getElementById(uid+'_not');
      if (!elNot) return;
      elNot.style.height = '195px';
      var allNotes = [{vfn:cQ.bass.vfn,oct:cQ.bass.oct,acc:cQ.bass.a}];
      placedNotes.forEach(function(p){ allNotes.push({vfn:p.vfn,oct:p.oct,acc:p.acc}); });
      allNotes.sort(function(a,b){
        return (a.oct*12+NS[VF_NAMES.indexOf(a.vfn)])-(b.oct*12+NS[VF_NAMES.indexOf(b.vfn)]);
      });
      var r = tmNotacion.dibujarAlineado(elNot, filaAcorde(allNotes.map(function(n){ return claveMEI(n.vfn, n.acc, n.oct); })), {
        escala: 1.5, separacion: 0.5, top: 62, id: uid, alt: T('Pentagrama en clave de sol con la nota dada y las que has colocado', 'Treble clef staff with the given note and the ones you placed')
      });
      currentSvg = r.elemento;
    }

    /* ---- Draw loupe (root + placed + preview amber) ---- */
    function drawLoupe(row) {
      var elLstaff = document.getElementById(uid+'_lstaff');
      if (!elLstaff) return;
      var key = cQ.bass.vfn+','+cQ.bass.oct+','+cQ.bass.a+'|'+placedNotes.map(function(p){return p.vfn+p.oct+p.acc;}).join(',')+'|'+row.vfn+row.oct+activeTool;
      if (key === lastLoupeKey) return;
      lastLoupeKey = key;
      var all = [{vfn:cQ.bass.vfn,oct:cQ.bass.oct,acc:cQ.bass.a,pre:false}];
      placedNotes.forEach(function(p){ all.push({vfn:p.vfn,oct:p.oct,acc:p.acc,pre:false}); });
      all.push({vfn:row.vfn,oct:row.oct,acc:activeTool,pre:true});
      all.sort(function(a,b){
        return (a.oct*12+NS[VF_NAMES.indexOf(a.vfn)]+a.acc)-(b.oct*12+NS[VF_NAMES.indexOf(b.vfn)]+b.acc);
      });
      var filaL = filaAcorde(all.map(function(n){
        var k = claveMEI(n.vfn, n.acc, n.oct);
        return n.pre ? { key: k, color: '#8b6914' } : k;
      }));
      /* la lupa AUMENTA (~1,8 veces el pentagrama); si no cabe en pantalla baja la escala; 0,9 líneas más arriba y 0,5 más abajo para que quepan las alteraciones de los extremos */
      var LG = tmNotacion.lupaAjustada(filaL, 1.5, ROWS[0].line - 0.9, ROWS[ROWS.length - 1].line + 0.5, { separacion: 0.15, noLineal: 0.25, margenIzq: 10 });
      elLstaff.style.width = 'auto'; elLstaff.style.height = LG.alto + 'px';
      var rl = tmNotacion.dibujarAlineado(elLstaff, filaL, { escala: LG.escala, separacion: 0.15, noLineal: 0.25, top: LG.top, margenIzq: 10, id: uid + 'l', alt: '' });
      rl.elemento.style.maxWidth = 'none';
    }

    /* ---- Map screen Y to ROWS index ---- */
    function getRow(clientY) {
      if (!currentSvg) return ROWS[10];
      var sr = currentSvg.getBoundingClientRect(), g = tmNotacion.geometria(currentSvg);
      if (!sr.width || !g.lineas) return ROWS[10];
      var sp = (g.lineas[4] - g.lineas[0]) / 4;               /* px entre líneas */
      var L = (clientY - sr.top - g.lineas[0]) / sp;          /* posición en líneas desde la superior */
      /* Row 0 (G5) está media línea por encima de la línea superior */
      var idx = Math.round((L - ROWS[0].line) * 2);
      return ROWS[Math.max(0, Math.min(ROWS.length-1, idx))];
    }

    /* ---- Interaction ---- */
    function attachInteraction() {
      var elWrap  = document.getElementById(uid+'_wrap');
      var elHigh  = document.getElementById(uid+'_high');
      var elLoupe = document.getElementById(uid+'_loupe');
      var isDragging = false, currentBest = null;

      function updatePreview(e) {
        if (!isDragging || answered || !currentSvg) return;
        var clientX = e.touches ? e.changedTouches[0].clientX : e.clientX;
        var clientY = e.touches ? e.changedTouches[0].clientY : e.clientY;
        var row = getRow(clientY);
        currentBest = row;
        /* Highlight line */
        var sr = currentSvg.getBoundingClientRect();
        var wr = elWrap.getBoundingClientRect();
        var g = tmNotacion.geometria(currentSvg);
        var lineY = (sr.top - wr.top) + g.lineas[0] + row.line * (g.lineas[4] - g.lineas[0]) / 4;
        elHigh.style.display = 'block';
        elHigh.style.top = (lineY-1)+'px';
        /* Loupe */
        elLoupe.style.transform = '';
        elLoupe.style.left = clientX+'px';
        elLoupe.style.top  = clientY+'px';
        elLoupe.style.display = 'block';
        drawLoupe(row);
        var lr = elLoupe.getBoundingClientRect();
        var pad = 8;
        if (lr.left < pad) {
          elLoupe.style.left = (clientX - lr.left + pad)+'px';
        } else if (lr.right > window.innerWidth - pad) {
          elLoupe.style.left = (clientX - (lr.right - window.innerWidth + pad))+'px';
        }
        if (lr.top < pad) elLoupe.style.transform = 'translate(-50%,18px)';
      }

      function startAction(e) {
        if (answered || placedNotes.length >= 2) return;
        isDragging = true; updatePreview(e);
      }
      function endAction() {
        if (!isDragging) return;
        isDragging = false;
        if (currentBest && !answered && placedNotes.length < 2) {
          placedNotes.push({vfn:currentBest.vfn,oct:currentBest.oct,acc:activeTool});
          drawStaff(); updateBtn(); lastLoupeKey = null;
        }
        currentBest = null;
        elHigh.style.display = 'none';
        elLoupe.style.display = 'none';
      }

      elWrap.addEventListener('mousedown', startAction);
      elWrap.addEventListener('mousemove', function(e){ if (isDragging) updatePreview(e); });
      window.addEventListener('mouseup', endAction);
      elWrap.addEventListener('touchstart', function(e){ e.preventDefault(); startAction(e); }, {passive:false});
      elWrap.addEventListener('touchmove',  function(e){ e.preventDefault(); updatePreview(e); }, {passive:false});
      elWrap.addEventListener('touchend',   function(e){ e.preventDefault(); endAction(); }, {passive:false});
    }

    function updateBtn() {
      var b = document.getElementById(uid+'_btn');
      if (b) b.classList.toggle('tm-ready', placedNotes.length === 2);
    }

    /* ---- Role labels per inversion ---- */
    function invRoles(inv) {
      if (inv === 'fundamental') return [T('3\xaa','3rd'),T('5\xaa','5th')];
      if (inv === '1a')         return [T('5\xaa','5th'),T('fund.','root')];
      return [T('fund.','root'),T('3\xaa','3rd')];
    }

    /* ---- Check answer ---- */
    function checkAnswer() {
      var elBtn = document.getElementById(uid+'_btn');
      if (!elBtn || !elBtn.classList.contains('tm-ready') || answered) return;
      answered = true;
      var exp1 = cQ.exp1, exp2 = cQ.exp2;
      function match(p,e){ return p.vfn===e.vfn && p.oct===e.oct && p.acc===e.a; }
      var ok = placedNotes.length===2 && (
        (match(placedNotes[0],exp1)&&match(placedNotes[1],exp2)) ||
        (match(placedNotes[0],exp2)&&match(placedNotes[1],exp1))
      );
      elBtn.style.display = 'none';
      document.getElementById(uid+'_nxt').className = 'tm-nxt tm-show';
      var elFb = document.getElementById(uid+'_fb');
      var roles = invRoles(cQ.inv);
      var lbl1 = NOTE_NAMES[exp1.n]+ACC_SYM[String(exp1.a)];
      var lbl2 = NOTE_NAMES[exp2.n]+ACC_SYM[String(exp2.a)];
      if (ok) {
        score++;
        elFb.className = 'tm-fb tm-ok tm-show';
        elFb.innerHTML = '<strong>✓ '+T('\xa1Correcto!', 'Correct!')+'</strong> — '+roles[0]+': '+lbl1+', '+roles[1]+': '+lbl2+'.';
      } else {
        placedNotes = [{vfn:exp1.vfn,oct:exp1.oct,acc:exp1.a},{vfn:exp2.vfn,oct:exp2.oct,acc:exp2.a}];
        drawStaff();
        elFb.className = 'tm-fb tm-ko tm-show';
        elFb.innerHTML = '<strong>✗ '+T('Incorrecto.', 'Incorrect.')+'</strong> '+T('La soluci\xf3n:', 'The solution:')+' '+roles[0]+' '+lbl1+', '+roles[1]+' '+lbl2+'.';
      }
      document.getElementById(uid+'_badge').textContent = '✓ '+score;
      document.getElementById(uid+'_wrap').classList.add('tm-answered');
    }

    /* ---- Next question ---- */
    function nextQ() {
      if (currentQ >= totalQ) { showResults(); return; }
      currentQ++; answered = false; placedNotes = []; lastLoupeKey = null; currentSvg = null;
      document.getElementById(uid+'_fill').style.width = ((currentQ-1)/totalQ*100)+'%';
      document.getElementById(uid+'_cnt').textContent = currentQ+' / '+totalQ;
      var elBtn = document.getElementById(uid+'_btn');
      elBtn.style.display=''; elBtn.classList.remove('tm-ready');
      document.getElementById(uid+'_fb').className = 'tm-fb';
      document.getElementById(uid+'_nxt').className = 'tm-nxt';
      document.getElementById(uid+'_wrap').classList.remove('tm-answered');
      genQ();
      var rootLbl = NOTE_NAMES[cQ.n1]+ACC_SYM[String(cQ.a1)];
      var roles = invRoles(cQ.inv);
      var invSuffix = cQ.inv === 'fundamental' ? '' : (cQ.inv === '1a' ? T(' (1\xaa inv.)', ' (1st inv.)') : T(' (2\xaa inv.)', ' (2nd inv.)'));
      document.getElementById(uid+'_q').innerHTML =
        T('Dibuja la '+roles[0]+' y la '+roles[1]+' del acorde'+invSuffix+': ', 'Draw the '+roles[0]+' and the '+roles[1]+' of the chord'+invSuffix+': ')+'<strong>'+rootLbl+' — '+cQ.triad.short+'</strong>';
      drawStaff();
    }

    /* ---- Results ---- */
    function showResults() {
      var pct = Math.round(score/totalQ*100);
      var loupe = document.getElementById(uid+'_loupe');
      if (loupe) loupe.style.display = 'none';
      wrap.innerHTML = [
        '<div class="tm-card">',
          '<div class="tm-iv-score-box">',
            '<div class="tm-iv-score-num">'+score+'/'+totalQ+'</div>',
            '<div class="tm-iv-score-pct">'+pct+'%</div>',
          '</div>',
          '<button class="tm-submit tm-ready" id="'+uid+'_restart">'+T('Hacer otro test', 'Take another test')+'</button>',
        '</div>'
      ].join('');
      document.getElementById(uid+'_restart').addEventListener('click',window.tmNotacion.diferido(function(){
        currentQ=0; score=0; showModeScreen();
      }));
    }

    function init() { showModeScreen(); }
    cargarVerovio(wrap, init);
  }

  window.tmAcEngine = tmAcEngine;
})();
