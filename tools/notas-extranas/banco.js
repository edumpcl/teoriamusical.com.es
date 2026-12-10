'use strict';
/**
 * Banco de partituras para los EJERCICIOS de notas extrañas (/ejercicios/notas-extranas/…).
 *
 *   node tools/notas-extranas/banco.js [tipo ...] [--n=30] [--png]
 *        tipos: np fl ap ret ant esc ped todos   (sin tipos: todos)
 *
 * Cómo se hace cada partitura:
 *   1. ARMONIZA una progresión (I–IV–V7–I, I–II6–V–I, i–VI–iv–V–i…) a cuatro voces en una tonalidad al azar, buscando
 *      disposiciones con las reglas de la armonía de conservatorio: tesituras, distancias entre voces, sin cruzamientos,
 *      duplicaciones (nunca la sensible ni la 7.ª), sin quintas ni octavas consecutivas (paralelas o por movimiento
 *      contrario), sin quintas ni octavas directas entre las voces extremas con salto en la soprano, sin saltos aumentados
 *      ni de tritono, la sensible de la soprano sube a la tónica y la 7.ª de dominante baja por grado conjunto.
 *   2. INSERTA notas extrañas del tipo pedido donde la conducción lo permite (nota de paso en un hueco de tercera, floreo
 *      sobre una nota repetida, retardo de una nota que baja por grado al cambiar el acorde, etc.).
 *   3. VERIFICA con el mismo clasificador que los ejemplos de las páginas de teoría (tools/gen-notas-extranas.js): cada
 *      nota tiene que salir del tipo con el que se ha escrito, y no puede haber quintas ni octavas paralelas tampoco con
 *      las notas extrañas. Además, ninguna voz se cruza en ningún momento. Lo que no pasa se descarta.
 *   4. Dibuja con Verovio y comprueba el dibujo nota a nota (verificarSVG).
 *
 * Salida (por tipo):
 *   assets/img/ejercicios/notas-extranas/<tipo>/<nn>.svg  (y /en/ con los grados ingleses)
 *   assets/js/notas-extranas/ejercicios/<tipo>/<nn>.<es|en>.json
 *   assets/js/notas-extranas/ejercicios/indice.json   { tipo: número de partituras }
 * Azar con semilla fija por tipo: el banco sale igual cada vez que se genera.
 */
const fs = require('fs');
const path = require('path');
const G = require('../gen-notas-extranas.js');
const { RAIZ, OPCIONES, hash } = require('../gen-escalas-verovio.js');

const LETRAS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const ACC = { '-2': 'bb', '-1': 'b', 0: '', 1: '#', 2: 'x' };
const NOMBRE_ES = { c: 'Do', d: 'Re', e: 'Mi', f: 'Fa', g: 'Sol', a: 'La', b: 'Si' };
const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

/* ---------- azar con semilla ---------- */
function prng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
let rnd = Math.random;
const elige = (arr) => arr[Math.floor(rnd() * arr.length)];
const baraja = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- tonalidades ---------- */
const TONALIDADES = [
  { t: 'c', alt: 0, modo: 'mayor', sig: '0' }, { t: 'g', alt: 0, modo: 'mayor', sig: '1s' }, { t: 'd', alt: 0, modo: 'mayor', sig: '2s' },
  { t: 'a', alt: 0, modo: 'mayor', sig: '3s' }, { t: 'f', alt: 0, modo: 'mayor', sig: '1f' }, { t: 'b', alt: -1, modo: 'mayor', sig: '2f' },
  { t: 'e', alt: -1, modo: 'mayor', sig: '3f' },
  { t: 'a', alt: 0, modo: 'menor', sig: '0' }, { t: 'e', alt: 0, modo: 'menor', sig: '1s' }, { t: 'b', alt: 0, modo: 'menor', sig: '2s' },
  { t: 'd', alt: 0, modo: 'menor', sig: '1f' }, { t: 'g', alt: 0, modo: 'menor', sig: '2f' }, { t: 'c', alt: 0, modo: 'menor', sig: '3f' },
];
function escala(k) {
  const i0 = LETRAS.indexOf(k.t); const pcT = SEMI[k.t] + k.alt;
  const ints = k.modo === 'mayor' ? [0, 2, 4, 5, 7, 9, 11] : [0, 2, 3, 5, 7, 8, 10];
  return ints.map((iv, j) => { const l = LETRAS[(i0 + j) % 7]; let a = ((pcT + iv) - SEMI[l]) % 12; if (a > 6) a -= 12; if (a < -6) a += 12; return { letra: l, alt: a }; });
}
const nombreTon = (k) => NOMBRE_ES[k.t] + (k.alt === -1 ? '♭' : '') + ' ' + k.modo;
const nombreTonEn = (k) => k.t.toUpperCase() + (k.alt === -1 ? '♭' : '') + ' ' + (k.modo === 'mayor' ? 'major' : 'minor');

/* ---------- acordes ---------- */
// grado: { g: índice 0-6, sept: bool, inv: 0|1 }  escrito «V7», «II6», «IV»…
function parseGrado(s) { const m = /^(VII|VI|V|IV|III|II|I)(7)?(6)?$/.exec(s); return { g: ROMANOS.indexOf(m[1]), sept: !!m[2], inv: m[3] ? 1 : 0, r: m[1] + (m[2] || '') }; }
function tonosAcorde(k, gr) {
  const esc = escala(k);
  const roles = ['R', '3', '5', '7'].slice(0, gr.sept ? 4 : 3);
  return roles.map((rol, j) => {
    const n = Object.assign({}, esc[(gr.g + 2 * j) % 7]);
    if (k.modo === 'menor' && (gr.g === 4 || gr.g === 6) && n.letra === esc[6].letra) n.alt += 1;   // sensible elevada en V y VII
    return Object.assign(n, { rol, pc: ((SEMI[n.letra] + n.alt) % 12 + 12) % 12 });
  });
}
const sensible = (k) => { const e = escala(k)[6]; return ((SEMI[e.letra] + e.alt + (k.modo === 'menor' ? 1 : 0)) % 12 + 12) % 12; };
const tonica = (k) => ((SEMI[k.t] + k.alt) % 12 + 12) % 12;
function calidadEn(tonos) {
  const r = tonos[0].pc; const iv = tonos.slice(0, 3).map((t) => (t.pc - r + 12) % 12).join(',');
  return { '0,4,7': 'M', '0,3,7': 'm', '0,3,6': 'd', '0,4,8': 'A' }[iv] || 'M';
}
function cifra(k, gr) {
  const tonos = tonosAcorde(k, gr); const q = calidadEn(tonos);
  const num = ROMANOS[gr.g];
  const fig = gr.inv ? '6' : (gr.sept ? '7' : '');
  const en = (q === 'M' || q === 'A' ? num : num.toLowerCase()) + (q === 'd' ? '°' : '') + (q === 'A' ? '+' : '') + fig;
  return { es: num + fig, en };
}

/* ---------- notas ---------- */
const midiDe = (letra, alt, oct) => 12 * (oct + 1) + SEMI[letra] + alt;
const nota = (letra, alt, oct) => ({ letra, alt, oct, midi: midiDe(letra, alt, oct), paso: oct * 7 + LETRAS.indexOf(letra) });
const tok = (n) => n.letra + ACC[n.alt] + n.oct;
// todas las alturas de un tono (letra+alteración) dentro de [lo, hi]
function alturas(t, lo, hi) { const r = []; for (let o = 1; o <= 6; o++) { const n = nota(t.letra, t.alt, o); if (n.midi >= lo && n.midi <= hi) r.push(Object.assign(n, { rol: t.rol, pc: t.pc })); } return r; }
const RANGO = { S: [64, 79], A: [57, 74], T: [48, 67], B: [40, 60] };
// intervalo melódico aceptable (sin 2.ª aumentada, sin tritono, sin saltos mayores que el permitido)
function saltoOk(a, b, max) {
  const ds = Math.abs(b.midi - a.midi), dl = Math.abs(b.paso - a.paso);
  if (ds > max) return false;
  if (ds === 6) return false;                       // tritono
  if (dl === 1 && ds === 3) return false;           // 2.ª aumentada
  if (dl === 0 && ds !== 0) return false;           // misma letra con otra alteración (cromatismo entre acordes): no
  // el intervalo tiene que estar bien escrito: nada de 3.ª disminuida, 4.ª disminuida, 6.ª aumentada…
  const BUENOS = [[0], [1, 2], [3, 4], [5], [7], [8, 9], [10, 11]];
  if (!BUENOS[dl % 7].includes(ds - 12 * Math.floor(dl / 7))) return false;
  return true;
}

/* ---------- 1. armonización ---------- */
// disposiciones de un acorde: [S, A, T, B]
function disposiciones(k, gr, opc) {
  const tonos = tonosAcorde(k, gr);
  const T = Object.fromEntries(tonos.map((t) => [t.rol, t]));
  const lt = sensible(k);
  const bajoRol = gr.inv ? '3' : 'R';
  const bajos = opc.bajoFijo ? [opc.bajoFijo] : alturas(T[bajoRol], RANGO.B[0], RANGO.B[1]);
  // juegos de papeles para las tres voces superiores
  let juegos;
  if (opc.sopFija) juegos = gr.sept ? [['3', '7']] : (gr.inv ? [['R', '5']] : [['3', '5'], ['R', '3']]);
  else if (opc.pedalBajo) juegos = gr.sept ? [['R', '3', '7'], ['3', '5', '7']].filter((j) => j.includes('3')) : [['R', '3', '5']];
  else if (gr.sept) juegos = [['3', '5', '7'], ['R', '3', '7']];
  else if (gr.inv) juegos = [['R', 'R', '5'], ['R', '5', '5'], ['R', '3', '5']];
  else juegos = opc.final ? [['R', '3', '5'], ['R', 'R', '3']] : [['R', '3', '5'], ['3', '5', '5']];
  const out = [];
  bajos.forEach((b) => {
    juegos.forEach((j) => {
      const pcsJ = j.map((r) => T[r].pc).concat(opc.pedalBajo && opc.bajoFijo ? [] : [b.pc]);
      // nunca duplicar la sensible ni la 7.ª
      if (pcsJ.filter((p) => p === lt).length > 1) return;
      if (gr.sept && pcsJ.filter((p) => p === T['7'].pc).length > 1) return;
      // en primera inversión de V o VII no se duplica el bajo si es la sensible (ya excluido arriba); en VII6 se duplica el bajo (3.ª)
      if (gr.g === 6 && gr.inv && j.join() !== 'R,3,5') return;
      const perms = [...new Set(permutaciones(j).map((p) => p.join()))].map((s) => s.split(','));
      perms.forEach((pm) => {
        const [rs, ra, rt] = opc.sopFija ? [null].concat(pm) : pm;
        const sops = opc.sopFija ? [opc.sopFija] : alturas(T[rs], RANGO.S[0], RANGO.S[1]);
        sops.forEach((s) => alturas(T[ra], RANGO.A[0], RANGO.A[1]).forEach((a) => alturas(T[rt], RANGO.T[0], RANGO.T[1]).forEach((t) => {
          if (!(s.midi > a.midi && a.midi > t.midi && t.midi > b.midi)) return;
          if (s.midi - a.midi > 12 || a.midi - t.midi > 12 || t.midi - b.midi > 24) return;
          out.push([s, a, t, b]);
        })));
      });
    });
  });
  return out;
}
function permutaciones(a) { if (a.length <= 1) return [a]; return a.flatMap((x, i) => permutaciones(a.slice(0, i).concat(a.slice(i + 1))).map((p) => [x].concat(p))); }
const perfecta = (x, y) => { const d = Math.abs(x.midi - y.midi) % 12; return d === 0 ? 8 : d === 7 ? 5 : 0; };
// enlace entre dos acordes: devuelve null si incumple alguna regla, o su coste
function enlace(k, p, q, grP, grQ, opc) {
  const MAX = [7, 7, 7, 12];
  for (let v = 0; v < 4; v++) {
    if (opc.estaticas && opc.estaticas.includes(v)) continue;
    if (!saltoOk(p[v], q[v], MAX[v])) return null;
    if (v === 3) { const ds = Math.abs(q[3].midi - p[3].midi), dl = Math.abs(q[3].paso - p[3].paso); if (ds > 8 && !(ds === 12 && dl === 7)) return null; }
  }
  // solapamientos: una voz no pasa de donde estaba la vecina
  for (let v = 0; v < 3; v++) if (q[v].midi < p[v + 1].midi || q[v + 1].midi > p[v].midi) return null;
  // quintas y octavas consecutivas (paralelas o contrarias)
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
    if (p[i].midi === q[i].midi && p[j].midi === q[j].midi) continue;
    const a = perfecta(p[i], p[j]), b = perfecta(q[i], q[j]);
    if (a && a === b && (p[i].midi !== q[i].midi || p[j].midi !== q[j].midi)) {
      // las dos voces se mueven (o una se queda y la otra no: entonces no es consecutiva salvo si ambas se mueven)
      if (p[i].midi !== q[i].midi && p[j].midi !== q[j].midi) return null;
    }
  }
  // quintas y octavas directas entre soprano y bajo con salto en la soprano
  const dS = q[0].midi - p[0].midi, dB = q[3].midi - p[3].midi;
  if (!opc.estaticas && Math.sign(dS) === Math.sign(dB) && dS !== 0 && perfecta(q[0], q[3]) && Math.abs(dS) > 2) return null;
  // sensible: en la soprano sube a la tónica si el siguiente acorde la tiene
  const lt = sensible(k), ton = tonica(k);
  const tonosQ = tonosAcorde(k, grQ).map((t) => t.pc);
  for (let v = 0; v < 4; v++) {
    if (opc.estaticas && opc.estaticas.includes(v)) continue;
    if ((grP.g === 4 || grP.g === 6) && p[v].pc === lt && tonosQ.includes(ton)) {
      const sube = q[v].midi - p[v].midi === 1;
      if ((v === 0 || v === 3) && !sube) return null;
      if (v > 0 && v < 3 && !sube && !(q[v].midi < p[v].midi && q[v].midi >= p[v].midi - 4)) return null;
    }
  }
  // la 7.ª del acorde baja por grado conjunto
  if (grP.sept) {
    const sept = tonosAcorde(k, grP)[3].pc;
    for (let v = 0; v < 4; v++) if (p[v].pc === sept && !(opc.estaticas && opc.estaticas.includes(v))) { const d = p[v].midi - q[v].midi; if (d < 1 || d > 2) return null; }
  }
  let coste = 0; for (let v = 0; v < 3; v++) coste += Math.abs(q[v].midi - p[v].midi);
  coste += Math.abs(q[3].midi - p[3].midi) / 2;
  return coste;
}
// busca una armonización completa (búsqueda en profundidad con azar)
function armonizar(k, grados, opc = {}) {
  const grs = grados.map(parseGrado);
  const cands = grs.map((gr, i) => disposiciones(k, gr, Object.assign({}, opc, { final: i === grs.length - 1, bajoFijo: opc.bajoFijoEn ? opc.bajoFijoEn(i) : null, sopFija: opc.sopFijaEn ? opc.sopFijaEn(i) : null })));
  if (cands.some((c) => !c.length)) return null;
  let pasos = 0;
  const camino = [];
  function dfs(i) {
    if (++pasos > 20000) return false;
    if (i === grs.length) return true;
    let lista = cands[i];
    if (i === 0) lista = baraja(lista);
    else {
      const p = camino[i - 1];
      lista = lista.map((q) => ({ q, c: enlace(k, p, q, grs[i - 1], grs[i], opc) })).filter((x) => x.c !== null)
        .map((x) => ({ q: x.q, c: x.c + rnd() * 6 })).sort((a, b) => a.c - b.c).slice(0, 6).map((x) => x.q);
    }
    // el acorde final con la tónica o la 3.ª en la soprano
    for (const q of lista) {
      if (i === grs.length - 1 && !opc.sopFijaEn && ![tonica(k)].concat(tonosAcorde(k, grs[i])[1].pc).includes(q[0].pc)) continue;
      camino[i] = q;
      if (dfs(i + 1)) return true;
    }
    return false;
  }
  return dfs(0) ? { grs, voc: camino.slice() } : null;
}

/* ---------- 2. notas extrañas ---------- */
const PROG_MAYOR = [
  ['I', 'IV', 'V7', 'I'], ['I', 'II6', 'V', 'I'], ['I', 'IV6', 'V', 'I'], ['I', 'VI', 'IV', 'V', 'I'], ['I', 'VI', 'II6', 'V', 'I'],
  ['I', 'V6', 'I', 'IV', 'V7', 'I'], ['I', 'IV', 'I6', 'II6', 'V', 'I'], ['I', 'I6', 'IV', 'V', 'I'], ['I', 'VI', 'IV', 'V7', 'I'],
  ['I', 'IV', 'V', 'VI', 'IV', 'V7', 'I'], ['I', 'II', 'V', 'I'], ['I', 'V', 'VI', 'IV', 'II6', 'V', 'I'],
];
const PROG_MENOR = [
  ['I', 'IV', 'V7', 'I'], ['I', 'II6', 'V', 'I'], ['I', 'IV6', 'V', 'I'], ['I', 'VI', 'IV', 'V', 'I'], ['I', 'VI', 'II6', 'V', 'I'],
  ['I', 'V6', 'I', 'IV', 'V7', 'I'], ['I', 'IV', 'V', 'VI', 'IV', 'V7', 'I'], ['I', 'I6', 'IV', 'V', 'I'],
];
// voces de la armonización → lista de tramos por voz: { notas: [{n, d, marca, liga}] }
function tramos(arm) {
  const nAc = arm.grs.length;
  const dur = (i) => (nAc % 2 === 1 && i === nAc - 1 ? 4 : 2);
  return [0, 1, 2, 3].map((v) => arm.voc.map((ac, i) => ({ n: ac[v], d: dur(i), cab: null, cola: null })));
}
// escala diatónica (con la sensible elevada en menor) para escoger notas vecinas
function vecina(k, n, dir, cromaticaInf) {
  const esc = escala(k);
  const li = (LETRAS.indexOf(n.letra) + (dir > 0 ? 1 : 6)) % 7;
  const letra = LETRAS[li];
  let alt = esc.find((e) => e.letra === letra).alt;
  if (k.modo === 'menor' && letra === esc[6].letra) alt += 1;
  const oct = n.oct + (dir > 0 && letra === 'c' ? 1 : 0) - (dir < 0 && letra === 'b' ? 1 : 0);
  let m = nota(letra, alt, oct);
  if (dir < 0 && cromaticaInf && n.midi - m.midi === 2) m = nota(letra, alt + 1, oct);
  const ds = Math.abs(m.midi - n.midi);
  if (ds < 1 || ds > 2) {
    // ajusta la alteración para que el paso sea de 1 o 2 semitonos
    for (const a of [alt + 1, alt - 1]) { const x = nota(letra, a, oct); const d = Math.abs(x.midi - n.midi); if (d >= 1 && d <= 2 && Math.abs(a) <= 1) return x; }
    return null;
  }
  if (Math.abs(m.alt) > 1) return null;
  return m;
}
// nota de paso entre a y b (tercera): la letra de en medio con la alteración que deja dos pasos de 1-2 semitonos
function deEnMedio(k, a, b) {
  const sube = b.paso > a.paso;
  const c1 = vecina(k, a, sube ? 1 : -1, false);
  if (!c1) return null;
  const ok = (x) => { const d1 = Math.abs(x.midi - a.midi), d2 = Math.abs(b.midi - x.midi); return d1 >= 1 && d1 <= 2 && d2 >= 1 && d2 <= 2 && Math.sign(x.midi - a.midi) === Math.sign(b.midi - x.midi); };
  if (ok(c1)) return c1;
  for (const da of [1, -1]) { const x = nota(c1.letra, c1.alt + da, c1.oct); if (Math.abs(x.alt) <= 1 && ok(x)) return x; }
  return null;
}
const enAcorde = (k, gr, n) => tonosAcorde(k, gr).some((t) => t.pc === ((n.midi % 12) + 12) % 12);
// intenta poner una nota extraña de tipo «tipo» en la voz v, entre el acorde i y el i+1; devuelve true si ha podido
function poner(k, arm, tr, tipo, v, i) {
  const X = tr[v][i], Y = tr[v][i + 1];
  if (!Y) return false;
  const x = X.n, y = Y.n, gX = arm.grs[i], gY = arm.grs[i + 1];
  const otros = (j, fn) => [0, 1, 2, 3].filter((w) => w !== v).some((w) => fn(tr[w][j].n, w));
  switch (tipo) {
    case 'np': {
      if (X.cola || Y.cab) return false;
      const dl = Math.abs(y.paso - x.paso);
      if (dl === 2) { const p = deEnMedio(k, x, y); if (!p || enAcorde(k, gX, p)) return false; X.cola = [{ n: p, d: 1, marca: 'np' }]; return true; }
      if (dl === 3 && v === 0) {
        const sube = y.paso > x.paso; const p1 = vecina(k, x, sube ? 1 : -1, false); if (!p1) return false; const p2 = deEnMedio(k, p1, y);
        if (!p2 || enAcorde(k, gX, p1) && enAcorde(k, gX, p2)) return false;
        if (enAcorde(k, gX, p1) || enAcorde(k, gX, p2)) return false;
        X.cola = [{ n: p1, d: 0.5, marca: 'np' }, { n: p2, d: 0.5, marca: 'np' }]; return true;
      }
      return false;
    }
    case 'fl': {
      if (X.cola || Y.cab || x.midi !== y.midi) return false;
      const dir = rnd() < 0.5 ? 1 : -1;
      const f = vecina(k, x, dir, dir < 0 && rnd() < 0.4);
      if (!f || enAcorde(k, gX, f)) return false;
      X.cola = [{ n: f, d: 1, marca: 'fl' }]; return true;
    }
    case 'esc': {
      if (X.cola || Y.cab || v === 3) return false;
      if (Math.abs(y.paso - x.paso) !== 1) return false;
      const dir = y.midi > x.midi ? -1 : 1;
      const e = vecina(k, x, dir, false);
      if (!e || enAcorde(k, gX, e) || enAcorde(k, gY, e) || !saltoOk(e, y, 5)) return false;
      X.cola = [{ n: e, d: 1, marca: 'esc' }]; return true;
    }
    case 'ant': {
      if (X.cola || Y.cab || x.midi === y.midi || enAcorde(k, gX, y)) return false;
      if (!saltoOk(x, y, 4)) return false;
      X.cola = [{ n: y, d: 1, marca: 'ant' }]; return true;
    }
    case 'ret': {
      if (X.cola || X.cab || Y.cab || v === 3) return false;
      const d = x.midi - y.midi;
      const baja = (d === 1 || d === 2) && y.paso === x.paso - 1;
      const sube = d === -1 && y.paso === x.paso + 1 && x.pc === sensible(k);
      if (!(baja || sube) || enAcorde(k, gY, x)) return false;
      // la nota de resolución no suena a la vez en otra voz superior (en el bajo, solo si es el 9-8)
      if (otros(i + 1, (n, w) => w !== 3 && n.pc === y.pc)) return false;
      if (Y.d < 2) return false;
      X.cola = [{ n: x, d: X.d, liga: true }]; X.todo = true;
      Y.cab = [{ n: x, d: 1, marca: 'ret' }];
      return true;
    }
    case 'ap': {
      if (X.cola || Y.cab || v === 3) return false;
      const dir = rnd() < 0.7 ? 1 : -1;
      const a = vecina(k, y, dir, dir < 0);
      if (!a || enAcorde(k, gY, a) || a.midi === x.midi) return false;
      // se llega por salto o por grado conjunto; si es por grado, en dirección contraria a la resolución
      // (en la misma dirección sería una nota de paso acentuada)
      const dlA = Math.abs(a.paso - x.paso);
      if (dlA === 0 || !saltoOk(x, a, 7)) return false;
      if (dlA === 1 && Math.sign(a.midi - x.midi) === Math.sign(y.midi - a.midi)) return false;
      if (otros(i + 1, (n, w) => w !== 3 && n.pc === y.pc)) return false;
      Y.cab = [{ n: a, d: 1, marca: 'ap' }];
      return true;
    }
    default: return false;
  }
}
// tramos → cadenas de la voz en el formato de ejemplos.js
function cadena(tr) {
  const out = [];
  tr.forEach((X) => {
    let resto = X.d;
    const cab = X.cab || []; const cola = X.cola || [];
    if (X.todo) { cola.forEach((c) => out.push(tok(c.n) + '/' + c.d + (c.liga ? '~' : ''))); return; }
    cab.forEach((c) => { out.push(tok(c.n) + '/' + c.d + ':' + c.marca); resto -= c.d; });
    const colaD = cola.reduce((s, c) => s + c.d, 0);
    resto -= colaD;
    if (resto > 1e-9) out.push(tok(X.n) + '/' + resto);
    cola.forEach((c) => out.push(tok(c.n) + '/' + c.d + (c.marca ? ':' + c.marca : '')));
  });
  return out.join(' ');
}

/* ---------- 3. una partitura ---------- */
const NOMBRES_VOZ = [['soprano', 1, 1], ['contralto', 1, 2], ['tenor', 2, 1], ['bajo', 2, 2]];
function aEjemplo(id, k, arm, tr, pedal) {
  const voces = tr.map((t, v) => ({ nombre: NOMBRES_VOZ[v][0], pent: NOMBRES_VOZ[v][1], capa: NOMBRES_VOZ[v][2], notas: pedal && pedal.v === v ? pedal.cadena : cadena(t), pedal: !!(pedal && pedal.v === v) }));
  let t = 0;
  const acordes = arm.grs.map((gr, i) => { const c = cifra(k, gr); const a = [t, gr.r, null, gr.inv ? c : null]; t += tr[0][i].d; return a; });
  const nCompases = t / 4;
  return {
    id, tonica: k.t + ACC[k.alt], modo: k.modo, sig: k.sig, compas: [4, 4], tempo: 72, voces, acordes,
    titulo: { es: 'Ejercicio', en: 'Exercise' },
    alt: {
      es: `Coral a cuatro voces en ${nombreTon(k)}, ${nCompases} compases. Acordes: ${acordes.map((a, i) => cifra(k, arm.grs[i]).es).join(', ')}.`,
      en: `Four-part chorale in ${nombreTonEn(k)}, ${nCompases} measures. Chords: ${acordes.map((a, i) => cifra(k, arm.grs[i]).en).join(', ')}.`,
    },
  };
}
// ninguna voz se cruza ni coincide con la de al lado en ningún momento
function sinCruces(L) {
  const momentos = [...new Set(L.voces.flatMap((v) => v.notas.map((n) => n.t)))];
  const suena = (v, t) => v.notas.find((n) => n.t <= t + 1e-9 && n.t + n.d > t + 1e-9);
  return momentos.every((t) => { const m = L.voces.map((v) => suena(v, t).midi); return m[0] > m[1] && m[1] > m[2] && m[2] > m[3]; });
}
const CUANTAS = { np: [1, 3], fl: [1, 2], ap: [1, 2], ret: [1, 2], ant: [1, 2], esc: [1, 2] };
const MEZCLA = ['np', 'fl', 'ap', 'ret', 'ant', 'esc'];
function intentar(tipo, id) {
  const k = elige(TONALIDADES);
  if (tipo === 'ped') return intentarPedal(k, id);
  const prog = elige(k.modo === 'mayor' ? PROG_MAYOR : PROG_MENOR);
  const arm = armonizar(k, prog);
  if (!arm) return null;
  const tr = tramos(arm);
  // lista de deseos
  let deseos;
  if (tipo === 'todos') {
    const n = 3 + Math.floor(rnd() * 3);
    deseos = baraja(MEZCLA).slice(0, 3).concat(Array.from({ length: n - 3 }, () => elige(MEZCLA)));
  } else { const [a, b] = CUANTAS[tipo]; deseos = Array(a + Math.floor(rnd() * (b - a + 1))).fill(tipo); }
  const puestos = [];
  for (const t of deseos) {
    const sitios = baraja([].concat(...[0, 1, 2, 3].map((v) => arm.grs.slice(0, -1).map((_, i) => [v, i]))));
    // las de la soprano, primero (se oyen y se ven mejor), salvo en la mezcla
    for (const [v, i] of sitios) { if (poner(k, arm, tr, t, v, i)) { puestos.push(t); break; } }
  }
  if (tipo !== 'todos' && puestos.length < CUANTAS[tipo][0]) return null;
  if (tipo === 'todos' && (new Set(puestos).size < 2 || puestos.length < 3)) return null;
  const ej = aEjemplo(id, k, arm, tr);
  return ej;
}
// nota pedal: en el bajo (tónica o dominante) o en la soprano (pedal invertida)
const PEDALES = [
  { donde: 'B', grado: 0, prog: ['I', 'IV', 'V7', 'I'] }, { donde: 'B', grado: 0, prog: ['I', 'II', 'V7', 'I'] },
  { donde: 'B', grado: 0, prog: ['I', 'IV', 'II', 'V7', 'I'] }, { donde: 'B', grado: 4, prog: ['V', 'I', 'IV', 'V7', 'I'], suelta: true },
  { donde: 'B', grado: 4, prog: ['V', 'I', 'II', 'V7', 'I'], suelta: true },
  { donde: 'S', grado: 4, prog: ['I', 'IV', 'V', 'I'] }, { donde: 'S', grado: 0, prog: ['I', 'V7', 'I'] }, { donde: 'S', grado: 0, prog: ['I', 'IV', 'V7', 'I'] },
];
function intentarPedal(k, id) {
  const P = elige(PEDALES);
  const esc = escala(k); const pt = Object.assign({}, esc[P.grado], { pc: ((SEMI[esc[P.grado].letra] + esc[P.grado].alt) % 12 + 12) % 12 });
  const nAc = P.prog.length; const ultimo = nAc - 1;
  let arm;
  if (P.donde === 'B') {
    const cand = alturas(pt, 41, 52); if (!cand.length) return null;
    const pn = elige(cand);
    arm = armonizar(k, P.prog, { pedalBajo: true, bajoFijoEn: (i) => (P.suelta && i === ultimo ? null : pn), estaticas: [3] });
    if (!arm) return null;
    // el último acorde de la pedal de dominante vuelve al bajo normal: se rehace con su propio bajo
    if (P.suelta) {
      const ok = arm.voc[ultimo][3].pc === tonica(k) && Math.abs(arm.voc[ultimo][3].midi - pn.midi) <= 7;
      if (!ok) return null;
    }
  } else {
    const cand = alturas(pt, 67, 76); if (!cand.length) return null;
    const pn = elige(cand);
    arm = armonizar(k, P.prog, { sopFijaEn: () => pn, estaticas: [0] });
    if (!arm) return null;
  }
  // la pedal tiene que chocar con algún acorde
  const tieneP = (gr) => tonosAcorde(k, gr).some((t) => t.pc === pt.pc);
  if (!tieneP(arm.grs[0]) || arm.grs.slice(0, P.suelta ? -1 : undefined).every(tieneP)) return null;
  const tr = tramos(arm);
  const v = P.donde === 'B' ? 3 : 0;
  const totalPed = tr[v].slice(0, P.suelta ? -1 : undefined).reduce((s, x) => s + x.d, 0);
  let cad = tok(tr[v][0].n) + '/' + totalPed + ':ped';
  if (P.suelta) cad += ' ' + tok(tr[v][ultimo].n) + '/' + tr[v][ultimo].d;
  return aEjemplo(id, k, arm, tr, { v, cadena: cad });
}

/* ---------- casos discutibles: fuera del banco ---------- */
// devuelve el motivo del descarte, o null si la partitura no admite discusión
const RET_OK = ['9-8', '4-3', '7-6', '7-8', '2-3'];
function discutible(ej, L, clas) {
  const k = TONALIDADES.find((x) => x.t + ACC[x.alt] === ej.tonica && x.modo === ej.modo);
  const extrana = (n) => { const c = clas.get(n.id); return c && c.tipo !== 'real' && c.tipo !== 'ped'; };
  // 1. retardos solo con disonancia real (nada de 6-5, que suena a cambio de acorde)
  for (const c of clas.values()) if (c.tipo === 'ret' && !RET_OK.includes(c.cifras)) return 'retardo';
  // notas de la tonalidad (en menor, también 6.º y 7.º elevados)
  const esc = escala(k); const diat = new Set(esc.map((e) => e.letra + e.alt));
  if (k.modo === 'menor') [5, 6].forEach((j) => diat.add(esc[j].letra + (esc[j].alt + 1)));
  const momentos = [...new Set(L.voces.flatMap((v) => v.notas.map((n) => n.t)))].sort((a, b) => a - b);
  const suena = (v, t) => v.notas.find((n) => !n.silencio && n.t <= t + 1e-9 && n.t + n.d > t + 1e-9);
  for (const t of momentos) {
    const ns = L.voces.map((v) => suena(v, t)).filter(Boolean);
    // 2. como mucho dos notas extrañas a la vez: con tres, ya se oye otro acorde
    if (ns.filter(extrana).length >= 3) return 'simultaneas';
    for (let i = 0; i < ns.length; i++) for (let j = i + 1; j < ns.length; j++) {
      const a = ns[i], b = ns[j];
      // 3. choque cromático: la misma nota con dos alteraciones a la vez (Do♯ contra Do)
      if (a.letra === b.letra && a.alt !== b.alt) return 'cromatico';
      // …o una nota cromática que forma semitono (o 7.ª mayor / 8.ª disminuida) con otra voz
      const crom = [a, b].some((n) => extrana(n) && !diat.has(n.letra + n.alt));
      const ds = Math.abs(a.midi - b.midi) % 12;
      if (crom && (ds === 1 || ds === 11)) return 'cromatico';
    }
  }
  // 4. quintas u octavas consecutivas de un acorde al siguiente aunque las separe una nota extraña (p. ej. un retardo)
  const ataques = (L.acordes || []).map((a) => L.voces.map((v) => suena(v, a.t)));
  for (let c = 1; c < ataques.length; c++) {
    const s1 = ataques[c - 1], s2 = ataques[c];
    if (s1.some((x) => !x) || s2.some((x) => !x)) continue;
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
      if (s1[i].midi === s2[i].midi || s1[j].midi === s2[j].midi) continue;
      const i1 = (s1[i].midi - s1[j].midi) % 12, i2 = (s2[i].midi - s2[j].midi) % 12;
      if ((i1 === 7 && i2 === 7) || (i1 === 0 && i2 === 0)) return 'paralelas';
    }
  }
  // 5. la sensible de la soprano en V o VII sube a la tónica: no sale por una nota extraña que no sea la tónica
  const lt = sensible(k);
  const sop = L.voces[0].notas.filter((n) => !n.silencio);
  for (let i = 0; i + 1 < sop.length; i++) {
    const n = sop[i], m = sop[i + 1], c = clas.get(n.id);
    if (c.tipo !== 'real' || n.pc !== lt || !/^(V|VII)/.test(c.ac.r)) continue;
    // se admite la tónica anticipada o de paso y el retardo de la sensible (7-8), que la mantiene y luego sube
    if (extrana(m) && m.midi !== n.midi + 1 && !(clas.get(m.id).tipo === 'ret' && m.midi === n.midi)) return 'sensible';
  }
  return null;
}

/* ---------- principal ---------- */
async function main() {
  const args = process.argv.slice(2);
  const N = Number((args.find((a) => a.startsWith('--n=')) || '--n=30').slice(4));
  const pedidos = args.filter((a) => !a.startsWith('--'));
  const TIPOS_EJ = ['np', 'fl', 'ap', 'ret', 'ant', 'esc', 'ped', 'todos'];
  const tipos = pedidos.length ? pedidos : TIPOS_EJ;
  const createVerovioModule = (await import('verovio/wasm')).default;
  const { VerovioToolkit } = await import('verovio/esm');
  const tk = new VerovioToolkit(await createVerovioModule());
  const dibuja = (ej, mei) => {
    tk.setOptions(Object.assign({}, OPCIONES, { xmlIdSeed: hash('ne-' + ej.id), spacingLinear: 0.3, spacingNonLinear: 0.6, spacingStaff: 16, pageMarginLeft: 60 }));
    if (!tk.loadData(mei)) throw new Error('Verovio no lee el MEI');
    return tk.renderToSVG(1);
  };
  const indiceRuta = path.join(RAIZ, 'assets/js/notas-extranas/ejercicios/indice.json');
  const indice = fs.existsSync(indiceRuta) ? JSON.parse(fs.readFileSync(indiceRuta, 'utf8')) : {};
  for (const tipo of tipos) {
    const n = tipo === 'todos' ? Math.round(N * 5 / 3) : N;
    rnd = prng(hash('banco-' + tipo) >>> 0);
    const vistos = new Set();
    let hechos = 0, intentos = 0; const rechazos = {};
    const dirSvg = { es: path.join(RAIZ, 'assets/img/ejercicios/notas-extranas', tipo), en: path.join(RAIZ, 'assets/img/en/ejercicios/notas-extranas', tipo) };
    const dirJs = path.join(RAIZ, 'assets/js/notas-extranas/ejercicios', tipo);
    [dirSvg.es, dirSvg.en, dirJs].forEach((d) => { fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); });
    while (hechos < n && intentos < n * 400) {
      intentos++;
      const num = String(hechos + 1).padStart(2, '0');
      const id = `ej-${tipo}-${num}`;
      const ej = intentar(tipo, id);
      if (!ej) { rechazos.armonia = (rechazos.armonia || 0) + 1; continue; }
      const firma = ej.tonica + ej.modo + ej.voces.map((v) => v.notas).join('|');
      if (vistos.has(firma)) { rechazos.repetida = (rechazos.repetida || 0) + 1; continue; }
      let r;
      try { r = G.analizar(ej); } catch (e) { rechazos.error = (rechazos.error || 0) + 1; continue; }
      if (r.err.length) { const c = r.err[0].includes('paralelas') ? 'paralelas' : 'clasificador'; rechazos[c] = (rechazos[c] || 0) + 1; continue; }
      if (!sinCruces(r.L)) { rechazos.cruces = (rechazos.cruces || 0) + 1; continue; }
      const dis = discutible(ej, r.L, r.clas);
      if (dis) { rechazos[dis] = (rechazos[dis] || 0) + 1; continue; }
      vistos.add(firma);
      let mal = false;
      for (const lang of ['es', 'en']) {
        const { mei, marcas } = G.aMEI(ej, r.L, lang, r.clas);
        const svg = dibuja(ej, mei);
        const e2 = G.verificarSVG(ej, r.L, svg, marcas);
        if (e2.length) { console.log(`✗ ${id} [${lang}] ${e2[0]}`); mal = true; break; }
        const listo = G.preparar(svg, G.altDe(ej, r.L, r.clas, lang));
        fs.writeFileSync(path.join(dirSvg[lang], num + '.svg'), listo.svg);
        const notas = [];
        r.L.voces.forEach((v) => v.notas.forEach((nn) => { if (nn.silencio) return; const c = r.clas.get(nn.id); const x = G.explicar(r.L, nn, c, lang); notas.push({ id: nn.id, tipo: c.tipo, cab: x.cab, t: x.tipo, txt: x.txt }); }));
        const datos = { notas, con: G.eventosDe(r.L, ej, r.clas, false), sin: G.eventosDe(r.L, ej, r.clas, true), tipos: [...new Set(notas.map((x) => x.tipo).filter((t) => t !== 'real'))] };
        fs.writeFileSync(path.join(dirJs, `${num}.${lang}.json`), JSON.stringify(datos));
      }
      if (mal) continue;
      hechos++;
    }
    indice[tipo] = hechos;
    console.log(`${tipo}: ${hechos} partituras (${intentos} intentos; descartes: ${JSON.stringify(rechazos)})`);
  }
  fs.mkdirSync(path.dirname(indiceRuta), { recursive: true });
  fs.writeFileSync(indiceRuta, JSON.stringify(indice));
}
module.exports = { armonizar, intentar, TONALIDADES };
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
