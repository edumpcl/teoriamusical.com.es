/* Enlace de acordes a cuatro voces y bajo cifrado (necesita tm-mei.js, tm-notacion.js y tm-piano-audio.js en la página):
     <div class="tm-ea" data-modo="romano"></div>   enlace de acordes: se dan el bajo y el cifrado (grado y cifras); el alumno escribe soprano, contralto y tenor
     <div class="tm-ea" data-modo="bajo"></div>     bajo cifrado: se dan el bajo y sus cifras (sin el grado); el alumno lo realiza a cuatro voces
     <div class="tm-ea-leer"></div>                 ¿qué acorde es? (un bajo con sus cifras y cuatro opciones)
     <figure class="tm-ea-ej" data-ej="…">          ejemplos fijos de las páginas de teoría (con el corrector debajo y el botón ▶)
   El corrector comprueba reglas, no compara con una solución: cualquier realización correcta vale. La solución modelo la busca
   el propio motor (programación dinámica sobre todas las disposiciones válidas).
   Funciones puras también en Node (module.exports); tools/verificar-enlace-acordes.js lo audita con sus propias cuentas.

   CIFRADO (el del sitio, como en /ejercicios/cifrado-romano/): grado en romano y siempre en mayúscula; las cifras dicen qué hay sobre
   el bajo; + marca la sensible; un número tachado es un intervalo disminuido. Tríadas: sin cifra (V: +) · 6 · 6/4 (V: +6/4).
   Séptima de dominante: 7/+ · 6/5̸ · +6 · +4. En inglés: números romanos americanos (ii, vii°) y, en el bajo cifrado, las cifras
   barrocas (♯ para la sensible de menor). */
(function (raiz) {
  'use strict';
  var EN = typeof document !== 'undefined' && document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };
  var LET = ['c', 'd', 'e', 'f', 'g', 'a', 'b'], PC = [0, 2, 4, 5, 7, 9, 11];
  var NOM_ES = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'], NOM_EN = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  var SIG = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };
  function mod(a, b) { return ((a % b) + b) % b; }
  function azar(a) { return a[Math.floor(Math.random() * a.length)]; }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(a) { a = mod(a, 12); return a > 6 ? a - 12 : a; }

  /* ---------- notas: { d: octava*7 + letra (Do4, el Do central, = 28), a: alteración } ---------- */
  function natural(d) { return Math.floor(d / 7) * 12 + PC[mod(d, 7)]; }
  function semi(n) { return natural(n.d) + n.a; }
  function midi(n) { return semi(n) + 12; }
  function clave(n) { return LET[mod(n.d, 7)] + { '-2': 'bb', '-1': 'b', '0': '', '1': '#', '2': '##' }[n.a] + '/' + Math.floor(n.d / 7); }
  function leerClave(k) { var m = /^([a-g])(##|bb|#|b)?\/(\d)$/.exec(k); return { d: +m[3] * 7 + LET.indexOf(m[1]), a: { '##': 2, '#': 1, '': 0, b: -1, bb: -2 }[m[2] || ''] }; }
  function nombreNota(n, en) { return ((en === undefined ? EN : en) ? NOM_EN : NOM_ES)[mod(n.d, 7)] + SIG[n.a]; }
  function igual(x, y) { return x.d === y.d && x.a === y.a; }

  /* ---------- tonalidades: { n: armadura (+ sostenidos, − bemoles), modo, l: letra de la tónica, a } ---------- */
  var ESC = { mayor: [0, 2, 4, 5, 7, 9, 11], menor: [0, 2, 3, 5, 7, 8, 10] };
  function tonalidad(n, modo) {
    var l = mod(4 * n, 7), pc = mod(7 * n, 12);
    if (modo === 'menor') { l = mod(l + 5, 7); pc = mod(pc + 9, 12); }
    return { n: n, modo: modo, l: l, a: norm(pc - PC[l]) };
  }
  function nombreTon(t, en) { en = en === undefined ? EN : en; return (en ? NOM_EN : NOM_ES)[t.l] + SIG[t.a] + ' ' + (t.modo === 'mayor' ? (en ? 'major' : 'mayor') : (en ? 'minor' : 'menor')); }
  /* la nota de la escala en la letra d (en menor, el 7.º grado sube: la sensible) */
  function notaGrado(t, d) {
    var g = mod(d - t.l, 7), pc = mod(PC[t.l] + t.a + ESC[t.modo][g], 12), n = { d: d, a: norm(pc - PC[mod(d, 7)]) };
    if (t.modo === 'menor' && g === 6) n.a++;
    return n;
  }
  function altArmadura(n, letra) {
    var s = 'fcgdaeb', b = 'beadgcf', L = LET[letra];
    return n > 0 && s.slice(0, n).indexOf(L) >= 0 ? 1 : n < 0 && b.slice(0, -n).indexOf(L) >= 0 ? -1 : 0;
  }

  /* ---------- acordes ---------- */
  /* etiquetas del vocabulario: grado, inversión, séptima; cad = cuarta y sexta cadencial */
  var ACORDES = {
    I: { g: 1, inv: 0 }, I6: { g: 1, inv: 1 }, I64: { g: 1, inv: 2, cad: true },
    II: { g: 2, inv: 0 }, II6: { g: 2, inv: 1 }, IV: { g: 4, inv: 0 }, IV6: { g: 4, inv: 1 },
    V: { g: 5, inv: 0 }, V6: { g: 5, inv: 1 }, V7: { g: 5, inv: 0, sept: true }, V65: { g: 5, inv: 1, sept: true },
    V43: { g: 5, inv: 2, sept: true }, V2: { g: 5, inv: 3, sept: true }, VI: { g: 6, inv: 0 }
  };
  /* las notas del acorde (fundamental, tercera, quinta[, séptima]) como letra + alteración */
  function notasAcorde(t, ac) {
    var r = [], k = ac.sept ? 4 : 3;
    for (var i = 0; i < k; i++) { var n = notaGrado(t, 28 + t.l + ac.g - 1 + 2 * i); r.push({ l: mod(n.d, 7), a: n.a }); }
    return r;
  }
  function sensible(t) { var n = notaGrado(t, 28 + t.l + 6); return { l: mod(n.d, 7), a: n.a }; }
  function tonica(t) { return { l: t.l, a: t.a }; }
  /* papel de una nota en el acorde: 0 fundamental, 1 tercera, 2 quinta, 3 séptima, −1 no es del acorde */
  function papel(notas, n) { for (var i = 0; i < notas.length; i++) if (notas[i].l === mod(n.d, 7) && notas[i].a === n.a) return i; return -1; }
  function esPc(n, x) { return mod(n.d, 7) === x.l && n.a === x.a; }
  function calidad(t, g) {   // mayor 'M', menor 'm', disminuido 'd', aumentado 'A'
    var ns = notasAcorde(t, { g: g }), s = ns.map(function (x, i) { return semi({ d: 28 + t.l + g - 1 + 2 * i, a: x.a }); });
    var t3 = s[1] - s[0], t5 = s[2] - s[0];
    return t5 === 6 ? 'd' : t5 === 8 ? 'A' : t3 === 4 ? 'M' : 'm';
  }

  /* ---------- cifrado ---------- */
  var ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  function F(t, tachado) { return tachado ? { t: t, tachado: true } : { t: t }; }
  /* cifras del sitio (español). acorde: { g, inv, sept } */
  function cifrasES(t, ac) {
    if (ac.sept) return [[F('7'), F('+')], [F('6'), F('5', 1)], [F('+6')], [F('+4')]][ac.inv];
    var ns = notasAcorde(t, ac), s = sensible(t), es = ns.map(function (x) { return x.l === s.l && x.a === s.a; });
    var cal = calidad(t, ac.g);
    if (ac.inv === 0) return cal === 'd' ? [F('5', 1)] : (es[0] || es[1] || es[2]) ? [F('+')] : [];
    if (ac.inv === 1) return es[0] ? [F('+6'), F('3')] : [F('6')];
    return es[0] ? [F('6'), F('+4')] : es[1] ? [F('+6'), F('4')] : [F('6'), F('4')];
  }
  /* cifras barrocas (inglés): números del intervalo sobre el bajo y la alteración que pide la sensible de menor */
  function cifrasBarroco(t, ac) {
    var base = ac.sept ? [['7'], ['6', '5'], ['4', '3'], ['4', '2']][ac.inv] : [[], ['6'], ['6', '4']][ac.inv];
    var ns = notasAcorde(t, ac), s = sensible(t), bajo = ns[ac.inv];
    var r = base.map(function (x) { return F(x); });
    if (t.modo !== 'menor') return r;
    var idx = -1; ns.forEach(function (x, i) { if (x.l === s.l && x.a === s.a) idx = i; });
    if (idx < 0 || idx === ac.inv) return r;   // sin sensible, o la sensible está en el bajo (ya lleva su alteración)
    var arm = altArmadura(t.n, s.l), sig = s.a > arm ? (s.a === 0 ? '♮' : '♯') : null;
    if (!sig) return r;
    var iv = mod(s.l - bajo.l, 7) + 1;   // 3, 6, 4…
    var txt = String(iv);
    for (var i = 0; i < r.length; i++) if (r[i].t === txt) { r[i] = F(sig + txt); return r; }
    if (iv === 3) { r.push(F(sig)); return r; }   // la alteración sola se refiere a la tercera
    if (iv === 6 && ac.sept && ac.inv === 2) return [F(sig + '6'), F('4'), F('3')];
    r.unshift(F(sig + txt)); return r;
  }
  /* número romano americano (inglés): mayúscula para mayor, minúscula para menor, ° disminuido */
  function romEN(t, ac) {
    var r = ROM[ac.g - 1], c = calidad(t, ac.g);
    if (ac.sept) return r;
    return c === 'M' ? r : c === 'A' ? r + '+' : c === 'd' ? r.toLowerCase() + '°' : r.toLowerCase();
  }
  function figEN(ac) { return ac.sept ? [['7'], ['6', '5'], ['4', '3'], ['4', '2']][ac.inv].map(function (x) { return F(x); }) : [[], ['6'], ['6', '4']][ac.inv].map(function (x) { return F(x); }); }
  /* cifrado completo según modo: 'romano' (grado + cifras) o 'bajo' (solo cifras) */
  function cifrado(t, ac, modo, en) {
    en = en === undefined ? EN : en;
    if (modo === 'bajo') return { r: '', f: en ? cifrasBarroco(t, ac) : cifrasES(t, ac) };
    return en ? { r: romEN(t, ac), f: figEN(ac) } : { r: ROM[ac.g - 1], f: cifrasES(t, ac) };
  }
  function cifTexto(c) { var f = c.f.map(function (x) { return x.t + (x.tachado ? '̸' : ''); }); return c.r + (c.r && f.length ? ' ' : '') + f.join('/'); }
  function cifHtml(c) {
    var cuelga = c.f.some(function (x) { return /^[+♭♯♮][0-9]$/.test(x.t); });
    var f = c.f.length ? '<span class="tm-cr-fig' + (cuelga ? ' tm-cr-cuelga' : '') + '">' + c.f.map(function (x) { var m = /^([+♭♯♮])([0-9])$/.exec(x.t);
      return '<span' + (x.tachado ? ' class="tm-cr-t"' : '') + '>' + (m ? '<i>' + m[1] + '</i>' + m[2] : x.t) + '</span>'; }).join('') + '</span>' : '';
    return (c.r ? '<span class="tm-cr-rom">' + c.r + '</span>' : '') + f;
  }
  function cifVoz(c, en) {
    en = en === undefined ? EN : en;
    var pal = function (x) { if (x.t === '+') return en ? 'plus' : 'más'; return x.t.replace('+', en ? 'plus ' : 'más ').replace('♯', en ? 'sharp ' : 'sostenido ').replace('♮', en ? 'natural ' : 'becuadro ').replace('♭', en ? 'flat ' : 'bemol ') + (x.tachado ? (en ? ' slashed' : ' tachado') : ''); };
    return (c.r ? c.r.replace('°', en ? ' diminished' : '') : '') + c.f.map(function (x) { return (c.r || x !== c.f[0] ? ', ' : '') + pal(x); }).join('') || (en ? 'no figures' : 'sin cifras');
  }
  var POS_ES = ['en estado fundamental', 'en primera inversión', 'en segunda inversión', 'en tercera inversión'];
  var POS_EN = ['in root position', 'in first inversion', 'in second inversion', 'in third inversion'];
  function nombreAcorde(t, ac, en) {
    en = en === undefined ? EN : en;
    return (en ? romEN(t, ac) + (ac.sept ? '7' : '') : ROM[ac.g - 1] + (ac.sept ? '7' : '')) + ' ' + (ac.cad ? (en ? 'cadential six-four' : '(cuarta y sexta cadencial)') : (en ? POS_EN : POS_ES)[ac.inv]);
  }

  /* ---------- tesituras y voces (índices: 0 bajo, 1 tenor, 2 contralto, 3 soprano) ---------- */
  /* De Do central (Do4) hacia arriba y abajo: soprano Do4–Sol5 · contralto Sol3–Do5 · tenor Do3–Sol4 · bajo Mi2–Do4 */
  var TESITURA = [[16, 28], [21, 32], [25, 35], [28, 39]];
  var VOZ_ES = ['bajo', 'tenor', 'contralto', 'soprano'], VOZ_EN = ['bass', 'tenor', 'alto', 'soprano'];
  function voz(i, en) { return ((en === undefined ? EN : en) ? VOZ_EN : VOZ_ES)[i]; }
  function delVoz(i, en) { en = en === undefined ? EN : en; return en ? 'the ' + VOZ_EN[i] : (i === 2 || i === 3 ? 'la ' : 'el ') + VOZ_ES[i]; }
  var PAPEL_ES = ['fundamental', 'tercera', 'quinta', 'séptima'], PAPEL_EN = ['root', 'third', 'fifth', 'seventh'];

  /* ---------- intervalos ---------- */
  function esQuinta(x, y) { var dd = y.d - x.d, ds = semi(y) - semi(x); return mod(dd, 7) === 4 && mod(ds, 12) === 7 && Math.sign(dd) === Math.sign(ds); }
  function esQuintaDis(x, y) { var dd = y.d - x.d, ds = semi(y) - semi(x); return mod(dd, 7) === 4 && mod(ds, 12) === 6; }
  function esOctava(x, y) { var dd = y.d - x.d, ds = semi(y) - semi(x); return mod(dd, 7) === 0 && mod(ds, 12) === 0; }
  /* calidad de un intervalo melódico: 'aum' si es aumentado */
  var JUSTO = { 0: 0, 1: 2, 2: 4, 3: 5, 4: 7, 5: 9, 6: 11, 7: 12 };   // la medida mayor o justa de cada intervalo simple
  function aumentado(x, y) {
    var p = Math.abs(y.d - x.d), s = (semi(y) - semi(x)) * (y.d >= x.d ? 1 : -1);
    if (p > 7) return false;
    if (p === 0) return false;
    return s > JUSTO[p];
  }

  /* ---------- el corrector ----------
     it: { t, acordes: [etiqueta…], cifs, bajo: [nota…] }; voces: [[B, T, A, S] por acorde] (nota o null)
     Devuelve [{ tipo, nivel: 'error' | 'aviso', i (acorde, 0…), j (acorde siguiente, si es un enlace), voces: [índices], texto }] */
  function corregir(it, voces, en) {
    en = en === undefined ? EN : en;
    var t = it.t, out = [], N = it.acordes.length;
    var TT = function (es, eng) { return en ? eng : es; };
    var nn = function (n) { return nombreNota(n, en) + (n.a === 0 && altArmadura(t.n, mod(n.d, 7)) !== 0 ? '♮' : ''); };
    var Voz = function (i) { return voz(i, en); }, Del = function (i) { return delVoz(i, en); }, DeL = function (i) { return en ? delVoz(i, en) : (i === 2 || i === 3 ? 'de la ' : 'del ') + VOZ_ES[i]; };
    var cifE = function (i) { return cifTexto(cifrado(it.t, ACORDES[it.acordes[i]], 'romano', en)); };
    var etq = function (i) { return TT('Acorde ' + (i + 1), 'Chord ' + (i + 1)) + ' (' + cifE(i) + ')'; };
    var etq2 = function (i) { return TT('Acordes ' + (i + 1) + '→' + (i + 2), 'Chords ' + (i + 1) + '→' + (i + 2)) + ' (' + cifE(i) + ' → ' + cifE(i + 1) + ')'; };
    var mete = function (o) { out.push(o); };
    var lista = function (ns) { return ns.map(function (x) { return (en ? NOM_EN : NOM_ES)[x.l] + SIG[x.a] + (x.a === 0 && altArmadura(t.n, x.l) !== 0 ? '♮' : ''); }).join(' – '); };
    var specs = it.acordes.map(function (e) { return ACORDES[e]; });
    var nots = specs.map(function (ac) { return notasAcorde(t, ac); });
    var sens = sensible(t);

    for (var i = 0; i < N; i++) {
      var ac = specs[i], ns = nots[i], v = voces[i];
      if (v.some(function (x) { return !x; })) continue;
      // notas que no son del acorde
      var malas = false;
      for (var k = 1; k < 4; k++) if (papel(ns, v[k]) < 0) {
        malas = true;
        mete({ tipo: 'nota', nivel: 'error', i: i, voces: [k], texto: etq(i) + TT(': el ' + nn(v[k]) + ' ' + DeL(k) + ' no es del acorde (' + lista(ns) + ').', ': the ' + nn(v[k]) + ' in ' + Del(k) + ' is not in the chord (' + lista(ns) + ').') });
      }
      // tesitura
      for (k = 1; k < 4; k++) if (v[k].d < TESITURA[k][0] || v[k].d > TESITURA[k][1]) { var fuera1 = v[k].d === TESITURA[k][0] - 1 || v[k].d === TESITURA[k][1] + 1; if (fuera1) { mete({ tipo: 'tesitura-limite', nivel: 'aviso', i: i, voces: [k], texto: etq(i) + TT(': el ' + nn(v[k]) + ' ' + DeL(k) + ' queda un grado fuera de su tesitura habitual.', ': the ' + nn(v[k]) + ' in ' + Del(k) + ' is one step outside its usual range.') }); continue; } mete({ tipo: 'tesitura', nivel: 'error', i: i, voces: [k], texto: etq(i) + TT(': el ' + nn(v[k]) + ' ' + DeL(k) + ' se sale de su tesitura.', ': the ' + nn(v[k]) + ' in ' + Del(k) + ' is out of its range.') }); }
      // cruces y distancias
      for (k = 0; k < 3; k++) if (semi(v[k]) > semi(v[k + 1])) mete({ tipo: 'cruce', nivel: 'error', i: i, voces: [k, k + 1], texto: etq(i) + TT(': cruce de voces: ' + Del(k) + ' queda por encima ' + DeL(k + 1) + '.', ': voice crossing: ' + Del(k) + ' is above ' + Del(k + 1) + '.') });
      for (k = 1; k < 3; k++) if (semi(v[k + 1]) - semi(v[k]) > 12) mete({ tipo: 'distancia', nivel: 'error', i: i, voces: [k, k + 1], texto: etq(i) + TT(': hay más de una octava entre ' + Del(k + 1) + ' y ' + Del(k) + '.', ': more than an octave between ' + Del(k + 1) + ' and ' + Del(k) + '.') });
      if (malas) continue;
      // notas que faltan y duplicaciones
      var cuenta = [0, 0, 0, 0]; v.forEach(function (x) { var p = papel(ns, x); if (p >= 0) cuenta[p]++; });
      var prev = i > 0 ? specs[i - 1] : null;
      var tonicaTrasV7 = ac.g === 1 && ac.inv === 0 && prev && prev.g === 5 && prev.sept && prev.inv === 0 && cuenta[0] === 3;
      var tonicaTrasD = ac.g === 1 && ac.inv === 0 && ((prev && prev.g === 5) || (i === N - 1 && !it.parcial));
      var sinQuinta = cuenta[2] === 0 && (ac.sept ? cuenta[0] === 2 : tonicaTrasV7);
      if (cuenta[2] === 0 && !ac.sept && !sinQuinta && tonicaTrasD && cuenta[1] === 1) { sinQuinta = true; mete({ tipo: 'sin-quinta', nivel: 'aviso', i: i, voces: [], texto: etq(i) + TT(': la tónica sin quinta (con la fundamental triplicada) se admite sobre todo tras la séptima de dominante; aquí es mejor completarla.', ': the tonic without its fifth (root tripled) is accepted mainly after the dominant seventh; here it is better to complete it.') }); }
      for (var p = 0; p < ns.length; p++) if (!cuenta[p] && !(p === 2 && sinQuinta)) mete({ tipo: 'falta', nivel: 'error', i: i, voces: [], texto: etq(i) + TT(': falta la ' + PAPEL_ES[p] + ' (' + lista([ns[p]]) + ').', ': the ' + PAPEL_EN[p] + ' (' + lista([ns[p]]) + ') is missing.') });
      var dupl = function (pp) { return v.map(function (x, q) { return papel(ns, x) === pp ? q : -1; }).filter(function (q) { return q >= 0; }); };
      ns.forEach(function (x, pp) {
        if (x.l === sens.l && x.a === sens.a && cuenta[pp] > 1) mete({ tipo: 'sensible-doble', nivel: 'error', i: i, voces: dupl(pp), texto: etq(i) + TT(': la sensible (' + lista([x]) + ') está duplicada; la sensible no se duplica.', ': the leading tone (' + lista([x]) + ') is doubled; the leading tone is never doubled.') });
      });
      if (ac.sept && cuenta[3] > 1) mete({ tipo: 'septima-doble', nivel: 'error', i: i, voces: dupl(3), texto: etq(i) + TT(': la séptima (' + lista([ns[3]]) + ') está duplicada.', ': the seventh (' + lista([ns[3]]) + ') is doubled.') });
      if (!ac.sept && ac.inv === 2 && cuenta[2] < 2) mete({ tipo: 'doble64', nivel: 'aviso', i: i, voces: [], texto: etq(i) + TT(': en el acorde de cuarta y sexta se duplica el bajo (' + lista([ns[2]]) + ').', ': in a six-four chord the bass (' + lista([ns[2]]) + ') is doubled.') });
      if (!ac.sept && calidad(t, ac.g) === 'd') {
        if (cuenta[2] > 1) mete({ tipo: 'disminuida-doble', nivel: 'error', i: i, voces: dupl(2), texto: etq(i) + TT(': en el acorde disminuido no se duplica la quinta disminuida (' + lista([ns[2]]) + '); se duplica la tercera.', ': in a diminished triad the diminished fifth (' + lista([ns[2]]) + ') is not doubled; double the third.') });
        else if (cuenta[0] > 1) mete({ tipo: 'disminuida-fund', nivel: 'aviso', i: i, voces: dupl(0), texto: etq(i) + TT(': en el acorde disminuido es mejor duplicar la tercera que la fundamental.', ': in a diminished triad it is better to double the third than the root.') });
      }
      var vSigueD = prev && prev.g === 5 && ac.g === 6;
      if (!ac.sept && ac.inv === 0 && cuenta[1] > 1 && calidad(t, ac.g) === 'M' && !vSigueD && !(ns[1].l === sens.l)) mete({ tipo: 'tercera-doble', nivel: 'aviso', i: i, voces: dupl(1), texto: etq(i) + TT(': en un acorde mayor en estado fundamental es mejor duplicar la fundamental que la tercera.', ': in a major chord in root position it is better to double the root than the third.') });
    }

    for (i = 0; i + 1 < N; i++) {
      var a = voces[i], b = voces[i + 1];
      if (a.some(function (x) { return !x; }) || b.some(function (x) { return !x; })) continue;
      var c1 = specs[i], c2 = specs[i + 1], n1 = nots[i];
      var sube = function (x, y) { return y.d - x.d; };
      var mueve = function (k) { return semi(a[k]) !== semi(b[k]) || a[k].d !== b[k].d; };
      // paralelas (y por movimiento contrario)
      for (var x = 0; x < 4; x++) for (var y = x + 1; y < 4; y++) {
        if (!mueve(x) || !mueve(y)) continue;
        var q = esQuinta(a[x], a[y]) && esQuinta(b[x], b[y]) ? 'q' : esOctava(a[x], a[y]) && esOctava(b[x], b[y]) ? 'o' : null;
        var mismoSentido = Math.sign(sube(a[x], b[x])) === Math.sign(sube(a[y], b[y]));
        if (q) {
          var uni = q === 'o' && a[x].d === a[y].d && b[x].d === b[y].d;
          var nom = q === 'q' ? TT('quintas', 'fifths') : uni ? TT('unísonos', 'unisons') : TT('octavas', 'octaves');
          mete({ tipo: q === 'q' ? 'quintas' : 'octavas', nivel: 'error', i: i, j: i + 1, voces: [x, y], texto: etq2(i) + ': ' + (mismoSentido ? TT(nom + ' paralelas', 'parallel ' + nom) : TT(nom + ' por movimiento contrario', (q === 'q' ? 'fifths' : 'octaves') + ' by contrary motion')) + TT(' entre ' + Del(y) + ' y ' + Del(x), ' between ' + Del(y) + ' and ' + Del(x)) + ' (' + nn(a[x]) + '–' + nn(a[y]) + ' → ' + nn(b[x]) + '–' + nn(b[y]) + ').' });
          continue;
        }
        // directas entre las voces extremas: se llega a la quinta o la octava por movimiento directo y la soprano salta
        if (x === 0 && y === 3 && mismoSentido && Math.abs(sube(a[3], b[3])) > 1) {
          var d8 = esOctava(b[0], b[3]), d5 = esQuinta(b[0], b[3]);
          if (d8 || d5) mete({ tipo: d8 ? 'octava-directa' : 'quinta-directa', nivel: 'error', i: i, j: i + 1, voces: [0, 3], texto: etq2(i) + TT(': ' + (d8 ? 'octava' : 'quinta') + ' directa (oculta) entre soprano y bajo: llegan a la ' + (d8 ? 'octava' : 'quinta') + ' por movimiento directo y la soprano salta.', ': hidden (direct) ' + (d8 ? 'octave' : 'fifth') + ' between soprano and bass: they reach the ' + (d8 ? 'octave' : 'fifth') + ' in similar motion and the soprano leaps.') });
        }
        // quinta disminuida seguida de justa con el bajo
        if (x === 0 && esQuintaDis(a[x], a[y]) && esQuinta(b[x], b[y]) && mismoSentido) mete({ tipo: 'quintas-desiguales', nivel: 'aviso', i: i, j: i + 1, voces: [x, y], texto: etq2(i) + TT(': quinta disminuida seguida de quinta justa entre ' + Del(y) + ' y el bajo; mejor evitarla.', ': diminished fifth followed by a perfect fifth between ' + Del(y) + ' and the bass; better avoided.') });
      }
      // líneas melódicas de las voces escritas
      for (var k2 = 1; k2 < 4; k2++) {
        var dd = sube(a[k2], b[k2]), sal = Math.abs(dd);
        if (aumentado(a[k2], b[k2])) mete({ tipo: 'aumentado', nivel: 'error', i: i, j: i + 1, voces: [k2], texto: etq2(i) + TT(': ' + Del(k2) + ' hace un intervalo aumentado (' + nn(a[k2]) + '–' + nn(b[k2]) + '), difícil de cantar.', ': ' + Del(k2) + ' moves by an augmented interval (' + nn(a[k2]) + '–' + nn(b[k2]) + '), hard to sing.') });
        else if (sal === 6 || sal > 7) mete({ tipo: 'salto', nivel: 'error', i: i, j: i + 1, voces: [k2], texto: etq2(i) + TT(': ' + Del(k2) + ' salta ' + (sal === 6 ? 'una séptima' : 'más de una octava') + '.', ': ' + Del(k2) + ' leaps ' + (sal === 6 ? 'a seventh' : 'more than an octave') + '.') });
        else if ((k2 < 3 && sal >= 4) || (k2 === 3 && sal >= 5)) mete({ tipo: 'salto-grande', nivel: 'aviso', i: i, j: i + 1, voces: [k2], texto: etq2(i) + TT(': salto grande en ' + Del(k2) + '; las voces interiores se mueven mejor por grado conjunto o manteniendo la nota común.', ': large leap in ' + Del(k2) + '; inner voices move best by step or by keeping the common tone.') });
      }
      // sensible
      var resuelve = (c1.g === 5) && (c2.g === 1 || c2.g === 6);
      if (resuelve) for (k2 = 0; k2 < 4; k2++) {
        if (!esPc(a[k2], sens)) continue;
        var ok = esPc(b[k2], tonica(t)) && sube(a[k2], b[k2]) === 1;
        if (ok || k2 === 0) continue;
        var licencia = k2 < 3 && c2.g === 1 && c2.inv === 0 && sube(a[k2], b[k2]) === -2;   // en una voz interior puede bajar a la quinta de la tónica
        if (licencia) continue;
        mete({ tipo: 'sensible', nivel: 'error', i: i, j: i + 1, voces: [k2], texto: etq2(i) + TT(': la sensible (' + nn(a[k2]) + ') ' + DeL(k2) + ' tiene que subir a la tónica (' + lista([tonica(t)]) + ').', ': the leading tone (' + nn(a[k2]) + ') in ' + Del(k2) + ' must rise to the tonic (' + lista([tonica(t)]) + ').') });
      }
      // la quinta disminuida de una tríada disminuida tiende a bajar
      if (!c1.sept && calidad(t, c1.g) === 'd') for (k2 = 1; k2 < 4; k2++) if (papel(n1, a[k2]) === 2 && sube(a[k2], b[k2]) > 0) mete({ tipo: 'quinta-dis', nivel: 'aviso', i: i, j: i + 1, voces: [k2], texto: etq2(i) + TT(': la quinta disminuida (' + nn(a[k2]) + ') ' + DeL(k2) + ' tiende a bajar.', ': the diminished fifth (' + nn(a[k2]) + ') in ' + Del(k2) + ' tends to resolve down.') });
      // séptima: baja por grado conjunto
      if (c1.sept) for (k2 = 0; k2 < 4; k2++) {
        if (papel(n1, a[k2]) !== 3) continue;
        var m = sube(a[k2], b[k2]);
        if (m === -1) continue;
        if (m === 1 && c1.inv === 2 && c2.inv === 1 && sube(a[0], b[0]) === 1) { mete({ tipo: 'septima-sube', nivel: 'aviso', i: i, j: i + 1, voces: [k2], texto: etq2(i) + TT(': la séptima (' + nn(a[k2]) + ') sube: es una licencia que solo se admite en el paso V+6 → I6, con el bajo subiendo; lo normal es que baje.', ': the seventh (' + nn(a[k2]) + ') rises: a license accepted only in V4/3 → I6 with the bass rising; normally it falls.') }); continue; }   // V+6 → I6: licencia
        mete({ tipo: 'septima', nivel: 'error', i: i, j: i + 1, voces: [k2], texto: etq2(i) + TT(': la séptima (' + nn(a[k2]) + ') ' + DeL(k2) + ' tiene que bajar por grado conjunto.', ': the seventh (' + nn(a[k2]) + ') in ' + Del(k2) + ' must resolve down by step.') });
      }
      // cuarta y sexta cadencial: la sexta baja a la quinta y la cuarta a la tercera
      if (c1.cad && c2.g === 5) for (k2 = 1; k2 < 4; k2++) {
        var pp2 = papel(n1, a[k2]);
        if ((pp2 === 0 || pp2 === 1) && sube(a[k2], b[k2]) !== -1) mete({ tipo: 'cad64', nivel: 'error', i: i, j: i + 1, voces: [k2], texto: etq2(i) + TT(': en la cuarta y sexta cadencial la ' + (pp2 === 0 ? 'cuarta' : 'sexta') + ' (' + nn(a[k2]) + ', en ' + Del(k2) + ') baja por grado conjunto a la ' + (pp2 === 0 ? 'tercera' : 'quinta') + ' del V.', ': in the cadential six-four the ' + (pp2 === 0 ? 'fourth' : 'sixth') + ' (' + nn(a[k2]) + ', in ' + Del(k2) + ') falls by step to the ' + (pp2 === 0 ? 'third' : 'fifth') + ' of V.') });
      }
      // superposición (una voz pasa de donde estaba la vecina)
      for (k2 = 0; k2 < 3; k2++) if (semi(b[k2]) > semi(a[k2 + 1]) || semi(b[k2 + 1]) < semi(a[k2])) mete({ tipo: 'superposicion', nivel: 'aviso', i: i, j: i + 1, voces: [k2, k2 + 1], texto: etq2(i) + TT(': superposición: ' + Del(semi(b[k2]) > semi(a[k2 + 1]) ? k2 : k2 + 1) + ' pasa más allá de la nota que tenía ' + Del(semi(b[k2]) > semi(a[k2 + 1]) ? k2 + 1 : k2) + '.', ': overlapping: ' + Del(semi(b[k2]) > semi(a[k2 + 1]) ? k2 : k2 + 1) + ' moves past the note ' + Del(semi(b[k2]) > semi(a[k2 + 1]) ? k2 + 1 : k2) + ' just left.') });
      // las cuatro voces en el mismo sentido
      var dirs = [0, 1, 2, 3].map(function (k3) { return Math.sign(semi(b[k3]) - semi(a[k3])); });
      if (dirs.every(function (s) { return s === dirs[0] && s !== 0; })) mete({ tipo: 'mismo-sentido', nivel: 'aviso', i: i, j: i + 1, voces: [], texto: etq2(i) + TT(': las cuatro voces van en el mismo sentido; mejor que las de arriba vayan por movimiento contrario al bajo.', ': all four voices move in the same direction; better to move the upper voices against the bass.') });
    }
    return out;
  }

  /* ---------- disposiciones posibles de un acorde sobre su bajo (sin errores dentro del acorde) ---------- */
  function disposiciones(t, it, i, bajo) {
    var ac = ACORDES[it.acordes[i]], ns = notasAcorde(t, ac), r = [];
    var cand = function (k) { var c = []; for (var d = TESITURA[k][0]; d <= TESITURA[k][1]; d++) { var l = mod(d, 7); ns.forEach(function (x) { if (x.l === l) c.push({ d: d, a: x.a }); }); } return c; };
    var cT = cand(1), cA = cand(2), cS = cand(3);
    var sub = { t: t, acordes: [it.acordes[i]] };
    var prevEt = i > 0 ? it.acordes[i - 1] : null;
    if (prevEt) sub = { t: t, acordes: [prevEt, it.acordes[i]] };
    cT.forEach(function (T_) {
      if (semi(T_) < semi(bajo)) return;
      cA.forEach(function (A) {
        if (semi(A) <= semi(T_) || semi(A) - semi(T_) > 12) return;
        cS.forEach(function (S) {
          if (semi(S) <= semi(A) || semi(S) - semi(A) > 12) return;
          var v = [bajo, T_, A, S];
          var vs = prevEt ? [[null, null, null, null], v] : [v];
          var errs = corregir(Object.assign({}, sub, { parcial: true }), vs, false);
          if (!errs.length) r.push(v);
          else if (errs.every(function (e) { return e.nivel === 'aviso'; })) { v.avisos = errs.length; r.push(v); }
        });
      });
    });
    return r;
  }

  /* ---------- solución modelo: el camino con menos movimiento sin errores ---------- */
  function coste(it, i, a, b) {
    var errs = corregir({ t: it.t, acordes: [it.acordes[i], it.acordes[i + 1]], parcial: true }, [a, b], false);
    if (errs.some(function (e) { return e.nivel === 'error'; })) return Infinity;
    var c = 0;
    for (var k = 1; k < 4; k++) { var s = Math.abs(semi(b[k]) - semi(a[k])); c += s + (s > 4 ? 3 : 0); }
    return c + 30 * errs.length + 30 * (b.avisos || 0);
  }
  function resolver(it, primero) {
    var N = it.acordes.length, cands = [];
    for (var i = 0; i < N; i++) {
      var ds = disposiciones(it.t, it, i, it.bajo[i]);
      // las del acorde i se comprueban también con el acorde anterior en coste(); aquí, solo el acorde (y su duplicación con el contexto)
      if (i === N - 1) ds = ds.filter(function (v) { return true; });
      cands.push(ds);
    }
    if (primero) cands[0] = [primero];
    // hacia atrás: mejor coste desde cada disposición hasta el final
    var mejor = cands.map(function (c) { return c.map(function () { return Infinity; }); }), sig = cands.map(function (c) { return c.map(function () { return -1; }); });
    cands[N - 1].forEach(function (v, j) { mejor[N - 1][j] = (v.avisos || 0) * 30 + Math.random() * 0.5; });
    for (i = N - 2; i >= 0; i--) {
      cands[i].forEach(function (a, j) {
        cands[i + 1].forEach(function (b, k) {
          if (mejor[i + 1][k] === Infinity) return;
          var c = coste(it, i, a, b);
          if (c === Infinity) return;
          c += mejor[i + 1][k] + Math.random() * 0.5;
          if (c < mejor[i][j]) { mejor[i][j] = c; sig[i][j] = k; }
        });
      });
    }
    var orden = cands[0].map(function (v, j) { return j; }).filter(function (j) { return mejor[0][j] < Infinity; });
    if (!orden.length) return null;
    // el primer acorde: entre las buenas, al azar (para que no salga siempre la misma disposición)
    orden.sort(function (x, y) { return mejor[0][x] - mejor[0][y]; });
    var j0 = primero ? orden[0] : azar(orden.slice(0, Math.max(1, Math.ceil(orden.length / 3))));
    var sol = [cands[0][j0]], j = j0;
    for (i = 0; i + 1 < N; i++) { j = sig[i][j]; sol.push(cands[i + 1][j]); }
    return sol.map(function (v) { return v.slice(0, 4); });
  }

  /* ---------- progresiones ---------- */
  var SIGUE = {
    I: ['IV', 'II', 'VI', 'V', 'IV6', 'II6', 'I6', 'V6', 'V65', 'V43', 'I64', 'V7'],
    I6: ['IV', 'II', 'II6', 'V', 'I64', 'V7', 'V43'],
    II: ['V', 'V7', 'I64', 'V65'], II6: ['V', 'V7', 'I64', 'V65'],
    IV: ['V', 'V7', 'I', 'II6', 'II', 'I64', 'I6', 'V65'], IV6: ['V', 'I64', 'V7'],
    VI: ['II', 'II6', 'IV', 'IV6', 'V'],
    V: ['I', 'VI', 'I6', 'V7'], V6: ['I'], V7: ['I', 'VI'], V65: ['I'], V43: ['I', 'I6'], V2: ['I6'], I64: ['V', 'V7']
  };
  var NIVELES = {
    1: ['I', 'II', 'IV', 'V', 'VI'],
    2: ['I', 'II', 'IV', 'V', 'VI', 'I6', 'II6', 'IV6', 'V6', 'I64'],
    3: ['I', 'II', 'IV', 'V', 'VI', 'I6', 'V7', 'V65', 'V43', 'V2'],
    4: ['I', 'II', 'IV', 'V', 'VI', 'I6', 'II6', 'IV6', 'V6', 'I64', 'V7', 'V65', 'V43', 'V2']
  };
  /* V2 tiene que ir a I6: se cuela en SIGUE de quien pueda llevar a él */
  SIGUE.I.push('V2'); SIGUE.IV.push('V2'); SIGUE.II6.push('V2');
  function progresion(nivel, modo, maxN) {
    var voc = NIVELES[nivel].filter(function (e) { return !(modo === 'menor' && e === 'II'); });
    for (var k = 0; k < 400; k++) {
      var N = Math.min(maxN || 9, nivel === 1 ? azar([5, 6]) : azar([6, 7])), p = ['I'];
      while (p.length < N - 2) {
        var ops = SIGUE[p[p.length - 1]].filter(function (e) { return voc.indexOf(e) >= 0 && e !== p[p.length - 1] && !(e === 'I' && p.length < 2); });
        if (!ops.length) break;
        p.push(azar(ops));
      }
      if (p.length !== N - 2) continue;
      var ult = p[p.length - 1], dom = SIGUE[ult].filter(function (e) { return (e === 'V' || e === 'V7') && voc.indexOf(e) >= 0; });
      if (!dom.length) continue;
      p.push(azar(dom)); p.push('I');
      if (p.filter(function (e) { return e === 'I'; }).length > 3) continue;
      if (nivel === 2 && !p.some(function (e) { return /6|64/.test(e); })) continue;
      if (nivel >= 3 && !p.some(function (e) { return /V7|V65|V43|V2/.test(e); })) continue;
      if (nivel === 4 && !p.some(function (e) { return /6/.test(e) && !/^V/.test(e); })) continue;
      return p;
    }
    return null;
  }
  /* el bajo de cada acorde: la nota de la inversión, por el camino más corto dentro de la tesitura */
  function lineaBajo(t, acordes) {
    var r = [];
    for (var i = 0; i < acordes.length; i++) {
      var ac = ACORDES[acordes[i]], x = notasAcorde(t, ac)[ac.inv], cand = [];
      for (var d = TESITURA[0][0]; d <= TESITURA[0][1]; d++) if (mod(d, 7) === x.l) cand.push({ d: d, a: x.a });
      if (!i) { var c0 = cand.filter(function (n) { return n.d >= 19 && n.d <= 25; }); r.push(azar(c0.length ? c0 : cand)); continue; }
      var prev = r[i - 1];
      cand.sort(function (m, n) { return Math.abs(m.d - prev.d) - Math.abs(n.d - prev.d) || Math.random() - 0.5; });
      var elegido = cand[0];
      if (ACORDES[acordes[i - 1]].cad) elegido = cand.filter(function (n) { return n.d === prev.d; })[0] || cand[0];
      // al final, la tónica: mejor subiendo una cuarta o bajando una quinta, como en la cadencia
      r.push(elegido);
    }
    for (i = 1; i < r.length; i++) if (aumentado(r[i - 1], r[i]) || Math.abs(r[i].d - r[i - 1].d) > 4) return null;
    if (r.some(function (n) { return n.d > 25; })) return null;
    return r;
  }
  function generar(nivel, modo, maxN) {
    for (var k = 0; k < 60; k++) {
      var md = modo || (nivel === 1 ? (Math.random() < 0.7 ? 'mayor' : 'menor') : (Math.random() < 0.6 ? 'mayor' : 'menor'));
      var t = tonalidad(Math.floor(Math.random() * 7) - 3, md);
      var acs = progresion(nivel, md, maxN); if (!acs) continue;
      var bajo = lineaBajo(t, acs); if (!bajo) continue;
      var it = { t: t, nivel: nivel, acordes: acs, bajo: bajo };
      var sol = resolver(it); if (!sol) continue;
      it.sol = sol;
      return it;
    }
    return null;
  }

  /* ---------- ¿qué acorde es? (bajo cifrado) ---------- */
  function vocabularioLeer(t) {
    var r = [];
    for (var g = 1; g <= 7; g++) {
      if (g === 3 && t.modo === 'menor') continue;
      for (var inv = 0; inv < 3; inv++) r.push({ g: g, inv: inv });
    }
    for (inv = 0; inv < 4; inv++) r.push({ g: 5, inv: inv, sept: true });
    return r;
  }
  var PESO = { 1: 3, 2: 2, 3: 0.5, 4: 3, 5: 3, 6: 1.5, 7: 1 };
  function pesado(voc) { var tot = 0, w = voc.map(function (o) { var p = o.sept ? 1.5 : PESO[o.g]; tot += p; return p; }), x = Math.random() * tot; for (var i = 0; i < voc.length; i++) { x -= w[i]; if (x < 0) return voc[i]; } return voc[voc.length - 1]; }
  function claveAc(ac) { return ac.g + ':' + ac.inv + ':' + (ac.sept ? 7 : ''); }
  function generarLeer(en) {
    en = en === undefined ? EN : en;
    for (var k = 0; k < 200; k++) {
      var md = Math.random() < 0.6 ? 'mayor' : 'menor', t = tonalidad(Math.floor(Math.random() * 7) - 3, md);
      var voc = vocabularioLeer(t), ac = pesado(voc);
      if (ac.inv === 2 && !ac.sept && [1, 4, 5].indexOf(ac.g) < 0) continue;   // la 6/4: solo en I, IV y V
      var cif = cifrado(t, ac, 'bajo', en), bajoN = notasAcorde(t, ac)[ac.inv];
      // las otras opciones: los acordes del vocabulario que también tienen ese bajo (con otra cifra) y la lectura «el bajo es la fundamental»
      var otras = voc.filter(function (o) { if (o.inv === 2 && !o.sept && [1, 4, 5].indexOf(o.g) < 0) return false; var b = notasAcorde(t, o)[o.inv]; return b.l === bajoN.l && b.a === bajoN.a && claveAc(o) !== claveAc(ac) && cifTexto(cifrado(t, o, 'bajo', en)) !== cifTexto(cif); });
      otras = barajar(otras);
      // también el mismo grado en otra posición (confusión de inversiones)
      var mismas = barajar(voc.filter(function (o) { return !(o.inv === 2 && !o.sept && [1, 4, 5].indexOf(o.g) < 0) && o.g === ac.g && !!o.sept === !!ac.sept && o.inv !== ac.inv; }));
      var ops = [ac], vistos = {}; vistos[claveAc(ac)] = 1;
      otras.concat(mismas).forEach(function (o) { if (ops.length < 4 && !vistos[claveAc(o)]) { vistos[claveAc(o)] = 1; ops.push(o); } });
      if (ops.length < 4) continue;
      var d = 21 + mod(bajoN.l - 0, 7); if (d < 19) d += 7;
      return { t: t, ac: ac, cif: cif, bajo: { d: d, a: bajoN.a }, opciones: barajar(ops) };
    }
    return null;
  }

  /* ---------- ejemplos de las páginas de teoría ---------- */
  /* cada acorde: etiqueta y notas del bajo a la soprano; t: [armadura, modo] */
  var EJEMPLOS = {
    'disposicion': { t: [0, 'mayor'], sinCorrector: true, sueltos: true, ac: [['I', 'c/3 e/4 g/4 c/5'], ['I', 'c/3 g/3 e/4 c/5']] },
    'nota-comun': { t: [0, 'mayor'], ac: [['I', 'c/3 g/3 e/4 c/5'], ['IV', 'f/3 a/3 f/4 c/5'], ['V', 'g/3 g/3 d/4 b/4'], ['I', 'c/3 g/3 e/4 c/5']] },
    'paralelas-mal': { t: [0, 'mayor'], ac: [['IV', 'f/3 c/4 a/4 f/5'], ['V', 'g/3 d/4 b/4 g/5']] },
    'paralelas-bien': { t: [0, 'mayor'], ac: [['IV', 'f/3 c/4 a/4 f/5'], ['V', 'g/3 b/3 g/4 d/5']] },
    'directas-mal': { t: [0, 'mayor'], ac: [['I', 'c/3 g/3 c/4 e/4'], ['V', 'g/3 b/3 d/4 g/4']] },
    'directas-bien': { t: [0, 'mayor'], ac: [['I', 'c/3 g/3 c/4 e/4'], ['V', 'g/2 g/3 b/3 d/4']] },
    'cruce-mal': { t: [0, 'mayor'], ac: [['I', 'c/3 e/4 c/4 g/4']] },
    'distancia-mal': { t: [0, 'mayor'], ac: [['I', 'c/3 g/3 c/4 e/5']] },
    'sensible-bien': { t: [0, 'mayor'], ac: [['V7', 'g/2 f/3 d/4 b/4'], ['I', 'c/3 e/3 c/4 c/5']] },
    'sensible-mal': { t: [0, 'mayor'], ac: [['V7', 'g/2 f/3 d/4 b/4'], ['I', 'c/3 e/3 c/4 g/4']] },
    'septima-mal': { t: [0, 'mayor'], ac: [['V7', 'g/2 b/3 d/4 f/4'], ['I', 'c/3 c/4 e/4 g/4']] },
    'cadencial': { t: [0, 'mayor'], ac: [['II6', 'f/3 a/3 f/4 d/5'], ['I64', 'g/3 g/3 e/4 c/5'], ['V', 'g/3 g/3 d/4 b/4'], ['I', 'c/3 g/3 e/4 c/5']] },
    'menor': { t: [-3, 'menor'], ac: [['I', 'c/3 g/3 eb/4 c/5'], ['IV', 'f/3 ab/3 f/4 c/5'], ['V', 'g/3 g/3 d/4 b/4'], ['I', 'c/3 g/3 eb/4 c/5']] },
    'triadas-cifras': { t: [0, 'mayor'], sinCorrector: true, sueltos: true, ac: [['I', 'c/3 g/3 e/4 c/5'], ['I6', 'e/3 g/3 c/4 c/5'], ['I64', 'g/2 g/3 c/4 e/4']] },
    'septima-cifras': { t: [0, 'mayor'], sinCorrector: true, sueltos: true, ac: [['V7', 'g/2 f/3 d/4 b/4'], ['V65', 'b/2 g/3 d/4 f/4'], ['V43', 'd/3 f/3 b/3 g/4'], ['V2', 'f/2 g/3 b/3 d/4']] },
    'realizacion': { t: [0, 'mayor'], ac: [['I', 'c/3 g/3 e/4 c/5'], ['VI', 'a/2 a/3 e/4 c/5'], ['II6', 'f/2 a/3 f/4 d/5'], ['I64', 'g/2 g/3 e/4 c/5'], ['V7', 'g/2 f/3 d/4 b/4'], ['I', 'c/3 e/3 c/4 c/5']] },
    'realizacion-menor': { t: [0, 'menor'], ac: [['I', 'a/2 e/3 c/4 a/4'], ['IV', 'd/3 f/3 d/4 a/4'], ['V', 'e/3 e/3 b/3 g#/4'], ['I', 'a/2 e/3 c/4 a/4']] }
  };
  function ejemplo(id) {
    var e = EJEMPLOS[id]; if (!e) return null;
    var t = tonalidad(e.t[0], e.t[1]);
    var voces = e.ac.map(function (x) { return x[1].split(' ').map(leerClave); });
    return { t: t, acordes: e.ac.map(function (x) { return x[0]; }), bajo: voces.map(function (v) { return v[0]; }), voces: voces, sinCorrector: !!e.sinCorrector, sueltos: !!e.sueltos };
  }

  var api = {
    LET: LET, ACORDES: ACORDES, NIVELES: NIVELES, SIGUE: SIGUE, TESITURA: TESITURA, EJEMPLOS: EJEMPLOS,
    tonalidad: tonalidad, notaGrado: notaGrado, notasAcorde: notasAcorde, sensible: sensible, calidad: calidad, semi: semi, midi: midi,
    clave: clave, leerClave: leerClave, nombreNota: nombreNota, nombreTon: nombreTon, altArmadura: altArmadura,
    cifrado: cifrado, cifrasES: cifrasES, cifrasBarroco: cifrasBarroco, romEN: romEN, cifTexto: cifTexto, cifHtml: cifHtml, cifVoz: cifVoz, nombreAcorde: nombreAcorde,
    corregir: corregir, disposiciones: disposiciones, resolver: resolver, progresion: progresion, lineaBajo: lineaBajo, generar: generar,
    generarLeer: generarLeer, ejemplo: ejemplo, aumentado: aumentado, esQuinta: esQuinta, esOctava: esOctava
  };
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  raiz.tmEnlace = api;
  if (typeof document === 'undefined') return;

  /* ================= Interfaz ================= */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var AZUL = '#1f4e8c', VERDE = '#1e6b33', ROJO = '#b3261e', NARANJA = '#a8530a', DORADO = '#8b6914';
  var CSS = [
    '.tm-ea,.tm-ea-leer{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:20px;position:relative;box-shadow:0 10px 30px rgba(0,0,0,.05);margin:24px 0;color:#1a1a1a}',
    '.tm-ea::before,.tm-ea-leer::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#2c5f7a;border-radius:12px 12px 0 0}',
    '.tm-ea-preg{font-size:1.05rem;font-weight:700;margin:6px 0 8px}',
    '.tm-ea-etq{font-size:.92rem;font-weight:700;color:#24485c;margin:14px 0 4px}',
    '.tm-ea-fila{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0;align-items:center}',
    '.tm-ea-btn{font:inherit;font-size:.95rem;font-weight:700;min-height:44px;min-width:44px;padding:8px 12px;border:1px solid #d8d0b8;background:#f5f2ea;color:#1a1a1a;border-radius:6px;cursor:pointer}',
    '.tm-ea-btn:hover:not(:disabled){border-color:#2c5f7a}.tm-ea-btn:disabled{cursor:default;opacity:.55}',
    '.tm-ea-btn[aria-pressed="true"]{background:#2c5f7a;border-color:#2c5f7a;color:#fff}',
    '.tm-ea-btn.tm-ea-prim{background:#2c5f7a;border-color:#2c5f7a;color:#fff}.tm-ea-btn.tm-ea-neg{background:#1a1a1a;border-color:#1a1a1a;color:#fff}',
    '.tm-ea-btn.tm-bien{background:#1e6b33;border-color:#1e6b33;color:#fff;opacity:1}.tm-ea-btn.tm-malo{background:#b3261e;border-color:#b3261e;color:#fff;opacity:1}',
    '.tm-ea button:focus-visible,.tm-ea-leer button:focus-visible,.tm-ea-pent:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}',
    '.tm-ea-pent{position:relative;background:#fdfcf9;border:1px solid #e8e0cc;border-radius:8px;height:280px;cursor:crosshair;user-select:none;-webkit-user-select:none;touch-action:none;overflow:hidden}',
    '.tm-ea-pent.tm-ea-hecho{cursor:default;touch-action:auto}',
    '.tm-ea-col{position:absolute;top:6px;bottom:6px;background:rgba(44,95,122,.09);border:1px solid rgba(44,95,122,.35);border-radius:6px;pointer-events:none;display:none}',
    '.tm-ea-high{position:absolute;height:2px;background:rgba(139,105,20,.55);pointer-events:none;display:none}',
    '.tm-ea-cifs{position:absolute;left:0;right:0;pointer-events:none}',
    '.tm-ea-c{position:absolute;transform:translateX(-50%);white-space:nowrap;font-family:Georgia,"Times New Roman",serif;font-size:1.05rem;line-height:1.1;display:inline-flex;align-items:flex-start}',
    '.tm-ea-score{position:relative;display:inline-block;max-width:100%;padding-bottom:3.6em}.tm-ea-score svg{display:block;max-width:100%;height:auto}',
    '.tm-ea-score .tm-ea-cifs{bottom:0;height:3.4em}',
    '.tm-ea-ver{text-align:center;overflow-x:auto}',
    '.tm-ea-ej>.tm-ea-ver{min-height:clamp(150px,36vw,280px)}',
    '.tm-ea-lupa{position:fixed;display:none;pointer-events:none;z-index:9999;background:#fdfcf9;border:2px solid #333;border-radius:12px;padding:4px 8px;box-shadow:0 8px 28px rgba(0,0,0,.35);transform:translate(-50%,calc(-100% - 18px))}',
    '.tm-ea-lupa::after{content:"";position:absolute;bottom:-13px;left:50%;transform:translateX(-50%);border:11px solid transparent;border-top-color:#333;border-bottom:none}',
    '.tm-ea-lupa svg{display:block}',
    '.tm-ea-cuenta{font-size:.95rem;color:#444;margin:8px 0 0}',
    '.tm-ea-res{margin:12px 0 0}.tm-ea-ok{color:#1e6b33;font-weight:800}.tm-ea-err{color:#b3261e;font-weight:800}.tm-ea-av{color:#a8530a;font-weight:800}',
    '.tm-ea-res ul,.tm-ea-ejcorr ul{margin:6px 0 0 1.2em;padding:0}.tm-ea-res li,.tm-ea-ejcorr li{margin:3px 0}',
    '.tm-ea-ley{font-size:.9rem;color:#444;margin:6px 0 0}',
    '.tm-ea-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;margin:12px 0 0}',
    '.tm-ea-bajo{display:flex;justify-content:center;min-height:8rem}.tm-ea-bw{position:relative;display:inline-block;padding-bottom:1.6rem;max-width:100%}.tm-ea-bc{position:absolute;transform:translateX(-50%);white-space:nowrap;font-family:Georgia,"Times New Roman",serif;font-size:1.3rem;line-height:1.1;display:inline-flex;align-items:flex-start}.tm-ea-bc .tm-cr-fig{margin-left:0;font-size:1.25rem}',
    'figure.tm-ea-ej{margin:22px 0;text-align:center}figure.tm-ea-ej figcaption{font-size:.95rem;color:#444;margin-top:6px}',
    '.tm-ea-ejcorr{text-align:left;font-size:.95rem;margin:6px auto 0;max-width:640px}',
    '.tm-ea-play{font:inherit;font-weight:700;border:0;background:#1a1a1a;color:#fff;border-radius:6px;min-height:44px;padding:6px 14px;cursor:pointer;margin-top:6px}',
    '.tm-ea-c .tm-cr-rom{font-size:1.15rem}.tm-ea-c .tm-cr-cuelga,.tm-ea-bc .tm-cr-cuelga{margin-left:.9em}',
    '@media(max-width:520px){.tm-ea,.tm-ea-leer{padding:14px}.tm-ea-c{font-size:.8rem}.tm-ea-c .tm-cr-fig{font-size:.72rem;margin-left:.15em}}'
  ].join('');
  function estilos() {
    if (document.querySelector('style[data-tm-ea]')) return;
    var st = document.createElement('style'); st.setAttribute('data-tm-ea', ''); st.textContent = CSS; document.head.appendChild(st);
  }

  /* sistema de piano: soprano y contralto en clave de sol, tenor y bajo en clave de fa; voces[i] = [B, T, A, S] (nota o null) */
  function filaSistema(t, voces, color) {
    var ev = function (i, k) {
      var n = voces[i][k];
      if (!n) return { espacio: true, d: 'w' };
      var c = color ? color(i, k) : null;
      return { notas: [c ? { key: clave(n), color: c } : clave(n)], d: 'w' };
    };
    return {
      armadura: t.n, llave: true, barraFinal: 'end',
      pentagramas: [
        { clave: 'sol', compases: voces.map(function (v, i) { return [[ev(i, 3)], [ev(i, 2)]]; }) },
        { clave: 'fa', compases: voces.map(function (v, i) { return [[ev(i, 1)], [ev(i, 0)]]; }) }
      ]
    };
  }
  function altSistema(t, acordes, voces, modo) {
    return T('Acordes a cuatro voces en ', 'Four-part chords in ') + nombreTon(t) + T(' (del bajo a la soprano): ', ' (from bass to soprano): ') +
      voces.map(function (v, i) { return cifVoz(cifrado(t, ACORDES[acordes[i]], modo)) + ' (' + v.map(function (n) { return n ? nombreNota(n) : '–'; }).join(', ') + ')'; }).join('; ') + '.';
  }
  /* geometría de un sistema dibujado: líneas de los dos pentagramas y, por compás, sus bordes y la x de sus notas (px relativos a `ref`) */
  function geoSistema(svg, ref) {
    var r0 = ref.getBoundingClientRect();
    var ys = Array.prototype.map.call(svg.querySelectorAll('.staff > path[stroke-width="13"]'), function (p) { var b = p.getBoundingClientRect(); return b.width > 4 * b.height ? Math.round((b.top + b.height / 2 - r0.top) * 10) / 10 : null; }).filter(function (y) { return y !== null; });
    ys = ys.filter(function (y, i) { return ys.indexOf(y) === i; }).sort(function (a, b) { return a - b; });
    var tre = ys.slice(0, 5), baj = ys.slice(-5), sp = (tre[4] - tre[0]) / 4;
    var med = Array.prototype.map.call(svg.querySelectorAll('.measure'), function (m) {
      var st = m.querySelectorAll('.staff'), p = st[0] && st[0].querySelector('path'), b = p ? p.getBoundingClientRect() : { left: 0, right: 0 };
      var xs = Array.prototype.map.call(m.querySelectorAll('.notehead use'), function (u) { var q = u.getBoundingClientRect(); return q.left + q.width / 2 - r0.left; });
      return { izq: b.left - r0.left, der: b.right - r0.left, x: xs.length ? (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2 : (b.left + b.right) / 2 - r0.left };
    });
    return { tre: tre, baj: baj, sp: sp, med: med };
  }
  function eventosAudio(voces, seg) { var ev = []; seg = seg || 1.2; voces.forEach(function (v, i) { v.forEach(function (n) { if (n) ev.push({ midi: midi(n), when: i * seg, dur: seg * 0.95 }); }); }); return ev; }
  function parar() { if (window.tmPiano && window.tmPiano.stopAll) window.tmPiano.stopAll(); }
  function oir(voces) { if (!window.tmPiano || !window.tmPiano.playEvents) return; parar(); window.tmPiano.playEvents(eventosAudio(voces)); }
  /* colores de las notas según el corrector: rojo los errores, naranja los avisos */
  function coloresDe(issues) {
    var m = {};
    issues.forEach(function (e) {
      var c = e.nivel === 'error' ? ROJO : NARANJA;
      [e.i].concat(e.j != null ? [e.j] : []).forEach(function (i) { e.voces.forEach(function (k) { var id = i + ':' + k; if (m[id] !== ROJO) m[id] = c; }); });
    });
    return m;
  }
  function listaIssues(issues) {
    var er = issues.filter(function (e) { return e.nivel === 'error'; }), av = issues.filter(function (e) { return e.nivel === 'aviso'; });
    var h = '';
    if (er.length) h += '<p class="tm-ea-err">' + esc(er.length === 1 ? T('Hay un error:', 'There is one error:') : T('Hay ' + er.length + ' errores:', 'There are ' + er.length + ' errors:')) + '</p><ul>' + er.map(function (e) { return '<li>' + esc(e.texto) + '</li>'; }).join('') + '</ul>';
    if (av.length) h += '<p class="tm-ea-av">' + esc(av.length === 1 ? T('Un aviso (no es un error, pero conviene evitarlo):', 'One warning (not an error, but best avoided):') : T(av.length + ' avisos (no son errores, pero conviene evitarlos):', av.length + ' warnings (not errors, but best avoided):')) + '</p><ul>' + av.map(function (e) { return '<li>' + esc(e.texto) + '</li>'; }).join('') + '</ul>';
    return h;
  }
  /* dibuja un sistema fijo con el cifrado debajo; devuelve una promesa */
  var cuenta = 0;
  function pintarFijo(cont, t, acordes, voces, modo, color) {
    var tmp = document.createElement('div');
    return window.tmNotacion.dibujar(tmp, filaSistema(t, voces, color), { escala: 1, separacion: 0.5, noLineal: 0.6, margenIzq: 45, id: 'tmea' + (++cuenta), alt: altSistema(t, acordes, voces, modo) }).then(function (r) {
      cont.innerHTML = '<div class="tm-ea-score">' + r.svg + '<div class="tm-ea-cifs" aria-hidden="true"></div></div>';
      var sc = cont.firstChild; if (acordes.length >= 5 && cont.clientWidth < 560) sc.style.minWidth = (acordes.length * 95) + 'px'; var svg = sc.querySelector('svg'), g = geoSistema(svg, sc), w = sc.getBoundingClientRect().width || 1;
      sc.querySelector('.tm-ea-cifs').innerHTML = acordes.map(function (e, i) { var m = g.med[i]; return m ? '<span class="tm-ea-c" style="left:' + (m.x / w * 100).toFixed(2) + '%">' + cifHtml(cifrado(t, ACORDES[e], modo)) + '</span>' : ''; }).join('');
    });
  }

  /* ---------- el ejercicio de escribir las voces ---------- */
  function montarEjercicio(el) {
    var uid = 'tmea' + (++cuenta), modo = el.getAttribute('data-modo') === 'bajo' ? 'bajo' : 'romano';
    var est = { it: null, voces: [], nivel: +(el.getAttribute('data-nivel') || 1), col: 1, voz: 3, herr: null, hecho: false, prev: null, aciertos: 0, hechas: 0, svg: null, g: null, issues: null };
    el.tmEstado = est;
    var NV = [[1, T('Estado fundamental', 'Root position')], [2, T('Con inversiones', 'With inversions')], [3, T('Séptima de dominante', 'Dominant seventh')], [4, T('Todo', 'Everything')]];
    el.innerHTML =
      '<div class="tm-ea-fila" role="group" aria-label="' + esc(T('Nivel', 'Level')) + '">' + NV.map(function (n) { return '<button type="button" class="tm-ea-btn" data-nivel="' + n[0] + '" aria-pressed="' + (n[0] === est.nivel) + '">' + esc(n[1]) + '</button>'; }).join('') + '</div>' +
      '<p class="tm-ea-preg"></p>' +
      '<div class="tm-ea-pent" tabindex="0" role="application" aria-label="' + esc(T('Pentagrama para escribir las voces. Toca un acorde para elegirlo, arrastra hasta la altura y suelta. Con el teclado: flechas izquierda y derecha para elegir el acorde, arriba y abajo para la altura, Intro para poner la nota, Retroceso para borrarla y las letras S, C y T para cambiar de voz.', 'Staff for writing the voices. Tap a chord to choose it, drag to the pitch and release. With the keyboard: left and right arrows to choose the chord, up and down for the pitch, Enter to place the note, Backspace to delete it and the letters S, A and T to change voice.')) + '"><div class="tm-ea-col"></div><div class="tm-ea-dib"></div><div class="tm-ea-cifs" aria-hidden="true"></div><div class="tm-ea-high"></div></div>' +
      '<div class="tm-ea-fila" role="group" aria-label="' + esc(T('Voz que escribes', 'Voice you are writing')) + '">' +
      '<button type="button" class="tm-ea-btn" data-voz="3" aria-pressed="true">' + esc(T('Soprano', 'Soprano')) + '</button>' +
      '<button type="button" class="tm-ea-btn" data-voz="2" aria-pressed="false">' + esc(T('Contralto', 'Alto')) + '</button>' +
      '<button type="button" class="tm-ea-btn" data-voz="1" aria-pressed="false">' + esc(T('Tenor', 'Tenor')) + '</button></div>' +
      '<div class="tm-ea-fila" role="group" aria-label="' + esc(T('Alteración de la nota que vas a poner', 'Accidental for the next note')) + '">' +
      '<button type="button" class="tm-ea-btn" data-h="" aria-pressed="true">' + esc(T('Según la armadura', 'As in the key signature')) + '</button>' +
      '<button type="button" class="tm-ea-btn" data-h="1" aria-pressed="false" aria-label="' + esc(T('Sostenido', 'Sharp')) + '">♯</button>' +
      '<button type="button" class="tm-ea-btn" data-h="-1" aria-pressed="false" aria-label="' + esc(T('Bemol', 'Flat')) + '">♭</button>' +
      '<button type="button" class="tm-ea-btn" data-h="0" aria-pressed="false" aria-label="' + esc(T('Becuadro', 'Natural')) + '">♮</button>' +
      '<button type="button" class="tm-ea-btn" data-a="quitar">× ' + esc(T('Quitar la nota', 'Remove note')) + '</button>' +
      '<button type="button" class="tm-ea-btn" data-a="borrar">' + esc(T('Borrar todo', 'Clear all')) + '</button></div>' +
      '<p class="tm-ea-cuenta tm-ea-n" aria-live="polite"></p>' +
      '<p class="tm-ea-cuenta">' + esc(T('Toca un acorde y arrastra hasta la altura de la nota; al soltar, pasa sola a la voz siguiente (soprano, contralto, tenor). Con el teclado: flechas e Intro.', 'Tap a chord and drag to the pitch; when you release, it moves on to the next voice (soprano, alto, tenor). With the keyboard: arrows and Enter.')) + '</p>' +
      '<div class="tm-ea-fila"><button type="button" class="tm-ea-btn tm-ea-prim" data-a="comprobar">' + esc(T('Comprobar', 'Check')) + '</button>' +
      '<button type="button" class="tm-ea-btn" data-a="corregir" hidden>' + esc(T('Corregir mi ejercicio', 'Fix my answer')) + '</button>' +
      '<button type="button" class="tm-ea-btn tm-ea-neg" data-a="oir-tuyo">▶ ' + esc(T('Escuchar lo tuyo', 'Listen to yours')) + '</button></div>' +
      '<div class="tm-ea-res" aria-live="polite"></div>' +
      '<div class="tm-ea-sol" hidden><p class="tm-ea-etq">' + esc(T('Una solución (hay otras correctas)', 'One possible answer (others are also correct)')) + '</p><div class="tm-ea-ver tm-ea-solv"></div>' +
      '<div class="tm-ea-fila"><button type="button" class="tm-ea-btn tm-ea-neg" data-a="oir-sol">▶ ' + esc(T('Escuchar la solución', 'Listen to the answer')) + '</button></div></div>' +
      '<div class="tm-ea-fila"><button type="button" class="tm-ea-btn" data-a="ver-sol" hidden>' + esc(T('Ver una solución', 'Show an answer')) + '</button>' +
      '<button type="button" class="tm-ea-btn tm-ea-prim" data-a="otra" hidden>' + esc(T('Siguiente', 'Next')) + '</button></div>' +
      '<p class="tm-ea-cuenta tm-ea-score" aria-live="polite"></p>' +
      '<div class="tm-ea-lupa" aria-hidden="true"></div>';
    var q = function (s) { return el.querySelector(s); };
    var preg = q('.tm-ea-preg'), pent = q('.tm-ea-pent'), dib = q('.tm-ea-dib'), cifs = q('.tm-ea-cifs'), high = q('.tm-ea-high'), colBox = q('.tm-ea-col');
    var nTxt = q('.tm-ea-n'), res = q('.tm-ea-res'), solBox = q('.tm-ea-sol'), solv = q('.tm-ea-solv'), sig = q('[data-a="otra"]'), verSol = q('[data-a="ver-sol"]'), score = q('.tm-ea-score'), lupa = q('.tm-ea-lupa'), btnComp = q('[data-a="comprobar"]');
    var TOPE = 46;
    var N = function () { return est.it.acordes.length; };
    var faltan = function () { var f = 0; for (var i = 1; i < N(); i++) for (var k = 1; k < 4; k++) if (!est.voces[i][k]) f++; return f; };

    function enunciado() {
      preg.textContent = (modo === 'bajo'
        ? T('Realiza el bajo cifrado a cuatro voces en ', 'Realize the figured bass in four parts in ')
        : T('Escribe la soprano, la contralto y el tenor sobre el bajo dado, en ', 'Write the soprano, alto and tenor above the given bass, in ')) + nombreTon(est.it.t) + '. ' + T('El primer acorde ya está escrito.', 'The first chord is already written.');
    }
    function color(i, k) {
      if (est.prev && est.prev.col === i && est.prev.voz === k) return DORADO;
      if (k === 0 || i === 0) return null;
      if (est.hecho && est.issues) { var m = coloresDe(est.issues)[i + ':' + k]; if (m) return m; return est.issues.some(function (e) { return e.nivel === 'error'; }) ? AZUL : VERDE; }
      return AZUL;
    }
    function vocesVista() { return est.voces.map(function (v, i) { var w = v.slice(); if (est.prev && est.prev.col === i) w[est.prev.voz] = est.prev.n; return w; }); }
    function pintar() {
      if (!window.tmNotacion.cargado()) return window.tmNotacion.listo().then(pintar);
      var it = est.it;
      var fila = filaSistema(it.t, vocesVista(), color), ancho = pent.clientWidth - 12;
      if (!est.op || est.op.ancho !== ancho || est.op.n !== N()) {   // la separación y la escala que llenan el ancho (se calculan una vez por ejercicio)
        var op = null, escala = ancho < 500 ? 1.05 : 1.3;
        [0.6, 0.45, 0.35, 0.26, 0.18].some(function (sep) { var w = window.tmNotacion.svgSync(fila, { escala: escala, separacion: sep, noLineal: 0.5, margenIzq: 45 }).ancho; op = { sep: sep, escala: w > ancho ? escala * ancho / w : escala }; return w <= ancho; });
        est.op = { ancho: ancho, n: N(), sep: op.sep, escala: op.escala };
      }
      var r = window.tmNotacion.dibujarAlineado(dib, fila, { escala: est.op.escala, separacion: est.op.sep, noLineal: 0.5, margenIzq: 45, top: TOPE, id: uid, alt: altSistema(it.t, it.acordes, est.voces, modo) });
      est.svg = r.elemento; est.g = geoSistema(est.svg, pent);
      var g = est.g;
      pent.style.height = Math.round(g.baj[4] + 2.6 * g.sp + 52) + 'px';
      cifs.style.top = (g.baj[4] + 2.6 * g.sp) + 'px';
      cifs.innerHTML = it.acordes.map(function (e, i) { var m = g.med[i]; return m ? '<span class="tm-ea-c" style="left:' + m.x.toFixed(1) + 'px">' + cifHtml(cifrado(it.t, ACORDES[e], modo)) + '</span>' : ''; }).join('');
      marcarCol();
      var f = faltan();
      nTxt.textContent = est.hecho ? '' : !f ? T('Ya están todas las notas: pulsa Comprobar.', 'All the notes are written: press Check.') : T('Escribiendo: ' + voz(est.voz) + ' del acorde ' + (est.col + 1) + '. Faltan ' + f + (f === 1 ? ' nota.' : ' notas.'), 'Writing: ' + voz(est.voz) + ' of chord ' + (est.col + 1) + '. ' + f + (f === 1 ? ' note' : ' notes') + ' left.');
      btnComp.disabled = est.hecho;
    }
    function marcarCol() {
      var m = est.g && est.g.med[est.col];
      if (!m || est.hecho) { colBox.style.display = 'none'; return; }
      var med = est.g.med, i = est.col, izq = i ? (med[i - 1].x + m.x) / 2 : m.izq, der = i + 1 < med.length ? (m.x + med[i + 1].x) / 2 : m.der;
      colBox.style.display = 'block'; colBox.style.left = izq + 'px'; colBox.style.width = Math.max(20, der - izq) + 'px';
    }
    function colDesdeX(x) {
      var med = est.g.med, mejor = 1, dmin = Infinity;
      for (var i = 1; i < med.length; i++) { var d = Math.abs(med[i].x - x); if (d < dmin) { dmin = d; mejor = i; } }
      return mejor;
    }
    /* y (px dentro del pentagrama) → altura; por encima de la mitad, clave de sol; por debajo, clave de fa */
    function dDesdeY(y) {
      var g = est.g, d = y < (g.tre[4] + g.baj[0]) / 2 ? Math.round(38 - 2 * (y - g.tre[0]) / g.sp) : Math.round(26 - 2 * (y - g.baj[0]) / g.sp);
      return Math.max(14, Math.min(42, d));
    }
    function yDe(y) { var g = est.g, d = dDesdeY(y); return y < (g.tre[4] + g.baj[0]) / 2 ? g.tre[0] + (38 - d) / 2 * g.sp : g.baj[0] + (26 - d) / 2 * g.sp; }
    function nota(d) { return { d: d, a: est.herr === null ? altArmadura(est.it.t.n, mod(d, 7)) : est.herr }; }
    function pintarLupa() {
      var v = vocesVista()[est.col];
      var fila = filaSistema(est.it.t, [v], function (ii, k) { return k === est.voz ? DORADO : null; });
      fila.barraFinal = null;
      window.tmNotacion.dibujar(lupa, fila, { escala: 1.8, separacion: 0.3, id: uid + 'l', alt: '' }).then(function (r) { r.elemento.style.maxWidth = 'none'; r.elemento.style.width = Math.min(r.ancho, 240) + 'px'; });
    }
    function cambiarVoz(k) {
      est.voz = k;
      el.querySelectorAll('[data-voz]').forEach(function (x) { x.setAttribute('aria-pressed', String(+x.getAttribute('data-voz') === k)); });
    }
    function siguienteHueco() {   // la voz siguiente del mismo acorde (S → A → T) y luego el acorde siguiente
      var orden = [3, 2, 1], i = est.col, k = orden.indexOf(est.voz);
      for (var paso = 0; paso < N() * 3; paso++) {
        k++; if (k > 2) { k = 0; i++; if (i >= N()) i = 1; }
        if (!est.voces[i][orden[k]]) { est.col = i; cambiarVoz(orden[k]); return; }
      }
    }
    function poner(n) { if (est.hecho) return; if (res.firstChild && !est.issues) res.innerHTML = ''; est.voces[est.col][est.voz] = n; est.prev = null; siguienteHueco(); pintar(); }
    var arr = null;
    function mover(x, y) {
      if (!arr || est.hecho) return;
      var top = pent.getBoundingClientRect().top, n = nota(dDesdeY(y - top));
      arr.n = n; est.prev = { col: est.col, voz: est.voz, n: n };
      var m = est.g.med[est.col];
      high.style.display = 'block'; high.style.top = (yDe(y - top) - 1) + 'px'; high.style.left = (m.x - 34) + 'px'; high.style.width = '68px';
      lupa.style.display = 'block'; lupa.style.transform = ''; lupa.style.left = x + 'px'; lupa.style.top = y + 'px';
      if (arr.ultima !== n.d + ':' + n.a) { arr.ultima = n.d + ':' + n.a; pintarLupa(); }
      var lr = lupa.getBoundingClientRect();
      if (lr.left < 8) lupa.style.left = (x - lr.left + 8) + 'px'; else if (lr.right > window.innerWidth - 8) lupa.style.left = (x - (lr.right - window.innerWidth + 8)) + 'px';
      if (lr.top < 8) lupa.style.transform = 'translate(-50%,18px)';
    }
    function soltar() {
      if (!arr) return;
      var n = arr.n; arr = null; high.style.display = 'none'; lupa.style.display = 'none';
      if (n) poner(n); else { est.prev = null; pintar(); }
    }
    pent.addEventListener('pointerdown', function (e) {
      if (est.hecho || !est.it || !est.g) return;
      e.preventDefault(); try { pent.setPointerCapture(e.pointerId); } catch (x) { /* nada */ }
      var c = colDesdeX(e.clientX - pent.getBoundingClientRect().left);
      if (c !== est.col) { est.col = c; if (est.voces[c][est.voz]) { var libre = [3, 2, 1].filter(function (k) { return !est.voces[c][k]; })[0]; if (libre) cambiarVoz(libre); } marcarCol(); }
      arr = { n: null }; mover(e.clientX, e.clientY);
    });
    pent.addEventListener('pointermove', function (e) { if (arr) { e.preventDefault(); mover(e.clientX, e.clientY); } });
    pent.addEventListener('pointerup', soltar);
    pent.addEventListener('pointercancel', function () { arr = null; est.prev = null; high.style.display = 'none'; lupa.style.display = 'none'; pintar(); });
    pent.addEventListener('keydown', function (e) {
      if (est.hecho || !est.it) return;
      var k = e.key;
      if (k === 'ArrowLeft' || k === 'ArrowRight') { e.preventDefault(); est.col = Math.max(1, Math.min(N() - 1, est.col + (k === 'ArrowRight' ? 1 : -1))); est.prev = null; pintar(); }
      else if (k === 'ArrowUp' || k === 'ArrowDown') {
        e.preventDefault();
        var base = est.prev ? est.prev.n.d : est.voces[est.col][est.voz] ? est.voces[est.col][est.voz].d : (est.voces[est.col - 1][est.voz] || est.it.sol[0][est.voz]).d;
        est.prev = { col: est.col, voz: est.voz, n: nota(Math.max(14, Math.min(42, base + (k === 'ArrowUp' ? 1 : -1)))) }; pintar();
      } else if (k === 'Enter' && est.prev) { e.preventDefault(); poner(est.prev.n); }
      else if (k === 'Backspace' || k === 'Delete') { e.preventDefault(); est.voces[est.col][est.voz] = null; est.prev = null; pintar(); }
      else if (/^[sScCaAtT]$/.test(k)) { cambiarVoz({ s: 3, c: 2, a: 2, t: 1 }[k.toLowerCase()]); est.prev = null; pintar(); }
    });

    function comprobar() {
      var f = faltan();
      if (f) { res.innerHTML = '<p>' + esc(T('Faltan ' + f + (f === 1 ? ' nota' : ' notas') + ' por escribir.', f === 1 ? '1 note is still missing.' : f + ' notes are still missing.')) + '</p>'; return; }
      est.hecho = true; pent.classList.add('tm-ea-hecho'); est.prev = null;
      est.issues = corregir(est.it, est.voces);
      var errores = est.issues.filter(function (x) { return x.nivel === 'error'; }).length;
      if (!est.contado) { est.contado = true; est.hechas++; if (!errores) est.aciertos++; }
      q('[data-a="corregir"]').hidden = !errores;
      res.innerHTML = (errores ? '' : '<p class="tm-ea-ok">' + esc(T('¡Bien! El enlace no tiene errores.', 'Correct! The voice leading has no errors.')) + '</p>') + listaIssues(est.issues) +
        (est.issues.length ? '<p class="tm-ea-ley">' + T('En la partitura, en <b style="color:' + ROJO + '">rojo</b> las notas de un error y en <b style="color:' + NARANJA + '">naranja</b> las de un aviso.', 'In the score, notes involved in an error are <b style="color:' + ROJO + '">red</b> and those in a warning are <b style="color:' + NARANJA + '">orange</b>.') + '</p>' : '') +
        (modo === 'bajo' ? '<p class="tm-ea-ley">' + esc(T('Los acordes eran: ', 'The chords were: ') + est.it.acordes.map(function (e) { return cifTexto(cifrado(est.it.t, ACORDES[e], 'romano')); }).join(' – ') + '.') + '</p>' : '');
      score.textContent = T('Sin errores a la primera: ' + est.aciertos + ' de ' + est.hechas + '.', 'Error-free on the first try: ' + est.aciertos + ' of ' + est.hechas + '.');
      pintar();
      verSol.hidden = false; sig.hidden = false; sig.focus({ preventScroll: true });
    }
    function mostrarSol() { solBox.hidden = false; verSol.hidden = true; pintarFijo(solv, est.it.t, est.it.acordes, est.it.sol, modo); }
    function nueva() {
      var it = null;
      for (var k = 0; k < 10 && !it; k++) it = generar(est.nivel, null, pent.clientWidth < 520 ? 6 : 7);
      if (!it) return;
      est.it = it; est.hecho = false; est.contado = false; est.issues = null; est.prev = null; est.op = null; est.col = 1; cambiarVoz(3); q('[data-a="corregir"]').hidden = true;
      est.voces = it.acordes.map(function (e, i) { return i === 0 ? it.sol[0].slice() : [it.bajo[i], null, null, null]; });
      res.innerHTML = ''; solBox.hidden = true; sig.hidden = true; verSol.hidden = true; pent.classList.remove('tm-ea-hecho');
      enunciado(); pintar();
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b) || b.disabled) return;
      var a = b.getAttribute('data-a');
      if (b.hasAttribute('data-nivel')) {
        est.nivel = +b.getAttribute('data-nivel');
        el.querySelectorAll('[data-nivel]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        window.tmNotacion.trasPintar(nueva);
      } else if (b.hasAttribute('data-voz')) { cambiarVoz(+b.getAttribute('data-voz')); est.prev = null; if (est.it) window.tmNotacion.trasPintar(pintar); }
      else if (b.hasAttribute('data-h')) {
        var v = b.getAttribute('data-h'); est.herr = v === '' ? null : +v;
        el.querySelectorAll('[data-h]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        if (est.prev && !est.hecho) { est.prev.n = nota(est.prev.n.d); window.tmNotacion.trasPintar(pintar); }
      }
      else if (a === 'quitar') { if (!est.hecho) { est.voces[est.col][est.voz] = null; est.prev = null; window.tmNotacion.trasPintar(pintar); } }
      else if (a === 'borrar') { if (!est.hecho) { for (var i = 1; i < N(); i++) est.voces[i] = [est.it.bajo[i], null, null, null]; est.col = 1; cambiarVoz(3); est.prev = null; window.tmNotacion.trasPintar(pintar); } }
      else if (a === 'comprobar') window.tmNotacion.trasPintar(comprobar);
      else if (a === 'corregir') { est.hecho = false; est.issues = null; b.hidden = true; res.innerHTML = ''; pent.classList.remove('tm-ea-hecho'); window.tmNotacion.trasPintar(pintar); pent.focus({ preventScroll: true }); }
      else if (a === 'oir-tuyo') oir(est.voces);
      else if (a === 'oir-sol') oir(est.it.sol);
      else if (a === 'ver-sol') window.tmNotacion.trasPintar(mostrarSol);
      else if (a === 'otra') window.tmNotacion.trasPintar(nueva);
    });
    var rto = null;
    window.addEventListener('resize', function () { clearTimeout(rto); rto = setTimeout(function () { if (est.it && window.tmNotacion.cargado()) pintar(); }, 200); });
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); window.tmNotacion.listo().then(nueva); } }, { rootMargin: '300px' }) : null;
    if (io) io.observe(el); else window.tmNotacion.listo().then(nueva);
  }

  /* ---------- ¿qué acorde es? ---------- */
  function montarLeer(el) {
    var uid = 'tmeal' + (++cuenta), est = { it: null, hecho: false, aciertos: 0, hechas: 0 };
    el.tmEstado = est;
    el.innerHTML = '<p class="tm-ea-preg"></p><div class="tm-ea-bajo"><div class="tm-ea-bw"><div class="tm-ea-ver tm-ea-bv"></div><div class="tm-ea-bc"></div></div></div>' +
      '<div class="tm-ea-opts"></div><div class="tm-ea-res" aria-live="polite"></div>' +
      '<div class="tm-ea-fila"><button type="button" class="tm-ea-btn tm-ea-neg" data-a="oir" hidden>▶ ' + esc(T('Escuchar el acorde', 'Listen to the chord')) + '</button><button type="button" class="tm-ea-btn tm-ea-prim" data-a="otra" hidden>' + esc(T('Siguiente', 'Next')) + '</button></div><p class="tm-ea-cuenta" aria-live="polite"></p>';
    var q = function (s) { return el.querySelector(s); };
    var preg = q('.tm-ea-preg'), bv = q('.tm-ea-bv'), bc = q('.tm-ea-bc'), opts = q('.tm-ea-opts'), res = q('.tm-ea-res'), sig = q('[data-a="otra"]'), bOir = q('[data-a="oir"]'), score = q('.tm-ea-cuenta');
    function acordeVoces(it) {   // el acorde en posición cerrada sobre el bajo, para oírlo
      var ns = notasAcorde(it.t, it.ac), r = [it.bajo], d = it.bajo.d;
      for (var k = 1; k < ns.length; k++) { var x = ns[(it.ac.inv + k) % ns.length]; d++; while (mod(d, 7) !== x.l) d++; r.push({ d: d, a: x.a }); }
      return r;
    }
    function nueva() {
      var it = generarLeer(); if (!it) return;
      est.it = it; est.hecho = false; res.innerHTML = ''; sig.hidden = true; bOir.hidden = true;
      preg.textContent = T('¿Qué acorde indica este bajo cifrado? Tonalidad: ', 'Which chord does this figured bass stand for? Key: ') + nombreTon(it.t) + '.';
      window.tmNotacion.dibujar(bv, { clave: 'fa', armadura: it.t.n, compases: [[{ key: clave(it.bajo), d: 'w' }]], barraFinal: null, sinBarraFinal: true }, { escala: 1.15, separacion: 0.4, id: uid, alt: T('Bajo: ', 'Bass: ') + nombreNota(it.bajo) + ', ' + cifVoz(it.cif) }).then(function (r) {
        var g = r.geometria(), h = g.cabezas[0], sb = r.elemento.getBoundingClientRect(), bb = bv.getBoundingClientRect();
        if (h) bc.style.left = (sb.left - bb.left + h.x + h.ancho / 2) + 'px';
        var L = g.lineas, sp = L ? (L[4] - L[0]) / 4 : 8, abajo = L ? Math.max(L[4] + 1.6 * sp, h ? h.y + 1.6 * sp : 0) : sb.height; bc.style.top = (sb.top - bb.top + abajo) + 'px'; bc.style.visibility = '';
      });
      bc.style.visibility = 'hidden';
      bc.innerHTML = it.cif.f.length ? cifHtml(it.cif) : '<span style="font-size:.95rem;color:#444">' + esc(T('(sin cifras)', '(no figures)')) + '</span>';
      opts.innerHTML = it.opciones.map(function (o, i) { return '<button type="button" class="tm-ea-btn" data-o="' + i + '">' + esc(nombreAcorde(it.t, o)) + '</button>'; }).join('');
    }
    function explica(it) {
      var ns = notasAcorde(it.t, it.ac), nom = ns.map(function (x) { return (EN ? NOM_EN : NOM_ES)[x.l] + SIG[x.a]; }).join(' – ');
      var cifT = it.cif.f.length ? cifTexto(it.cif) : T('sin cifras', 'no figures');
      var pos = [T('el bajo es la fundamental', 'the bass is the root'), T('el bajo es la tercera del acorde', 'the bass is the third of the chord'), T('el bajo es la quinta del acorde', 'the bass is the fifth of the chord'), T('el bajo es la séptima del acorde', 'the bass is the seventh of the chord')][it.ac.inv];
      return T('Sobre el bajo ' + nombreNota(it.bajo) + ' (' + cifT + ') ' + pos + ': el acorde es ' + nom + ', el ', 'With ' + nombreNota(it.bajo) + ' in the bass (' + cifT + '), ' + pos + ': the chord is ' + nom + ', which is ') + nombreAcorde(it.t, it.ac) + '.';
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b) || b.disabled) return;
      var a = b.getAttribute('data-a');
      if (a === 'otra') { window.tmNotacion.trasPintar(function () { nueva(); var p = opts.querySelector('button'); if (p) p.focus({ preventScroll: true }); }); return; }
      if (a === 'oir') { if (window.tmPiano && window.tmPiano.playEvents) { parar(); window.tmPiano.playEvents(acordeVoces(est.it).map(function (n) { return { midi: midi(n), when: 0, dur: 1.6 }; })); } return; }
      if (!b.hasAttribute('data-o') || est.hecho) return;
      est.hecho = true; est.hechas++;
      var it = est.it, ok = it.opciones[+b.getAttribute('data-o')] === it.ac; if (ok) est.aciertos++;
      opts.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (it.opciones[+x.getAttribute('data-o')] === it.ac) x.classList.add('tm-bien'); });
      if (!ok) b.classList.add('tm-malo');
      res.innerHTML = '<p class="' + (ok ? 'tm-ea-ok' : 'tm-ea-err') + '">' + esc(ok ? T('¡Bien!', 'Correct!') : T('No.', 'Not quite.')) + '</p><p>' + esc(explica(it)) + '</p>';
      score.textContent = T('Aciertos: ' + est.aciertos + ' de ' + est.hechas + '.', 'Score: ' + est.aciertos + ' of ' + est.hechas + '.');
      bOir.hidden = false; sig.hidden = false; sig.focus({ preventScroll: true });
    });
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); window.tmNotacion.listo().then(nueva); } }, { rootMargin: '300px' }) : null;
    if (io) io.observe(el); else window.tmNotacion.listo().then(nueva);
  }

  /* ---------- ejemplos fijos ---------- */
  function montarEjemplo(fig) {
    var e = ejemplo(fig.getAttribute('data-ej')); if (!e) return;
    var modo = fig.getAttribute('data-modo') === 'bajo' ? 'bajo' : 'romano';
    var issues = e.sinCorrector ? [] : corregir(e, e.voces);
    var cols = coloresDe(issues);
    var caja = document.createElement('div'); caja.className = 'tm-ea-ver'; caja.innerHTML = '<span>' + esc(T('Cargando la partitura…', 'Loading the score…')) + '</span>';
    fig.insertBefore(caja, fig.firstChild);
    var abajo = document.createElement('div'); abajo.className = 'tm-ea-ejcorr';
    abajo.innerHTML = (e.sinCorrector ? '' : (issues.length ? listaIssues(issues) : '<p class="tm-ea-ok">' + esc(T('El corrector no encuentra errores.', 'The checker finds no errors.')) + '</p>')) +
      '<button type="button" class="tm-ea-play">▶ ' + esc(T('Escuchar', 'Listen')) + '</button>';
    caja.parentNode.insertBefore(abajo, caja.nextSibling);
    abajo.querySelector('.tm-ea-play').addEventListener('click', function () { oir(e.voces); });
    function dibujar() {
      pintarFijo(caja, e.t, e.acordes, e.voces, modo, function (i, k) { return cols[i + ':' + k] || null; }).catch(function () { caja.textContent = T('No se ha podido dibujar la partitura.', 'The score could not be drawn.'); });
    }
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); dibujar(); } }, { rootMargin: '300px' }); io.observe(fig); } else dibujar();
  }

  function iniciar() {
    estilos();
    Array.prototype.forEach.call(document.querySelectorAll('.tm-ea[data-modo]'), montarEjercicio);
    Array.prototype.forEach.call(document.querySelectorAll('.tm-ea-leer'), montarLeer);
    Array.prototype.forEach.call(document.querySelectorAll('figure.tm-ea-ej[data-ej]'), montarEjemplo);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})(typeof self !== 'undefined' ? self : this);
