/* Ejercicios breves de contrapunto (necesita contrapunto.js, tm-mei.js, tm-notacion.js y tm-piano-audio.js):
     <div class="tm-cpb" data-nivel="movimiento"></div>   dos notas por voz: ¿movimiento contrario, directo, paralelo u oblicuo?
     <div class="tm-cpb" data-nivel="paso"></div>         dos intervalos seguidos: ¿correcto, quintas u octavas seguidas, o directa?
     <div class="tm-cpb" data-nivel="imitacion"></div>    una voz imita a otra: ¿a la octava, a la quinta, por movimiento contrario,
                                                          retrógrada, por aumentación o por disminución?
     <div class="tm-cpb" data-nivel="intervalo"></div>    una voz imita a otra: ¿a qué intervalo?
   Los generadores son funciones puras (también en Node: module.exports) y tools/verificar-contrapunto.js comprueba miles de preguntas
   con su propia clasificación. */
(function (raiz) {
  'use strict';
  var C = raiz.tmContrapunto || (typeof require === 'function' ? require('./contrapunto.js') : null);
  if (!C) return;
  var T = C.T, nota = C.nota, nombre = C.nombre, intervalo = C.intervalo;
  function azar(a, r) { return a[Math.floor((r || Math.random)() * a.length)]; }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function entre(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function d2k(d) { return C.desdeD(d, 0); }
  var NUM = T(['unísono', 'segunda', 'tercera', 'cuarta', 'quinta', 'sexta', 'séptima', 'octava'], ['unison', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'octave']);

  /* ---------- 1. Movimiento ---------- */
  var MOVS = ['contrario', 'directo', 'paralelo', 'oblicuo'];
  var MOV_TXT = { contrario: T('Contrario', 'Contrary'), directo: T('Directo', 'Similar'), paralelo: T('Paralelo', 'Parallel'), oblicuo: T('Oblicuo', 'Oblique') };
  /* movimientoDe(abajo1, arriba1, abajo2, arriba2) */
  function movimientoDe(b1, a1, b2, a2) {
    var mb = Math.sign(nota(b2).d - nota(b1).d), ma = Math.sign(nota(a2).d - nota(a1).d);
    if (!mb || !ma) return 'oblicuo';
    if (mb !== ma) return 'contrario';
    return intervalo(b1, a1).pasos === intervalo(b2, a2).pasos ? 'paralelo' : 'directo';
  }
  // registro legible en clave de sol: de Si3 (una línea adicional) a La5 (una línea adicional)
  function enRegistro(db, p1, mb, p2) { return Math.min(db, db + mb) >= 27 && Math.max(db + p1, db + mb + p2) <= 40; }
  var CONS = [2, 4, 5, 7];   // tercera, quinta, sexta, octava (en pasos)
  function parConsonante(db, pasos) { var b = d2k(db), a = d2k(db + pasos); return C.consonante(intervalo(b, a)) ? [b, a] : null; }
  function generarMovimiento(tipo) {
    tipo = tipo || azar(MOVS);
    for (var n = 0; n < 500; n++) {
      var db = entre(28, 33), p1 = azar(CONS), x = parConsonante(db, p1); if (!x) continue;   // la voz de abajo entre Do4 y La4
      var mb, ma;
      if (tipo === 'oblicuo') { if (Math.random() < 0.5) { mb = 0; ma = azar([-3, -2, -1, 1, 2, 3]); } else { ma = 0; mb = azar([-3, -2, -1, 1, 2, 3]); } }
      else { mb = azar([-3, -2, -1, 1, 2, 3]); ma = tipo === 'contrario' ? -Math.sign(mb) * entre(1, 3) : Math.sign(mb) * entre(1, 3); if (tipo === 'paralelo') ma = mb; }
      var p2 = p1 + ma - mb; if (CONS.indexOf(p2) < 0) continue;
      var y = parConsonante(db + mb, p2); if (!y) continue;
      if (!enRegistro(db, p1, mb, p2)) continue;
      if (movimientoDe(x[0], x[1], y[0], y[1]) !== tipo) continue;
      return { tipo: tipo, abajo: [x[0], y[0]], arriba: [x[1], y[1]] };
    }
    return null;
  }

  /* ---------- 2. ¿Es correcto este paso? (cómo se llega a las consonancias perfectas) ---------- */
  var PASOS = ['correcto', 'quintas', 'octavas', 'directas'];
  var PASO_TXT = { correcto: T('Correcto', 'Correct'), quintas: C.TIPOS.quintas, octavas: C.TIPOS.octavas, directas: C.TIPOS.directas };
  function pasoDe(b1, a1, b2, a2) {
    var c1 = C.clasePerfecta(intervalo(b1, a1)), c2 = C.clasePerfecta(intervalo(b2, a2));
    var mb = Math.sign(nota(b2).m - nota(b1).m), ma = Math.sign(nota(a2).m - nota(a1).m);
    if (c2 && mb && ma) { if (c1 === c2) return c2 === 5 ? 'quintas' : 'octavas'; if (mb === ma) return 'directas'; }
    return 'correcto';
  }
  function generarPaso(tipo) {
    tipo = tipo || azar(PASOS);
    for (var n = 0; n < 2000; n++) {
      var db = entre(28, 33), p1 = azar(CONS), x = parConsonante(db, p1); if (!x) continue;
      var mb = azar([-3, -2, -1, 0, 1, 2, 3]), ma = azar([-4, -3, -2, -1, 0, 1, 2, 3, 4]);
      var p2 = p1 + ma - mb; if (CONS.indexOf(p2) < 0) continue;
      var y = parConsonante(db + mb, p2); if (!y) continue;
      if (x[0] === y[0] && x[1] === y[1]) continue;
      if (!enRegistro(db, p1, mb, p2)) continue;
      var t = pasoDe(x[0], x[1], y[0], y[1]); if (t !== tipo) continue;
      // los «correctos» que enseñan algo: que lleguen a una consonancia perfecta (por movimiento contrario u oblicuo) la mitad de las veces
      if (tipo === 'correcto' && Math.random() < 0.5 && !C.clasePerfecta(intervalo(y[0], y[1]))) continue;
      return { tipo: tipo, abajo: [x[0], y[0]], arriba: [x[1], y[1]] };
    }
    return null;
  }

  /* ---------- 3. Tipo de imitación ---------- */
  var IMIS = ['octava', 'quinta', 'inversion', 'retrograda', 'aumentacion', 'disminucion'];
  var IMI_TXT = {
    octava: T('A la octava (o al unísono)', 'At the octave (or unison)'), quinta: T('A la quinta', 'At the fifth'),
    inversion: T('Por movimiento contrario (inversión)', 'By inversion (contrary motion)'), retrograda: T('Retrógrada (cancrizans)', 'Retrograde (cancrizans)'),
    aumentacion: T('Por aumentación', 'By augmentation'), disminucion: T('Por disminución', 'By diminution')
  };
  var RITMOS = [['q', 'q', 'h'], ['h', 'q', 'q'], ['q', 'q', 'q', 'q'], ['q', 'q', 'q', 'q'], ['h', 'q', 'q']];
  var DOBLE = { '8': 'q', q: 'h', h: 'w' }, MITAD = { q: '8', h: 'q', w: 'h' };
  function motivo() {
    for (var n = 0; n < 200; n++) {
      var r = azar(RITMOS), d = entre(32, 36), ds = [d];   // empieza entre Sol4 y Re5
      for (var i = 1; i < r.length; i++) { var p = azar([-3, -2, -1, -1, 1, 1, 2, 3, 4]); ds.push(ds[i - 1] + p); }
      var lo = Math.min.apply(null, ds), hi = Math.max.apply(null, ds);
      if (hi - lo > 6 || lo < 30 || hi > 38) continue;
      var pasos = ds.slice(1).map(function (x, i) { return x - ds[i]; });
      var inv = pasos.map(function (x) { return -x; }), ret = pasos.slice().reverse().map(function (x) { return -x; });
      // que inversión, retrógrado y original se distingan, y que el ritmo retrógrado no sea el mismo que el original si son iguales las notas
      if (inv.join() === ret.join() || pasos.join() === ret.join() || pasos.join() === inv.join()) continue;
      var melodiaOk = ds.every(function (x, i) { return i === 0 || x !== ds[i - 1]; }) && ds.every(function (x, i) { return i < 1 || !/A|d/.test(intervalo(d2k(Math.min(ds[i - 1], x)), d2k(Math.max(ds[i - 1], x))).q); });
      if (!melodiaOk) continue;
      return { ds: ds, ritmo: r };
    }
    return null;
  }
  function transformar(m, tipo) {
    var ds = m.ds, r = m.ritmo;
    if (tipo === 'octava') return { ds: ds.map(function (x) { return x - 7; }), ritmo: r.slice() };
    if (tipo === 'quinta') return { ds: ds.map(function (x) { return x - 4; }), ritmo: r.slice() };
    if (tipo === 'inversion') return { ds: ds.map(function (x) { return ds[0] - (x - ds[0]) - 7; }), ritmo: r.slice() };
    if (tipo === 'retrograda') return { ds: ds.slice().reverse().map(function (x) { return x - 7; }), ritmo: r.slice().reverse() };
    if (tipo === 'aumentacion') return { ds: ds.map(function (x) { return x - 7; }), ritmo: r.map(function (x) { return DOBLE[x]; }) };
    if (tipo === 'disminucion') return { ds: ds.map(function (x) { return x - 7; }), ritmo: r.map(function (x) { return MITAD[x]; }) };
  }
  function generarImitacion(tipo) {
    tipo = tipo || azar(IMIS);
    // la voz que imita no debe llevar saltos aumentados o disminuidos (la imitación es diatónica: puede salir Fa–Si)
    for (var n = 0; n < 100; n++) {
      var m = motivo(); if (!m) continue;
      var s = transformar(m, tipo), ok = true;
      for (var i = 1; i < s.ds.length; i++) if (/^(A|d|AA|dd)$/.test(intervalo(d2k(Math.min(s.ds[i - 1], s.ds[i])), d2k(Math.max(s.ds[i - 1], s.ds[i]))).q)) ok = false;
      if (ok) return { tipo: tipo, guia: m, sigue: s };
    }
    return null;
  }

  /* ---------- 4. Intervalo de la imitación ---------- */
  function generarIntervalo(num) {
    num = num || entre(1, 8);   // 1 = unísono … 8 = octava
    var m = motivo(); if (!m) return null;
    var dir = num === 1 ? 0 : (Math.random() < 0.5 ? -1 : 1);
    var off = dir * (num - 1);
    // si la voz que imita va por encima, se baja la guía para que las dos queden en un registro cómodo (y se pinta arriba la que imita)
    var guia = dir > 0 ? { ds: m.ds.map(function (x) { return x - off; }), ritmo: m.ritmo.slice() } : m;
    return { num: num, dir: dir, guia: guia, sigue: { ds: guia.ds.map(function (x) { return x + off; }), ritmo: m.ritmo.slice() } };
  }

  var api = {
    MOVS: MOVS, movimientoDe: movimientoDe, generarMovimiento: generarMovimiento,
    PASOS: PASOS, pasoDe: pasoDe, generarPaso: generarPaso,
    IMIS: IMIS, transformar: transformar, generarImitacion: generarImitacion, generarIntervalo: generarIntervalo, d2k: d2k
  };
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;

  /* ================= Interfaz ================= */
  var esc = C.esc;
  var CSS = [
    '.tm-cpb{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:20px;position:relative;box-shadow:0 10px 30px rgba(0,0,0,.05);margin:24px 0;color:#1a1a1a}',
    '.tm-cpb::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#8b6914;border-radius:12px 12px 0 0}',
    '.tm-cpb-preg{font-size:1.05rem;font-weight:700;margin:6px 0 8px}',
    '.tm-cpb-pent{display:flex;justify-content:center;min-height:170px;align-items:center}',
    '.tm-cpb-pent svg{max-width:100%;height:auto}',
    '.tm-cpb-nums{position:relative;height:24px;font-size:.9rem;font-weight:700;color:#5c4a10}',
    '.tm-cpb-nums span{position:absolute;top:2px;transform:translateX(-50%)}',
    '.tm-cpb-fila{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0}',
    '.tm-cpb-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin:10px 0 0}',
    '.tm-cpb-btn{font:inherit;font-size:.95rem;font-weight:700;min-height:44px;padding:8px 12px;border:1px solid #d8d0b8;background:#f5f2ea;color:#1a1a1a;border-radius:6px;cursor:pointer}',
    '.tm-cpb-btn:hover:not(:disabled){border-color:#8b6914}.tm-cpb-btn:disabled{cursor:default}',
    '.tm-cpb-btn.tm-bien{background:#1e6b33;border-color:#1e6b33;color:#fff}.tm-cpb-btn.tm-malo{background:#b3261e;border-color:#b3261e;color:#fff}',
    '.tm-cpb-btn.tm-cpb-prim{background:#8b6914;border-color:#8b6914;color:#fff}.tm-cpb-btn.tm-cpb-neg{background:#1a1a1a;border-color:#1a1a1a;color:#fff}',
    '.tm-cpb button:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}',
    '.tm-cpb-res{margin:12px 0 0}.tm-cpb-ok{color:#1e6b33;font-weight:800}.tm-cpb-err{color:#b3261e;font-weight:800}',
    '.tm-cpb-cuenta{font-size:.95rem;color:#444;margin:8px 0 0}',
    '@media(max-width:520px){.tm-cpb{padding:14px}}'
  ].join('');
  function estilos() {
    if (document.querySelector('style[data-tm-cpb]')) return;
    var st = document.createElement('style'); st.setAttribute('data-tm-cpb', ''); st.textContent = CSS; document.head.appendChild(st);
  }
  function claveDe(ds) { var m = ds.reduce(function (a, b) { return a + b; }, 0) / ds.length; return m >= 27 ? 'sol' : 'fa'; }
  var DURN = { w: 4, h: 2, q: 1, '8': 0.5 };
  /* reparte una voz (con silencios delante y detrás) en compases de 4/4 */
  function compasesVoz(ini, voz, total) {
    var ev = [], t = 0, comp = [], i;
    for (i = 0; i < ini; i++) comp.push([{ silencio: true, d: 'w' }]);
    t = ini * 4;
    var cur = [], lleno = 0;
    voz.ds.forEach(function (d, i) { cur.push({ k: d2k(d), d: voz.ritmo[i] }); lleno += DURN[voz.ritmo[i]]; if (lleno >= 4) { comp.push(cur); cur = []; lleno = 0; } });
    if (cur.length) { var resto = 4 - lleno; [2, 1, 0.5].forEach(function (x) { while (resto >= x) { cur.push({ silencio: true, d: x === 2 ? 'h' : x === 1 ? 'q' : '8' }); resto -= x; } }); comp.push(cur); }
    while (comp.length < total) comp.push([{ silencio: true, d: 'w' }]);
    // corcheas de dos en dos con barra
    comp.forEach(function (c) { var b = 0; for (var k = 0; k + 1 < c.length; k++) { if (c[k].d === '8' && c[k + 1].d === '8' && !c[k].silencio && !c[k + 1].silencio && !c[k].barra) { b++; c[k].barra = b; c[k + 1].barra = b; k++; } } });
    return comp;
  }
  function sonidosVoz(ini, voz) { var t = ini * 4, r = []; voz.ds.forEach(function (d, i) { r.push({ k: d2k(d), t: t, dur: DURN[voz.ritmo[i]] }); t += DURN[voz.ritmo[i]]; }); return r; }
  function compasesDe(voz) { return Math.ceil(voz.ritmo.reduce(function (a, x) { return a + DURN[x]; }, 0) / 4); }

  var cuenta = 0;
  var NIVELES = {
    movimiento: {
      preg: T('¿Qué movimiento hacen las dos voces?', 'What kind of motion do the two voices make?'),
      nota: T('Directo: las dos voces en la misma dirección, con distinto intervalo. Paralelo: en la misma dirección, con el mismo intervalo (el mismo número: tercera y tercera, sea mayor o menor).', 'Similar: both voices in the same direction, with a different interval. Parallel: in the same direction, with the same interval (the same number: a third and a third, major or minor).'),
      opciones: function () { return MOVS; }, txt: MOV_TXT, generar: function () { return generarMovimiento(); },
      dibujo: function (it) { return { voces: [{ clave: 'sol', compases: it.arriba.map(function (k) { return [{ k: k, d: 'w' }]; }) }, { clave: 'sol', compases: it.abajo.map(function (k) { return [{ k: k, d: 'w' }]; }) }], numeros: true, son: [it.arriba.map(function (k, i) { return { k: k, t: i * 4, dur: 4 }; }), it.abajo.map(function (k, i) { return { k: k, t: i * 4, dur: 4 }; })] }; },
      explica: function (it) {
        var v = function (a, b) { var s = Math.sign(nota(b).d - nota(a).d); return s > 0 ? T('sube', 'rises') : s < 0 ? T('baja', 'falls') : T('se queda', 'stays'); };
        var i1 = intervalo(it.abajo[0], it.arriba[0]), i2 = intervalo(it.abajo[1], it.arriba[1]);
        return T('La voz de arriba ' + v(it.arriba[0], it.arriba[1]) + ' (' + nombre(it.arriba[0]) + '–' + nombre(it.arriba[1]) + ') y la de abajo ' + v(it.abajo[0], it.abajo[1]) + ' (' + nombre(it.abajo[0]) + '–' + nombre(it.abajo[1]) + '); el intervalo pasa de ' + C.nombreIntervalo(i1) + ' a ' + C.nombreIntervalo(i2) + '.',
          'The upper voice ' + v(it.arriba[0], it.arriba[1]) + ' (' + nombre(it.arriba[0]) + '–' + nombre(it.arriba[1]) + ') and the lower voice ' + v(it.abajo[0], it.abajo[1]) + ' (' + nombre(it.abajo[0]) + '–' + nombre(it.abajo[1]) + '); the interval goes from ' + aEn(C.nombreIntervalo(i1)) + ' to ' + aEn(C.nombreIntervalo(i2)) + '.');
      }
    },
    paso: {
      preg: T('¿Es correcto este paso de un intervalo al siguiente?', 'Is this move from one interval to the next correct?'),
      nota: T('Contrapunto estricto a dos voces, nota contra nota.', 'Strict two-voice counterpoint, note against note.'),
      opciones: function () { return PASOS; }, txt: PASO_TXT, generar: function () { return generarPaso(); },
      dibujo: function (it) { return NIVELES.movimiento.dibujo(it); },
      explica: function (it) {
        var i1 = intervalo(it.abajo[0], it.arriba[0]), i2 = intervalo(it.abajo[1], it.arriba[1]), m = movimientoDe(it.abajo[0], it.arriba[0], it.abajo[1], it.arriba[1]);
        var base = T('De ' + C.nombreIntervalo(i1) + ' a ' + C.nombreIntervalo(i2) + ', por movimiento ' + MOV_TXT[m].toLowerCase() + '. ', 'From ' + aEn(C.nombreIntervalo(i1)) + ' to ' + aEn(C.nombreIntervalo(i2)) + ', in ' + MOV_TXT[m].toLowerCase() + ' motion. ');
        var porque = {
          correcto: C.clasePerfecta(i2) ? T('Se llega a la consonancia perfecta por movimiento contrario u oblicuo: está bien.', 'The perfect consonance is reached in contrary or oblique motion: that is fine.') : T('El segundo intervalo es una consonancia imperfecta: se puede llegar a ella por cualquier movimiento.', 'The second interval is an imperfect consonance: it can be reached in any motion.'),
          quintas: T('Dos quintas seguidas con las dos voces en movimiento: el estilo estricto no las admite, ni paralelas ni por movimiento contrario.', 'Two fifths in a row with both voices moving: the strict style does not allow them, whether in parallel or in contrary motion.'),
          octavas: T('Dos octavas (o unísonos) seguidas con las dos voces en movimiento: el estilo estricto no las admite.', 'Two octaves (or unisons) in a row with both voices moving: the strict style does not allow them.'),
          directas: T('Se llega a una consonancia perfecta con las dos voces en la misma dirección: es una ' + (C.clasePerfecta(i2) === 5 ? 'quinta' : 'octava') + ' directa u oculta.', 'A perfect consonance is reached with both voices moving in the same direction: a direct (hidden) ' + (C.clasePerfecta(i2) === 5 ? 'fifth' : 'octave') + '.')
        };
        return base + porque[it.tipo];
      }
    },
    imitacion: {
      preg: T('¿Cómo imita la segunda voz a la primera?', 'How does the second voice imitate the first?'),
      nota: T('La voz de arriba es la guía; la de abajo, la que imita.', 'The upper voice is the leader; the lower one imitates it.'),
      opciones: function (it) { return barajar(barajar(IMIS.filter(function (t) { return t !== it.tipo; })).slice(0, 3).concat([it.tipo])); }, txt: IMI_TXT, generar: function () { return generarImitacion(); },
      dibujo: function (it) {
        var nG = compasesDe(it.guia), nS = compasesDe(it.sigue), total = nG + nS;
        return { voces: [{ clave: 'sol', compases: compasesVoz(0, it.guia, total) }, { clave: claveDe(it.sigue.ds), compases: compasesVoz(nG, it.sigue, total) }], son: [sonidosVoz(0, it.guia), sonidosVoz(nG, it.sigue)] };
      },
      explica: function (it) {
        return {
          octava: T('La segunda voz repite la melodía una octava más grave, con el mismo ritmo.', 'The second voice repeats the melody an octave lower, with the same rhythm.'),
          quinta: T('La segunda voz repite la melodía una quinta más grave, con el mismo ritmo.', 'The second voice repeats the melody a fifth lower, with the same rhythm.'),
          inversion: T('Donde la guía sube, la segunda voz baja el mismo número de grados, y al revés: es la melodía invertida (una octava más grave).', 'Where the leader rises, the second voice falls by the same number of scale degrees, and vice versa: the melody is inverted (an octave lower).'),
          retrograda: T('La segunda voz canta la melodía al revés, de la última nota a la primera (una octava más grave).', 'The second voice sings the melody backwards, from the last note to the first (an octave lower).'),
          aumentacion: T('Las mismas notas (una octava más grave) con las figuras al doble de su valor.', 'The same notes (an octave lower) with every note value doubled.'),
          disminucion: T('Las mismas notas (una octava más grave) con las figuras a la mitad de su valor.', 'The same notes (an octave lower) with every note value halved.')
        }[it.tipo];
      }
    },
    intervalo: {
      preg: T('¿A qué intervalo imita la segunda voz?', 'At what interval does the second voice imitate?'),
      nota: T('Cuenta desde la primera nota de la guía hasta la primera de la voz que imita (da igual si es por arriba o por abajo).', 'Count from the first note of the leader to the first note of the imitating voice (it does not matter whether the imitating voice is above or below).'),
      opciones: function (it) {
        var otras = barajar([1, 2, 3, 4, 5, 6, 7, 8].filter(function (x) { return x !== it.num; })).slice(0, 3);
        return otras.concat([it.num]).sort(function (a, b) { return a - b; }).map(String);
      },
      txt: (function () { var o = {}; for (var i = 1; i <= 8; i++) o[i] = T(i === 1 ? 'Al unísono' : 'A la ' + NUM[i - 1], i === 1 ? 'At the unison' : 'At the ' + NUM[i - 1]); return o; })(),
      generar: function () { return generarIntervalo(); }, respuesta: function (it) { return String(it.num); },
      dibujo: function (it) {
        var total = 2, arribaSigue = it.dir > 0;
        var vG = { clave: claveDe(it.guia.ds), compases: compasesVoz(0, it.guia, total) }, vS = { clave: claveDe(it.sigue.ds), compases: compasesVoz(1, it.sigue, total) };
        return { voces: arribaSigue ? [vS, vG] : [vG, vS], son: [sonidosVoz(0, it.guia), sonidosVoz(1, it.sigue)] };
      },
      explica: function (it) {
        var a = d2k(it.guia.ds[0]), b = d2k(it.sigue.ds[0]);
        var dir = it.dir > 0 ? T(' superior', ' above') : it.dir < 0 ? T(' inferior', ' below') : '';
        return T('La guía empieza en ' + nombre(a) + ' y la que imita en ' + nombre(b) + ': imitación ' + (it.num === 1 ? 'al unísono' : 'a la ' + NUM[it.num - 1] + dir) + '. Todas las notas guardan esa distancia.',
          'The leader starts on ' + nombre(a) + ' and the imitating voice on ' + nombre(b) + ': imitation ' + (it.num === 1 ? 'at the unison' : 'at the ' + NUM[it.num - 1] + dir) + '. Every note keeps that distance.');
      }
    }
  };
  function aEn(s) { return (/^[aeiou]/i.test(s) ? 'an ' : 'a ') + s; }

  function montar(el) {
    var niv = NIVELES[el.getAttribute('data-nivel')]; if (!niv) return;
    var uid = 'tmcpb' + (++cuenta), est = { it: null, aciertos: 0, hechas: 0, contestada: false, sonando: 0 };
    el.innerHTML = '<p class="tm-cpb-preg">' + esc(niv.preg) + '</p><p style="margin:0;font-size:.92rem;color:#444">' + esc(niv.nota) + '</p>' +
      '<div class="tm-cpb-pent"><span class="tm-cp-cargando">' + esc(T('Preparando…', 'Preparing…')) + '</span></div><div class="tm-cpb-nums" aria-hidden="true"></div>' +
      '<div class="tm-cpb-fila"><button type="button" class="tm-cpb-btn tm-cpb-neg" data-a="tocar">▶ ' + esc(T('Escuchar', 'Listen')) + '</button></div>' +
      '<div class="tm-cpb-opts"></div><div class="tm-cpb-res" aria-live="polite"></div>' +
      '<div class="tm-cpb-fila"><button type="button" class="tm-cpb-btn tm-cpb-prim" data-a="otra" hidden>' + esc(T('Siguiente', 'Next')) + '</button></div><p class="tm-cpb-cuenta" aria-live="polite"></p>';
    var pent = el.querySelector('.tm-cpb-pent'), nums = el.querySelector('.tm-cpb-nums'), opts = el.querySelector('.tm-cpb-opts'), res = el.querySelector('.tm-cpb-res');
    var sig = el.querySelector('[data-a="otra"]'), btnTocar = el.querySelector('[data-a="tocar"]'), cuentaTxt = el.querySelector('.tm-cpb-cuenta');
    var resp = function (it) { return niv.respuesta ? niv.respuesta(it) : it.tipo; };
    function pintar() {
      var dib = niv.dibujo(est.it);
      var alt = T('Pentagrama: ', 'Staff: ') + dib.son.map(function (v) { return v.map(function (s) { return nombre(s.k); }).join(', '); }).join(T(' — y — ', ' — and — '));
      window.tmNotacion.dibujar(pent, C.sistema(dib.voces, { sinBarraFinal: !!dib.numeros, compas: dib.numeros ? null : [4, 4] }), { escala: 0.95, separacion: 0.5, id: uid, alt: alt }).then(function (r) {
        nums.innerHTML = '';
        if (dib.numeros && est.contestada) {
          var h = C.cabezasPorPentagrama(r.elemento, nums)[1] || [];
          nums.innerHTML = h.map(function (p, i) { var iv = intervalo(est.it.abajo[i], est.it.arriba[i]); return '<span style="left:' + p.x.toFixed(1) + 'px">' + iv.num + '</span>'; }).join('');
        }
      }).catch(function () { pent.innerHTML = '<span class="tm-cp-cargando">' + esc(T('No se ha podido dibujar el pentagrama.', 'The staff could not be drawn.')) + '</span>'; });
    }
    function nueva() {
      var it = null; for (var n = 0; n < 20 && !it; n++) it = niv.generar();
      if (!it) return;
      est.it = it; est.contestada = false; res.innerHTML = ''; sig.hidden = true;
      opts.innerHTML = niv.opciones(it).map(function (t) { return '<button type="button" class="tm-cpb-btn" data-t="' + t + '">' + esc(niv.txt[t]) + '</button>'; }).join('');
      pintar();
    }
    function contestar(t, b) {
      if (est.contestada) return;
      est.contestada = true; est.hechas++;
      var ok = t === resp(est.it); if (ok) est.aciertos++;
      opts.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x.getAttribute('data-t') === resp(est.it)) x.classList.add('tm-bien'); });
      if (!ok) b.classList.add('tm-malo');
      res.innerHTML = '<p class="' + (ok ? 'tm-cpb-ok' : 'tm-cpb-err') + '">' + esc(ok ? T('¡Bien!', 'Correct!') : T('No: es «' + niv.txt[resp(est.it)] + '».', 'No: it is “' + niv.txt[resp(est.it)] + '.”')) + '</p><p>' + esc(niv.explica(est.it)) + '</p>';
      cuentaTxt.textContent = T('Aciertos: ' + est.aciertos + ' de ' + est.hechas + '.', 'Score: ' + est.aciertos + ' of ' + est.hechas + '.');
      sig.hidden = false; pintar(); sig.focus({ preventScroll: true });
    }
    function parar(solo) { if (!solo && window.tmPiano && window.tmPiano.stopAll) window.tmPiano.stopAll(); est.sonando++; btnTocar.removeAttribute('data-sonando'); btnTocar.textContent = '▶ ' + T('Escuchar', 'Listen'); }
    function tocar() {
      if (!window.tmPiano || !est.it) return;
      if (btnTocar.getAttribute('data-sonando')) { parar(); return; }
      if (window.tmPiano.stopAll) window.tmPiano.stopAll();
      var g = ++est.sonando; btnTocar.setAttribute('data-sonando', '1'); btnTocar.textContent = '■ ' + T('Parar', 'Stop');
      C.tocarVoces(niv.dibujo(est.it).son, 0.45).then(function (t) { setTimeout(function () { if (g === est.sonando) parar(true); }, (t || 0) * 1000); });
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b) || b.disabled) return;
      if (b.hasAttribute('data-t')) contestar(b.getAttribute('data-t'), b);
      else if (b.getAttribute('data-a') === 'otra') window.tmNotacion.trasPintar(nueva);
      else if (b.getAttribute('data-a') === 'tocar') tocar();
    });
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); nueva(); } }, { rootMargin: '300px' }) : null;
    if (io) io.observe(el); else nueva();
  }
  function iniciar() { estilos(); if (C.estilos) C.estilos(); Array.prototype.forEach.call(document.querySelectorAll('.tm-cpb[data-nivel]'), montar); }
  raiz.tmContrapuntoBreve = api;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})(typeof self !== 'undefined' ? self : this);
