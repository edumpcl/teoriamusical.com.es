/* Auditoría de assets/js/enlace-acordes.js (enlace de acordes a cuatro voces y bajo cifrado).
   No se fía del motor: recalcula escalas, acordes, intervalos y cifras con sus propias tablas.
     node tools/verificar-enlace-acordes.js [vueltas]
   Comprueba:
     1. progresiones: cada bajo es la nota que toca (grado e inversión) y la progresión acaba en V(7) – I;
     2. soluciones modelo: notas del acorde bien escritas, completas, sin cruces, distancias ni tesituras fuera, sin quintas ni octavas
        paralelas, sensible resuelta, séptima que baja; y el corrector del motor no les encuentra ningún error;
     3. sabotaje: se estropea una nota de la solución y, cada vez que aquí se ven quintas u octavas paralelas, el motor también las ve;
     4. cifras: las del sitio (español), las americanas y las barrocas (inglés), contra tablas escritas a mano;
     5. «¿qué acorde es?»: cuatro opciones distintas, la buena una vez, y ninguna otra opción da el mismo bajo con las mismas cifras;
     6. ejemplos de las páginas: el corrector da exactamente los fallos que dice el texto. */
'use strict';
const E = require('../assets/js/enlace-acordes.js');
const VUELTAS = +process.argv[2] || 400;
let fallos = 0;
const mal = (m) => { fallos++; if (fallos < 40) console.log('FALLO:', m); };

/* ---------- aritmética propia ---------- */
const LET = 'cdefgab', PCN = [0, 2, 4, 5, 7, 9, 11];
const mod = (a, b) => ((a % b) + b) % b;
const midi = (n) => 12 * (Math.floor(n.d / 7) + 1) + PCN[mod(n.d, 7)] + n.a;
const nom = (n) => LET[mod(n.d, 7)] + ['bb', 'b', '', '#', '##'][n.a + 2] + Math.floor(n.d / 7);
/* tónicas: armadura → letra y alteración (mayor) por el círculo de quintas, a mano */
const MAYORES = { '-4': ['a', -1], '-3': ['e', -1], '-2': ['b', -1], '-1': ['f', 0], 0: ['c', 0], 1: ['g', 0], 2: ['d', 0], 3: ['a', 0], 4: ['e', 0] };
const MENORES = { '-4': ['f', 0], '-3': ['c', 0], '-2': ['g', 0], '-1': ['d', 0], 0: ['a', 0], 1: ['e', 0], 2: ['b', 0], 3: ['f', 1], 4: ['c', 1] };
/* escala de la tonalidad: 7 notas { l, a } (menor armónica) */
function escala(t) {
  const [L, A] = (t.modo === 'mayor' ? MAYORES : MENORES)[t.n];
  const pasos = t.modo === 'mayor' ? [0, 2, 4, 5, 7, 9, 11] : [0, 2, 3, 5, 7, 8, 11];
  const l0 = LET.indexOf(L), pc0 = PCN[l0] + A;
  return pasos.map((p, i) => { const l = (l0 + i) % 7; let a = mod(pc0 + p - PCN[l] + 6, 12) - 6; return { l, a }; });
}
const ETQ = { I: [1, 0, 0], I6: [1, 1, 0], I64: [1, 2, 0], II: [2, 0, 0], II6: [2, 1, 0], IV: [4, 0, 0], IV6: [4, 1, 0], V: [5, 0, 0], V6: [5, 1, 0], V7: [5, 0, 1], V65: [5, 1, 1], V43: [5, 2, 1], V2: [5, 3, 1], VI: [6, 0, 0] };
function acorde(t, etq) {   // notas del acorde: fundamental, tercera, quinta[, séptima]
  const [g, inv, s] = ETQ[etq], esc = escala(t);
  const ns = [0, 2, 4].concat(s ? [6] : []).map((k) => esc[(g - 1 + k) % 7]);
  return { ns, inv, sept: !!s, g };
}
const igualPc = (n, x) => mod(n.d, 7) === x.l && n.a === x.a;
const papel = (ac, n) => ac.ns.findIndex((x) => igualPc(n, x));
const quinta = (x, y) => mod(y.d - x.d, 7) === 4 && mod(midi(y) - midi(x), 12) === 7;
const octava = (x, y) => mod(y.d - x.d, 7) === 0 && mod(midi(y) - midi(x), 12) === 0;
const RANGO = [[16, 28], [21, 32], [25, 35], [28, 39]];

function auditarSolucion(it, sol, donde) {
  const t = it.t, sens = escala(t)[6], ton = escala(t)[0];
  sol.forEach((v, i) => {
    const ac = acorde(t, it.acordes[i]);
    if (!igualPc(v[0], ac.ns[ac.inv])) mal(donde + ' bajo del acorde ' + (i + 1) + ' no es la nota de la inversión');
    if (v[0].d !== it.bajo[i].d || v[0].a !== it.bajo[i].a) mal(donde + ' el bajo de la solución no es el dado');
    v.forEach((n, k) => {
      if (papel(ac, n) < 0) mal(donde + ' ' + nom(n) + ' no es del acorde ' + it.acordes[i]);
      if (n.d < RANGO[k][0] || n.d > RANGO[k][1]) mal(donde + ' tesitura ' + nom(n) + ' voz ' + k);
    });
    for (let k = 0; k < 3; k++) if (midi(v[k]) > midi(v[k + 1])) mal(donde + ' cruce en el acorde ' + (i + 1));
    for (let k = 1; k < 3; k++) if (midi(v[k + 1]) - midi(v[k]) > 12) mal(donde + ' distancia en el acorde ' + (i + 1));
    const roles = v.map((n) => papel(ac, n));
    if (!roles.includes(0) || !roles.includes(1)) mal(donde + ' falta fundamental o tercera en ' + it.acordes[i]);
    if (ac.sept && !roles.includes(3)) mal(donde + ' falta la séptima en ' + it.acordes[i]);
    if (v.filter((n) => igualPc(n, sens)).length > 1) mal(donde + ' sensible duplicada en ' + it.acordes[i]);
    if (!roles.includes(2) && !(ac.sept || (ac.g === 1 && ac.inv === 0))) mal(donde + ' falta la quinta en ' + it.acordes[i]);
  });
  for (let i = 0; i + 1 < sol.length; i++) {
    const a = sol[i], b = sol[i + 1], c1 = acorde(t, it.acordes[i]), c2 = acorde(t, it.acordes[i + 1]);
    for (let x = 0; x < 4; x++) for (let y = x + 1; y < 4; y++) {
      const mueven = midi(a[x]) !== midi(b[x]) && midi(a[y]) !== midi(b[y]);
      if (mueven && ((quinta(a[x], a[y]) && quinta(b[x], b[y])) || (octava(a[x], a[y]) && octava(b[x], b[y])))) mal(donde + ' paralelas ' + x + '-' + y + ' en ' + (i + 1) + '→' + (i + 2));
    }
    if (igualPc(a[3], sens) && c1.g === 5 && (c2.g === 1 || c2.g === 6) && !(igualPc(b[3], ton) && b[3].d - a[3].d === 1)) mal(donde + ' sensible de la soprano sin resolver');
    if (c1.sept) for (let k = 0; k < 4; k++) if (papel(c1, a[k]) === 3) {
      const m = b[k].d - a[k].d;
      if (m !== -1 && !(m === 1 && c1.inv === 2 && c2.inv === 1)) mal(donde + ' séptima que no baja en ' + (i + 1) + '→' + (i + 2));
    }
  }
}

/* ---------- 1-3. progresiones, soluciones y sabotaje ---------- */
let vistas = 0, sabot = 0, sabotVisto = 0;
for (let v = 0; v < VUELTAS; v++) {
  const nivel = 1 + (v % 4), it = E.generar(nivel, null, v % 3 ? 7 : 6);
  if (!it) { mal('no se genera un ejercicio de nivel ' + nivel); continue; }
  vistas++;
  const ult = it.acordes.slice(-2);
  if (ult[1] !== 'I' || !/^V7?$/.test(ult[0])) mal('no acaba en V(7) – I: ' + it.acordes.join(' '));
  it.acordes.forEach((e) => { if (!E.NIVELES[nivel].includes(e)) mal('acorde fuera del nivel ' + nivel + ': ' + e); });
  if (it.t.modo === 'menor' && it.acordes.includes('II')) mal('II en estado fundamental en menor');
  auditarSolucion(it, it.sol, 'sol(' + it.acordes.join(' ') + ')');
  const errs = E.corregir(it, it.sol, false).filter((e) => e.nivel === 'error');
  if (errs.length) mal('el corrector ve errores en la solución: ' + errs.map((e) => e.texto).join(' / '));
  // sabotaje: una nota de una voz de arriba sube o baja un grado
  for (let s = 0; s < 6; s++) {
    const voces = it.sol.map((x) => x.map((n) => ({ d: n.d, a: n.a })));
    const i = 1 + Math.floor(Math.random() * (voces.length - 1)), k = 1 + Math.floor(Math.random() * 3);
    const ac = acorde(it.t, it.acordes[i]);
    const cand = [-4, -3, -2, 2, 3, 4].map((dd) => voces[i][k].d + dd).map((d) => { const x = ac.ns.find((y) => y.l === mod(d, 7)); return x ? { d, a: x.a } : null; }).filter(Boolean);
    if (!cand.length) continue;
    voces[i][k] = cand[Math.floor(Math.random() * cand.length)];
    sabot++;
    const motor = E.corregir(it, voces, false);
    for (const j of [i - 1, i]) {
      if (j < 0 || j + 1 >= voces.length) continue;
      const a = voces[j], b = voces[j + 1];
      for (let x = 0; x < 4; x++) for (let y = x + 1; y < 4; y++) {
        const mueven = midi(a[x]) !== midi(b[x]) && midi(a[y]) !== midi(b[y]);
        const q = mueven && quinta(a[x], a[y]) && quinta(b[x], b[y]), o = mueven && octava(a[x], a[y]) && octava(b[x], b[y]);
        if (!q && !o) continue;
        sabotVisto++;
        if (!motor.some((e) => e.tipo === (q ? 'quintas' : 'octavas') && e.i === j && e.voces.includes(x) && e.voces.includes(y))) mal('el motor no ve ' + (q ? 'quintas' : 'octavas') + ' paralelas ' + x + '-' + y + ' en ' + (j + 1) + '→' + (j + 2));
      }
      for (let k2 = 0; k2 < 3; k2++) if (midi(b[k2]) > midi(b[k2 + 1]) && !motor.some((e) => e.tipo === 'cruce' && e.i === j + 1)) mal('el motor no ve un cruce');
    }
  }
}

/* ---------- 4. cifras ---------- */
const C = E.tonalidad(0, 'mayor'), Am = E.tonalidad(0, 'menor'), Cm = E.tonalidad(-3, 'menor');
const TABLA = {
  // etiqueta: [ES romano, ES bajo, EN romano (Do mayor), EN barroco (la menor), EN barroco (do menor)]
  I: ['I', '', 'I', '', ''], I6: ['I 6', '6', 'I 6', '6', '6'], I64: ['I 6/4', '6/4', 'I 6/4', '6/4', '6/4'],
  II6: ['II 6', '6', 'ii 6', '6', '6'], IV: ['IV', '', 'IV', '', ''], V: ['V +', '+', 'V', '♯', '♮'], V6: ['V 6', '6', 'V 6', '6', '6'],
  V7: ['V 7/+', '7/+', 'V 7', '7/♯', '7/♮'], V65: ['V 6/5̸', '6/5̸', 'V 6/5', '6/5', '6/5'], V43: ['V +6', '+6', 'V 4/3', '♯6/4/3', '♮6/4/3'],
  V2: ['V +4', '+4', 'V 4/2', '♯4/2', '♮4/2'], VI: ['VI', '', 'vi', '', '']
};
for (const [e, w] of Object.entries(TABLA)) {
  const ac = E.ACORDES[e];
  const got = [E.cifTexto(E.cifrado(C, ac, 'romano', false)), E.cifTexto(E.cifrado(C, ac, 'bajo', false)), E.cifTexto(E.cifrado(C, ac, 'romano', true)), E.cifTexto(E.cifrado(Am, ac, 'bajo', true)), E.cifTexto(E.cifrado(Cm, ac, 'bajo', true))];
  got.forEach((g, i) => { if (g !== w[i]) mal('cifra de ' + e + ' [' + i + ']: «' + g + '», debería ser «' + w[i] + '»'); });
}
if (E.cifTexto(E.cifrado(Am, E.ACORDES.II6, 'romano', true)) !== 'ii° 6') mal('ii°6 en menor (inglés)');
if (E.cifTexto(E.cifrado(Am, E.ACORDES.I, 'romano', true)) !== 'i') mal('i en menor (inglés)');

/* ---------- 5. ¿qué acorde es? ---------- */
for (let v = 0; v < VUELTAS; v++) for (const en of [false, true]) {
  const q = E.generarLeer(en);
  if (!q) { mal('no se genera un «¿qué acorde es?»'); continue; }
  const k = (o) => o.g + ':' + o.inv + ':' + !!o.sept;
  if (new Set(q.opciones.map(k)).size !== 4) mal('opciones repetidas');
  if (q.opciones.filter((o) => k(o) === k(q.ac)).length !== 1) mal('la buena no está una vez');
  const esc = escala(q.t), fundamental = esc[q.ac.g - 1];
  const ns = [0, 2, 4, 6].slice(0, q.ac.sept ? 4 : 3).map((s) => esc[(q.ac.g - 1 + s) % 7]);
  if (!igualPc(q.bajo, ns[q.ac.inv])) mal('el bajo no es el de la inversión: ' + nom(q.bajo));
  if (!fundamental) mal('sin fundamental');
  const cif = E.cifTexto(q.cif);
  q.opciones.forEach((o) => {
    if (k(o) === k(q.ac)) return;
    const b = E.notasAcorde(q.t, o)[o.inv];
    if (igualPc(q.bajo, b) && E.cifTexto(E.cifrado(q.t, o, 'bajo', en)) === cif) mal('otra opción también vale: ' + E.nombreAcorde(q.t, o, false));
  });
}

/* ---------- 6. ejemplos ---------- */
const ESPERADO = {
  'nota-comun': [], 'paralelas-mal': ['quintas', 'octavas', 'mismo-sentido'], 'paralelas-bien': [], 'directas-mal': ['octava-directa', 'mismo-sentido'], 'directas-bien': [],
  'cruce-mal': ['cruce'], 'distancia-mal': ['distancia'], 'sensible-bien': [], 'sensible-mal': ['sensible'], 'septima-mal': ['septima', 'mismo-sentido'],
  cadencial: [], menor: [], realizacion: [], 'realizacion-menor': []
};
for (const id of Object.keys(E.EJEMPLOS)) {
  const e = E.ejemplo(id);
  e.voces.forEach((v, i) => { const ac = acorde(e.t, e.acordes[i]); v.forEach((n) => { if (papel(ac, n) < 0) mal('ejemplo ' + id + ': ' + nom(n) + ' no es de ' + e.acordes[i]); }); if (!igualPc(v[0], ac.ns[ac.inv])) mal('ejemplo ' + id + ': bajo de ' + e.acordes[i]); });
  if (e.sinCorrector) continue;
  const tipos = E.corregir(e, e.voces, false).map((x) => x.tipo).sort().join(',');
  if (!(id in ESPERADO)) { mal('ejemplo sin resultado esperado: ' + id); continue; }
  if (tipos !== ESPERADO[id].slice().sort().join(',')) mal('ejemplo ' + id + ': el corrector da «' + tipos + '», se esperaba «' + ESPERADO[id].join(',') + '»');
}

console.log('Ejercicios: ' + vistas + ' · sabotajes: ' + sabot + ' (con paralelas: ' + sabotVisto + ') · «¿qué acorde es?»: ' + VUELTAS * 2);
if (fallos) { console.log(fallos + ' fallos'); process.exit(1); }
console.log('OK: enlace de acordes sin fallos');
