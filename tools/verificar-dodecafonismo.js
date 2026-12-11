/* Verificador del núcleo de dodecafonismo (assets/js/dodecafonismo.js), del que salen la calculadora y las respuestas del ejercicio.
   Comprueba con un cálculo independiente (intervalos, no fórmulas) las 48 formas y la matriz de las series de ejemplo y de N series al azar.
   Uso: node tools/verificar-dodecafonismo.js [N=3000] */
'use strict';
const D = require('../assets/js/dodecafonismo.js');
const N = +process.argv[2] || 3000;
const m12 = (n) => ((n % 12) + 12) % 12;
const igual = (a, b) => a.join() === b.join();
let fallos = 0;
const mal = (m) => { if (fallos++ < 20) console.log('FALLO', m); };

/* independiente: la forma se construye paso a paso con los intervalos de la serie */
function construir(s, tipo, n) {
  const ivs = s.slice(1).map((x, i) => m12(x - s[i]));
  const inv = tipo === 'I' || tipo === 'RI';
  const r = [m12(s[0] + n)];
  ivs.forEach((iv) => r.push(m12(r[r.length - 1] + (inv ? -iv : iv))));
  return tipo === 'R' || tipo === 'RI' ? r.reverse() : r;
}
function comprobar(s, nombre) {
  if (!D.valida(s)) return mal(nombre + ': serie no válida');
  const M = D.matriz(s);
  for (let i = 0; i < 12; i++) {
    if (M[i][i] !== s[0]) mal(nombre + ': diagonal ' + i);
    if (new Set(M[i]).size !== 12) mal(nombre + ': fila ' + i + ' repite notas');
    if (new Set(M.map((f) => f[i])).size !== 12) mal(nombre + ': columna ' + i + ' repite notas');
  }
  for (const t of ['O', 'R', 'I', 'RI']) for (let n = 0; n < 12; n++) {
    const f = D.forma(s, t, n), ref = construir(s, t, n);
    if (!igual(f, ref)) mal(`${nombre}: ${t}${n} = ${f} y debería ser ${ref}`);
    // en la matriz: O en la fila que empieza en s0+n (R, al revés); I en la columna que empieza en s0+n (RI, de abajo arriba)
    const directa = t === 'R' || t === 'RI' ? f.slice().reverse() : f;
    const enMatriz = t === 'O' || t === 'R' ? M.some((fila) => igual(fila, directa)) : M[0].some((_, j) => igual(M.map((x) => x[j]), directa));
    if (!enMatriz) mal(`${nombre}: ${t}${n} no está en la matriz`);
    if (D.indice(s, (t === 'O' || t === 'I') ? f[0] : f[11]) !== n) mal(`${nombre}: el número de ${t}${n} no se lee bien`);
  }
}
for (const id of Object.keys(D.SERIES)) comprobar(D.SERIES[id].notas.map(D.pcDe), id);
// datos que da la página
const op21 = D.SERIES.op21.notas.map(D.pcDe);
if (!igual(D.forma(op21, 'R', 6), op21)) mal('op. 21: O0 debería ser igual a R6');
if (new Set(D.todas(op21).map((f) => f.pcs.join())).size !== 24) mal('op. 21: deberían salir 24 formas distintas');
for (let k = 0; k < N; k++) {
  const s = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  for (let i = 11; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [s[i], s[j]] = [s[j], s[i]]; }
  comprobar(s, 'azar ' + s.join(','));
}
console.log(fallos ? `${fallos} fallos` : `OK: ${Object.keys(D.SERIES).length} series de ejemplo y ${N} al azar, 48 formas cada una, sin fallos`);
process.exit(fallos ? 1 : 0);
