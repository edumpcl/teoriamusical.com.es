/* Verificador de los ejercicios de transporte (assets/js/ejercicio-transporte.js).
   Genera miles de preguntas y las comprueba con cuentas propias: tablas de armaduras escritas a mano, alturas desde el nombre de la
   nota ('f#/4') y no desde el motor, intervalos por letra y semitonos, registro, ritmo y opciones.
   Uso: node tools/verificar-transporte.js   (sale con código 1 si algo falla) */
'use strict';
const E = require('../assets/js/ejercicio-transporte.js');
let fallos = 0;
const mal = (m) => { if (fallos < 30) console.log('FALLO', m); fallos++; };

const LET = 'cdefgab', SEM = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, ALT = { '': 0, '#': 1, b: -1, '##': 2, bb: -2 };
function lee(clave) {   // 'f#/4' -> { letra, paso, midi, alt }
  const m = /^([a-g])(##|bb|#|b)?\/(\d)$/.exec(clave); if (!m) throw new Error('clave rara ' + clave);
  const oct = +m[3], alt = ALT[m[2] || ''];
  return { letra: m[1], alt, paso: oct * 7 + LET.indexOf(m[1]), midi: 12 * (oct + 1) + SEM[m[1]] + alt };
}
const nota = (n) => lee(E.clave(n));
// armaduras, a mano
const MAY = { c: 0, g: 1, d: 2, a: 3, e: 4, b: 5, 'f#': 6, 'c#': 7, f: -1, bb: -2, eb: -3, ab: -4, db: -5, gb: -6, cb: -7 };
const MEN = { a: 0, e: 1, b: 2, 'f#': 3, 'c#': 4, 'g#': 5, 'd#': 6, 'a#': 7, d: -1, g: -2, c: -3, f: -4, bb: -5, eb: -6, ab: -7 };
const nomTon = (t) => LET[t.l] + { '-1': 'b', 0: '', 1: '#', '-2': 'bb', 2: '##' }[t.a];
function armadura(t) { const tab = t.modo === 'mayor' ? MAY : MEN; return nomTon(t) in tab ? tab[nomTon(t)] : null; }
function compruebaTon(t, que) { const n = armadura(t); if (n === null || n !== t.n) mal(que + ': tonalidad ' + nomTon(t) + ' ' + t.modo + ' con armadura ' + t.n + ' (debería ' + n + ')'); }
const tonMidi = (t) => (SEM[LET[t.l]] + t.a + 120) % 12;
// la escala, a mano
const PASOS_ESC = { mayor: [0, 2, 4, 5, 7, 9, 11], menor: [0, 2, 3, 5, 7, 8, 10] };
function enEscala(t, n) {
  const x = nota(n), g = (LET.indexOf(x.letra) - t.l + 7) % 7, esperado = (tonMidi(t) + PASOS_ESC[t.modo][g]) % 12, real = ((x.midi % 12) + 12) % 12;
  return real === esperado || (t.modo === 'menor' && g === 6 && real === (esperado + 1) % 12);
}
function intervaloOk(a, b, pasos, semis, que) {
  const x = nota(a), y = nota(b);
  if (y.paso - x.paso !== pasos || y.midi - x.midi !== semis) mal(que + ': ' + E.clave(a) + ' → ' + E.clave(b) + ' no es ' + pasos + ' pasos / ' + semis + ' semitonos');
}
function tonIntervalo(t, t2, pasos, semis, que) {
  if (t.modo !== t2.modo) mal(que + ': cambia el modo');
  if (((t2.l - t.l - pasos) % 7 + 7) % 7) mal(que + ': la letra de la tónica no cuadra');
  if (((tonMidi(t2) - tonMidi(t) - semis) % 12 + 12) % 12) mal(que + ': los semitonos de la tónica no cuadran');
}
const IV = { '2m': [1, 1], '2M': [1, 2], '3m': [2, 3], '3M': [2, 4], '4J': [3, 5], '5J': [4, 7], '6m': [5, 8], '6M': [5, 9] };
const INS = { clarinete: [-1, -2], trompeta: [-1, -2], fliscorno: [-1, -2], 'clarinete-la': [-2, -3], trompa: [-4, -7], 'corno-ingles': [-4, -7], 'saxo-alto': [-5, -9], requinto: [2, 3] };
const LIMPIO = { 0: [0], 1: [1, 2], 2: [3, 4], 3: [5], 4: [7] };
function melodia(it, que) {
  const ns = it.orig;
  if (ns.length !== it.ritmo.length) mal(que + ': notas y ritmo no cuadran');
  // compases completos
  let acum = 0; it.ritmo.forEach((f) => { acum += f.v; if (acum > +it.num + 1e-9) mal(que + ': una figura cruza la barra'); if (Math.abs(acum - it.num) < 1e-9) acum = 0; });
  if (acum) mal(que + ': el último compás no está completo');
  ns.forEach((n, i) => { if (!enEscala(it.t, n)) mal(que + ': ' + E.clave(n) + ' no es de ' + nomTon(it.t) + ' ' + it.t.modo); if (Math.abs(nota(n).alt) > 1) mal(que + ': doble alteración'); if (i) { const p = Math.abs(nota(n).paso - nota(ns[i - 1]).paso), s = Math.abs(nota(n).midi - nota(ns[i - 1]).midi); if (!LIMPIO[p] || !LIMPIO[p].includes(s)) mal(que + ': salto raro ' + E.clave(ns[i - 1]) + '-' + E.clave(n)); } });
  const ult = nota(ns[ns.length - 1]);
  if ((ult.midi % 12 + 12) % 12 !== tonMidi(it.t) || LET.indexOf(ult.letra) !== it.t.l) mal(que + ': no acaba en la tónica');
}
const rango = (ns, a, b, que) => ns.forEach((n) => { const p = nota(n).paso; if (p < a || p > b) mal(que + ': ' + E.clave(n) + ' fuera de registro'); });
const cuenta = {};
const suma = (k) => { cuenta[k] = (cuenta[k] || 0) + 1; };

for (let i = 0; i < 4000; i++) {
  const it = E.generarTransporte(); if (!it) { mal('transporte sin pregunta'); continue; }
  const que = 'transporte ' + nomTon(it.t) + ' ' + it.iv.id + (it.dir > 0 ? '↑' : '↓');
  compruebaTon(it.t, que); compruebaTon(it.t2, que);
  if (Math.abs(it.t2.n) > 6) mal(que + ': armadura de más de 6');
  const [p, s] = IV[it.iv.id]; tonIntervalo(it.t, it.t2, it.dir * p, it.dir * s, que);
  melodia(it, que);
  it.sol.forEach((n, j) => { intervaloOk(it.orig[j], n, it.dir * p, it.dir * s, que); if (!enEscala(it.t2, n)) mal(que + ': la solución se sale de ' + nomTon(it.t2)); if (Math.abs(nota(n).alt) > 1) mal(que + ': doble alteración en la solución'); });
  rango(it.sol, 27, 40, que); rango(it.orig, 25, 42, que);
  suma('mel:' + it.iv.id);
}
for (let i = 0; i < 4000; i++) {
  const it = E.generarInstrumento(); if (!it) { mal('instrumento sin pregunta'); continue; }
  const que = 'instrumento ' + it.ins.id + ' ' + it.sentido + ' ' + nomTon(it.t);
  const [p0, s0] = INS[it.ins.id], p = it.sentido === 'aEscrito' ? -p0 : p0, s = it.sentido === 'aEscrito' ? -s0 : s0;
  if (it.ins.pasos !== p0 || it.ins.semis !== s0) mal(que + ': la transposición del instrumento no es la de la tabla');
  compruebaTon(it.t, que); compruebaTon(it.t2, que); tonIntervalo(it.t, it.t2, p, s, que);
  melodia(it, que);
  it.sol.forEach((n, j) => intervaloOk(it.orig[j], n, p, s, que));
  rango(it.sol, 27, 40, que); rango(it.orig, 25, 42, que);
  suma('ins:' + it.ins.id + ':' + it.sentido);
}
for (let i = 0; i < 6000; i++) {
  const it = E.generarTonalidad(); if (!it) { mal('tonalidad sin pregunta'); continue; }
  const que = 'tonalidad ' + it.tipo + ' ' + nomTon(it.t);
  compruebaTon(it.t, que); compruebaTon(it.t2, que);
  let p, s;
  if (it.tipo === 'intervalo') { [p, s] = IV[it.iv.id]; p *= it.dir; s *= it.dir; }
  else { const [p0, s0] = INS[it.ins.id]; p = it.tipo === 'aEscrito' ? -p0 : p0; s = it.tipo === 'aEscrito' ? -s0 : s0; }
  tonIntervalo(it.t, it.t2, p, s, que);
  const claves = it.opciones.map((t) => nomTon(t) + t.modo);
  if (it.opciones.length !== 4 || new Set(claves).size !== 4) mal(que + ': opciones repetidas o no son 4');
  if (claves.filter((c) => c === nomTon(it.t2) + it.t2.modo).length !== 1) mal(que + ': la correcta no está una vez');
  it.opciones.forEach((t) => { compruebaTon(t, que + ' (opción)'); if (t.modo !== it.t.modo) mal(que + ': opción de otro modo'); });
  if (it.opciones.filter((t) => tonMidi(t) === tonMidi(it.t2)).length !== 1) mal(que + ': hay una opción enarmónica de la correcta');
  suma('ton:' + it.tipo);
}
console.log('preguntas:', JSON.stringify(cuenta));
if (fallos) { console.log(fallos + ' fallos'); process.exit(1); }
console.log('OK: transporte sin fallos');
