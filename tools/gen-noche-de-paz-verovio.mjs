// Partituras de «Noche de paz» (blog) con Verovio a partir de los MusicXML de tools/paginas-src/noche_de_paz.py.
// uso: node tools/gen-noche-de-paz-verovio.mjs carpeta_musicxml
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.argv[2];
const createVerovioModule = (await import('verovio/wasm')).default;
const { VerovioToolkit } = await import('verovio/esm');
const tk = new VerovioToolkit(await createVerovioModule());
const PX = 11 / 7.2;
const FIG = [
  ['original.musicxml', 'original', 'Noche de paz según el manuscrito de Joseph Mohr (hacia 1820-25): voces y guitarra en Re mayor y 6/8, compases 1 a 12. El re sostenido del compás 3, en rojo.', 1800],
  ['hoy.musicxml', 'hoy', 'Noche de paz en la versión de los himnarios actuales (Cyber Hymnal), en Re mayor y 6/8, con el mismo acompañamiento de guitarra.', 1800],
  ['melodias_1-4.musicxml', 'comparacion-1-4', 'Compases 1 a 4 de Noche de paz: arriba la melodía de himnario actual; abajo la del manuscrito de Mohr, con el re sostenido en rojo y un silencio de corchea al final de cada frase.', 1800],
];
const out = path.join(RAIZ, 'assets/img/noche-de-paz'); fs.mkdirSync(out, { recursive: true });
let semilla = 7;
for (const [f, nombre, alt, ancho] of FIG) {
  semilla += 1;
  tk.setOptions({ font: 'Leland', scale: 40, pageWidth: ancho, adjustPageHeight: true, breaks: 'auto', header: 'none', footer: 'none',
    svgViewBox: true, svgRemoveXlink: true, pageMarginLeft: 20, pageMarginRight: 20, pageMarginTop: 10, pageMarginBottom: 10,
    spacingNonLinear: 0.6, systemDivider: 'none', xmlIdSeed: semilla });
  if (!tk.loadData(fs.readFileSync(path.join(SRC, f), 'utf8'))) throw new Error('Verovio no lee ' + f);
  const n = tk.getPageCount();
  let svg = tk.renderToSVG(1);
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  const w = Math.round(vb[1]), h = Math.round(vb[2]);
  const sid = (/<svg [^>]* id="([^"]+)"/.exec(svg) || [])[1];
  svg = svg.replace(/<desc>[\s\S]*?<\/desc>\s*/, '').replace(/<svg [^>]*>/, `<svg id="${sid}" viewBox="0 0 ${vb[1]} ${vb[2]}" width="${w}" height="${h}" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title>`);
  fs.writeFileSync(path.join(out, nombre + '.svg'), svg.trim() + '\n');
  // Cuándo empieza cada nota (en negras desde el principio), para el cursor de assets/js/noche-de-paz.js
  const tm = tk.renderToTimemap({ includeRests: false }).filter((e) => e.on && e.on.length).map((e) => [e.qstamp, e.on]);
  fs.writeFileSync(path.join(out, nombre + '.json'), JSON.stringify(tm) + '\n');
  console.log(nombre, 'páginas', n, 'px', w, h);
}
