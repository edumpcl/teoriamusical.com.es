'use strict';
/**
 * Partituras fijas de ARMONÍA CROMÁTICA (/diccionario-musical/armonia-avanzada/… y su versión inglesa), dibujadas con Verovio
 * desde las mismas plantillas que el explorador (assets/js/armonia-cromatica-datos.js, auditadas por tools/verificar-armonia-cromatica.js).
 *
 *   node tools/gen-armonia-cromatica.js            genera y verifica
 *   node tools/gen-armonia-cromatica.js --png      además deja un PNG de cada una en el scratchpad (TM_PNG=carpeta)
 *
 * Escribe assets/img/armonia-cromatica/<plantilla>-<tonalidad>.svg (título en castellano), assets/img/en/armonia-cromatica/… (en inglés)
 * y tools/armonia-cromatica/figuras.json (ancho, alto y posición horizontal de cada acorde, para poner el cifrado debajo en HTML).
 *
 * VERIFICACIÓN del dibujo: dos pentagramas (clave de sol y de fa), cuatro cabezas por acorde, cada una en el paso que le toca por su
 * nombre (soprano y contralto en el de arriba, tenor y bajo en el de abajo), las cabezas rojas son exactamente las notas cromáticas,
 * tantas alteraciones dibujadas como pide la regla del compás, y los acordes de izquierda a derecha.
 */
const fs = require('fs');
const path = require('path');
const { RAIZ, OPCIONES, hash, PX_POR_UNIDAD } = require('./gen-escalas-verovio.js');
const MEI = require('../assets/js/tm-mei.js');
const AC = require('../assets/js/armonia-cromatica-datos.js');

const FIGURAS = require('./armonia-cromatica/figuras-lista.js');
const ESCALA = 1;
const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function alt(real, lang) {
  const en = lang === 'en';
  const partes = real.acordes.map((a) => `${AC.cifVoz(a.cif, lang)} (${a.notas.map((n) => AC.nombreNota(n.key, lang)).join(', ')})`);
  return (en ? 'Four-part progression in ' : 'Progresión a cuatro voces en ') + real.ton.nombre[lang] + ': ' + partes.join('; ') + '.';
}

function verificar(real, svg) {
  const err = [];
  const lineas = [...svg.matchAll(/<path d="M\d+ (\d+) L\d+ \d+" stroke-width="13"/g)].map((m) => Number(m[1]));
  const ys = [...new Set(lineas)].sort((a, b) => a - b);
  if (ys.length !== 10) return [`${ys.length} líneas de pentagrama (tocaban 10)`];
  const arriba = ys.slice(0, 5), abajo = ys.slice(5);
  if (!/href="#E050-/.test(svg) || !/href="#E062-/.test(svg)) err.push('faltan la clave de sol o la de fa');
  const cab = [...svg.matchAll(/<g id="([^"]+)" class="note"[^>]*?(?:color="([^"]+)")?[^>]*>[\s\S]*?<g class="notehead"[^>]*>\s*<use [^>]*transform="translate\(([\d.]+), ([\d.]+)\)/g)];
  const n = real.acordes.length;
  if (cab.length !== 4 * n) err.push(`${cab.length} cabezas y tocaban ${4 * n}`);
  // paso de cada cabeza: pentagrama de arriba (sol: línea inferior = Mi4, paso 30), de abajo (fa: línea inferior = Sol2, paso 18)
  const pasoDe = (y) => (y < (arriba[4] + abajo[0]) / 2 ? 30 + Math.round((arriba[4] - y) / 90) : 18 + Math.round((abajo[4] - y) / 90));
  const dib = cab.map((m) => ({ x: Number(m[3]), paso: pasoDe(Number(m[4])), rojo: /fill="#b3261e"|color="#b3261e"/.test(m[0]) }));
  const quiere = real.acordes.flatMap((a) => a.notas.map((x) => ({ paso: AC.leer(x.key).paso, crom: x.crom })));
  const ord = (l) => l.slice().sort((a, b) => a.paso - b.paso).map((x) => x.paso).join();
  if (ord(dib) !== ord(quiere)) err.push(`cabezas en los pasos ${ord(dib)} y tocaban ${ord(quiere)}`);
  const rojasSvg = (svg.match(/#b3261e/g) || []).length, rojas = quiere.filter((x) => x.crom).length;
  if ((rojasSvg > 0) !== (rojas > 0)) err.push(`rojas en el dibujo: ${rojasSvg}, notas cromáticas: ${rojas}`);
  const xs = AC.posiciones(svg);
  if (xs.length !== n || xs.some((x, i) => x == null || (i && !(x > xs[i - 1])))) err.push('los acordes no van de izquierda a derecha');
  return err;
}

if (require.main === module) (async () => {
  const createVerovioModule = (await import('verovio/wasm')).default;
  const { VerovioToolkit } = await import('verovio/esm');
  const tk = new VerovioToolkit(await createVerovioModule());
  const png = process.argv.includes('--png');
  const manifiesto = {};
  let malo = 0;
  for (const [id, ton] of FIGURAS) {
    const pl = AC.plantilla(id);
    if (!pl) throw new Error('no existe la plantilla ' + id);
    for (const lang of ['es', 'en']) {
      const real = AC.realizar(pl, ton, lang);
      tk.setOptions(Object.assign({}, OPCIONES, { xmlIdSeed: hash(`ac-${id}-${ton}`), spacingLinear: 0.3, spacingNonLinear: 0.6, pageMarginLeft: 60 }));
      if (!tk.loadData(MEI.aMEIsistema(AC.fila(real)))) throw new Error('Verovio no lee el MEI de ' + id);
      let svg = tk.renderToSVG(1);
      const err = lang === 'es' ? verificar(real, svg) : [];
      const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
      const w = Math.round(Number(vb[1]) * PX_POR_UNIDAD * ESCALA), h = Math.round(Number(vb[2]) * PX_POR_UNIDAD * ESCALA);
      const sid = (/<svg [^>]* id="([^"]+)"/.exec(svg) || [])[1];
      svg = svg.replace(/<desc>[\s\S]*?<\/desc>\s*/, '').replace(/xlink:href=/g, 'href=').replace(/\s*xmlns:xlink="[^"]*"/, '')
        .replace(/<svg [^>]*>/, `<svg id="${sid}" viewBox="0 0 ${vb[1]} ${vb[2]}" width="${w}" height="${h}" role="img" xmlns="http://www.w3.org/2000/svg"><title>${escAttr(alt(real, lang))}</title>`);
      const dir = lang === 'es' ? 'assets/img/armonia-cromatica' : 'assets/img/en/armonia-cromatica';
      fs.mkdirSync(path.join(RAIZ, dir), { recursive: true });
      const nombre = `${id}-${ton.replace('#', 's')}`;
      fs.writeFileSync(path.join(RAIZ, dir, nombre + '.svg'), svg.trim() + '\n');
      if (lang === 'es') {
        manifiesto[nombre] = { id, ton, w, h, xs: AC.posiciones(svg).map((x) => Math.round(x * 10000) / 10000) };
        console.log(`${err.length ? '✗' : '✓'} ${nombre} ${w}×${h}${err.length ? ' → ' + err.join('; ') : ''}`);
        if (err.length) malo++;
      }
      if (png && lang === 'es') {
        const dest = process.env.TM_PNG || path.join(require('os').tmpdir(), 'ac-png');
        fs.mkdirSync(dest, { recursive: true });
        const { chromium } = require('playwright');
        const b = await chromium.launch(); const p = await b.newPage({ deviceScaleFactor: 2 });
        await p.setContent(`<body style="margin:0;background:#fff">${svg}</body>`); await p.locator('svg').first().screenshot({ path: path.join(dest, nombre + '.png') }); await b.close();
      }
    }
  }
  fs.writeFileSync(path.join(__dirname, 'armonia-cromatica/figuras.json'), JSON.stringify(manifiesto, null, 1) + '\n');
  console.log(malo ? `\n${malo} figura(s) con errores` : `\n${FIGURAS.length} figuras correctas`);
  process.exit(malo ? 1 : 0);
})();

module.exports = { verificar };
