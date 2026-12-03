'use strict';
/**
 * Orden de los sostenidos y bemoles en las otras seis claves del solfeo (la de sol en 2.ª la hace
 * gen-armaduras-verovio.js). Dibuja con Verovio las armaduras de 7 sostenidos y 7 bemoles con el nombre
 * de cada alteracion debajo, y comprueba cada alteracion por una via independiente de Verovio:
 *   - fa en 4.ª, do en 3.ª y do en 4.ª: altura EXACTA contra la tabla de abajo (do en 4.ª: los sostenidos
 *     empiezan abajo, fa♯ en la 2.ª linea, y suben; confirmado con MuseScore el 3-12-2026);
 *   - do en 1.ª, do en 2.ª y fa en 3.ª: la nota de cada alteracion y que quede en el pentagrama
 *     (sus convenciones varian entre editores: confirmar con MuseScore antes de publicar).
 *
 *   node tools/gen-armaduras-claves.js        escribe assets/img/armaduras/claves/*.svg (no toca paginas)
 */
const fs = require('fs');
const path = require('path');
const G = require('./gen-escalas-verovio.js');
const { RAIZ, ESPACIO, OPCIONES, hash, preparar } = G;

const SALIDA = 'assets/img/armaduras/claves';
const PASO_Y = ESPACIO / 2;
const SEPARACION = 720;
const CLAVES = [
  // paso diatonico de la linea inferior (C4 = 28); p = medios espacios sobre la linea inferior
  { id: 'fa-4', nombre: 'fa en 4.ª', shape: 'F', line: 4, base: 18, exacta: true, s: [6, 3, 7, 4, 1, 5, 2], b: [2, 5, 1, 4, 0, 3, -1] },
  { id: 'do-3', nombre: 'do en 3.ª', shape: 'C', line: 3, base: 24, exacta: true, s: [7, 4, 8, 5, 2, 6, 3], b: [3, 6, 2, 5, 1, 4, 0] },
  { id: 'do-4', nombre: 'do en 4.ª', shape: 'C', line: 4, base: 22, exacta: true, s: [2, 6, 3, 7, 4, 8, 5], b: [5, 8, 4, 7, 3, 6, 2] },
  // estas tres, medidas en el SVG exportado de MuseScore (3-12-2026); Verovio coloca alguna alteracion una octava
  // mas abajo, asi que el script las recoloca a estas alturas
  { id: 'do-1', nombre: 'do en 1.ª', shape: 'C', line: 1, base: 28, exacta: true, recolocar: true, s: [3, 7, 4, 8, 5, 9, 6], b: [6, 2, 5, 1, 4, 0, 3] },
  { id: 'do-2', nombre: 'do en 2.ª', shape: 'C', line: 2, base: 26, exacta: true, recolocar: true, s: [5, 2, 6, 3, 7, 4, 8], b: [8, 4, 7, 3, 6, 2, 5] },
  { id: 'fa-3', nombre: 'fa en 3.ª', shape: 'F', line: 3, base: 20, exacta: true, recolocar: true, s: [4, 8, 5, 9, 6, 3, 7], b: [7, 3, 6, 2, 5, 1, 4] },
];
const SOS = { nombres: ['fa', 'do', 'sol', 're', 'la', 'mi', 'si'], glifo: 'E262', palabra: 'sostenidos', signo: '♯' };
const BEM = { nombres: ['si', 'mi', 'la', 're', 'sol', 'do', 'fa'], glifo: 'E260', palabra: 'bemoles', signo: '♭' };
const LETRA = { do: 0, re: 1, mi: 2, fa: 3, sol: 4, la: 5, si: 6 };   // paso diatonico modulo 7 (C = 0)

function dibujar(tk, c, q, semilla) {
  const mei = '<?xml version="1.0" encoding="UTF-8"?><mei xmlns="http://www.music-encoding.org/ns/mei" meiversion="5.0"><meiHead><fileDesc><titleStmt><title/></titleStmt><pubStmt/></fileDesc></meiHead><music><body><mdiv><score><scoreDef><staffGrp>'
    + `<staffDef n="1" lines="5" clef.shape="${c.shape}" clef.line="${c.line}" key.sig="7${q > 0 ? 's' : 'f'}"/></staffGrp></scoreDef><section><measure n="1" right="invis"><staff n="1"><layer n="1"><space dur="1"/></layer></staff></measure></section></score></mdiv></body></music></mei>`;
  tk.setOptions(Object.assign({}, OPCIONES, { xmlIdSeed: semilla, spacingLinear: 0.25 }));
  if (!tk.loadData(mei)) throw new Error('Verovio no lee el MEI');
  return tk.renderToSVG(1);
}

function conMargen(svg, grupo) {
  const pm = /class="page-margin"[^>]*transform="translate[(]([0-9.]+), ([0-9.]+)[)]"/.exec(svg);
  return pm ? '<g transform="translate(' + pm[1] + ' ' + pm[2] + ')">' + grupo + '</g>' : grupo;
}

/** Separa las alteraciones en x (la altura la decide Verovio) y rotula debajo, igual que en clave de sol. */
function ajustar(svg, t, alturas) {
  let s = svg;
  if (alturas) {   // recolocar en vertical segun la tabla (p = medios espacios sobre la linea inferior)
    const yB = Math.max(...[...svg.matchAll(/<path d="M0 (\d+) L\d+ \d+"/g)].map((m) => Number(m[1])));
    let j = 0;
    s = s.replace(/(class="keyAccid">\s*<use [^>]*translate\([\d.]+, )([\d.]+)(\))/g, (m, a, y, c) => a + (yB - alturas[j++] * PASO_Y) + c);
  }
  const x0 = Number(/class="keyAccid">\s*<use [^>]*translate\(([\d.]+),/.exec(svg)[1]);
  let k = 0;
  s = s.replace(/(class="keyAccid">\s*<use [^>]*translate\()([\d.]+)(, [\d.]+\))/g, (m, a, x, c) => a + (x0 + (k++) * SEPARACION) + c);
  const largo = x0 + 6 * SEPARACION + 900;
  s = s.replace(/(<path d="M0 \d+ L)\d+( \d+")/g, `$1${largo}$2`);
  s = s.replace(/(<svg class="definition-scale"[^>]*viewBox="0 0 )\d+( )/, `$1${largo + 200}$2`).replace(/^(<svg viewBox="0 0 )\d+( )/, `$1${Math.round((largo + 200) / 25)}$2`);
  const xs = [...s.matchAll(/class="keyAccid">\s*<use [^>]*translate\(([\d.]+), ([\d.]+)\)/g)].map((m) => Number(m[1]));
  const yLinea = Math.max(...[...s.matchAll(/<path d="M0 (\d+) L\d+ \d+"/g)].map((m) => Number(m[1])));
  const base = yLinea + 4.4 * ESPACIO;
  const ts = xs.map((x, i) => `<text x="${Math.round(x + 85)}" y="${Math.round(base)}" fill="#1a1a1a">${t.nombres[i]}</text>`).join('');
  const grupo = `<g class="tm-etiquetas" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="300" text-anchor="middle">${ts}</g>`;
  const alto = Math.round(base + 300);
  s = s.replace(/(<svg class="definition-scale"[^>]*viewBox="0 0 \d+ )\d+(")/, `$1${alto}$2`).replace(/^(<svg viewBox="0 0 \d+ )\d+(")/, `$1${Math.round(alto / 25)}$2`);
  const i = s.lastIndexOf('</svg>', s.lastIndexOf('</svg>') - 1);
  return s.slice(0, i) + conMargen(s, grupo) + s.slice(i);
}

function verificar(svg, c, q) {
  const t = q > 0 ? SOS : BEM, esperado = q > 0 ? c.s : c.b, err = [];
  if ((svg.match(/<g[^>]* class="clef"/g) || []).length !== 1) err.push('falta la clave');
  const acc = [...svg.matchAll(/class="keyAccid">\s*<use [^>]*href="#(E2[0-9A-F]+)[^>]*translate\(([\d.]+), ([\d.]+)\)/g)].map((m) => ({ g: m[1], y: Number(m[3]) }));
  if (acc.length !== 7) err.push(`${acc.length} alteraciones, debian ser 7`);
  const lineas = [...new Set([...svg.matchAll(/<path d="M0 (\d+) L\d+ \d+"/g)].map((m) => Number(m[1])))].sort((a, b) => a - b);
  if (lineas.length !== 5) err.push('el pentagrama no tiene 5 lineas');
  const yBase = lineas[lineas.length - 1];
  acc.forEach((a, k) => {
    if (a.g !== t.glifo) err.push(`alteracion ${k + 1}: glifo ${a.g}`);
    const p = (yBase - a.y) / PASO_Y;
    if (!Number.isInteger(p)) { err.push(`alteracion ${k + 1}: altura fuera de linea o espacio`); return; }
    if (((c.base + p) % 7 + 7) % 7 !== LETRA[t.nombres[k]]) err.push(`alteracion ${k + 1} deberia ser ${t.nombres[k]} y esta en otra nota (p=${p})`);
    if (c.exacta && p !== esperado[k]) err.push(`alteracion ${k + 1} (${t.nombres[k]}) en p=${p}; la tabla dice p=${esperado[k]}`);
    if (p < -2 || p > 10) err.push(`alteracion ${k + 1} se sale del pentagrama (p=${p})`);
  });
  const textos = (svg.match(/<text[^>]*>[^<]*<\/text>/g) || []).map((x) => x.replace(/<[^>]+>/g, ''));
  if (JSON.stringify(textos) !== JSON.stringify(t.nombres)) err.push('rotulos incorrectos');
  return { err, ps: acc.map((a) => (yBase - a.y) / PASO_Y) };
}

(async () => {
  const createVerovioModule = (await import('verovio/wasm')).default;
  const { VerovioToolkit } = await import('verovio/esm');
  const tk = new VerovioToolkit(await createVerovioModule());
  fs.mkdirSync(path.join(RAIZ, SALIDA), { recursive: true });
  let fallos = 0;
  for (const c of CLAVES) for (const q of [7, -7]) {
    const t = q > 0 ? SOS : BEM, clave = `orden-${t.palabra}-clave-${c.id}`;
    const svg = ajustar(dibujar(tk, c, q, hash(clave)), t, c.recolocar ? (q > 0 ? c.s : c.b) : null);
    const { err, ps } = verificar(svg, c, q);
    const alt = `Orden de los ${t.palabra} en clave de ${c.nombre}: ${t.nombres.map((n) => n[0].toUpperCase() + n.slice(1) + t.signo).join(', ')}. Bajo cada alteración está escrito su nombre.`;
    if (err.length) { fallos++; console.log(`✗ ${clave}\n   - ${err.join('\n   - ')}`); continue; }
    const listo = preparar(svg, alt);
    fs.writeFileSync(path.join(RAIZ, SALIDA, clave + '.svg'), listo.svg);
    console.log(`✓ ${clave.padEnd(34)} ${listo.w}×${listo.h}  p=${ps.join(',')}${c.exacta ? '' : '  (por confirmar con MuseScore)'}`);
  }
  if (fallos) process.exit(1);
})();
