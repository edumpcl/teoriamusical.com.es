/* Ejercicios de transporte (necesita tm-mei.js, tm-notacion.js y tm-piano-audio.js):
     <div class="tm-tp" data-nivel="melodia"></div>      transportar una melodía a otra tonalidad: el alumno escribe las notas
     <div class="tm-tp" data-nivel="instrumento"></div>  sonido real ↔ lo que lee un instrumento transpositor: el alumno escribe las notas
     <div class="tm-tp" data-nivel="tonalidad"></div>    ¿en qué tonalidad queda? (cuatro opciones)
   Los generadores son funciones puras (también en Node: module.exports); tools/verificar-transporte.js comprueba miles de preguntas
   con sus propias cuentas. */
(function (raiz) {
  'use strict';
  var EN = typeof document !== 'undefined' && document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };
  var LET = ['c', 'd', 'e', 'f', 'g', 'a', 'b'], PC = [0, 2, 4, 5, 7, 9, 11];
  var NOM = T(['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'], ['C', 'D', 'E', 'F', 'G', 'A', 'B']);
  var SIG = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };
  function mod(a, b) { return ((a % b) + b) % b; }
  function azar(a) { return a[Math.floor(Math.random() * a.length)]; }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(a) { a = mod(a, 12); return a > 6 ? a - 12 : a; }

  /* ---------- notas: { d: octava*7 + letra (Do4 = 28), a: alteración } ---------- */
  function natural(d) { return Math.floor(d / 7) * 12 + PC[mod(d, 7)]; }
  function semi(n) { return natural(n.d) + n.a; }
  function midi(n) { return semi(n) + 12; }
  function clave(n) { return LET[mod(n.d, 7)] + { '-2': 'bb', '-1': 'b', '0': '', '1': '#', '2': '##' }[n.a] + '/' + Math.floor(n.d / 7); }
  function nombreNota(n) { return NOM[mod(n.d, 7)] + SIG[n.a]; }

  /* ---------- tonalidades: { n: alteraciones de la armadura (+ sostenidos, − bemoles), modo, l: letra de la tónica, a } ---------- */
  var ESC = { mayor: [0, 2, 4, 5, 7, 9, 11], menor: [0, 2, 3, 5, 7, 8, 10] };
  function tonalidad(n, modo) {
    var l = mod(4 * n, 7), pc = mod(7 * n, 12);   // tónica mayor: el círculo de quintas
    if (modo === 'menor') { l = mod(l + 5, 7); pc = mod(pc + 9, 12); }   // relativa menor: la sexta
    return { n: n, modo: modo, l: l, a: norm(pc - PC[l]) };
  }
  function armaduraDe(l, a, modo) { for (var n = -7; n <= 7; n++) { var t = tonalidad(n, modo); if (t.l === l && t.a === a) return n; } return null; }
  function nombreTon(t) { return NOM[t.l] + SIG[t.a] + ' ' + (t.modo === 'mayor' ? T('mayor', 'major') : T('menor', 'minor')); }
  function textoArmadura(n) {
    if (!n) return T('sin alteraciones', 'no sharps or flats');
    var k = Math.abs(n);
    return n > 0 ? k + T(k === 1 ? ' sostenido' : ' sostenidos', k === 1 ? ' sharp' : ' sharps') : k + T(k === 1 ? ' bemol' : ' bemoles', k === 1 ? ' flat' : ' flats');
  }
  /* la nota de la escala en la posición d (la sensible de menor, subida si sube) */
  function notaGrado(t, d, sube) {
    var g = mod(d - t.l, 7), pc = mod(PC[t.l] + t.a + ESC[t.modo][g], 12), n = { d: d, a: norm(pc - PC[mod(d, 7)]) };
    if (sube && t.modo === 'menor' && g === 6) n.a++;
    return n;
  }
  /* alteración que vale para una letra según la armadura */
  function altArmadura(n, letra) {
    var s = 'fcgdaeb', b = 'beadgcf', L = LET[letra];
    return n > 0 && s.slice(0, n).indexOf(L) >= 0 ? 1 : n < 0 && b.slice(0, -n).indexOf(L) >= 0 ? -1 : 0;
  }

  /* ---------- intervalos ---------- */
  var IVS = [
    { id: '2m', pasos: 1, semis: 1 }, { id: '2M', pasos: 1, semis: 2 }, { id: '3m', pasos: 2, semis: 3 }, { id: '3M', pasos: 2, semis: 4 },
    { id: '4J', pasos: 3, semis: 5 }, { id: '5J', pasos: 4, semis: 7 }, { id: '6m', pasos: 5, semis: 8 }, { id: '6M', pasos: 5, semis: 9 }
  ];
  var CAL = { m: T('menor', 'minor'), M: T('mayor', 'major'), J: T('justa', 'perfect') };
  var ORD_EN = { 2: '2nd', 3: '3rd', 4: '4th', 5: '5th', 6: '6th', 9: '9th', 13: '13th' };
  function nombreIv(iv) {
    var num = iv.pasos + 1, c = iv.id.slice(-1);
    return T(num + 'ª ' + CAL[c], CAL[c] + ' ' + ORD_EN[num]);
  }
  function transponer(n, pasos, semis) { var d = n.d + pasos; return { d: d, a: semi(n) + semis - natural(d) }; }
  function transponerTon(t, pasos, semis) {
    var tn = transponer({ d: 28 + t.l, a: t.a }, pasos, semis), l = mod(tn.d, 7), n = armaduraDe(l, tn.a, t.modo);
    return n === null ? null : { n: n, modo: t.modo, l: l, a: tn.a };
  }
  /* calidad de un intervalo melódico: ¿es justo, mayor o menor (sin aumentados ni disminuidos)? */
  var BUENOS = { 0: [0], 1: [1, 2], 2: [3, 4], 3: [5], 4: [7], 5: [8, 9], 6: [10, 11], 7: [12] };
  function intervaloLimpio(n1, n2) { var p = Math.abs(n2.d - n1.d), s = Math.abs(semi(n2) - semi(n1)); return !!BUENOS[p] && BUENOS[p].indexOf(s) >= 0 && Math.sign(n2.d - n1.d) === Math.sign(semi(n2) - semi(n1)); }

  /* ---------- ritmos (un compás cada uno) ---------- */
  var F = { w: { d: 'w', v: 4 }, hp: { d: 'h', p: true, v: 3 }, h: { d: 'h', v: 2 }, q: { d: 'q', v: 1 }, e: { d: '8', v: 0.5 } };
  var RITMOS = {
    '4': { medio: ['q q q q', 'h q q', 'q q h', 'q e e q q', 'q q e e q', 'e e q q q', 'h e e q'], fin: ['q q h', 'h h', 'w', 'e e q h', 'q q h'] },
    '3': { medio: ['q q q', 'h q', 'q e e q', 'e e q q', 'q h'], fin: ['hp', 'q h', 'hp'] }
  };
  function ritmo(num, compases) {
    var r = [];
    for (var c = 0; c < compases; c++) azar(RITMOS[num][c === compases - 1 ? 'fin' : 'medio']).split(' ').forEach(function (x) { r.push(F[x]); });
    return r;
  }

  /* ---------- melodía en una tonalidad: por grados casi siempre, algún salto de 3ª a 5ª compensado, acaba en la tónica ---------- */
  function generarMelodia(t, rit, rango) {
    var N = rit.length;
    for (var intento = 0; intento < 400; intento++) {
      var tonD = 28 + t.l;   // la tónica en la 4.ª octava
      var ini = tonD + azar([0, 2, 4, -3, 7]);
      var ds = [ini], ok = true;
      for (var i = 1; i < N - 2; i++) {
        var prev = ds[i - 1], ant = i > 1 ? prev - ds[i - 2] : 0, paso;
        if (Math.abs(ant) >= 2) paso = -Math.sign(ant);   // tras un salto, por grado en dirección contraria
        else { var r = Math.random(); paso = r < 0.66 ? azar([-1, 1]) : r < 0.88 ? azar([-2, 2]) : r < 0.94 ? azar([-3, 3, -4, 4]) : 0; }
        if (paso === 0 && ant === 0 && i > 1) paso = azar([-1, 1]);
        ds.push(prev + paso);
      }
      // final: la tónica más cercana; antes, el 2.º grado (encima) o la sensible (debajo)
      var ult = ds[ds.length - 1], fin = tonD + 7 * Math.round((ult - tonD) / 7), pen = fin + azar([1, -1]);
      if (pen === ult) continue;
      ds.push(pen, fin);
      var notas = ds.map(function (d, j) { return notaGrado(t, d, j === N - 2 || (j + 1 < N && mod(ds[j + 1] - t.l, 7) === 0 && ds[j + 1] === d + 1)); });
      for (var j = 1; j < N && ok; j++) {
        if (Math.abs(ds[j] - ds[j - 1]) > 4 || !intervaloLimpio(notas[j - 1], notas[j])) ok = false;
        if (j > 1 && ds[j] === ds[j - 1] && ds[j - 1] === ds[j - 2]) ok = false;
        if (j > 2 && ds[j] === ds[j - 2] && ds[j - 1] === ds[j - 3]) ok = false;   // nada de ir y venir entre dos notas
      }
      if (new Set(ds).size < Math.min(5, N - 2)) continue;
      if (!ok) continue;
      var grandes = 0; for (var g2 = 1; g2 < N; g2++) if (Math.abs(ds[g2] - ds[g2 - 1]) >= 3) grandes++;
      if (grandes > 1) continue;   // como mucho un salto de 4ª o 5ª
      var lo = Math.min.apply(null, ds), hi = Math.max.apply(null, ds);
      if (hi - lo > 9 || hi - lo < 3) continue;
      // al registro pedido, moviendo octavas
      var desp = null;
      [0, -7, 7, -14, 14].forEach(function (o) { if (desp === null && lo + o >= rango[0] && hi + o <= rango[1]) desp = o; });
      if (desp === null) continue;
      if (notas.some(function (n) { return Math.abs(n.a) > 1; })) continue;
      return notas.map(function (n) { return { d: n.d + desp, a: n.a }; });
    }
    return null;
  }
  var RANGO_ESCRIBIR = [27, 40];   // de Si3 a La5: como mucho una línea adicional
  function enRango(ns, r) { return ns.every(function (n) { return n.d >= r[0] && n.d <= r[1]; }); }

  /* ---------- 1. Transportar una melodía ---------- */
  function generarTransporte() {
    for (var k = 0; k < 300; k++) {
      var modo = Math.random() < 0.65 ? 'mayor' : 'menor', t = tonalidad(Math.floor(Math.random() * 9) - 4, modo);
      var iv = azar(IVS.slice(0, 6)), dir = azar([1, -1]), t2 = transponerTon(t, dir * iv.pasos, dir * iv.semis);
      if (!t2 || Math.abs(t2.n) > 6) continue;
      var num = azar(['4', '4', '3']), rit = ritmo(num, 2);
      if (rit.length < 5) continue;
      var orig = generarMelodia(t, rit, [25, 42]); if (!orig) continue;
      var sol = orig.map(function (n) { return transponer(n, dir * iv.pasos, dir * iv.semis); });
      if (!enRango(sol, RANGO_ESCRIBIR)) {   // se prueba la melodía una octava arriba o abajo
        var o = sol[0].d < RANGO_ESCRIBIR[0] ? 7 : -7;
        orig = orig.map(function (n) { return { d: n.d + o, a: n.a }; }); sol = sol.map(function (n) { return { d: n.d + o, a: n.a }; });
      }
      if (!enRango(sol, RANGO_ESCRIBIR) || !enRango(orig, [25, 42])) continue;
      if (sol.some(function (n) { return Math.abs(n.a) > 1; })) continue;
      return { tipo: 'melodia', t: t, t2: t2, iv: iv, dir: dir, num: num, ritmo: rit, orig: orig, sol: sol };
    }
    return null;
  }

  /* ---------- 2. Instrumentos transpositores ---------- */
  /* pasos/semis: de lo escrito a lo que suena (como en transposicion-engine.js) */
  var INSTR = [
    { id: 'clarinete', es: 'el clarinete en Si♭', en: 'the B♭ clarinet', pasos: -1, semis: -2 },
    { id: 'trompeta', es: 'la trompeta en Si♭', en: 'the B♭ trumpet', pasos: -1, semis: -2 },
    { id: 'fliscorno', es: 'el fliscorno en Si♭', en: 'the B♭ flugelhorn', pasos: -1, semis: -2 },
    { id: 'clarinete-la', es: 'el clarinete en La', en: 'the A clarinet', pasos: -2, semis: -3 },
    { id: 'trompa', es: 'la trompa en Fa', en: 'the F horn', pasos: -4, semis: -7 },
    { id: 'corno-ingles', es: 'el corno inglés (en Fa)', en: 'the English horn (in F)', pasos: -4, semis: -7 },
    { id: 'saxo-alto', es: 'el saxofón alto (en Mi♭)', en: 'the alto saxophone (in E♭)', pasos: -5, semis: -9 },
    { id: 'requinto', es: 'el requinto (clarinete en Mi♭)', en: 'the E♭ clarinet', pasos: 2, semis: 3 }
  ];
  function nombreInstr(ins) { return T(ins.es, ins.en); }
  function suenaTxt(ins) {
    var iv = IVS.filter(function (x) { return x.pasos === Math.abs(ins.pasos) && x.semis === Math.abs(ins.semis); })[0];
    return T('suena una ' + nombreIv(iv) + (ins.pasos < 0 ? ' más grave' : ' más aguda') + ' de lo que lee', 'sounds a ' + nombreIv(iv) + (ins.pasos < 0 ? ' lower' : ' higher') + ' than written');
  }
  /* sentido: 'aEscrito' (dado el sonido real, escribir lo que lee) o 'aReal' (dada la parte, escribir lo que suena) */
  function generarInstrumento(sentido, insId) {
    for (var k = 0; k < 300; k++) {
      var ins = insId ? INSTR.filter(function (x) { return x.id === insId; })[0] : azar(INSTR), sen = sentido || azar(['aEscrito', 'aReal']);
      var p = sen === 'aEscrito' ? -ins.pasos : ins.pasos, s = sen === 'aEscrito' ? -ins.semis : ins.semis;
      var modo = Math.random() < 0.7 ? 'mayor' : 'menor', t = tonalidad(Math.floor(Math.random() * 7) - 3, modo), t2 = transponerTon(t, p, s);
      if (!t2 || Math.abs(t2.n) > 6) continue;
      var num = azar(['4', '4', '3']), rit = ritmo(num, 2);
      if (rit.length < 5) continue;
      var orig = generarMelodia(t, rit, [25, 42]); if (!orig) continue;
      var sol = orig.map(function (n) { return transponer(n, p, s); });
      for (var o = -14; o <= 14 && !(enRango(sol, RANGO_ESCRIBIR) && enRango(orig, [25, 42])); o += 7) {
        var o2 = sol[0].d < RANGO_ESCRIBIR[0] ? 7 : -7;
        orig = orig.map(function (n) { return { d: n.d + o2, a: n.a }; }); sol = sol.map(function (n) { return { d: n.d + o2, a: n.a }; });
      }
      if (!enRango(sol, RANGO_ESCRIBIR) || !enRango(orig, [25, 42])) continue;
      if (sol.some(function (n) { return Math.abs(n.a) > 1; })) continue;
      return { tipo: 'instrumento', sentido: sen, ins: ins, t: t, t2: t2, num: num, ritmo: rit, orig: orig, sol: sol };
    }
    return null;
  }

  /* ---------- 3. ¿En qué tonalidad? ---------- */
  function tonValida(l, a, modo) { var n = armaduraDe(l, a, modo); return n === null ? null : { n: n, modo: modo, l: l, a: a }; }
  function distractores(correcta, confusiones) {
    var c = [], vistos = {}, clave = function (t) { return t.l + ':' + t.a + ':' + t.modo; };
    vistos[clave(correcta)] = 1;
    var pcBien = mod(PC[correcta.l] + correcta.a, 12);
    function mete(t) { if (t && Math.abs(t.n) <= 6 && !vistos[clave(t)] && mod(PC[t.l] + t.a, 12) !== pcBien) { vistos[clave(t)] = 1; c.push(t); } }   // nada de enarmónicas de la correcta: también serían correctas
    (confusiones || []).forEach(mete);
    var otras = [];
    [-1, 1].forEach(function (da) { otras.push(tonValida(correcta.l, correcta.a + da, correcta.modo)); });
    [-1, 1].forEach(function (dl) { var l = mod(correcta.l + dl, 7); [-1, 0, 1].forEach(function (a) { otras.push(tonValida(l, a, correcta.modo)); }); });
    barajar(otras).forEach(mete);
    return c.slice(0, 3);
  }
  function generarTonalidad(tipo) {
    tipo = tipo || azar(['intervalo', 'intervalo', 'aEscrito', 'aReal']);
    for (var k = 0; k < 300; k++) {
      var modo = Math.random() < 0.7 ? 'mayor' : 'menor', t = tonalidad(Math.floor(Math.random() * 11) - 5, modo), it;
      if (tipo === 'intervalo') {
        var iv = azar(IVS), dir = azar([1, -1]), t2 = transponerTon(t, dir * iv.pasos, dir * iv.semis);
        if (!t2 || Math.abs(t2.n) > 6) continue;
        var alReves = transponerTon(t, -dir * iv.pasos, -dir * iv.semis);
        it = { tipo: tipo, t: t, iv: iv, dir: dir, t2: t2, otras: distractores(t2, [alReves]) };
      } else {
        var ins = azar(INSTR), p = tipo === 'aEscrito' ? -ins.pasos : ins.pasos, s = tipo === 'aEscrito' ? -ins.semis : ins.semis;
        var t3 = transponerTon(t, p, s); if (!t3 || Math.abs(t3.n) > 6) continue;
        var confusion = transponerTon(t, -p, -s);   // el error típico: transportar al revés
        it = { tipo: tipo, t: t, ins: ins, t2: t3, otras: distractores(t3, [confusion]) };
      }
      if (it.otras.length < 3) continue;
      it.opciones = barajar(it.otras.concat([it.t2]));
      return it;
    }
    return null;
  }

  var api = {
    LET: LET, PC: PC, IVS: IVS, INSTR: INSTR, tonalidad: tonalidad, armaduraDe: armaduraDe, notaGrado: notaGrado, transponer: transponer,
    transponerTon: transponerTon, intervaloLimpio: intervaloLimpio, semi: semi, clave: clave, nombreNota: nombreNota, nombreTon: nombreTon,
    generarMelodia: generarMelodia, generarTransporte: generarTransporte, generarInstrumento: generarInstrumento, generarTonalidad: generarTonalidad,
    altArmadura: altArmadura, RANGO_ESCRIBIR: RANGO_ESCRIBIR
  };
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;

  /* ================= Interfaz ================= */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var CSS = [
    '.tm-tp{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:20px;position:relative;box-shadow:0 10px 30px rgba(0,0,0,.05);margin:24px 0;color:#1a1a1a}',
    '.tm-tp::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#8b6914;border-radius:12px 12px 0 0}',
    '.tm-tp-preg{font-size:1.05rem;font-weight:700;margin:6px 0 8px}',
    '.tm-tp-etq{font-size:.92rem;font-weight:700;color:#5c4a10;margin:14px 0 4px}',
    '.tm-tp-ver{display:flex;justify-content:center;min-height:120px;align-items:center}',
    '.tm-tp-ver svg{max-width:100%;height:auto}',
    '.tm-tp-pent{position:relative;background:#fdfcf9;border:1px solid #e8e0cc;border-radius:8px;height:172px;cursor:crosshair;user-select:none;-webkit-user-select:none;touch-action:none;overflow:hidden}',
    '.tm-tp-pent.tm-tp-hecho{cursor:default;touch-action:auto}',
    '.tm-tp-high{position:absolute;left:0;right:0;height:2px;background:rgba(139,105,20,.45);pointer-events:none;display:none}',
    '.tm-tp-lupa{position:fixed;display:none;pointer-events:none;z-index:9999;background:#fdfcf9;border:2px solid #333;border-radius:12px;padding:6px 8px;box-shadow:0 8px 28px rgba(0,0,0,.35);transform:translate(-50%,calc(-100% - 18px));width:min(320px,calc(100vw - 16px));box-sizing:border-box}',
    '.tm-tp-lupa::after{content:"";position:absolute;bottom:-13px;left:50%;transform:translateX(-50%);border:11px solid transparent;border-top-color:#333;border-bottom:none}',
    '.tm-tp-lupa>div{line-height:0;overflow:hidden}.tm-tp-lupa svg{display:block;max-width:100%;height:auto;margin:0 auto}',
    '.tm-tp-fila{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0;align-items:center}',
    '.tm-tp-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:12px 0 0}',
    '.tm-tp-btn{font:inherit;font-size:.95rem;font-weight:700;min-height:44px;min-width:44px;padding:8px 12px;border:1px solid #d8d0b8;background:#f5f2ea;color:#1a1a1a;border-radius:6px;cursor:pointer}',
    '.tm-tp-btn:hover:not(:disabled){border-color:#8b6914}.tm-tp-btn:disabled{cursor:default;opacity:.55}',
    '.tm-tp-btn[aria-pressed="true"]{background:#8b6914;border-color:#8b6914;color:#fff}',
    '.tm-tp-btn.tm-bien{background:#1e6b33;border-color:#1e6b33;color:#fff;opacity:1}.tm-tp-btn.tm-malo{background:#b3261e;border-color:#b3261e;color:#fff;opacity:1}',
    '.tm-tp-btn.tm-tp-prim{background:#8b6914;border-color:#8b6914;color:#fff}.tm-tp-btn.tm-tp-neg{background:#1a1a1a;border-color:#1a1a1a;color:#fff}',
    '.tm-tp button:focus-visible,.tm-tp-pent:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}',
    '.tm-tp-cuenta{font-size:.95rem;color:#444;margin:8px 0 0}',
    '.tm-tp-res{margin:12px 0 0}.tm-tp-ok{color:#1e6b33;font-weight:800}.tm-tp-err{color:#b3261e;font-weight:800}.tm-tp-res ul{margin:6px 0 0 1.2em}',
    '.tm-tp-pista{background:#f5f2ea;border-left:4px solid #8b6914;padding:8px 12px;margin:10px 0 0;font-size:.95rem}',
    '@media(max-width:520px){.tm-tp{padding:14px}}'
  ].join('');
  function estilos() {
    if (document.querySelector('style[data-tm-tp]')) return;
    var st = document.createElement('style'); st.setAttribute('data-tm-tp', ''); st.textContent = CSS; document.head.appendChild(st);
  }
  var TOPE = 52, ALTO = 172, VERDE = '#1e6b33', ROJO = '#b3261e', DORADO = '#8b6914';
  var SEG_NEGRA = 0.55;

  /* los eventos de una voz repartidos en compases; null en `notas` = hueco por escribir */
  function filaDe(t, num, rit, notas, colores, hover) {
    var compases = [], cur = [], lleno = 0, capacidad = +num;
    rit.forEach(function (f, i) {
      var n = notas[i], e;
      if (n) e = { key: clave(n), d: f.d, puntillo: f.p, color: colores && colores[i] };
      else if (hover && hover.i === i) e = { key: clave(hover.n), d: f.d, puntillo: f.p, color: DORADO };
      else e = { espacio: true, d: f.d, puntillo: f.p };
      cur.push(e); lleno += f.v;
      if (lleno >= capacidad - 1e-9) { compases.push(cur); cur = []; lleno = 0; }
    });
    if (cur.length) compases.push(cur);
    compases.forEach(function (c) { var b = 0; for (var k = 0; k + 1 < c.length; k++) if (c[k].d === '8' && c[k + 1].d === '8' && !c[k].espacio && !c[k + 1].espacio) { b++; c[k].barra = b; c[k + 1].barra = b; k++; } });
    return { clave: 'sol', armadura: t.n, num: +num, den: 4, compases: compases, barraFinal: 'end' };
  }
  function eventosAudio(notas, rit) { var w = 0; return notas.map(function (n, i) { var e = { midi: midi(n), when: w * SEG_NEGRA, dur: rit[i].v * SEG_NEGRA * 0.95 }; w += rit[i].v; return e; }); }
  /* alteración vigente en el hueco i (armadura y alteraciones anteriores del mismo compás) */
  function vigente(t, num, rit, notas, i, d) {
    var ini = 0, acum = 0;
    for (var k = 0; k < i; k++) { acum += rit[k].v; if (acum >= +num - 1e-9) { ini = k + 1; acum = 0; } }
    var a = altArmadura(t.n, mod(d, 7));
    for (var j = ini; j < i; j++) if (notas[j] && notas[j].d === d) a = notas[j].a;
    return a;
  }

  var cuenta = 0;
  function montarEscribir(el, nivel) {
    var uid = 'tmtp' + (++cuenta);
    var est = { it: null, notas: [], herr: null, hecho: false, aciertos: 0, hechas: 0, teclado: null, sonando: 0, svg: null, pista: false, sen: null };
    var esInstr = nivel === 'instrumento';
    el.tmEstado = est;   // para las pruebas automáticas
    var ctrl = esInstr ? '<div class="tm-tp-fila" role="group" aria-label="' + esc(T('Sentido', 'Direction')) + '">' +
      '<button type="button" class="tm-tp-btn" data-sen="" aria-pressed="true">' + esc(T('Los dos, al azar', 'Both, at random')) + '</button>' +
      '<button type="button" class="tm-tp-btn" data-sen="aEscrito" aria-pressed="false">' + esc(T('Del sonido real a la parte', 'Concert pitch to written part')) + '</button>' +
      '<button type="button" class="tm-tp-btn" data-sen="aReal" aria-pressed="false">' + esc(T('De la parte al sonido real', 'Written part to concert pitch')) + '</button></div>' : '';
    el.innerHTML = ctrl + '<p class="tm-tp-preg"></p>' +
      '<p class="tm-tp-etq tm-tp-etq1"></p><div class="tm-tp-ver tm-tp-orig"><span>' + esc(T('Preparando…', 'Preparing…')) + '</span></div>' +
      '<div class="tm-tp-fila"><button type="button" class="tm-tp-btn tm-tp-neg" data-a="oir-orig">▶ ' + esc(T('Escuchar', 'Listen')) + '</button></div>' +
      '<p class="tm-tp-etq tm-tp-etq2"></p>' +
      '<div class="tm-tp-pent" tabindex="0" role="application" aria-label="' + esc(T('Pentagrama para escribir. Arrastra hasta la altura y suelta para poner la nota. Con el teclado: flechas arriba y abajo para elegir la altura, Intro para ponerla y Retroceso para borrar la última.', 'Staff for writing notes. Drag to the pitch and release to place the note. With the keyboard: up and down arrows to choose the pitch, Enter to place it and Backspace to delete the last one.')) + '"><div class="tm-tp-dib"></div><div class="tm-tp-high"></div></div>' +
      '<div class="tm-tp-fila" role="group" aria-label="' + esc(T('Alteración de la nota que vas a poner', 'Accidental for the next note')) + '">' +
      '<button type="button" class="tm-tp-btn" data-h="" aria-pressed="true">' + esc(T('Según la armadura', 'As in the key signature')) + '</button>' +
      '<button type="button" class="tm-tp-btn" data-h="1" aria-pressed="false" aria-label="' + esc(T('Sostenido', 'Sharp')) + '">♯</button>' +
      '<button type="button" class="tm-tp-btn" data-h="-1" aria-pressed="false" aria-label="' + esc(T('Bemol', 'Flat')) + '">♭</button>' +
      '<button type="button" class="tm-tp-btn" data-h="0" aria-pressed="false" aria-label="' + esc(T('Becuadro', 'Natural')) + '">♮</button>' +
      '<button type="button" class="tm-tp-btn" data-a="deshacer">↩ ' + esc(T('Deshacer', 'Undo')) + '</button>' +
      '<button type="button" class="tm-tp-btn" data-a="borrar">× ' + esc(T('Borrar', 'Clear')) + '</button></div>' +
      '<p class="tm-tp-cuenta tm-tp-n" aria-live="polite"></p>' +
      '<p class="tm-tp-cuenta">' + esc(T('Arrastra sobre el pentagrama hasta la altura de la nota y suelta. Con el teclado: flechas e Intro.', 'Drag over the staff to the pitch of the note and release. With the keyboard: arrows and Enter.')) + '</p>' +
      '<div class="tm-tp-fila"><button type="button" class="tm-tp-btn tm-tp-prim" data-a="comprobar">' + esc(T('Comprobar', 'Check')) + '</button>' +
      (esInstr ? '<button type="button" class="tm-tp-btn" data-a="pista">' + esc(T('Pista', 'Hint')) + '</button>' : '') + '</div>' +
      '<div class="tm-tp-pista" hidden></div>' +
      '<div class="tm-tp-res" aria-live="polite"></div>' +
      '<div class="tm-tp-sol" hidden><p class="tm-tp-etq">' + esc(T('La solución', 'The answer')) + '</p><div class="tm-tp-ver tm-tp-solv"></div>' +
      '<div class="tm-tp-fila"><button type="button" class="tm-tp-btn tm-tp-neg" data-a="oir-tuyo">▶ ' + esc(T('Escuchar lo tuyo', 'Listen to your answer')) + '</button>' +
      '<button type="button" class="tm-tp-btn tm-tp-neg" data-a="oir-sol">▶ ' + esc(T('Escuchar la solución', 'Listen to the answer')) + '</button></div></div>' +
      '<div class="tm-tp-fila"><button type="button" class="tm-tp-btn tm-tp-prim" data-a="otra" hidden>' + esc(T('Siguiente', 'Next')) + '</button></div>' +
      '<p class="tm-tp-cuenta tm-tp-score" aria-live="polite"></p>' +
      '<div class="tm-tp-lupa" aria-hidden="true"><div></div></div>';
    var q = function (s) { return el.querySelector(s); };
    var preg = q('.tm-tp-preg'), etq1 = q('.tm-tp-etq1'), etq2 = q('.tm-tp-etq2'), orig = q('.tm-tp-orig'), pent = q('.tm-tp-pent'), dib = q('.tm-tp-dib'), high = q('.tm-tp-high');
    var nTxt = q('.tm-tp-n'), res = q('.tm-tp-res'), solBox = q('.tm-tp-sol'), solv = q('.tm-tp-solv'), sig = q('[data-a="otra"]'), score = q('.tm-tp-score');
    var lupa = q('.tm-tp-lupa'), lupaDib = lupa.firstChild, pistaBox = q('.tm-tp-pista'), btnComp = q('[data-a="comprobar"]');
    var N = function () { return est.it.ritmo.length; };
    var puestas = function () { return est.notas.filter(Boolean).length; };

    function textos() {
      var it = est.it;
      if (it.tipo === 'melodia') {
        preg.textContent = T('Transporta esta melodía una ' + nombreIv(it.iv) + (it.dir > 0 ? ' ascendente' : ' descendente') + ', de ' + nombreTon(it.t) + ' a ' + nombreTon(it.t2) + '.',
          'Transpose this melody ' + (it.dir > 0 ? 'up' : 'down') + ' a ' + nombreIv(it.iv) + ', from ' + nombreTon(it.t) + ' to ' + nombreTon(it.t2) + '.');
        etq1.textContent = T('Melodía original, en ', 'Original melody, in ') + nombreTon(it.t);
        etq2.textContent = T('Tu transporte, en ', 'Your transposition, in ') + nombreTon(it.t2) + T(' (la armadura ya está puesta)', ' (the key signature is already in place)');
      } else {
        var ins = nombreInstr(it.ins);
        if (it.sentido === 'aEscrito') {
          preg.textContent = T('Así tiene que sonar. Escribe lo que lee ' + ins + '.', 'This is how it must sound. Write what ' + ins + ' reads.');
          etq1.textContent = T('Sonido real, en ', 'Concert pitch, in ') + nombreTon(it.t);
          etq2.textContent = T('Lo que lee ' + ins + ', en ', 'What ' + ins + ' reads, in ') + nombreTon(it.t2);
        } else {
          preg.textContent = T('Esto lee ' + ins + '. Escribe cómo suena (el sonido real).', 'This is what ' + ins + ' reads. Write how it sounds (concert pitch).');
          etq1.textContent = T(('La parte de ' + ins).replace(' de el ', ' del ') + ', en ', 'The part for ' + ins + ', in ') + nombreTon(it.t);
          etq2.textContent = T('Sonido real, en ', 'Concert pitch, in ') + nombreTon(it.t2);
        }
        pistaBox.textContent = T(it.ins.es.charAt(0).toUpperCase() + it.ins.es.slice(1), it.ins.en.charAt(0).toUpperCase() + it.ins.en.slice(1)) + ' ' + suenaTxt(it.ins) + '. ' +
          (it.sentido === 'aEscrito' ? T('Escribe cada nota ', 'Write every note ') + ivTxt(-it.ins.pasos, -it.ins.semis) + T(' que la del sonido real.', ' than the concert pitch.')
            : T('Escribe cada nota ', 'Write every note ') + ivTxt(it.ins.pasos, it.ins.semis) + T(' que la de la parte.', ' than the one in the part.'));
      }
    }
    function ivTxt(p, s) {
      var iv = IVS.filter(function (x) { return x.pasos === Math.abs(p) && x.semis === Math.abs(s); })[0];
      return T('una ' + nombreIv(iv) + (p < 0 ? ' más grave' : ' más aguda'), 'a ' + nombreIv(iv) + (p < 0 ? ' lower' : ' higher'));
    }
    function pintarOrig() {
      var it = est.it;
      window.tmNotacion.dibujar(orig, filaDe(it.t, it.num, it.ritmo, it.orig), { escala: 1, separacion: 0.4, id: uid + 'o', alt: etq1.textContent + ': ' + it.orig.map(nombreNota).join(', ') })
        .catch(function () { orig.textContent = T('No se ha podido dibujar el pentagrama.', 'The staff could not be drawn.'); });
    }
    function colores() {
      if (!est.hecho) return null;
      return est.notas.map(function (n, i) { return n && n.d === est.it.sol[i].d && semi(n) === semi(est.it.sol[i]) ? VERDE : ROJO; });
    }
    function pintarRespuesta(hover) {
      if (!window.tmNotacion.cargado()) return window.tmNotacion.listo().then(function () { pintarRespuesta(hover); });
      var it = est.it;
      var r = window.tmNotacion.dibujarAlineado(dib, filaDe(it.t2, it.num, it.ritmo, est.notas, colores(), hover), { escala: 1, separacion: 0.4, top: TOPE, id: uid + 'r', alt: etq2.textContent + ': ' + (est.notas.filter(Boolean).map(nombreNota).join(', ') || T('vacío', 'empty')) });
      est.svg = r.elemento;
      nTxt.textContent = T('Notas escritas: ' + puestas() + ' de ' + N() + '.', 'Notes written: ' + puestas() + ' of ' + N() + '.');
      btnComp.disabled = est.hecho;
    }
    function medida() { var g = window.tmNotacion.geometria(est.svg); return { sr: est.svg.getBoundingClientRect(), top: g.lineas[0], sp: (g.lineas[4] - g.lineas[0]) / 4 }; }
    function dDesdeY(y) {
      var m = medida(), L = (y - m.sr.top - m.top) / m.sp;
      return Math.max(25, Math.min(42, Math.round(38 - 2 * L)));
    }
    function notaPara(d) {
      var i = est.notas.length;
      return { d: d, a: est.herr === null ? vigente(est.it.t2, est.it.num, est.it.ritmo, est.notas, i, d) : est.herr };
    }
    function pintarLupa(n) {
      var it = est.it, i = est.notas.length, ini = Math.max(0, i - 5);
      var fila = filaDe(it.t2, it.num, it.ritmo.slice(0, i + 1), est.notas.slice(0, i).concat([n]), est.notas.map(function () { return null; }).concat([DORADO]));
      // solo los últimos compases: se recortan los de antes
      var c = 0, acum = 0; for (var k = 0; k < ini; k++) { acum += it.ritmo[k].v; if (acum >= +it.num - 1e-9) { c++; acum = 0; } }
      fila.compases = fila.compases.slice(c); fila.barraFinal = null; fila.sinBarraFinal = true;
      var op = { separacion: 0.3, noLineal: 0.35, margenIzq: 10 };
      var N = window.tmNotacion, tope = lupaDib.clientWidth || 280, mide = function () { return N.svgSync(fila, Object.assign({ id: 'lupa-medida' }, op, { escala: 1 })).ancho; }, an = mide();
      while (an > tope && fila.compases.length > 1) { fila.compases = fila.compases.slice(1); an = mide(); }
      var LG = an > tope ? N.lupaDe(Math.floor(tope / an * 100) / 100, -2.9, 7) : N.lupaAjustada(fila, 1, -2.9, 7, op, tope);
      lupaDib.style.height = LG.alto + 'px';
      window.tmNotacion.dibujarAlineado(lupaDib, fila, Object.assign({ escala: LG.escala, top: LG.top, id: uid + 'l', alt: '' }, op)).elemento.style.maxWidth = 'none';
    }
    /* arrastrar y soltar */
    var arrastre = null;
    function mover(x, y) {
      if (!arrastre || est.hecho || !est.svg) return;
      var d = dDesdeY(y), m = medida(), pr = pent.getBoundingClientRect();
      arrastre.d = d;
      high.style.display = 'block'; high.style.top = (m.sr.top - pr.top + m.top + (38 - d) / 2 * m.sp - 1) + 'px';
      lupa.style.display = 'block'; lupa.style.transform = ''; lupa.style.left = x + 'px'; lupa.style.top = y + 'px';
      if (arrastre.ultima !== d + ':' + est.herr) { arrastre.ultima = d + ':' + est.herr; pintarLupa(notaPara(d)); }
      var lr = lupa.getBoundingClientRect();
      if (lr.left < 8) lupa.style.left = (x - lr.left + 8) + 'px'; else if (lr.right > window.innerWidth - 8) lupa.style.left = (x - (lr.right - window.innerWidth + 8)) + 'px';
      if (lr.top < 8) lupa.style.transform = 'translate(-50%,18px)';
    }
    function poner(d) {
      if (est.hecho || est.notas.length >= N()) return;
      est.notas.push(notaPara(d)); est.teclado = null; pintarRespuesta();
    }
    function soltar() {
      if (!arrastre) return;
      var d = arrastre.d; arrastre = null; high.style.display = 'none'; lupa.style.display = 'none';
      if (d != null) poner(d);
    }
    pent.addEventListener('pointerdown', function (e) {
      if (est.hecho || !est.it || est.notas.length >= N()) return;
      e.preventDefault(); arrastre = { d: null }; try { pent.setPointerCapture(e.pointerId); } catch (x) { /* nada */ }
      mover(e.clientX, e.clientY);
    });
    pent.addEventListener('pointermove', function (e) { if (arrastre) { e.preventDefault(); mover(e.clientX, e.clientY); } });
    pent.addEventListener('pointerup', soltar);
    pent.addEventListener('pointercancel', function () { arrastre = null; high.style.display = 'none'; lupa.style.display = 'none'; });
    pent.addEventListener('keydown', function (e) {
      if (est.hecho || !est.it) return;
      var i = est.notas.length;
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault(); if (i >= N()) return;
        var base = est.teclado != null ? est.teclado : i ? est.notas[i - 1].d : est.it.sol[0].d;
        est.teclado = Math.max(25, Math.min(42, base + (e.key === 'ArrowUp' ? 1 : -1)));
        pintarRespuesta({ i: i, n: notaPara(est.teclado) });
      } else if (e.key === 'Enter' && est.teclado != null) { e.preventDefault(); poner(est.teclado); }
      else if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); if (i) { est.notas.pop(); est.teclado = null; pintarRespuesta(); } }
    });

    function comprobar() {
      var it = est.it;
      if (puestas() < N()) { var f = N() - puestas(); res.innerHTML = '<p>' + esc(T('Faltan ' + f + (f === 1 ? ' nota' : ' notas') + ' por escribir.', f === 1 ? '1 note is still missing.' : f + ' notes are still missing.')) + '</p>'; return; }
      est.hecho = true; est.hechas++; pent.classList.add('tm-tp-hecho');
      var malas = [];
      it.sol.forEach(function (s, i) { var n = est.notas[i]; if (n.d !== s.d || semi(n) !== semi(s)) malas.push(i); });
      var octava = malas.length === N() && est.notas.every(function (n, i) { return Math.abs(n.d - it.sol[i].d) === 7 && mod(semi(n) - semi(it.sol[i]), 12) === 0 && (n.d - it.sol[i].d) === (est.notas[0].d - it.sol[0].d); });
      var h;
      if (!malas.length) { est.aciertos++; h = '<p class="tm-tp-ok">' + esc(T('¡Bien! Todas las notas son correctas.', 'Correct! Every note is right.')) + '</p>'; }
      else if (octava) h = '<p class="tm-tp-err">' + esc(T('Las notas son las buenas, pero una octava más ' + (est.notas[0].d > it.sol[0].d ? 'aguda' : 'grave') + ' de lo que toca.', 'The notes are right, but an octave too ' + (est.notas[0].d > it.sol[0].d ? 'high' : 'low') + '.')) + '</p><p>' + esc(explicacion()) + '</p>';
      else {
        h = '<p class="tm-tp-err">' + esc(T(malas.length === 1 ? 'Hay una nota mal:' : 'Hay ' + malas.length + ' notas mal:', malas.length === 1 ? 'One note is wrong:' : malas.length + ' notes are wrong:')) + '</p><ul>' +
          malas.map(function (i) { return '<li>' + esc(T('Nota ' + (i + 1) + ': has escrito ' + nombreNota(est.notas[i]) + ' y es ' + nombreNota(it.sol[i]), 'Note ' + (i + 1) + ': you wrote ' + nombreNota(est.notas[i]) + '; it should be ' + nombreNota(it.sol[i])) + (est.notas[i].d !== it.sol[i].d && mod(est.notas[i].d - it.sol[i].d, 7) === 0 ? T(' (otra octava)', ' (wrong octave)') : '') + '.') + '</li>'; }).join('') + '</ul><p>' + esc(explicacion()) + '</p>';
      }
      res.innerHTML = h;
      score.textContent = T('Aciertos: ' + est.aciertos + ' de ' + est.hechas + '.', 'Score: ' + est.aciertos + ' of ' + est.hechas + '.');
      pintarRespuesta();
      if (malas.length) {
        solBox.hidden = false;
        window.tmNotacion.dibujar(solv, filaDe(it.t2, it.num, it.ritmo, it.sol), { escala: 1, separacion: 0.4, id: uid + 's', alt: T('Solución: ', 'Answer: ') + it.sol.map(nombreNota).join(', ') });
      }
      sig.hidden = false; sig.focus({ preventScroll: true });
    }
    function explicacion() {
      var it = est.it;
      if (it.tipo === 'melodia') return T('Cada nota ' + (it.dir > 0 ? 'sube' : 'baja') + ' una ', 'Every note moves ' + (it.dir > 0 ? 'up' : 'down') + ' a ') + nombreIv(it.iv) + T(': ', ': ') + nombreNota(it.orig[0]) + ' → ' + nombreNota(it.sol[0]) + '. ' +
        (it.t2.n ? T('La armadura de ' + nombreTon(it.t2) + ' (' + textoArmadura(it.t2.n) + ') da las alteraciones de la tonalidad.', 'The key signature of ' + nombreTon(it.t2) + ' (' + textoArmadura(it.t2.n) + ') gives the accidentals of the key.') : T(nombreTon(it.t2) + ' no lleva alteraciones en la armadura.', nombreTon(it.t2) + ' has no sharps or flats in its key signature.')) +
        (it.orig.some(function (n) { return n.a !== altArmadura(it.t.n, mod(n.d, 7)); }) ? T(' Las notas alteradas aparte (como la sensible de menor) se transportan con el mismo intervalo.', ' Notes with extra accidentals (such as the leading tone in minor) are transposed by the same interval.') : '');
      var ins = it.ins;
      return T(ins.es.charAt(0).toUpperCase() + ins.es.slice(1), ins.en.charAt(0).toUpperCase() + ins.en.slice(1)) + ' ' + suenaTxt(ins) + '. ' +
        (it.sentido === 'aEscrito' ? T('Por eso su parte va ', 'So its part is written ') + ivTxt(-ins.pasos, -ins.semis) + T(', en ', ', in ') + nombreTon(it.t2) + ' (' + textoArmadura(it.t2.n) + ').'
          : T('Por eso suena ', 'So it sounds ') + ivTxt(ins.pasos, ins.semis) + T(', en ', ', in ') + nombreTon(it.t2) + ' (' + textoArmadura(it.t2.n) + ').');
    }
    function nueva() {
      var it = null;
      for (var k = 0; k < 20 && !it; k++) it = esInstr ? generarInstrumento(est.sen) : generarTransporte();
      if (!it) return;
      est.it = it; est.notas = []; est.hecho = false; est.teclado = null;
      res.innerHTML = ''; solBox.hidden = true; sig.hidden = true; pistaBox.hidden = true; pent.classList.remove('tm-tp-hecho');
      textos(); pintarOrig(); pintarRespuesta();
    }
    function parar() { if (window.tmPiano && window.tmPiano.stopAll) window.tmPiano.stopAll(); }
    function oir(notas) {
      if (!window.tmPiano || !window.tmPiano.playEvents) return;
      parar(); window.tmPiano.playEvents(eventosAudio(notas, est.it.ritmo));
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b) || b.disabled) return;
      var a = b.getAttribute('data-a');
      if (b.hasAttribute('data-h')) {
        var v = b.getAttribute('data-h'); est.herr = v === '' ? null : +v;
        el.querySelectorAll('[data-h]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        if (est.teclado != null && !est.hecho) window.tmNotacion.trasPintar(function () { pintarRespuesta({ i: est.notas.length, n: notaPara(est.teclado) }); });
      } else if (b.hasAttribute('data-sen')) {
        est.sen = b.getAttribute('data-sen') || null;
        el.querySelectorAll('[data-sen]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        window.tmNotacion.trasPintar(nueva);
      } else if (a === 'oir-orig') oir(est.it.orig);
      else if (a === 'oir-tuyo') oir(est.notas);
      else if (a === 'oir-sol') oir(est.it.sol);
      else if (a === 'deshacer') { if (!est.hecho && est.notas.length) { est.notas.pop(); est.teclado = null; window.tmNotacion.trasPintar(function () { pintarRespuesta(); }); } }
      else if (a === 'borrar') { if (!est.hecho) { est.notas = []; est.teclado = null; window.tmNotacion.trasPintar(function () { pintarRespuesta(); }); } }
      else if (a === 'comprobar') window.tmNotacion.trasPintar(comprobar);
      else if (a === 'pista') pistaBox.hidden = !pistaBox.hidden;
      else if (a === 'otra') window.tmNotacion.trasPintar(nueva);
    });
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); window.tmNotacion.listo().then(nueva); } }, { rootMargin: '300px' }) : null;
    if (io) io.observe(el); else window.tmNotacion.listo().then(nueva);
  }

  function montarTonalidad(el) {
    var est = { it: null, aciertos: 0, hechas: 0, hecho: false };
    el.innerHTML = '<p class="tm-tp-preg"></p><div class="tm-tp-opts"></div><div class="tm-tp-res" aria-live="polite"></div>' +
      '<div class="tm-tp-fila"><button type="button" class="tm-tp-btn tm-tp-prim" data-a="otra" hidden>' + esc(T('Siguiente', 'Next')) + '</button></div><p class="tm-tp-cuenta" aria-live="polite"></p>';
    var preg = el.querySelector('.tm-tp-preg'), opts = el.querySelector('.tm-tp-opts'), res = el.querySelector('.tm-tp-res'), sig = el.querySelector('[data-a="otra"]'), score = el.querySelector('.tm-tp-cuenta');
    var cl = function (t) { return t.l + ':' + t.a + ':' + t.modo; };
    function enunciado(it) {
      if (it.tipo === 'intervalo') return T('Una melodía en ' + nombreTon(it.t) + ' transportada una ' + nombreIv(it.iv) + (it.dir > 0 ? ' ascendente' : ' descendente') + ', ¿en qué tonalidad queda?',
        'A melody in ' + nombreTon(it.t) + ' transposed ' + (it.dir > 0 ? 'up' : 'down') + ' a ' + nombreIv(it.iv) + ': what key is it in now?');
      var ins = nombreInstr(it.ins);
      if (it.tipo === 'aEscrito') return T('Una obra suena en ' + nombreTon(it.t) + '. ¿En qué tonalidad está escrita la parte para ' + ins.replace(/^(el|la) /, '') + '?', 'A piece sounds in ' + nombreTon(it.t) + '. What key is the part for ' + ins.replace(/^the /, '') + ' written in?');
      return T('La parte para ' + ins.replace(/^(el|la) /, '') + ' está escrita en ' + nombreTon(it.t) + '. ¿En qué tonalidad suena?', 'The part for ' + ins.replace(/^the /, '') + ' is written in ' + nombreTon(it.t) + '. What key does it sound in?');
    }
    function explica(it) {
      var a = nombreTon(it.t) + ' (' + textoArmadura(it.t.n) + ')', b = nombreTon(it.t2) + ' (' + textoArmadura(it.t2.n) + ')';
      if (it.tipo === 'intervalo') return T('La tónica ' + (it.dir > 0 ? 'sube' : 'baja') + ' una ' + nombreIv(it.iv) + ': ' + a + ' → ' + b + '.', 'The tonic moves ' + (it.dir > 0 ? 'up' : 'down') + ' a ' + nombreIv(it.iv) + ': ' + a + ' → ' + b + '.');
      var ins = it.ins, Ins = T(ins.es.charAt(0).toUpperCase() + ins.es.slice(1), ins.en.charAt(0).toUpperCase() + ins.en.slice(1));
      var iv = IVS.filter(function (x) { return x.pasos === Math.abs(ins.pasos) && x.semis === Math.abs(ins.semis); })[0];
      if (it.tipo === 'aEscrito') return Ins + ' ' + suenaTxt(ins) + T(': para que suene ' + a + ' hay que escribir una ' + nombreIv(iv) + (ins.pasos < 0 ? ' más aguda' : ' más grave') + ', en ' + b + '.', ': for it to sound in ' + a + ' the part must be written a ' + nombreIv(iv) + (ins.pasos < 0 ? ' higher' : ' lower') + ', in ' + b + '.');
      return Ins + ' ' + suenaTxt(ins) + T(': lo escrito en ' + a + ' suena en ' + b + '.', ': what is written in ' + a + ' sounds in ' + b + '.');
    }
    function nueva() {
      var it = null; for (var k = 0; k < 20 && !it; k++) it = generarTonalidad();
      if (!it) return;
      est.it = it; est.hecho = false; res.innerHTML = ''; sig.hidden = true;
      preg.textContent = enunciado(it);
      opts.innerHTML = it.opciones.map(function (t) { return '<button type="button" class="tm-tp-btn" data-t="' + cl(t) + '">' + esc(nombreTon(t)) + '</button>'; }).join('');
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b) || b.disabled) return;
      if (b.getAttribute('data-a') === 'otra') { nueva(); opts.querySelector('button').focus({ preventScroll: true }); return; }
      if (!b.hasAttribute('data-t') || est.hecho) return;
      est.hecho = true; est.hechas++;
      var bien = cl(est.it.t2), ok = b.getAttribute('data-t') === bien; if (ok) est.aciertos++;
      opts.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x.getAttribute('data-t') === bien) x.classList.add('tm-bien'); });
      if (!ok) b.classList.add('tm-malo');
      res.innerHTML = '<p class="' + (ok ? 'tm-tp-ok' : 'tm-tp-err') + '">' + esc(ok ? T('¡Bien!', 'Correct!') : T('No: es ' + nombreTon(est.it.t2) + '.', 'No: it is ' + nombreTon(est.it.t2) + '.')) + '</p><p>' + esc(explica(est.it)) + '</p>';
      score.textContent = T('Aciertos: ' + est.aciertos + ' de ' + est.hechas + '.', 'Score: ' + est.aciertos + ' of ' + est.hechas + '.');
      sig.hidden = false; sig.focus({ preventScroll: true });
    });
    nueva();
  }

  function iniciar() {
    estilos();
    Array.prototype.forEach.call(document.querySelectorAll('.tm-tp[data-nivel]'), function (el) {
      var n = el.getAttribute('data-nivel');
      if (n === 'tonalidad') montarTonalidad(el); else if (n === 'melodia' || n === 'instrumento') montarEscribir(el, n);
    });
  }
  raiz.tmTransporte = api;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})(typeof self !== 'undefined' ? self : this);
