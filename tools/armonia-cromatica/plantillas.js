'use strict';
/**
 * ARMONÍA CROMÁTICA: plantillas de las progresiones (dominantes secundarias, acordes prestados, sexta napolitana y sextas aumentadas).
 *
 *   node tools/armonia-cromatica/plantillas.js        busca las voces y escribe assets/js/armonia-cromatica-datos.js
 *
 * Aquí solo se dicen los ACORDES (sus notas en Do, el bajo y las notas que tienen que resolver); las cuatro voces (SATB) las busca
 * un armonizador con las reglas de la armonía de conservatorio, de modo que nadie las escribe a mano:
 *   · acorde completo (solo se puede omitir la quinta, y entonces se dobla la fundamental); no se doblan la sensible, la séptima
 *     ni las notas alteradas;
 *   · tesituras S Do4–Sol5, C Sol3–Re5, T Do3–Sol4, B Mi2–Do4; sin cruces ni superposiciones; menos de una octava entre S-C y C-T;
 *   · sin quintas ni octavas (ni unísonos) consecutivas, tampoco por movimiento contrario; sin quintas ni octavas directas entre
 *     las voces extremas si la soprano salta;
 *   · sin saltos aumentados en ninguna voz; saltos de las voces superiores de una quinta como mucho;
 *   · las notas con tendencia resuelven: la sensible (también la de una dominante secundaria) sube un semitono; la séptima baja
 *     por grado; en la sexta aumentada, las dos notas del intervalo se abren por semitono a la octava; la nota rebajada de la
 *     napolitana baja (por grado, o por tercera disminuida a la sensible).
 * Entre todas las soluciones se queda con la de menos movimiento. El resultado lo audita, por su cuenta y en todas las
 * tonalidades, tools/verificar-armonia-cromatica.js.
 */
const fs = require('fs');
const path = require('path');

const LETRAS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const ALT = { '': 0, '#': 1, b: -1, '##': 2, bb: -2 };
const pc = (n) => { const m = /^([a-g])(##|bb|#|b)?$/.exec(n); return ((SEMI[m[1]] + ALT[m[2] || '']) % 12 + 12) % 12; };
const letra = (n) => LETRAS.indexOf(n[0]);
const nota = (n, oct) => ({ n, oct, midi: (oct + 1) * 12 + SEMI[n[0]] + ALT[n.slice(1)], paso: oct * 7 + letra(n) });
const txt = (x) => `${x.n}/${x.oct}`;

/* ---------- acordes (en Do) ---------- */
// t: tendencias { nota: 'sube' | 'baja' | 'bajaN' (napolitana: por grado o 3.ª disminuida) | 'abreArriba' | 'abreAbajo' }
// omite: nota que puede faltar (la quinta); dobla: nota que se prefiere doblar (si no, la fundamental o el bajo)
const A = (notas, bajo, o = {}) => Object.assign({ notas, bajo, t: {}, omite: null, dobla: null }, o);
// Etiquetas. ES: cifrado del sitio (número romano siempre en mayúscula, cifras apiladas; «+» sensible; «~5» = 5 tachado;
// «{3}» = la alteración que lleva la tercera sobre el bajo respecto de la armadura, como en el bajo cifrado). EN: cifrado americano.
const E = (r, f = [], s = '') => ({ r, f, s });
const et = (es, en) => ({ es, en });

const M = {   // Do mayor
  I: A(['c', 'e', 'g'], 'c', { omite: 'g' }),
  I6: A(['c', 'e', 'g'], 'e', { dobla: 'c' }),
  I64: A(['c', 'e', 'g'], 'g', { dobla: 'g' }),
  II: A(['d', 'f', 'a'], 'd', { omite: 'a' }),
  II6: A(['d', 'f', 'a'], 'f', { dobla: 'f' }),
  IV: A(['f', 'a', 'c'], 'f', { omite: 'c' }),
  V: A(['g', 'b', 'd'], 'g', { t: { b: 'sube' }, omite: 'd' }),
  V7: A(['g', 'b', 'd', 'f'], 'g', { t: { b: 'sube', f: 'baja' }, omite: 'd' }),
  VI: A(['a', 'c', 'e'], 'a', { dobla: 'c' }),
  III: A(['e', 'g', 'b'], 'e'),
};
const m = {   // Do menor (armónica: el V y el VII llevan la sensible)
  I: A(['c', 'eb', 'g'], 'c', { omite: 'g' }),
  I64: A(['c', 'eb', 'g'], 'g', { dobla: 'g' }),
  II6: A(['d', 'f', 'ab'], 'f', { dobla: 'f' }),
  III: A(['eb', 'g', 'bb'], 'eb'),
  IV: A(['f', 'ab', 'c'], 'f', { omite: 'c' }),
  IV6: A(['f', 'ab', 'c'], 'ab', { dobla: 'c' }),
  V: A(['g', 'b', 'd'], 'g', { t: { b: 'sube' }, omite: 'd' }),
  VI: A(['ab', 'c', 'eb'], 'ab', { dobla: 'c' }),
  VII7: A(['b', 'd', 'f', 'ab'], 'b', { t: { b: 'sube', ab: 'baja' } }),
};
// cromáticos
const X = {
  V7deV: A(['d', 'f#', 'a', 'c'], 'd', { t: { 'f#': 'sube', c: 'baja' }, omite: 'a' }),
  V65deV: A(['d', 'f#', 'a', 'c'], 'f#', { t: { 'f#': 'sube', c: 'baja' } }),
  V7deIV: A(['c', 'e', 'g', 'bb'], 'c', { t: { e: 'sube', bb: 'baja' }, omite: 'g' }),
  V7deII: A(['a', 'c#', 'e', 'g'], 'a', { t: { 'c#': 'sube', g: 'baja' }, omite: 'e' }),
  V7deVI: A(['e', 'g#', 'b', 'd'], 'e', { t: { 'g#': 'sube', d: 'baja' }, omite: 'b' }),
  VII7deV: A(['f#', 'a', 'c', 'eb'], 'f#', { t: { 'f#': 'sube', eb: 'baja' } }),
  // en menor
  mV7deIV: A(['c', 'e', 'g', 'bb'], 'c', { t: { e: 'sube', bb: 'baja' }, omite: 'g' }),
  mV7deIII: A(['bb', 'd', 'f', 'ab'], 'bb', { t: { d: 'sube', ab: 'baja' }, omite: 'f' }),
  mV7deVI: A(['eb', 'g', 'bb', 'db'], 'eb', { t: { g: 'sube', db: 'baja' }, omite: 'bb' }),
  mV7deV: A(['d', 'f#', 'a', 'c'], 'd', { t: { 'f#': 'sube', c: 'baja' }, omite: 'a' }),
  // prestados del modo menor (en Do mayor) y tercera de picardía (en Do menor)
  iv: A(['f', 'ab', 'c'], 'f', { t: { ab: 'baja' }, omite: 'c' }),
  bVI: A(['ab', 'c', 'eb'], 'ab', { t: { ab: 'baja' }, dobla: 'c' }),
  iio6: A(['d', 'f', 'ab'], 'f', { t: { ab: 'baja' }, dobla: 'f' }),
  viio7: A(['b', 'd', 'f', 'ab'], 'b', { t: { b: 'sube', ab: 'baja' } }),
  bVII: A(['bb', 'd', 'f'], 'bb', { dobla: 'bb' }),
  picardia: A(['c', 'e', 'g'], 'c', { omite: 'g' }),
  // napolitana (en primera inversión: el bajo es el 4.º grado, que se dobla)
  N6: A(['db', 'f', 'ab'], 'f', { t: { db: 'bajaN' }, dobla: 'f' }),
  // sextas aumentadas (en menor; bajo = 6.º grado rebajado, que baja; el 4.º elevado sube)
  It6: A(['ab', 'c', 'f#'], 'ab', { t: { ab: 'abreAbajo', 'f#': 'abreArriba' }, dobla: 'c' }),
  Fr6: A(['ab', 'c', 'd', 'f#'], 'ab', { t: { ab: 'abreAbajo', 'f#': 'abreArriba' } }),
  Al6: A(['ab', 'c', 'eb', 'f#'], 'ab', { t: { ab: 'abreAbajo', 'f#': 'abreArriba' } }),
};

// novena y trecena de dominante (a cuatro voces se omite la quinta; la novena o la trecena, por encima de la sensible o de la
// séptima y a más de una novena de la fundamental: «arriba»)
const N = {
  V9: A(['g', 'b', 'd', 'f', 'a'], 'g', { t: { b: 'sube', f: 'baja', a: 'baja' }, omite: 'd', arriba: { nota: 'a', sobre: 'b' } }),
  V9m: A(['g', 'b', 'd', 'f', 'ab'], 'g', { t: { b: 'sube', f: 'baja', ab: 'baja' }, omite: 'd', arriba: { nota: 'ab', sobre: 'b' } }),
  V9ret: A(['g', 'b', 'd', 'f', 'a'], 'g', { t: { a: 'baja' }, omite: 'd', arriba: { nota: 'a', sobre: 'b' } }),
  V13: A(['g', 'b', 'f', 'e'], 'g', { t: { b: 'sube', f: 'baja', e: 'trecena' }, arriba: { nota: 'e', sobre: 'b' } }),
};

/* etiquetas */
const L = {
  I: et(E('I'), E('I')), Im: et(E('I'), E('i')), I6: et(E('I', ['6']), E('I', ['6'])),
  I64: et(E('I', ['6', '4']), E('I', ['6', '4'])), I64m: et(E('I', ['6', '4']), E('i', ['6', '4'])),
  II: et(E('II'), E('ii')), II6: et(E('II', ['6']), E('ii', ['6'])), II7: et(E('II', ['7']), E('ii', ['7'])),
  IIo6m: et(E('II', ['6']), E('ii°', ['6'])),
  III: et(E('III'), E('iii')), III7: et(E('III', ['7']), E('iii', ['7'])), IIIm: et(E('III'), E('III')),
  IV: et(E('IV'), E('IV')), IVm: et(E('IV'), E('iv')), IV6m: et(E('IV', ['6']), E('iv', ['6'])), IV7: et(E('IV', ['7']), E('IV', ['7'])),
  V: et(E('V', ['+']), E('V')), VI: et(E('VI'), E('vi')), VIm: et(E('VI'), E('VI')), VI7: et(E('VI', ['7']), E('vi', ['7'])),
  VII7m: et(E('VII', ['~7', '~5']), E('vii°', ['7'])), VIIø7: et(E('VII', ['7', '~5']), E('viiø', ['7'])),
  V7deV: et(E('V', ['7', '+'], '/V'), E('V', ['7'], '/V')), V65deV: et(E('V', ['6', '~5'], '/V'), E('V', ['6', '5'], '/V')),
  V7deIV: et(E('V', ['7', '+'], '/IV'), E('V', ['7'], '/IV')), V7deII: et(E('V', ['7', '+'], '/II'), E('V', ['7'], '/ii')),
  V7deVI: et(E('V', ['7', '+'], '/VI'), E('V', ['7'], '/vi')), VII7deV: et(E('VII', ['~7', '~5'], '/V'), E('vii°', ['7'], '/V')),
  mV7deIV: et(E('V', ['7', '+'], '/IV'), E('V', ['7'], '/iv')), mV7deIII: et(E('V', ['7', '+'], '/III'), E('V', ['7'], '/III')),
  mV7deVI: et(E('V', ['7', '+'], '/VI'), E('V', ['7'], '/VI')), mV7deV: et(E('V', ['7', '+'], '/V'), E('V', ['7'], '/V')),
  iv: et(E('IV', ['{3}']), E('iv')), bVI: et(E('♭VI'), E('♭VI')), iio6: et(E('II', ['6', '{3}']), E('ii°', ['6'])),
  viio7: et(E('VII', ['~7', '~5']), E('vii°', ['7'])), bVII: et(E('♭VII'), E('♭VII')), picardia: et(E('I', ['{3}']), E('I')),
  N6: et(E('N', ['6']), E('N', ['6'])),
  It6: et(E('It', ['+6']), E('It', ['+6'])), Fr6: et(E('Fr', ['+6']), E('Fr', ['+6'])), Al6: et(E('Al', ['+6']), E('Ger', ['+6'])),
  IIø43m: et(E('II', ['4', '3']), E('iiø', ['4', '3'])),
  V7: et(E('V', ['7', '+']), E('V', ['7'])),
  V9: et(E('V', ['9', '7', '+']), E('V', ['9'])), V9b: et(E('V', ['♭9', '7', '+']), E('V', ['♭9'])), V13: et(E('V', ['13', '7', '+']), E('V', ['13'])),
};

/* ---------- las plantillas ---------- */
// p: [acorde, etiqueta, gemelo?] ; el acorde cromático lleva { crom: true } ; gemelo = [acorde diatónico, etiqueta] para comparar
const P = (id, tipo, modo, nombre, acordes) => ({ id, tipo, modo, nombre, acordes });
const c = (ac, eti, o = {}) => Object.assign({ ac, eti }, o);
const PLANTILLAS = [
  // ---- dominantes secundarias
  P('V7-V', 'secundarias', 'M', et('Dominante de la dominante (V7/V)', 'Dominant of the dominant (V7/V)'),
    [c(M.I, L.I), c(X.V7deV, L.V7deV, { crom: true, gemelo: [M.II, L.II] }), c(M.V, L.V), c(M.I, L.I)]),
  P('V65-V', 'secundarias', 'M', et('V7/V en primera inversión', 'V6/5 of V (V6/5/V)'),
    [c(M.I, L.I), c(M.IV, L.IV), c(X.V65deV, L.V65deV, { crom: true, gemelo: [M.IV, L.IV] }), c(M.V, L.V), c(M.I, L.I)]),
  P('V7-IV', 'secundarias', 'M', et('Dominante del IV (V7/IV)', 'Dominant of IV (V7/IV)'),
    [c(M.I, L.I), c(X.V7deIV, L.V7deIV, { crom: true, gemelo: [M.I, L.I] }), c(M.IV, L.IV), c(M.V, L.V), c(M.I, L.I)]),
  P('V7-II', 'secundarias', 'M', et('Dominante del II (V7/II)', 'Dominant of ii (V7/ii)'),
    [c(M.I, L.I), c(X.V7deII, L.V7deII, { crom: true, gemelo: [M.VI, L.VI] }), c(M.II, L.II), c(M.V, L.V), c(M.I, L.I)]),
  P('V7-VI', 'secundarias', 'M', et('Dominante del VI (V7/VI)', 'Dominant of vi (V7/vi)'),
    [c(M.I, L.I), c(X.V7deVI, L.V7deVI, { crom: true, gemelo: [M.III, L.III] }), c(M.VI, L.VI), c(M.II6, L.II6), c(M.V, L.V)]),
  P('VII7-V', 'secundarias', 'M', et('Séptima disminuida sobre la sensible del V (VII7/V)', 'Leading-tone seventh of V (vii°7/V)'),
    [c(M.I6, L.I6), c(X.VII7deV, L.VII7deV, { crom: true }), c(M.V, L.V), c(M.I, L.I)]),
  P('m-V7-IV', 'secundarias', 'm', et('Dominante del IV en menor (V7/IV)', 'Dominant of iv in minor (V7/iv)'),
    [c(m.I, L.Im), c(X.mV7deIV, L.mV7deIV, { crom: true, gemelo: [m.I, L.Im] }), c(m.IV, L.IVm), c(m.V, L.V), c(m.I, L.Im)]),
  P('m-V7-III', 'secundarias', 'm', et('Dominante del III en menor (V7/III)', 'Dominant of III in minor (V7/III)'),
    [c(m.I, L.Im), c(X.mV7deIII, L.mV7deIII, { crom: true, sinCrom: true }), c(m.III, L.IIIm), c(m.IV, L.IVm), c(m.V, L.V)]),
  P('m-V7-VI', 'secundarias', 'm', et('Dominante del VI en menor (V7/VI)', 'Dominant of VI in minor (V7/VI)'),
    [c(m.I, L.Im), c(X.mV7deVI, L.mV7deVI, { crom: true }), c(m.VI, L.VIm), c(m.II6, L.IIo6m), c(m.V, L.V)]),
  P('m-V7-V', 'secundarias', 'm', et('Dominante de la dominante en menor (V7/V)', 'Dominant of the dominant in minor (V7/V)'),
    [c(m.I, L.Im), c(X.mV7deV, L.mV7deV, { crom: true }), c(m.V, L.V), c(m.I, L.Im)]),
  // ---- acordes prestados (intercambio modal)
  P('iv', 'prestados', 'M', et('IV menor', 'Minor iv'),
    [c(M.I, L.I), c(M.IV, L.IV), c(X.iv, L.iv, { crom: true, gemelo: [M.IV, L.IV] }), c(M.I, L.I)]),
  P('bVI', 'prestados', 'M', et('VI rebajado (♭VI)', 'Flat VI (♭VI)'),
    [c(M.I, L.I), c(X.bVI, L.bVI, { crom: true, gemelo: [M.VI, L.VI] }), c(M.V, L.V), c(M.I, L.I)]),
  P('iio6', 'prestados', 'M', et('II disminuido en primera inversión', 'ii°6'),
    [c(M.I, L.I), c(X.iio6, L.iio6, { crom: true, gemelo: [M.II6, L.II6] }), c(M.V, L.V), c(M.I, L.I)]),
  P('viio7', 'prestados', 'M', et('Séptima disminuida en mayor', 'Diminished seventh in major'),
    [c(M.I, L.I), c(M.II6, L.II6), c(X.viio7, L.viio7, { crom: true, gemelo: [A(['b', 'd', 'f', 'a'], 'b', { t: { b: 'sube', a: 'baja' } }), L.VIIø7] }), c(M.I, L.I)]),
  P('bVII', 'prestados', 'M', et('VII rebajado (♭VII)', 'Flat VII (♭VII)'),
    [c(M.I, L.I), c(X.bVII, L.bVII, { crom: true }), c(M.IV, L.IV), c(M.I, L.I)]),
  P('picardia', 'prestados', 'm', et('Tercera de picardía', 'Picardy third'),
    [c(m.I, L.Im), c(m.IV, L.IVm), c(m.V, L.V), c(X.picardia, L.picardia, { crom: true, gemelo: [m.I, L.Im] })]),
  // ---- sexta napolitana
  P('N6-m', 'napolitana', 'm', et('Napolitana en menor: N6 – V – I', 'Neapolitan in minor: N6 – V – i'),
    [c(m.I, L.Im), c(X.N6, L.N6, { crom: true, gemelo: [m.II6, L.IIo6m] }), c(m.V, L.V), c(m.I, L.Im)]),
  P('N6-64-m', 'napolitana', 'm', et('Napolitana con la cuarta y sexta cadencial', 'Neapolitan with the cadential six-four'),
    [c(m.I, L.Im), c(X.N6, L.N6, { crom: true, gemelo: [m.II6, L.IIo6m] }), c(m.I64, L.I64m), c(m.V, L.V), c(m.I, L.Im)]),
  P('N6-M', 'napolitana', 'M', et('Napolitana en mayor', 'Neapolitan in major'),
    [c(M.I, L.I), c(X.N6, L.N6, { crom: true, gemelo: [M.II6, L.II6] }), c(M.V, L.V), c(M.I, L.I)]),
  // ---- sextas aumentadas
  P('It6', 'sextas', 'm', et('Sexta aumentada italiana', 'Italian augmented sixth'),
    [c(m.I, L.Im), c(m.IV6, L.IV6m), c(X.It6, L.It6, { crom: true }), c(m.V, L.V), c(m.I, L.Im)]),
  P('Fr6', 'sextas', 'm', et('Sexta aumentada francesa', 'French augmented sixth'),
    [c(m.I, L.Im), c(m.IV6, L.IV6m), c(X.Fr6, L.Fr6, { crom: true }), c(m.V, L.V), c(m.I, L.Im)]),
  P('Al6', 'sextas', 'm', et('Sexta aumentada alemana', 'German augmented sixth'),
    [c(m.I, L.Im), c(m.IV6, L.IV6m), c(X.Al6, L.Al6, { crom: true }), c(m.I64, L.I64m), c(m.V, L.V)]),
  // ---- novena y trecena de dominante (dest: grado de la escala de la nota que se pinta: la novena del V es el 6.º grado, la trecena el 3.º)
  P('V9-M', 'novena', 'M', et('Novena de dominante (novena mayor)', 'Dominant ninth (major ninth)'),
    [c(M.I, L.I), c(M.IV, L.IV), c(N.V9, L.V9, { crom: true, dest: [5], gemelo: [M.V7, L.V7] }), c(M.I, L.I)]),
  P('V9-m', 'novena', 'm', et('Novena de dominante en modo menor (novena menor)', 'Dominant ninth in minor (minor ninth)'),
    [c(m.I, L.Im), c(m.IV, L.IVm), c(N.V9m, L.V9, { crom: true, dest: [5], gemelo: [M.V7, L.V7] }), c(m.I, L.Im)]),
  P('V9b-M', 'novena', 'M', et('Novena menor en modo mayor', 'Minor ninth in a major key'),
    [c(M.I, L.I), c(M.II6, L.II6), c(N.V9m, L.V9b, { crom: true, dest: [5], gemelo: [M.V7, L.V7] }), c(M.I, L.I)]),
  P('V9-V7', 'novena', 'M', et('La novena baja a la fundamental: V9 – V7', 'The ninth falls to the root: V9 – V7'),
    [c(M.I, L.I), c(M.IV, L.IV), c(N.V9ret, L.V9, { crom: true, dest: [5] }), c(M.V7, L.V7), c(M.I, L.I)]),
  P('V13-M', 'extendido', 'M', et('Trecena de dominante', 'Dominant thirteenth'),
    [c(M.I, L.I), c(M.IV, L.IV), c(N.V13, L.V13, { crom: true, dest: [2] }), c(M.I, L.I)]),
];

/* ---------- armonizador ---------- */
const RANGO = [[40, 60], [48, 67], [55, 74], [60, 79]];   // B, T, C, S (midi)
const ESCALA = { M: ['c', 'd', 'e', 'f', 'g', 'a', 'b'], m: ['c', 'd', 'eb', 'f', 'g', 'ab', 'b', 'bb'] };

function octavas(n, [lo, hi]) {
  const r = [];
  for (let o = 1; o <= 6; o++) { const x = nota(n, o); if (x.midi >= lo && x.midi <= hi) r.push(x); }
  return r;
}
// todas las disposiciones válidas de un acorde
function disposiciones(ac, escala) {
  const res = [];
  const prohibidoDoblar = new Set(Object.keys(ac.t).concat(ac.notas.filter((n) => !escala.includes(n))));
  for (const b of octavas(ac.bajo, RANGO[0]))
    for (const nt of ac.notas) for (const t of octavas(nt, RANGO[1]))
      for (const na of ac.notas) for (const a of octavas(na, RANGO[2]))
        for (const ns of ac.notas) for (const s of octavas(ns, RANGO[3])) {
          const v = [b, t, a, s];
          if (!(b.midi < t.midi && t.midi < a.midi && a.midi < s.midi)) continue;
          if (s.midi - a.midi > 12 || a.midi - t.midi > 12) continue;
          const cuenta = {}; v.forEach((x) => { cuenta[x.n] = (cuenta[x.n] || 0) + 1; });
          const faltan = ac.notas.filter((n) => !cuenta[n]);
          if (faltan.length > 1 || (faltan.length === 1 && faltan[0] !== ac.omite)) continue;
          if (Object.keys(cuenta).some((n) => cuenta[n] > 1 && prohibidoDoblar.has(n))) continue;
          let coste = 0;
          if (faltan.length) coste += 3;
          const doblada = Object.keys(cuenta).filter((n) => cuenta[n] > 1);
          const preferida = ac.dobla || ac.notas[0];
          doblada.forEach((n) => { if (n !== preferida && n !== ac.bajo) coste += 4; });
          if (faltan.length && ac.notas.length < 5 && cuenta[ac.notas[0]] < 2) continue;
          if (ac.arriba) {   // la novena (o la trecena) por encima de la sensible (o de la séptima) y a más de una novena del bajo
            const x = v.find((y) => y.n === ac.arriba.nota), y = v.find((z) => z.n === ac.arriba.sobre);
            if (!x || !y || x.midi <= y.midi || x.midi - b.midi < 13) continue;
          }   // si falta la quinta, se dobla la fundamental
          if (Object.keys(cuenta).some((n) => cuenta[n] > 2)) coste += 12;   // nada triplicado salvo que no haya otra
          // registro cómodo: soprano entre Sol4 y Re5, bajo por debajo de Mi3 (penalización suave)
          coste += 0.3 * (Math.max(0, 67 - s.midi) + Math.max(0, s.midi - 74) + Math.max(0, b.midi - 52) + Math.max(0, t.midi - 62));
          res.push({ v, coste });
        }
  return res;
}
const intervaloSpell = (x, y) => ({ pasos: y.paso - x.paso, semis: y.midi - x.midi });
const MAYOR_O_JUSTO = [0, 2, 4, 5, 7, 9, 11];
// salto melódico aumentado (2.ª, 4.ª, 5.ª…); el unísono aumentado (Do–Do♯ en la misma voz) es movimiento cromático y vale
function aumentado(x, y) {
  const { pasos, semis } = intervaloSpell(x, y);
  const p = Math.abs(pasos) % 7, s = Math.abs(semis) - 12 * Math.floor(Math.abs(pasos) / 7);
  return p > 0 && s === MAYOR_O_JUSTO[p] + 1;
}
// tercera disminuida (Re♭ → Si: solo la napolitana)
function terceraDis(x, y) { const { pasos, semis } = intervaloSpell(x, y); return Math.abs(pasos) === 2 && Math.abs(semis) === 2; }
function enlaceOk(p, q, acP) {
  // tendencias del acorde de partida
  for (let i = 0; i < 4; i++) {
    const tend = acP.t[p[i].n]; if (!tend) continue;
    const d = q[i].midi - p[i].midi, pasos = q[i].paso - p[i].paso;
    if (tend === 'sube' && !(d === 1 && pasos === 1)) return false;
    if (tend === 'baja' && !(pasos === -1 && (d === -1 || d === -2))) return false;
    if (tend === 'bajaN' && !((pasos === -1 && (d === -1 || d === -2)) || (pasos === -2 && d === -2))) return false;
    if (tend === 'abreArriba' && !(d === 1 && pasos === 1)) return false;
    if (tend === 'abreAbajo' && !(d === -1 && pasos === -1)) return false;
    if (tend === 'trecena' && !((pasos === -2 && (d === -3 || d === -4)) || d === 0)) return false;   // la trecena baja por tercera (a la tónica) o se mantiene
  }
  for (let i = 0; i < 4; i++) {
    const d = q[i].midi - p[i].midi;
    if (i > 0 && Math.abs(d) > 7) return false;
    if (i === 0 && Math.abs(d) > 12) return false;
    if (aumentado(p[i], q[i])) return false;
    if (terceraDis(p[i], q[i]) && acP.t[p[i].n] !== 'bajaN') return false;
    // superposición
    if (i < 3 && q[i].midi >= p[i + 1].midi) return false;
    if (i > 0 && q[i].midi <= p[i - 1].midi) return false;
  }
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
    const a = (p[j].midi - p[i].midi) % 12, b = (q[j].midi - q[i].midi) % 12;
    const mueve = p[i].midi !== q[i].midi || p[j].midi !== q[j].midi;
    if (mueve && p[i].midi !== q[i].midi && p[j].midi !== q[j].midi && ((a === 7 && b === 7) || (a === 0 && b === 0))) return false;
  }
  // directas entre extremas con salto de la soprano
  const dB = q[0].midi - p[0].midi, dS = q[3].midi - p[3].midi, iv = (q[3].midi - q[0].midi) % 12;
  if (Math.sign(dB) === Math.sign(dS) && dB !== 0 && (iv === 0 || iv === 7) && Math.abs(dS) > 2) return false;
  return true;
}
const movimiento = (p, q) => q.reduce((s, x, i) => s + Math.abs(x.midi - p[i].midi) * (i === 0 ? 0.5 : 1), 0);

/* nombres (sin octava) transportados de Do a la tónica de una tonalidad: mismo intervalo, mismo nombre de grado */
const TONICAS = { M: [['C', 'c'], ['G', 'g'], ['D', 'd'], ['A', 'a'], ['E', 'e'], ['F', 'f'], ['Bb', 'bb'], ['Eb', 'eb'], ['Ab', 'ab']],
  m: [['am', 'a'], ['em', 'e'], ['bm', 'b'], ['f#m', 'f#'], ['c#m', 'c#'], ['dm', 'd'], ['gm', 'g'], ['cm', 'c'], ['fm', 'f']] };
function transNombre(n, tonica) {
  const pasos = letra(tonica), semis = pc(tonica);
  const l = LETRAS[(letra(n) + pasos) % 7];
  let alt = ((SEMI[n[0]] + ALT[n.slice(1)] + semis) - SEMI[l]) % 12;
  if (alt > 6) alt -= 12; if (alt < -6) alt += 12;
  const t = { '-2': 'bb', '-1': 'b', 0: '', 1: '#', 2: '##' }[alt];
  if (t === undefined) throw new Error(`no se puede escribir ${n} en ${tonica}`);
  return l + t;
}
function transAcorde(ac, tonica) {
  const tr = (n) => transNombre(n, tonica), t = {};
  Object.keys(ac.t).forEach((k) => { t[tr(k)] = ac.t[k]; });
  return Object.assign({}, ac, { notas: ac.notas.map(tr), bajo: tr(ac.bajo), t, omite: ac.omite && tr(ac.omite), dobla: ac.dobla && tr(ac.dobla), arriba: ac.arriba && { nota: tr(ac.arriba.nota), sobre: tr(ac.arriba.sobre) } });
}
function armonizar(pl0, tonica = 'c') {
  const escala = ESCALA[pl0.modo].map((n) => transNombre(n, tonica));
  const pl = Object.assign({}, pl0, { acordes: pl0.acordes.map((c) => Object.assign({}, c, { ac: transAcorde(c.ac, tonica), gemelo: c.gemelo && [transAcorde(c.gemelo[0], tonica), c.gemelo[1]] })) });
  const disp = pl.acordes.map((c) => disposiciones(c.ac, escala));
  disp.forEach((d, i) => { if (!d.length) throw new Error(`${pl.id}: el acorde ${i + 1} no tiene disposiciones`); });
  // programación dinámica
  let capa = disp[0].map((d) => ({ d, coste: d.coste, prev: null }));
  const capas = [capa];
  for (let k = 1; k < disp.length; k++) {
    const nueva = [];
    for (const d of disp[k]) {
      let mejor = null;
      for (const e of capa) {
        if (!enlaceOk(e.d.v, d.v, pl.acordes[k - 1].ac)) continue;
        const coste = e.coste + d.coste + movimiento(e.d.v, d.v);
        if (!mejor || coste < mejor.coste) mejor = { d, coste, prev: e };
      }
      if (mejor) nueva.push(mejor);
    }
    if (!nueva.length) throw new Error(`${pl.id}: no hay enlace válido hasta el acorde ${k + 1}`);
    capa = nueva; capas.push(capa);
  }
  let fin = capa.reduce((a, b) => (b.coste < a.coste ? b : a));
  const voces = [];
  for (let e = fin; e; e = e.prev) voces.unshift(e.d.v);
  // gemelos: el acorde diatónico en el sitio del cromático, con los vecinos fijos
  const gemelos = pl.acordes.map((c, k) => {
    if (!c.gemelo) return null;
    const [ac] = c.gemelo;
    let mejor = null;
    for (const d of disposiciones(ac, escala)) {
      if (k > 0 && !enlaceOk(voces[k - 1], d.v, pl.acordes[k - 1].ac)) continue;
      if (k < voces.length - 1 && !enlaceOk(d.v, voces[k + 1], ac)) continue;
      const coste = d.coste + (k > 0 ? movimiento(voces[k - 1], d.v) : 0) + (k < voces.length - 1 ? movimiento(d.v, voces[k + 1]) : 0)
        + movimiento(voces[k], d.v) * 0.3;   // lo más parecido posible al cromático
      if (!mejor || coste < mejor.coste) mejor = { v: d.v, coste };
    }
    if (!mejor) console.warn(`  aviso: ${pl.id} en ${tonica}: sin gemelo diatónico válido`);
    return mejor ? mejor.v : null;
  });
  return { voces, gemelos, coste: fin.coste };
}

if (require.main === module) {
  const salida = [];
  for (const pl of PLANTILLAS) {
    const voces = {}, gemelos = {};
    for (const [tid, tonica] of TONICAS[pl.modo]) {
      const r = armonizar(pl, tonica);
      voces[tid] = r.voces.map((v) => v.map(txt).join(' '));
      const g = {}; r.gemelos.forEach((v, k) => { if (v) g[k] = v.map(txt).join(' '); });
      if (Object.keys(g).length) gemelos[tid] = g;
      if (tid === TONICAS[pl.modo][0][0] || tid === 'cm') console.log(`${pl.id.padEnd(10)} ${tid.padEnd(3)} ${voces[tid].join(' | ')}`);
    }
    salida.push({
      id: pl.id, tipo: pl.tipo, modo: pl.modo, nombre: pl.nombre,
      acordes: pl.acordes.map((c) => {
        const o = { et: c.eti };
        if (c.crom) o.crom = true;
        if (c.sinCrom) o.sinCrom = true;
        if (c.dest) o.dest = c.dest;
        if (Object.keys(c.ac.t).length) o.tend = c.ac.t;
        if (c.gemelo) o.etGemelo = c.gemelo[1];
        return o;
      }),
      voces, gemelos,
    });
  }
  const destino = path.join(__dirname, '../../assets/js/armonia-cromatica-datos.js');
  const plantilla = fs.readFileSync(path.join(__dirname, 'datos-plantilla.js'), 'utf8');
  fs.writeFileSync(destino, plantilla.replace('/*PLANTILLAS*/[]', JSON.stringify(salida).replace(/\},\{"id"/g, '},\n  {"id"')));
  console.log(`\n${salida.length} plantillas → ${path.relative(process.cwd(), destino)} (${fs.statSync(destino).size} bytes)`);
}
module.exports = { PLANTILLAS, armonizar, enlaceOk, aumentado };
