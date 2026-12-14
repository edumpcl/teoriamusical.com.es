'use strict';
/**
 * Figuras de las páginas del acorde de séptima mayor y de séptima menor (ES y EN), dibujadas con Verovio (SVG):
 *   septima-mayor-inversiones   Cmaj7 en estado fundamental y sus tres inversiones (Cmaj7, Cmaj7/E, Cmaj7/G, Cmaj7/B)
 *   septima-mayor-ii-v-i        II – V – I en Do mayor con séptimas: Dm7 – G7 – Cmaj7
 *   septima-menor-inversiones   Cm7 y sus tres inversiones (Cm7, Cm7/E♭, Cm7/G, Cm7/B♭)
 *   septima-menor-i-vi-ii-v     I – VI – II – V en Do mayor con séptimas: Cmaj7 – Am7 – Dm7 – G7
 * Cada figura sale en castellano y en inglés (sufijo -en): cambian el texto de debajo y el texto alternativo.
 *
 *   node tools/gen-septimas-figuras.js              # genera y verifica
 *   node tools/gen-septimas-figuras.js --sabotaje   # comprueba que la verificación SABE fallar
 *
 * VERIFICACIÓN (vías que no salen del mismo sitio):
 *   1. el CIFRADO escrito encima de cada acorde se recalcula desde las notas (se busca la fundamental que da una estructura
 *      de séptima conocida y se añade «/bajo» si la nota más grave no es la fundamental);
 *   2. el texto de debajo (posición o grado) se recalcula: posición por la nota del bajo; grado por la fundamental en Do mayor;
 *   3. el MEI releído: los acordes, nota a nota, y los textos;
 *   4. el dibujo: 5 líneas, clave de sol, las cabezas en el paso del pentagrama que toca por su nombre, una alteración dibujada
 *      por cada nota alterada, y los textos encima/debajo del pentagrama en el orden de lectura;
 *   5. el texto alternativo nombra las notas de todos los acordes.
 */
const fs = require('fs');
const path = require('path');
const G = require('./gen-escalas-verovio.js');
const { RAIZ, OPCIONES, hash, preparar, ESPACIO } = G;

const SALIDA = 'assets/img/notacion/acordes';
const LETRAS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const NOMBRE_ES = { c: 'Do', d: 'Re', e: 'Mi', f: 'Fa', g: 'Sol', a: 'La', b: 'Si' };
const ALT_ES = { '': '', '#': ' sostenido', b: ' bemol' };
const ALT_EN = { '': '', '#': '-sharp', b: '-flat' };
const GLIFO = { '': '', '#': '♯', b: '♭' };
const parse = (k) => { const m = /^([a-g])([#b]?)\/(\d)$/.exec(k); return { l: m[1], a: m[2], o: Number(m[3]) }; };
const paso = (k) => { const p = parse(k); return p.o * 7 + LETRAS.indexOf(p.l); };
const midi = (k) => { const p = parse(k); return (p.o + 1) * 12 + SEMI[p.l] + (p.a === '#' ? 1 : p.a === 'b' ? -1 : 0); };
const nombreEs = (k) => { const p = parse(k); return NOMBRE_ES[p.l] + ALT_ES[p.a]; };
const nombreEn = (k) => { const p = parse(k); return p.l.toUpperCase() + ALT_EN[p.a]; };
const cifraNota = (k) => { const p = parse(k); return p.l.toUpperCase() + GLIFO[p.a]; };

// Estructuras de séptima: intervalos en semitonos desde la fundamental (y la distancia en letras, para no aceptar enarmonías)
const TIPOS = { maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], '7': [0, 4, 7, 10] };
const SUFIJO = { maj7: 'maj7', m7: 'm7', '7': '7' };
const ROMANO = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const POS_ES = ['Fundamental', '1.ª inversión', '2.ª inversión', '3.ª inversión'];
const POS_EN = ['Root position', '1st inversion', '2nd inversion', '3rd inversion'];

/* Desde las notas: fundamental, tipo, posición, cifrado. Devuelve null si no es una séptima conocida bien escrita por terceras. */
function analiza(notas) {
  const ord = notas.slice().sort((x, y) => midi(x) - midi(y));
  for (const raiz of ord) {
    const r = parse(raiz), ri = LETRAS.indexOf(r.l);
    // las cuatro letras tienen que ser r, r+2, r+4, r+6 (escrito por terceras)
    const letras = new Set(notas.map((k) => parse(k).l));
    const quiere = [0, 2, 4, 6].map((d) => LETRAS[(ri + d) % 7]);
    if (!quiere.every((l) => letras.has(l)) || letras.size !== 4) continue;
    const pcs = notas.map((k) => ((midi(k) - midi(raiz)) % 12 + 12) % 12).sort((x, y) => x - y);
    for (const [t, iv] of Object.entries(TIPOS)) {
      if (JSON.stringify(pcs) === JSON.stringify(iv)) {
        const bajo = ord[0];
        const orden = [0, 2, 4, 6].map((d) => LETRAS[(ri + d) % 7]);
        const pos = orden.indexOf(parse(bajo).l);
        const cifra = cifraNota(raiz) + SUFIJO[t] + (pos ? '/' + cifraNota(bajo) : '');
        const grado = ROMANO[(LETRAS.indexOf(r.l) - 0 + 7) % 7]; // en Do mayor: grado = letra de la fundamental
        return { raiz, tipo: t, pos, cifra, grado };
      }
    }
  }
  return null;
}

const FIGURAS = [
  {
    id: 'septima-mayor-inversiones', abajo: 'pos',
    acordes: [['c/4', 'e/4', 'g/4', 'b/4'], ['e/4', 'g/4', 'b/4', 'c/5'], ['g/4', 'b/4', 'c/5', 'e/5'], ['b/3', 'c/4', 'e/4', 'g/4']],
    alt: { es: 'Acorde de séptima mayor sobre Do (Cmaj7) en sus cuatro posiciones. Fundamental: Do, Mi, Sol, Si. Primera inversión (Cmaj7/E): Mi, Sol, Si, Do. Segunda inversión (Cmaj7/G): Sol, Si, Do, Mi. Tercera inversión (Cmaj7/B): Si, Do, Mi, Sol.',
      en: 'C major seventh chord (Cmaj7) in its four positions. Root position: C, E, G, B. First inversion (Cmaj7/E): E, G, B, C. Second inversion (Cmaj7/G): G, B, C, E. Third inversion (Cmaj7/B): B, C, E, G.' },
  },
  {
    id: 'septima-mayor-ii-v-i', abajo: 'grado',
    acordes: [['d/4', 'f/4', 'a/4', 'c/5'], ['g/4', 'b/4', 'd/5', 'f/5'], ['c/4', 'e/4', 'g/4', 'b/4']],
    alt: { es: 'Progresión II, V, I en Do mayor con acordes de séptima: Dm7 (Re, Fa, La, Do), G7 (Sol, Si, Re, Fa) y Cmaj7 (Do, Mi, Sol, Si).',
      en: 'ii–V–I progression in C major with seventh chords: Dm7 (D, F, A, C), G7 (G, B, D, F) and Cmaj7 (C, E, G, B).' },
  },
  {
    id: 'septima-menor-inversiones', abajo: 'pos',
    acordes: [['c/4', 'eb/4', 'g/4', 'bb/4'], ['eb/4', 'g/4', 'bb/4', 'c/5'], ['g/4', 'bb/4', 'c/5', 'eb/5'], ['bb/3', 'c/4', 'eb/4', 'g/4']],
    alt: { es: 'Acorde de séptima menor sobre Do (Cm7) en sus cuatro posiciones. Fundamental: Do, Mi bemol, Sol, Si bemol. Primera inversión (Cm7/E♭): Mi bemol, Sol, Si bemol, Do. Segunda inversión (Cm7/G): Sol, Si bemol, Do, Mi bemol. Tercera inversión (Cm7/B♭): Si bemol, Do, Mi bemol, Sol.',
      en: 'C minor seventh chord (Cm7) in its four positions. Root position: C, E-flat, G, B-flat. First inversion (Cm7/E♭): E-flat, G, B-flat, C. Second inversion (Cm7/G): G, B-flat, C, E-flat. Third inversion (Cm7/B♭): B-flat, C, E-flat, G.' },
  },
  {
    id: 'septima-menor-i-vi-ii-v', abajo: 'grado',
    acordes: [['c/4', 'e/4', 'g/4', 'b/4'], ['a/3', 'c/4', 'e/4', 'g/4'], ['d/4', 'f/4', 'a/4', 'c/5'], ['g/4', 'b/4', 'd/5', 'f/5']],
    alt: { es: 'Progresión I, VI, II, V en Do mayor con acordes de séptima: Cmaj7 (Do, Mi, Sol, Si), Am7 (La, Do, Mi, Sol), Dm7 (Re, Fa, La, Do) y G7 (Sol, Si, Re, Fa). Los acordes de séptima menor son los del VI y el II.',
      en: 'I–vi–ii–V progression in C major with seventh chords: Cmaj7 (C, E, G, B), Am7 (A, C, E, G), Dm7 (D, F, A, C) and G7 (G, B, D, F). The minor seventh chords are on vi and ii.' },
  },
];

// En inglés (EE. UU.) los acordes de tríada menor llevan el romano en minúscula (ii, vi); en castellano, siempre en mayúscula.
const textoAbajo = (fig, a, lang) => fig.abajo === 'pos' ? (lang === 'en' ? POS_EN : POS_ES)[a.pos] : (lang === 'en' && a.tipo === 'm7' ? a.grado.toLowerCase() : a.grado);

function nota(k) {
  const p = parse(k);
  const acc = p.a === '#' ? ' accid="s"' : p.a === 'b' ? ' accid="f"' : '';
  return `<note pname="${p.l}" oct="${p.o}"${acc}/>`;
}

// etiquetas = [{arriba, abajo}] (lo que se escribe); se pasan aparte para poder sabotearlas
function construye(acordes, etiquetas) {
  const compases = acordes.map((n, i) => {
    const e = etiquetas[i];
    const arriba = `<dir xml:id="f${i}" staff="1" tstamp="1" place="above" fontweight="bold">${e.arriba}</dir>`;
    const abajo = `<dir xml:id="r${i}" staff="1" tstamp="1" place="below">${e.abajo}</dir>`;
    return `<measure n="${i + 1}"><staff n="1"><layer n="1"><chord xml:id="c${i}" dur="1">${n.map(nota).join('')}</chord></layer></staff>${arriba}${abajo}</measure>`;
  }).join('');
  return `<?xml version="1.0" encoding="UTF-8"?><mei xmlns="http://www.music-encoding.org/ns/mei" meiversion="5.0"><meiHead><fileDesc><titleStmt><title/></titleStmt><pubStmt/></fileDesc></meiHead><music><body><mdiv><score><scoreDef meter.count="4" meter.unit="4" meter.visible="false" key.sig="0"><staffGrp><staffDef n="1" lines="5" clef.shape="G" clef.line="2"/></staffGrp></scoreDef><section>${compases}</section></score></mdiv></body></music></mei>`;
}

function verificar(fig, lang, acordes, etiquetas, mei, svg, alt) {
  const err = [];
  // 1-2. cifrado y texto de debajo, recalculados desde las notas
  acordes.forEach((n, i) => {
    const a = analiza(n);
    if (!a) { err.push(`acorde ${i + 1} (${n.join(' ')}) no es una séptima conocida escrita por terceras`); return; }
    if (etiquetas[i].arriba !== a.cifra) err.push(`acorde ${i + 1}: pone «${etiquetas[i].arriba}» y las notas dan ${a.cifra}`);
    const ab = textoAbajo(fig, a, lang);
    if (etiquetas[i].abajo !== ab) err.push(`acorde ${i + 1}: debajo pone «${etiquetas[i].abajo}» y las notas dan «${ab}»`);
  });
  // 3. MEI releído
  const acMei = [...mei.matchAll(/<chord [^>]*>([\s\S]*?)<\/chord>/g)].map((m) => [...m[1].matchAll(/<note pname="(\w)" oct="(\d)"(?: accid="(\w)")?/g)].map((x) => `${x[1]}${x[3] === 's' ? '#' : x[3] === 'f' ? 'b' : ''}/${x[2]}`));
  if (JSON.stringify(acMei) !== JSON.stringify(fig.acordes)) err.push(`el MEI escribe ${JSON.stringify(acMei)}`);
  // 4. dibujo
  const lineas = [...new Set([...svg.matchAll(/<path d="M\d+ (\d+) L\d+ \d+" stroke-width="13"/g)].map((m) => Number(m[1])))].sort((x, y) => x - y);
  if (lineas.length !== 5) err.push(`${lineas.length} líneas de pentagrama`);
  if (!/href="#E050-/.test(svg)) err.push('falta la clave de sol');
  const cabezas = [...svg.matchAll(/<g class="notehead"[^>]*>\s*<use [^>]*href="#(E0[0-9A-F]+)-[^>]*transform="translate\(([\d.]+), ([\d.]+)\)/g)].map((m) => ({ g: m[1], y: Number(m[3]) }));
  const quiere = fig.acordes.flat();
  if (cabezas.length !== quiere.length) err.push(`${cabezas.length} cabezas y tenían que ser ${quiere.length}`);
  else if (lineas.length === 5) {
    const dib = cabezas.map((c) => 30 + Math.round((lineas[4] - c.y) / (ESPACIO / 2))).sort((x, y) => x - y);
    const esp = quiere.map(paso).sort((x, y) => x - y);
    if (JSON.stringify(dib) !== JSON.stringify(esp)) err.push(`las cabezas están en los pasos ${dib} y tocan ${esp}`);
    if (!cabezas.every((c) => c.g === 'E0A2')) err.push('las cabezas no son de redonda');
  }
  const bemoles = (svg.match(/href="#E260-/g) || []).length, sost = (svg.match(/href="#E262-/g) || []).length;
  const qb = quiere.filter((k) => parse(k).a === 'b').length, qs = quiere.filter((k) => parse(k).a === '#').length;
  if (bemoles !== qb || sost !== qs) err.push(`dibuja ${bemoles} bemoles y ${sost} sostenidos; tocaban ${qb} y ${qs}`);
  const textos = [...svg.matchAll(/<g id="(\w+)" class="dir"[^>]*>\s*<text x="(\d+)" y="(\d+)"[^>]*>([\s\S]*?)<\/text>/g)].map((m) => ({ id: m[1], x: Number(m[2]), y: Number(m[3]), t: m[4].replace(/<[^>]+>/g, '').trim() }));
  const quiereT = etiquetas.flatMap((e) => [{ lugar: 'above', t: e.arriba }, { lugar: 'below', t: e.abajo }]);
  if (textos.length !== quiereT.length) err.push(`${textos.length} textos dibujados y tenían que ser ${quiereT.length}`);
  else if (lineas.length === 5) {
    textos.forEach((t, i) => {
      const q = quiereT[i];
      if (t.t !== q.t) err.push(`texto ${i + 1}: «${t.t}» y tocaba «${q.t}»`);
      if (q.lugar === 'above' && !(t.y < lineas[0])) err.push(`«${t.t}» debería ir encima del pentagrama`);
      if (q.lugar === 'below' && !(t.y > lineas[4])) err.push(`«${t.t}» debería ir debajo del pentagrama`);
    });
    const xs = fig.acordes.map((_, i) => (textos.find((t) => t.id === `f${i}`) || {}).x);
    if (xs.some((x, i) => i && !(x > xs[i - 1]))) err.push('los acordes no van de izquierda a derecha en el orden pedido');
  }
  // 5. alt
  fig.acordes.forEach((n, i) => {
    const nombres = n.map(lang === 'en' ? nombreEn : nombreEs).join(', ');
    if (!alt.includes(nombres)) err.push(`el alt no nombra las notas «${nombres}» del acorde ${i + 1}`);
  });
  return err;
}

const etiquetasDe = (fig, lang) => fig.acordes.map((n) => { const a = analiza(n); return { arriba: a.cifra, abajo: textoAbajo(fig, a, lang) }; });

if (require.main === module) (async () => {
  const sabotaje = process.argv.includes('--sabotaje');
  const createVerovioModule = (await import('verovio/wasm')).default;
  const { VerovioToolkit } = await import('verovio/esm');
  const tk = new VerovioToolkit(await createVerovioModule());
  const dibuja = (nombre, acordes, etiquetas) => {
    tk.setOptions(Object.assign({}, OPCIONES, { xmlIdSeed: hash('septimas-' + nombre), spacingLinear: 0.5 }));
    const mei = construye(acordes, etiquetas);
    if (!tk.loadData(mei)) throw new Error('Verovio no lee el MEI');
    return { mei, svg: tk.renderToSVG(1) };
  };
  if (sabotaje) {
    const f = FIGURAS[0], g = FIGURAS[2], h = FIGURAS[1];
    const ef = etiquetasDe(f, 'es'), eg = etiquetasDe(g, 'es'), eh = etiquetasDe(h, 'es');
    const pruebas = [
      ['cifra de la 1.ª inversión cambiada', f, f.acordes, ef.map((e, i) => (i === 1 ? Object.assign({}, e, { arriba: 'Cmaj7/G' }) : e)), f.alt.es],
      ['posición equivocada debajo', f, f.acordes, ef.map((e, i) => (i === 3 ? Object.assign({}, e, { abajo: '2.ª inversión' }) : e)), f.alt.es],
      ['Mi becuadro en lugar de Mi bemol en Cm7', g, g.acordes.map((n, i) => (i === 0 ? ['c/4', 'e/4', 'g/4', 'bb/4'] : n)), eg, g.alt.es],
      ['Re sostenido en lugar de Mi bemol (enarmonía)', g, g.acordes.map((n, i) => (i === 0 ? ['c/4', 'd#/4', 'g/4', 'bb/4'] : n)), eg, g.alt.es],
      ['grado equivocado en la progresión', h, h.acordes, eh.map((e, i) => (i === 0 ? Object.assign({}, e, { abajo: 'IV' }) : e)), h.alt.es],
      ['alt sin una nota', f, f.acordes, ef, f.alt.es.replace('Sol, Si, Do, Mi', 'Sol, Si, Do')],
    ];
    let mal = 0;
    for (const [desc, fig, acordes, et, alt] of pruebas) {
      const figS = Object.assign({}, fig, { acordes });
      const { mei, svg } = dibuja('sab', acordes, et);
      const e = verificar(figS, 'es', acordes, et, mei, svg, alt);
      // el MEI se compara con figS.acordes (lo saboteado): que lo detecte la cifra/posición/alt
      console.log(`  ${e.length ? '✓ detectado' : '✗ NO SE DETECTA'}: ${desc}${e.length ? ' → ' + e[0] : ''}`);
      if (!e.length) mal++;
    }
    console.log(mal ? `\n${mal} sabotaje(s) sin detectar` : '\nLa verificación detecta todos los sabotajes');
    process.exit(mal ? 1 : 0);
  }
  fs.mkdirSync(path.join(RAIZ, SALIDA), { recursive: true });
  let malo = 0;
  for (const fig of FIGURAS) {
    for (const lang of ['es', 'en']) {
      const et = etiquetasDe(fig, lang);
      const nombre = fig.id + (lang === 'en' ? '-en' : '');
      const { mei, svg } = dibuja(nombre, fig.acordes, et);
      const err = verificar(fig, lang, fig.acordes, et, mei, svg, fig.alt[lang]);
      if (err.length) { console.log(`  ✗ ${nombre}: ${err.join('; ')}`); malo++; continue; }
      const listo = preparar(svg, fig.alt[lang]);
      fs.writeFileSync(path.join(RAIZ, SALIDA, nombre + '.svg'), listo.svg);
      console.log(`  ✓ ${nombre}  ${listo.w}×${listo.h}px · ${(listo.svg.length / 1024).toFixed(1)} KB · ${et.map((e) => e.arriba).join(' ')}`);
    }
  }
  process.exit(malo ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

module.exports = { FIGURAS, analiza };
