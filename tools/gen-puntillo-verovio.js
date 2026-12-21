'use strict';
/**
 * Imágenes de la calculadora del puntillo (/diccionario-musical/puntillo/ y /en/music-dictionary/dotted-notes/):
 *   figura-<fig>-doble-puntillo.svg      la figura con doble puntillo (redonda … semicorchea)
 *   ligadura-<fig>-puntillo.svg          su equivalencia con ligadura: figura + la siguiente (redonda … fusa)
 *   ligadura-<fig>-doble-puntillo.svg    figura + la siguiente + la otra (redonda … semicorchea)
 * Todas sobre Sol4 en clave de sol, como las figuras que ya hay en assets/img/notacion/figuras/ (las de un puntillo ya existen).
 * La semifusa con puntillo y la fusa y la semifusa con doble puntillo no tienen equivalencia aquí: harían falta garrapateas.
 *
 *   node tools/gen-puntillo-verovio.js              # genera, verifica y escribe
 *   node tools/gen-puntillo-verovio.js --sabotaje   # comprueba que la verificación sabe fallar
 *
 * VERIFICACIÓN (releyendo el MEI y el SVG que devuelve Verovio):
 *  - duraciones y puntillos del MEI en el orden previsto, todas en Sol4;
 *  - la suma de las figuras ligadas es exactamente el valor de la figura con puntillo (aritmética de la teoría:
 *    figura × 1,5 o × 1,75);
 *  - una ligadura por cada par de notas seguidas (tie i / m / t) y ninguna en la figura sola;
 *  - número de puntillos dibujados, de cabezas, todas en la 2.ª línea del pentagrama (Sol4);
 *  - el alt nombra las figuras en el orden dibujado.
 */
const fs = require('fs');
const path = require('path');
const G = require('./gen-escalas-verovio.js');
const M = require('../assets/js/tm-mei.js');
const { RAIZ, OPCIONES, hash, preparar } = G;

const FIG = [   // [código tm-mei, nombre, valor en negras, dur MEI]
  ['w', 'redonda', 4, '1'], ['h', 'blanca', 2, '2'], ['q', 'negra', 1, '4'], ['8', 'corchea', 0.5, '8'],
  ['16', 'semicorchea', 0.25, '16'], ['32', 'fusa', 0.125, '32'], ['64', 'semifusa', 0.0625, '64'],
];
const CON_BANDERA = new Set(['8', '16', '32', '64']);
const SALIDA = 'assets/img/notacion/figuras';

/** Lista de imágenes: { archivo, alt, evs: [{d, puntillo?}], valor (en negras) } */
function trabajos() {
  const t = [];
  FIG.forEach(([d, nom, v], i) => {
    if (i <= 4) t.push({ archivo: `figura-${nom}-doble-puntillo.svg`, alt: `${cap(nom)} con doble puntillo`, evs: [{ d, puntillo: 2 }], valor: v * 1.75, nombres: [nom] });
    if (i <= 5) t.push({ archivo: `ligadura-${nom}-puntillo.svg`, alt: `${cap(nom)} ligada a ${FIG[i + 1][1]}: suena igual que ${art(nom)} ${nom} con puntillo`, evs: [{ d }, { d: FIG[i + 1][0] }], valor: v * 1.5, nombres: [nom, FIG[i + 1][1]] });
    if (i <= 4) t.push({ archivo: `ligadura-${nom}-doble-puntillo.svg`, alt: `${cap(nom)} ligada a ${FIG[i + 1][1]} y ${FIG[i + 2][1]}: suena igual que ${art(nom)} ${nom} con doble puntillo`, evs: [{ d }, { d: FIG[i + 1][0] }, { d: FIG[i + 2][0] }], valor: v * 1.75, nombres: [nom, FIG[i + 1][1], FIG[i + 2][1]] });
  });
  return t;
}
function cap(s) { return s[0].toUpperCase() + s.slice(1); }
function art() { return 'una'; }   // todas las figuras son femeninas

function fila(evs) {
  const n = evs.length;
  const ev = evs.map((e, j) => {
    const x = { key: 'g/4', d: e.d };
    if (e.puntillo) x.puntillo = e.puntillo;
    if (n > 1) x.union = j === 0 ? 'i' : j === n - 1 ? 't' : 'm';
    if (CON_BANDERA.has(e.d) && evs.filter((o) => CON_BANDERA.has(o.d)).length > 1) x.barra = 1;   // las de bandera seguidas, con barra
    return x;
  });
  return { clave: 'sol', compases: [ev] };
}

function verificar(tr, mei, svg) {
  const err = [];
  const notas = [...mei.matchAll(/<note [^>]*pname="(\w)" oct="(\d)"[^>]*dur="(\d+)"(?: dots="(\d)")?[^>]*?(?: tie="(\w)")?[^>]*>/g)]
    .map((m) => ({ alt: m[1] + m[2], dur: m[3], dots: Number(m[4] || 0), tie: m[5] || null }));
  const quiere = tr.evs.map((e) => FIG.find((f) => f[0] === e.d)[3] + '.' + (e.puntillo || 0));
  const leidas = notas.map((n) => n.dur + '.' + n.dots);
  if (leidas.join(' ') !== quiere.join(' ')) err.push(`el MEI escribe ${leidas.join(' ')} y tenía que ser ${quiere.join(' ')}`);
  if (notas.some((n) => n.alt !== 'g4')) err.push('alguna nota no es Sol4');
  // aritmética: la suma de lo escrito tiene que valer lo que vale la figura con puntillo
  const suma = notas.reduce((a, n) => a + (4 / Number(n.dur)) * (2 - Math.pow(2, -n.dots)), 0);
  if (Math.abs(suma - tr.valor) > 1e-9) err.push(`lo dibujado vale ${suma} negras y la figura con puntillo vale ${tr.valor}`);
  const ties = notas.map((n) => n.tie).join(',');
  const quiereTies = tr.evs.length === 1 ? '' : tr.evs.map((_, j) => (j === 0 ? 'i' : j === tr.evs.length - 1 ? 't' : 'm')).join(',');
  if (tr.evs.length === 1 ? notas.some((n) => n.tie) : ties !== quiereTies) err.push(`ligaduras en el MEI: «${ties}», tenían que ser «${quiereTies}»`);
  const tiesSvg = (svg.match(/class="tie"/g) || []).length;
  if (tiesSvg !== tr.evs.length - 1) err.push(`${tiesSvg} ligaduras dibujadas y tenían que ser ${tr.evs.length - 1}`);
  const puntos = (svg.match(/class="dots"/g) || []).length ? (svg.match(/<ellipse /g) || []).length : 0;
  const quierePuntos = tr.evs.reduce((a, e) => a + (e.puntillo || 0), 0);
  if (puntos !== quierePuntos) err.push(`${puntos} puntillos dibujados y tenían que ser ${quierePuntos}`);
  const lineas = [...new Set([...svg.matchAll(/<path d="M\d+ (\d+) L\d+ \d+" stroke-width="13"/g)].map((m) => Number(m[1])))].sort((a, b) => a - b);
  const cabezas = [...svg.matchAll(/<g class="notehead"[^>]*>\s*<use [^>]*transform="translate\(([\d.]+), ([\d.]+)\)/g)].map((m) => Number(m[2]));
  if (cabezas.length !== tr.evs.length) err.push(`${cabezas.length} cabezas y tenían que ser ${tr.evs.length}`);
  if (lineas.length === 5) cabezas.forEach((y, i) => { if (y !== lineas[3]) err.push(`la cabeza ${i + 1} no está en la 2.ª línea (Sol4)`); });
  else err.push(`${lineas.length} líneas de pentagrama`);
  const nombresAlt = [...tr.alt.toLowerCase().matchAll(/\b(redonda|blanca|negra|corchea|semicorchea|fusa|semifusa)\b/g)].map((m) => m[1]);
  const quiereAlt = tr.evs.length === 1 ? tr.nombres : [...tr.nombres, tr.nombres[0]];
  if (nombresAlt.join(' ') !== quiereAlt.join(' ')) err.push(`el alt nombra «${nombresAlt.join(' ')}» y tenía que ser «${quiereAlt.join(' ')}»`);
  return err;
}

(async () => {
  const createVerovioModule = (await import('verovio/wasm')).default;
  const { VerovioToolkit } = await import('verovio/esm');
  const tk = new VerovioToolkit(await createVerovioModule());
  const dibuja = (tr, evs) => {
    const mei = M.aMEI(fila(evs || tr.evs));
    tk.setOptions(Object.assign({}, OPCIONES, { xmlIdSeed: hash('puntillo-' + tr.archivo), spacingLinear: 0.3 }));
    if (!tk.loadData(mei)) throw new Error('Verovio no lee el MEI');
    return { mei, svg: tk.renderToSVG(1) };
  };
  const T = trabajos();

  if (process.argv.includes('--sabotaje')) {
    const lig = T.find((t) => t.archivo === 'ligadura-negra-puntillo.svg');
    const dob = T.find((t) => t.archivo === 'figura-negra-doble-puntillo.svg');
    const pruebas = [
      ['ligadura con la figura equivocada (negra + semicorchea)', () => { const r = dibuja(lig, [{ d: 'q' }, { d: '16' }]); return verificar(lig, r.mei, r.svg); }],
      ['doble puntillo dibujado con uno', () => { const r = dibuja(dob, [{ d: 'q', puntillo: 1 }]); return verificar(dob, r.mei, r.svg); }],
      ['sin ligadura', () => { const r = dibuja(lig); return verificar(lig, r.mei.replace(/ tie="\w"/g, ''), r.svg.replace(/class="tie"/g, 'class="x"')); }],
      ['el alt nombra otra figura', () => { const r = dibuja(lig); return verificar(Object.assign({}, lig, { alt: lig.alt.replace('corchea', 'semicorchea') }), r.mei, r.svg); }],
    ];
    let mal = 0;
    for (const [n, f] of pruebas) { const e = f(); console.log(`  ${e.length ? '✓ detectado' : '✗ NO SE DETECTA'}: ${n}${e.length ? ' → ' + e[0] : ''}`); if (!e.length) mal++; }
    console.log(mal ? `\n${mal} sabotaje(s) sin detectar` : '\nLa verificación detecta todos los sabotajes');
    process.exit(mal ? 1 : 0);
  }

  let fallos = 0;
  for (const tr of T) {
    const r = dibuja(tr);
    const e = verificar(tr, r.mei, r.svg);
    if (e.length) { fallos++; console.log(`  ✗ ${tr.archivo}: ${e.join('; ')}`); continue; }
    const listo = preparar(r.svg, tr.alt);
    fs.writeFileSync(path.join(RAIZ, SALIDA, tr.archivo), listo.svg);
    console.log(`  ✓ ${tr.archivo}  ${listo.w}×${listo.h}px`);
  }
  console.log(fallos ? `\n${fallos} imagen(es) con fallos` : `\n${T.length} imágenes verificadas`);
  process.exit(fallos ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
