'use strict';
/**
 * Fichas imprimibles de digitaciones (A4, una cara) para los instrumentos de pistones.
 *
 *   node tools/generate-fichas-digitaciones.js trompeta
 *   node tools/generate-fichas-digitaciones.js --todos
 *   node tools/generate-fichas-digitaciones.js trompeta --png=DIR
 *
 * Dos hojas por instrumento:
 *   1. La tabla completa, para el atril.
 *   2. Para rellenar: la misma tabla con la columna de pistones vacia, para
 *      escribir la digitacion de cada nota. La primera hoja hace de solucion.
 *
 * A DOS COLUMNAS: 31 notas en una sola columna no caben en A4 con cabecera y
 * leyenda. Partidas en dos, sobra sitio y se lee mejor desde el atril.
 *
 * Los datos salen del MISMO sitio que la tabla de la pagina
 * (tools/gen_tabla_digitaciones.js, que a su vez los saca del motor del
 * diagrama), asi que las tres cosas no pueden contradecirse.
 */
const path = require('path');
const fs = require('fs');

const RAIZ = path.join(__dirname, '..');
/* --lang=en (o TM_LANG=en): edicion inglesa; escribe en assets/img/en/... y traduce los textos. Sin la opcion, la salida es identica a la de siempre. */
const EN = process.argv.includes('--lang=en') || process.env.TM_LANG === 'en';
const T = (es, en) => (EN ? en : es);
const OUT_DIR = path.join(RAIZ, 'assets/img', EN ? 'en' : '', 'digitaciones/fichas');
const ORD_EN = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'));
const ORD = (n) => (EN ? ORD_EN(n) : n + '.º');
const LETRA_EN = { Do: 'C', Re: 'D', Mi: 'E', Fa: 'F', Sol: 'G', La: 'A', Si: 'B' };
const enNota = (x) => (EN ? String(x).replace(/^(Sol|Do|Re|Mi|Fa|La|Si)/, (m) => LETRA_EN[m]) : x);

const INSTRUMENTOS = {
  trompeta:   { transpone: -2, clef: 'sol', nombre: 'la trompeta en Si♭', corto: 'trompeta',
                pagina: '/diccionario-musical/notas-de-la-trompeta/' },
  fliscorno:  { transpone: -2, clef: 'sol', nombre: 'el fliscorno en Si♭', de: 'del fliscorno en Si♭', corto: 'fliscorno',
                pagina: '/diccionario-musical/notas-del-fliscorno/' },
  // No transpone: en la tradicion española se lee a sonido real en clave de fa.
  bombardino: { transpone: 0,  clef: 'fa', nombre: 'el bombardino', de: 'del bombardino', corto: 'bombardino',
                notaPie: ['Por debajo del Mi₂, digitaciones para bombardino compensado.', 'Below E₂, fingerings for a compensating euphonium.'],
                pagina: '/diccionario-musical/notas-del-bombardino/' },
  tuba:       { transpone: 0,  clef: 'fa', nombre: 'la tuba', corto: 'tuba',
                pagina: '/diccionario-musical/notas-de-la-tuba/' },
  // Trompa DOBLE: dos digitaciones por nota (lado de Fa y de Si♭) y la clave cambia con la altura (fa por
  // debajo de Do4, sol desde Do4). Son 49 notas: dos hojas A4, una por clave. Suena una 5.ª justa mas grave.
  trompa:     { transpone: -7, doble: true, nombre: 'la trompa doble en Fa/Si♭', corto: 'trompa',
                pagina: '/diccionario-musical/notas-de-la-trompa/', mm: 1.7 },
  // Corneta de palometa (Do/Re♭): sin pistones; 16 notas = armonicos 3.º a 10.º de dos series. Una hoja, tabla armonico x serie.
  corneta:    { transpone: 0, corneta: true, clef: 'solc', nombre: 'la corneta Do/Re♭', de: 'de la corneta Do/Re♭', corto: 'corneta',
                pagina: '/diccionario-musical/notas-de-la-corneta/', motor: 'tmCornetaEngine', mm: 1.8 },
  // Trombones de VARA: posicion de la vara (1.ª a 7.ª) y armonico; el bajo anade dos valvulas. No transponen.
  trombon:    { transpone: 0, vara: true, clef: 'fa', nombre: 'el trombón de varas (tenor, en Si♭)', de: 'del trombón de varas (tenor, en Si♭)', corto: 'trombón',
                pagina: '/diccionario-musical/notas-del-trombon/', motor: 'tmTrombonEngine' },
  'trombon-bajo': { transpone: 0, vara: true, valvulas: true, clef: 'fa', nombre: 'el trombón bajo', de: 'del trombón bajo', corto: 'trombón bajo',
                pagina: '/diccionario-musical/notas-del-trombon-bajo/', motor: 'tmTrombonBajoEngine', mm: 1.15 },
};

/* Nombres y paginas en ingles (solo con --lang=en). */
const EN_INFO = {
  trompeta: { nombre: 'the B♭ trumpet', corto: 'trumpet', pagina: '/en/music-dictionary/instruments/trumpet-notes/' },
  fliscorno: { nombre: 'the B♭ flugelhorn', corto: 'flugelhorn', pagina: '/en/music-dictionary/instruments/flugelhorn-notes/' },
  bombardino: { nombre: 'the euphonium', corto: 'euphonium', pagina: '/en/music-dictionary/instruments/euphonium-notes/' },
  tuba: { nombre: 'the tuba', corto: 'tuba', pagina: '/en/music-dictionary/instruments/tuba-notes/' },
  trompa: { nombre: 'the double horn in F/B♭', corto: 'horn', pagina: '/en/music-dictionary/instruments/horn-notes/' },
  corneta: { nombre: 'the C/D♭ palometa corneta', de: 'of the C/D♭ palometa corneta', corto: 'corneta', pagina: '/en/music-dictionary/instruments/cornet-notes/' },
  trombon: { nombre: 'the slide trombone (tenor, in B♭)', de: 'of the slide trombone (tenor, in B♭)', corto: 'trombone', pagina: '/en/music-dictionary/instruments/trombone-notes/' },
  'trombon-bajo': { nombre: 'the bass trombone', de: 'of the bass trombone', corto: 'bass trombone', pagina: '/en/music-dictionary/instruments/bass-trombone-notes/' },
};
if (EN) Object.keys(EN_INFO).forEach((k) => Object.assign(INSTRUMENTOS[k], EN_INFO[k]));
const CLAVE_EN = { sol: 'treble', fa: 'bass', solc: 'treble' };

const SHARP = EN ? ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'] : ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
const FLAT = EN ? ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'] : ['Do', 'Re♭', 'Re', 'Mi♭', 'Mi', 'Fa', 'Sol♭', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇' };
const sub = (n) => String(n).split('').map((c) => SUB[c] || c).join('');

function aMidi(clave) {
  const m = /^([A-Za-z]+)(#?)(-?\d+)$/.exec(clave);
  const base = { Do: 0, Re: 2, Mi: 4, Fa: 5, Sol: 7, La: 9, Si: 11 }[m[1]];
  return (Number(m[3]) + 1) * 12 + base + (m[2] ? 1 : 0);
}
function nombre(midi) {
  const i = ((midi % 12) + 12) % 12;
  const o = sub(Math.floor(midi / 12) - 1);
  return SHARP[i] === FLAT[i] ? [SHARP[i] + o, null] : [SHARP[i] + o, FLAT[i] + o];
}

function leerMotor(inst) {
  const src = fs.readFileSync(path.join(RAIZ, 'assets/js/digitaciones-' + inst + '-engine.js'), 'utf8');
  const caja = {};
  for (const [nom, re] of [['FING', /var FING = \{[\s\S]*?\n  \};/],
    ['ORDEN', /var ORDEN = \[[\s\S]*?\];/], ['KEYS', /var KEYS = \[[\s\S]*?\n  \];/]]) {
    // eslint-disable-next-line no-eval
    eval(src.match(re)[0].replace('var ' + nom, 'caja.' + nom));
  }
  return caja;
}

/* Trompa doble: CHART del motor = { 'Do2': '0|13', ... } (lado de Fa | lado de Si♭; '-' = no se toca por ese lado).
   El lado de Fa lleva SIEMPRE el pulgar (4.º rotor) pulsado; el de Si♭, suelto. Dibujo: rotores 1, 2, 3 y 4. */
function datosDoble(inst) {
  const cfg = INSTRUMENTOS[inst];
  const src = fs.readFileSync(path.join(RAIZ, 'assets/js/digitaciones-trompa-engine.js'), 'utf8');
  const caja = {};
  // eslint-disable-next-line no-eval
  eval(src.match(/var CHART = [{][^}]*[}];/)[0].replace('var CHART', 'caja.CHART'));
  const lado = (v, pulgar) => {
    if (v === '-') return null;
    const dedos = v === '0' ? [] : v.split('');
    return [dedos.indexOf('1') > -1, dedos.indexOf('2') > -1, dedos.indexOf('3') > -1, !!pulgar];
  };
  const filas = Object.keys(caja.CHART).map((clave) => {
    const midi = aMidi(clave);
    const [esc, escBem] = nombre(midi);
    const [pf, ps] = caja.CHART[clave].split('|');
    const [sue, sueBem] = nombre(midi + cfg.transpone);
    return { clave, esc, escBem, clef: midi < 60 ? 'fa' : 'sol', fa: lado(pf, true), sib: lado(ps, false), sue, sueBem };
  });
  pentagramasDe(inst, filas).forEach((p, i) => { filas[i].pent = p; });
  return { cfg, filas };
}

/* Trombones de vara: FING = { 'Mi2': { pos: 7, harm: 2 }, ... } (en el bajo, el registro grave lleva valves: 'F' | 'Gb' | 'both'
   y no armonico) y ORDEN. Mismo origen que la tabla de la pagina (tools/gen_tabla_digitaciones.js). */
function datosVara(inst) {
  const cfg = INSTRUMENTOS[inst];
  const src = fs.readFileSync(path.join(RAIZ, 'assets/js/digitaciones-' + inst + '-engine.js'), 'utf8');
  const caja = {};
  for (const nom of ['FING', 'ORDEN']) {
    const ini = src.indexOf('var ' + nom + ' = ');
    const fin = src.indexOf(nom === 'FING' ? '};' : '];', ini) + 2;
    // eslint-disable-next-line no-eval
    eval(src.slice(ini, fin).replace('var ' + nom, 'caja.' + nom));
  }
  const filas = caja.ORDEN.map((clave) => {
    const midi = aMidi(clave);
    const [esc, escBem] = nombre(midi);
    const d = caja.FING[clave];
    return { clave, esc, escBem, clef: 'fa', pos: d.pos, harm: d.harm || null, valves: d.valves || null };
  });
  pentagramasDe(inst, filas).forEach((p, i) => { filas[i].pent = p; });
  return { cfg, filas };
}

/* Corneta: NOTES del motor = [{ n:'Sol4', lbl:'Sol₄', s:'do'|'reb', h: armonico 3..10, calante? }, ...]. */
function datosCorneta(inst) {
  const cfg = INSTRUMENTOS[inst];
  const src = fs.readFileSync(path.join(RAIZ, 'assets/js/digitaciones-corneta-engine.js'), 'utf8');
  const ini = src.indexOf('var NOTES = ');
  const fin = src.indexOf('];', ini) + 2;
  const caja = {};
  // eslint-disable-next-line no-eval
  eval(src.slice(ini, fin).replace('var NOTES', 'caja.NOTES'));
  const filas = caja.NOTES.map((o) => ({ clave: o.n, clef: cfg.clef, lbl: enNota(o.lbl), serie: o.s, h: o.h, calante: !!o.calante }));
  pentagramasDe(inst, filas).forEach((p, i) => { filas[i].pent = p; });
  return { cfg, filas };
}

function datos(inst) {
  if (INSTRUMENTOS[inst].corneta) return datosCorneta(inst);
  if (INSTRUMENTOS[inst].vara) return datosVara(inst);
  if (INSTRUMENTOS[inst].doble) return datosDoble(inst);
  const cfg = INSTRUMENTOS[inst];
  const { FING, ORDEN, KEYS } = leerMotor(inst);
  const orden = (ORDEN && ORDEN.length ? ORDEN : Object.keys(FING)).filter((k) => FING[k]);
  const filas = orden.map((clave) => {
      const midi = aMidi(clave);
      const [esc, escBem] = nombre(midi);
      const pulsados = pulsadosDe(FING[clave]);
      const nums = pulsados.map((k) => KEYS.findIndex((x) => x.id === k) + 1).sort((a, b) => a - b);
      const [sue, sueBem] = cfg.transpone ? nombre(midi + cfg.transpone) : [null, null];
      return { clave, esc, escBem, nums, dibujo: KEYS.map((k) => pulsados.indexOf(k.id) > -1), sue, sueBem };
    });
  pentagramasDe(inst, filas).forEach((p, i) => { filas[i].pent = p; });
  return { cfg, pistones: KEYS.length, filas };
}

/* Los motores no guardan la digitacion igual: trompeta y fliscorno usan
   {keys:[...]} y bombardino y tuba el array pelado. Sin esto, en los segundos
   .keys resuelve a Array.prototype.keys (una funcion) y revienta. */
function pulsadosDe(v) {
  if (Array.isArray(v)) return v;
  return (v && Array.isArray(v.keys)) ? v.keys : [];
}


/* ---- pentagramas (SVG de Verovio, los mismos de la tabla de la pagina) ----
   En la pagina todas las notas de una clave comparten lienzo para que la
   columna quede alineada. En una hoja A4 eso no cabe: con 31-37 notas en dos
   columnas cada fila tiene que ser baja, y el lienzo comun lo manda la nota mas
   extrema (3 lineas adicionales). Aqui cada pentagrama va recortado a su
   contenido y se centra en la celda: las notas del centro ocupan poco y solo
   las extremas piden mas alto. Todos con la MISMA separacion entre lineas. */
const PENT_DIR = path.join(RAIZ, 'assets/img/digitaciones/pentagramas');
const MM_ENTRE_LINEAS = 1.25; // separacion entre lineas del pentagrama en el papel
const UNIDADES_VIEWBOX = 25;  // el viewBox exterior del SVG es el interior / 25
const ESPACIO_SVG = 180;      // unidades internas entre dos lineas

function pentagramasDe(inst, filas) {
  const cfg = INSTRUMENTOS[inst];
  const indice = JSON.parse(fs.readFileSync(path.join(PENT_DIR, 'indice.json'), 'utf8'));
  const k = (cfg.mm || MM_ENTRE_LINEAS) / ESPACIO_SVG;                 // mm por unidad interna
  return filas.map((f) => {
    const clef = f.clef || cfg.clef;
    const e = indice[clef + '|' + f.clave];
    if (!e) throw new Error('falta el pentagrama de ' + f.clave + ' en clave de ' + clef + '; corre tools/gen-pentagramas-notas.js');
    let svg = fs.readFileSync(path.join(PENT_DIR, e.f), 'utf8');
    const vb = /<svg class="definition-scale"[^>]*viewBox="0 ([-\d.]+) (\d+) (\d+)"/.exec(svg);
    const ty = Number(/class="page-margin"[^>]*transform="translate\(([\d.]+), ([\d.]+)\)"/.exec(svg)[2]);
    const lineas = [...new Set([...svg.matchAll(/<path d="M\d+ (\d+) L\d+ \d+" stroke-width="13"/g)].map((m) => Number(m[1])))].sort((a, b) => a - b);
    // Recorta el lienzo al contenido de ESTA nota: el que dejo el generador es el comun de la clave.
    const cab = [...svg.matchAll(/<(?:use|path)[^>]*transform="translate\(([\d.]+), (-?[\d.]+)\)/g)].map((m) => Number(m[2]));
    const lad = [...svg.matchAll(/<path d="M\d+ (\d+) L\d+ \d+" stroke-width="22"/g)].map((m) => Number(m[1]));
    const ys = [...lineas, ...cab, ...lad];
    const arriba = Math.min(...ys, lineas[0]) + ty - 270;       // ~hueco por encima de lo mas alto
    const abajo = Math.max(...ys, lineas[4]) + ty + 270;
    const alto = abajo - arriba;
    svg = svg
      .replace(/(<svg class="definition-scale"[^>]*viewBox=")0 [-\d.]+ (\d+) \d+"/, (m, p, w) => `${p}0 ${arriba} ${w} ${alto}"`)
      .replace(/^(<svg id="[^"]+" viewBox="0 0 [\d.]+ )[\d.]+" width="\d+" height="\d+"/, (m, p) => `${p}${alto / UNIDADES_VIEWBOX}" width="${(vb[2] * k).toFixed(2)}mm" height="${(alto * k).toFixed(2)}mm"`);
    return 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
  });
}

const LOGO = 'data:image/png;base64,' + fs.readFileSync(path.join(RAIZ, 'assets/img/2026/04/bach_favicon.png')).toString('base64');

const CSS = `
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Arial, Helvetica, sans-serif; color: #1a1a1a; background: #fff; }
  .hoja { width: 210mm; min-height: 297mm; padding: 9mm 11mm 5mm; }
  .cab { border-bottom: 2px solid #8b6914; padding-bottom: 6px; margin-bottom: 9px; }
  .cab-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; }
  .logo { width: 32px; height: 33px; flex: none; }
  .marca { font-size: 8.5pt; color: #8b6914; font-weight: bold; letter-spacing: .05em; }
  h1 { font-size: 16.5pt; margin: 3px 0; }
  .instr { font-size: 9pt; margin: 0; color: #333; line-height: 1.35; }
  .datos { display: flex; gap: 16px; font-size: 8.5pt; color: #555; margin-top: 6px; }
  .datos span { flex: 1; border-bottom: 1px solid #bbb; padding-bottom: 2px; }
  .datos span b { font-weight: normal; color: #888; }
  .cols { display: flex; gap: 7mm; }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; }
  th, td { border: 1px solid #c9bfa4; text-align: center; padding: 1.6mm 1mm; font-size: 9pt; }
  thead th { background: #8b6914; color: #fff; font-size: 8.5pt; border-color: #6d5210; }
  thead th small { display: block; font-weight: normal; letter-spacing: .3em; font-size: 7pt; }
  td.nota { font-weight: bold; text-align: left; padding-left: 3mm; }
  td.nota small, td.suena small { display: block; font-size: 7pt; font-weight: normal; color: #8a7c5c; }
  td.pent { padding: .5mm 1mm; }
  td.pent img { display: block; margin: 0 auto; }
  td.dib { font-family: 'DejaVu Sans', Arial, sans-serif; letter-spacing: .22em; }
  td.suena { color: #555; font-size: 8.5pt; }
  td.hueco { background: #fff; }
  tr.aire td { background: #f6f1e4; }
  .leyenda { margin-top: 8px; font-size: 8.5pt; color: #444; line-height: 1.45; }
  .leyenda b { color: #8b6914; }
  .pie { margin-top: 7px; border-top: 1px solid #ddd; padding-top: 5px; font-size: 7.5pt; color: #888; display: flex; justify-content: space-between; }
  .sol-tag { display: inline-block; background: #8b6914; color: #fff; font-size: 8pt; font-weight: bold; padding: 1px 7px; border-radius: 3px; vertical-align: middle; margin-left: 8px; }
`;

function tablaHtml(filas, cfg, pistones, rellenar) {
  // En la hoja de referencia no hay «Cuáles»: el dibujo de los pistones lo dice todo.
  // En la de completar si, porque se rellena con los dos (dibujo y numeros).
  const anchos = rellenar ? (cfg.transpone ? [16, 28, 20, 23, 13] : [20, 28, 24, 28])
    : (cfg.transpone ? [18, 34, 28, 20] : [24, 40, 36]);
  const cab = `<thead><tr><th style="width:${anchos[0]}%">${T('Nota', 'Note')}</th>`
    + `<th style="width:${anchos[1]}%">${T('Pentagrama', 'Staff')}<small>${EN ? CLAVE_EN[cfg.clef] + ' clef' : 'clave de ' + cfg.clef}</small></th>`
    + `<th style="width:${anchos[2]}%">${T('Pistones', 'Valves')}<small>${Array.from({ length: pistones }, (_, i) => i + 1).join(' ')}</small></th>`
    + (rellenar ? `<th style="width:${anchos[3]}%">${T('Cuáles', 'Which')}</th>` : '')
    + (cfg.transpone ? `<th style="width:${anchos[rellenar ? 4 : 3]}%">${T('Suena', 'Sounds')}</th>` : '') + '</tr></thead>';
  const tr = filas.map((f) => {
    const texto = f.nums.length === 0 ? 'al aire'
      : f.nums.length === 1 ? f.nums[0] + '.º'
        : f.nums.slice(0, -1).map((x) => x + '.º').join(', ') + ' y ' + f.nums[f.nums.length - 1] + '.º';
    const dib = f.dibujo.map((on) => (on ? '●' : '○')).join('');
    return `<tr${f.nums.length === 0 && !rellenar ? ' class="aire"' : ''}>`
      + `<td class="nota">${f.esc}${f.escBem ? `<small>${f.escBem}</small>` : ''}</td>`
      + `<td class="pent"><img src="${f.pent}" alt=""></td>`
      + `<td class="dib${rellenar ? ' hueco' : ''}">${rellenar ? '' : dib}</td>`
      + (rellenar ? '<td class="hueco"></td>' : '')
      + (cfg.transpone ? `<td class="suena">${f.sue}${f.sueBem ? `<small>${f.sueBem}</small>` : ''}</td>` : '')
      + '</tr>';
  });
  return `<table>${cab}<tbody>${tr.join('')}</tbody></table>`;
}

/* ---- trompa doble: dos hojas (clave de fa y clave de sol), cada una a dos columnas ---- */
function tablaDobleHtml(filas, rellenar) {
  const rot = '1 2 3 4';
  const cab = `<thead><tr><th style="width:14%">${T('Nota', 'Note')}</th>`
    + `<th style="width:28%">${T('Pentagrama', 'Staff')}</th>`
    + `<th style="width:21%">${T('Lado de Fa', 'F side')}<small>${T('pulgar pulsado', 'thumb pressed')}</small><small>${rot}</small></th>`
    + `<th style="width:21%">${T('Lado de Si♭', 'B♭ side')}<small>${T('pulgar suelto', 'thumb released')}</small><small>${rot}</small></th>`
    + `<th style="width:16%">${T('Suena', 'Sounds')}</th></tr></thead>`;
  const dib = (l) => (l === null ? '<span class="na">—</span>' : l.map((on) => (on ? '●' : '○')).join(''));
  const tr = filas.map((f) => '<tr>'
    + `<td class="nota">${f.esc}${f.escBem ? `<small>${f.escBem}</small>` : ''}</td>`
    + `<td class="pent"><img src="${f.pent}" alt=""></td>`
    + (rellenar ? '<td class="dib hueco"></td><td class="dib hueco"></td>'
      : `<td class="dib">${dib(f.fa)}</td><td class="dib">${dib(f.sib)}</td>`)
    + `<td class="suena">${f.sue}${f.sueBem ? `<small>${f.sueBem}</small>` : ''}</td>`
    + '</tr>');
  return `<table>${cab}<tbody>${tr.join('')}</tbody></table>`;
}

function htmlDoble(inst, rellenar) {
  const { cfg, filas } = datos(inst);
  const grupos = [['fa', T('Notas graves, en clave de fa', 'Low notes, in bass clef')], ['sol', T('Notas agudas, en clave de sol', 'High notes, in treble clef')]]
    .map(([clef, rotulo]) => ({ rotulo, filas: filas.filter((f) => f.clef === clef) }));
  const titulo = EN ? (rellenar ? `Fingerings for ${cfg.nombre}: fill them in` : `Fingerings for ${cfg.nombre}`)
    : (rellenar ? `Digitaciones ${cfg.de || 'de ' + cfg.nombre}: complétalas` : `Digitaciones ${cfg.de || 'de ' + cfg.nombre}`);
  const instr = EN ? (rellenar
    ? 'Write which rotors must be pressed for each note, on the F side (thumb pressed) and on the B♭ side (thumb released): ● pressed, ○ released. If a note is not played on one side, draw a dash. The "Sounds" column is given as a hint.'
    : `The ${filas.length} notes of the double horn, with their two fingerings. ● is a pressed rotor and ○ a released one; 1, 2 and 3 are the finger rotors and 4 is the thumb rotor, which switches sides. "—": that note is not played on that side.`)
    : rellenar
    ? 'Escribe qué rotores hay que pulsar en cada nota, por el lado de Fa (pulgar pulsado) y por el de Si♭ (pulgar suelto): ● pulsado, ○ suelto. Si una nota no se toca por un lado, pon una raya. La columna «Suena» te la damos como pista.'
    : `Las ${filas.length} notas de la trompa doble, con sus dos digitaciones. ● es rotor pulsado y ○ suelto; 1, 2 y 3 son los de los dedos y 4 es el del pulgar, que cambia de lado. «—»: esa nota no se toca por ese lado.`;
  const hojas = grupos.map((g, i) => {
    const corte = Math.ceil(g.filas.length / 2);
    return `<div class="hoja${i ? ' ultima' : ''}">
  <div class="cab">
    <div class="cab-top">
      <div>
        <div class="marca">${T('TEORÍA MUSICAL · HOJA', 'MUSIC THEORY · SHEET')} ${i + 1} ${T('DE', 'OF')} ${grupos.length}</div>
        <h1>${titulo}${rellenar ? '' : `<span class="sol-tag">${T('referencia', 'reference')}</span>`}</h1>
        <p class="instr"><b>${g.rotulo}</b> (${g.filas.length} ${T('notas', 'notes')}). ${instr}</p>
      </div>
      <img class="logo" src="${LOGO}" alt="">
    </div>
    ${rellenar ? `<div class="datos"><span><b>${T('Nombre:', 'Name:')}</b></span><span><b>${T('Curso:', 'Class:')}</b></span><span><b>${T('Fecha:', 'Date:')}</b></span></div>` : ''}
  </div>
  <div class="cols">
    <div style="flex:1">${tablaDobleHtml(g.filas.slice(0, corte), rellenar)}</div>
    <div style="flex:1">${tablaDobleHtml(g.filas.slice(corte), rellenar)}</div>
  </div>
  <div class="leyenda">
${EN ? `    <p><b>It is a transposing instrument:</b> the horn in F sounds a <b>perfect 5th lower</b> than written. A <b>written C₄</b> sounds an <b>F₃</b>.</p>
    <p><b>F♯ and G♭ are the same note</b>, only the way it is written changes with the key. The subscripts are the octave. This is the best-in-tune fingering on each side; the player chooses whichever sounds best.</p>` : `    <p><b>Es un instrumento transpositor:</b> la trompa en Fa suena una <b>quinta justa más grave</b> de lo escrito. Un <b>Do₄ escrito</b> suena un <b>Fa₃</b>.</p>
    <p><b>Fa♯ y Sol♭ son la misma nota</b>, solo cambia cómo se escribe según la tonalidad. Los subíndices son la octava. Es la digitación más afinada de cada lado; el intérprete elige la que suene mejor.</p>`}
  </div>
  <div class="pie"><span>${T('Digitaciones de ' + cfg.corto, 'Fingerings: ' + cfg.corto)}${rellenar ? T(' · para completar', ' · to complete') : ''} · teoriamusical.com.es${cfg.pagina}</span><span>teoriamusical.com.es</span></div>
</div>`;
  }).join('');
  return `<!DOCTYPE html><html lang="${EN ? 'en' : 'es'}"><head><meta charset="utf-8"><style>${CSS} .hoja { page-break-after: always; } .hoja.ultima { page-break-after: auto; } td.dib .na { color: #aaa; }</style></head><body>${hojas}</body></html>`;
}

/* ---- trombones de vara: una hoja a dos columnas (posicion de la vara, armonico y, en el bajo, valvulas) ---- */
const VALV_TXT = { F: 'F', Gb: 'G♭', both: 'F + G♭' };
function tablaVaraHtml(filas, cfg, rellenar) {
  const anchos = cfg.valvulas ? [14, 24, 28, 17, 17] : [17, 30, 31, 22];
  const cab = `<thead><tr><th style="width:${anchos[0]}%">${T('Nota', 'Note')}</th>`
    + `<th style="width:${anchos[1]}%">${T('Pentagrama', 'Staff')}</th>`
    + `<th style="width:${anchos[2]}%">${T('Posición', 'Position')}<small style="letter-spacing:.08em">1 2 3 4 5 6 7</small></th>`
    + `<th style="width:${anchos[3]}%">${T('Armónico', 'Harmonic')}</th>`
    + (cfg.valvulas ? `<th style="width:${anchos[4]}%">${T('Válvulas', 'Valves')}</th>` : '') + '</tr></thead>';
  const tr = filas.map((f) => '<tr>'
    + `<td class="nota">${f.esc}${f.escBem ? `<small>${f.escBem}</small>` : ''}</td>`
    + `<td class="pent"><img src="${f.pent}" alt=""></td>`
    + (rellenar ? '<td class="dib hueco"></td><td class="hueco"></td>'
      : `<td class="dib">${[1, 2, 3, 4, 5, 6, 7].map((k) => (k === f.pos ? '●' : '○')).join('')}</td><td>${f.harm ? ORD(f.harm) : '—'}</td>`)
    + (cfg.valvulas ? `<td${rellenar ? ' class="hueco"' : ''}>${rellenar ? '' : (f.valves ? VALV_TXT[f.valves] : '—')}</td>` : '')
    + '</tr>');
  return `<table>${cab}<tbody>${tr.join('')}</tbody></table>`;
}

function htmlVara(inst, rellenar) {
  const { cfg, filas } = datos(inst);
  const corte = Math.ceil(filas.length / 2);
  const titulo = EN ? (rellenar ? `Positions ${cfg.de}: fill them in` : `Positions ${cfg.de}`) : (rellenar ? `Posiciones ${cfg.de}: complétalas` : `Posiciones ${cfg.de}`);
  const instr = EN ? (rellenar
    ? `Write which slide position (1st to 7th) each note is played in: mark the position with a circle ● and write the harmonic${cfg.valvulas ? ' and, in the low register, which valves to use' : ''}. The notes are the written ones.`
    : `The ${filas.length} notes of the usual range with their slide position. ● marks the position: 1st is the slide pulled in and 7th the most extended.`)
    : rellenar
    ? `Escribe en qué posición de la vara (1.ª a 7.ª) se toca cada nota: marca con un círculo ● la posición y anota el armónico${cfg.valvulas ? ' y, en el registro grave, qué válvulas hay que usar' : ''}. Las notas son las escritas.`
    : `Las ${filas.length} notas del registro habitual con su posición de vara. ● marca la posición: la 1.ª es la vara recogida y la 7.ª, la más extendida.`;
  return `<!DOCTYPE html><html lang="${EN ? 'en' : 'es'}"><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="hoja">
  <div class="cab">
    <div class="cab-top">
      <div>
        <div class="marca">${T('TEORÍA MUSICAL', 'MUSIC THEORY')}</div>
        <h1>${titulo}${rellenar ? '' : `<span class="sol-tag">${T('referencia', 'reference')}</span>`}</h1>
        <p class="instr">${instr}</p>
      </div>
      <img class="logo" src="${LOGO}" alt="">
    </div>
    ${rellenar ? `<div class="datos"><span><b>${T('Nombre:', 'Name:')}</b></span><span><b>${T('Curso:', 'Class:')}</b></span><span><b>${T('Fecha:', 'Date:')}</b></span></div>` : ''}
  </div>
  <div class="cols">
    <div style="flex:1">${tablaVaraHtml(filas.slice(0, corte), cfg, rellenar)}</div>
    <div style="flex:1">${tablaVaraHtml(filas.slice(corte), cfg, rellenar)}</div>
  </div>
  <div class="leyenda">
${EN ? `    <p>Each position lowers the note by a half step. The exact note is also chosen with the <b>harmonic</b> (the lip position): that is why the same position serves for several notes.${cfg.valvulas ? ' The low register of the bass trombone is played with the <b>valves</b> (F, G♭ or both together, which give D).' : ''}</p>
    <p><b>The ${cfg.valvulas ? 'bass trombone' : 'trombone'} does not transpose</b>: what is written is what sounds. <b>F♯ and G♭ are the same note</b>; that is why the altered notes carry both names. The subscripts are the octave.</p>` : `    <p>Cada posición baja la nota un semitono. La nota concreta se elige además con el <b>armónico</b> (la posición de los labios): por eso la misma posición sirve para varias notas.${cfg.valvulas ? ' El registro grave del trombón bajo se toca con las <b>válvulas</b> (F, G♭ o las dos juntas, que dan Re).' : ''}</p>
    <p><b>${cfg.valvulas ? 'El trombón bajo' : 'El trombón'} no transpone</b>: lo escrito es lo que suena. <b>Fa♯ y Sol♭ son la misma nota</b>; por eso las alteradas llevan los dos nombres. Los subíndices son la octava.</p>`}
  </div>
  <div class="pie"><span>${T('Posiciones del ' + cfg.corto, cfg.corto[0].toUpperCase() + cfg.corto.slice(1) + ' positions')}${rellenar ? T(' · para completar', ' · to complete') : ''} · teoriamusical.com.es${cfg.pagina}</span><span>teoriamusical.com.es</span></div>
</div></body></html>`;
}

/* ---- corneta: una hoja, armonico x serie, con la nota dibujada (en la de completar, sin nombre) ---- */
function htmlCorneta(inst, rellenar) {
  const { cfg, filas } = datos(inst);
  const celda = (f) => `<td class="cor"><img src="${f.pent}" alt="">${rellenar
    ? `<div class="nom hueco-nom">${T('Nota', 'Note')}: </div>`
    : `<div class="nom">${f.lbl}${f.calante ? `<small>${T('calante', 'flat')}</small>` : ''}</div>`}</td>`;
  const tr = [];
  for (let h = 3; h <= 10; h++) {
    const a = filas.find((f) => f.h === h && f.serie === 'do'), b = filas.find((f) => f.h === h && f.serie === 'reb');
    tr.push(`<tr><td class="nota">${ORD(h)}</td>${celda(a)}${celda(b)}</tr>`);
  }
  const titulo = EN ? (rellenar ? `The notes ${cfg.de}: fill them in` : `The notes ${cfg.de}`) : (rellenar ? `Las notas ${cfg.de}: complétalas` : `Las notas ${cfg.de}`);
  const instr = EN ? (rellenar
    ? 'Write the name of each note (with its octave as a subscript, for example G₄). The two series alternate: each note is a half step from the one beside it. The reference sheet works as the answer key.'
    : `The ${filas.length} notes of the palometa corneta: harmonics 3rd to 10th of each series. With the palometa in C you get the harmonics of C; turned, those of D♭.`)
    : rellenar
    ? 'Escribe el nombre de cada nota (con su octava en subíndice, por ejemplo Sol₄). Las dos series se alternan: cada nota está a un semitono de la de al lado. La hoja de referencia hace de solucionario.'
    : `Las ${filas.length} notas de la corneta de palometa: los armónicos 3.º a 10.º de cada serie. Con la palometa en do suenan los armónicos de Do; girada, los de Re♭.`;
  return `<!DOCTYPE html><html lang="${EN ? 'en' : 'es'}"><head><meta charset="utf-8"><style>${CSS}
  td.cor { text-align: center; padding: 1.2mm 2mm; }
  td.cor img { display: block; margin: 0 auto 1mm; }
  td.cor .nom { font-weight: bold; font-size: 11pt; }
  td.cor .nom small { display: block; font-size: 7.5pt; font-weight: normal; color: #a05a00; }
  td.cor .hueco-nom { font-weight: normal; font-size: 10pt; color: #888; border-bottom: 1px solid #bbb; width: 70%; margin: 1mm auto 0; text-align: left; height: 6mm; }
  td.nota { text-align: center; padding-left: 1mm; font-size: 12pt; }
  </style></head><body>
<div class="hoja">
  <div class="cab">
    <div class="cab-top">
      <div>
        <div class="marca">${T('TEORÍA MUSICAL', 'MUSIC THEORY')}</div>
        <h1>${titulo}${rellenar ? '' : `<span class="sol-tag">${T('referencia', 'reference')}</span>`}</h1>
        <p class="instr">${instr}</p>
      </div>
      <img class="logo" src="${LOGO}" alt="">
    </div>
    ${rellenar ? `<div class="datos"><span><b>${T('Nombre:', 'Name:')}</b></span><span><b>${T('Curso:', 'Class:')}</b></span><span><b>${T('Fecha:', 'Date:')}</b></span></div>` : ''}
  </div>
  <table><thead><tr><th style="width:16%">${T('Armónico', 'Harmonic')}</th><th>${T('Palometa en do', 'Palometa in C')}<small>${T('serie de Do', 'C series')}</small></th><th>${T('Palometa girada', 'Palometa turned')}<small>${T('serie de Re♭', 'D♭ series')}</small></th></tr></thead><tbody>${tr.join('')}</tbody></table>
  <div class="leyenda">
${EN ? `    <p>The corneta <b>has no valves</b>: it only gives the sounds of the harmonic series of its tube. The palometa (the lever) diverts the air through the bomba and changes the series; the harmonic is chosen with the lips. The <b>7th harmonic</b> naturally sounds low (<i>flat</i>) and is hardly used.</p>
    <p>The corneta is written in <b>treble clef</b> and does not transpose. The subscripts are the octave.</p>` : `    <p>La corneta <b>no tiene pistones</b>: solo da los sonidos de la serie armónica de su tubo. La palometa (la llave) desvía el aire por la bomba y cambia de serie; el armónico se elige con los labios. El <b>7.º armónico</b> suena naturalmente bajo (<i>calante</i>) y apenas se usa.</p>
    <p>La corneta se escribe en <b>clave de sol</b> y no transpone. Los subíndices son la octava.</p>`}
  </div>
  <div class="pie"><span>${T('Notas ' + cfg.de, 'Notes ' + cfg.de)}${rellenar ? T(' · para completar', ' · to complete') : ''} · teoriamusical.com.es${cfg.pagina}</span><span>teoriamusical.com.es</span></div>
</div></body></html>`;
}

function html(inst, rellenar) {
  if (INSTRUMENTOS[inst].corneta) return htmlCorneta(inst, rellenar);
  if (INSTRUMENTOS[inst].vara) return htmlVara(inst, rellenar);
  if (INSTRUMENTOS[inst].doble) return htmlDoble(inst, rellenar);
  const { cfg, filas, pistones } = datos(inst);
  const corte = Math.ceil(filas.length / 2);
  const titulo = EN ? (rellenar ? `Fingerings for ${cfg.nombre}: fill them in` : `Fingerings for ${cfg.nombre}`)
    : rellenar
    ? `Digitaciones ${cfg.de || 'de ' + cfg.nombre}: complétalas`
    : `Digitaciones ${cfg.de || 'de ' + cfg.nombre}`;
  const instr = EN ? (rellenar
    ? 'Write which valves must be pressed for each note: first by drawing them (● pressed, ○ released) and then with their number.' + (cfg.transpone ? ' The "Sounds" column is given as a hint, because it is the hardest one.' : '')
    : `The ${filas.length} notes of the usual range with their fingering. ● is a pressed valve and ○ a released one, in the order they lie under your fingers.`)
    : rellenar
    ? 'Escribe qué pistones hay que pulsar en cada nota: primero dibujándolos (● pulsado, ○ suelto) y luego con su número. La columna «Suena» te la damos como pista, porque es la que más cuesta.'
    : `Las ${filas.length} notas del registro habitual con su digitación. ● es pistón pulsado y ○ suelto, en el orden en que los tienes bajo los dedos.`;

  return `<!DOCTYPE html><html lang="${EN ? 'en' : 'es'}"><head><meta charset="utf-8"><style>${CSS}${filas.length > 34 ? '.hoja table th, .hoja table td { padding-top: .7mm; padding-bottom: .7mm; } .hoja table td.pent { padding-top: 0; padding-bottom: 0; }' : ''}</style></head><body>
<div class="hoja">
  <div class="cab">
    <div class="cab-top">
      <div>
        <div class="marca">${T('TEORÍA MUSICAL', 'MUSIC THEORY')}</div>
        <h1>${titulo}${rellenar ? '' : `<span class="sol-tag">${T('referencia', 'reference')}</span>`}</h1>
        <p class="instr">${instr}</p>
      </div>
      <img class="logo" src="${LOGO}" alt="">
    </div>
    ${rellenar ? `<div class="datos"><span><b>${T('Nombre:', 'Name:')}</b></span><span><b>${T('Curso:', 'Class:')}</b></span><span><b>${T('Fecha:', 'Date:')}</b></span></div>` : ''}
  </div>

  <div class="cols">
    <div style="flex:1">${tablaHtml(filas.slice(0, corte), cfg, pistones, rellenar)}</div>
    <div style="flex:1">${tablaHtml(filas.slice(corte), cfg, pistones, rellenar)}</div>
  </div>

  <div class="leyenda">
${EN ? `    <p><b>"Open"</b> means no valve pressed: the note comes from the lips alone, by adjusting the harmonic. These are the highlighted rows${rellenar ? ' on the reference sheet' : ''}.</p>
    ${cfg.transpone ? `<p><b>It is a transposing instrument:</b> what you read and what sounds are not the same note. A <b>written C</b> sounds a <b>B♭</b>, a whole step lower. In a band this matters: your C is not the saxophone's C or the tuba's.</p>` : ''}
    <p><b>F♯ and G♭ are the same note</b>, only the way it is written changes with the key. That is why the altered notes carry both names. The subscripts are the octave.${cfg.notaPie ? ' ' + cfg.notaPie[1] : ''}</p>` : `    <p><b>«Al aire»</b> es sin pulsar ningún pistón: la nota sale solo con los labios, ajustando el armónico. Son las filas resaltadas${rellenar ? ' en la hoja de referencia' : ''}.</p>
    ${cfg.transpone ? `<p><b>Es un instrumento transpositor:</b> lo que lees y lo que suena no son la misma nota. Un <b>Do escrito</b> suena un <b>Si♭</b>, un tono por debajo. En una banda esto importa: tu Do no es el Do del saxofón ni el de la tuba.</p>` : ''}
    <p><b>Fa♯ y Sol♭ son la misma nota</b>, solo cambia cómo se escribe según la tonalidad. Por eso las alteradas llevan los dos nombres. Los subíndices son la octava.${cfg.notaPie ? ' ' + cfg.notaPie[0] : ''}</p>`}
  </div>

  <div class="pie"><span>${T('Digitaciones de ' + cfg.corto, 'Fingerings: ' + cfg.corto)}${rellenar ? T(' · para completar', ' · to complete') : ''} · teoriamusical.com.es${cfg.pagina}</span><span>teoriamusical.com.es</span></div>
</div></body></html>`;
}

/* ---- el bloque de descarga en la pagina ---- */
const MARCA_INI = '<!-- FICHA-DIGITACIONES:inicio -->';
const MARCA_FIN = '<!-- FICHA-DIGITACIONES:fin -->';

function bloqueDoble(inst) {
  const cfg = INSTRUMENTOS[inst];
  const n = datos(inst).filas.length;
  const base = '/assets/img/digitaciones/fichas/ficha-digitaciones-' + inst;
  const prev = '/assets/img/digitaciones/fichas/preview-ficha-digitaciones-' + inst;
  return `${MARCA_INI}
<h2>Ficha para imprimir (PDF)</h2>
<p>La misma tabla en papel, en <strong>dos hojas de A4</strong> (las notas graves, en clave de fa, y las agudas, en clave de sol), con las dos digitaciones de cada nota: lado de Fa y lado de Si♭. Y otras <strong>dos hojas para completar</strong>: las ${n} notas con las columnas de los rotores en blanco, para escribir tú la digitación. Las hojas de referencia hacen de solucionario.</p>
<figure class="tm-staff">
  <a href="${base}.pdf" target="_blank" rel="noopener"><picture><source type="image/webp" srcset="${prev}.webp"><img src="${prev}.png" width="300" height="424" loading="lazy" alt="Ficha imprimible en PDF con las digitaciones de la trompa doble, lado de Fa y lado de Si bemol"></picture></a>
  <figcaption>Primera hoja de dos: las notas graves de la trompa con sus dos digitaciones.</figcaption>
</figure>
<p><a class="tm-btn tm-btn-dorado" href="${base}.pdf" target="_blank" rel="noopener">Descargar las digitaciones (PDF, 2 hojas)</a>
<a class="tm-btn" href="${base}-rellenar.pdf" target="_blank" rel="noopener">Descargar las hojas para completar (PDF, 2 hojas)</a></p>
${MARCA_FIN}`;
}

function bloqueVara(inst) {
  const cfg = INSTRUMENTOS[inst];
  const n = datos(inst).filas.length;
  const base = '/assets/img/digitaciones/fichas/ficha-digitaciones-' + inst;
  const prev = '/assets/img/digitaciones/fichas/preview-ficha-digitaciones-' + inst;
  return `${MARCA_INI}
<h2>Ficha para imprimir (PDF)</h2>
<p>La misma tabla en papel, en una cara de A4 a dos columnas, para el atril. Y una <strong>segunda hoja para completar</strong>: las ${n} notas con las columnas de la posición de la vara${cfg.valvulas ? ', el armónico y las válvulas' : ' y el armónico'} en blanco, para escribirlas tú. La hoja de referencia hace de solucionario.</p>
<figure class="tm-staff">
  <a href="${base}.pdf" target="_blank" rel="noopener"><picture><source type="image/webp" srcset="${prev}.webp"><img src="${prev}.png" width="300" height="424" loading="lazy" alt="Ficha imprimible en PDF con las posiciones de la vara del ${cfg.corto}"></picture></a>
  <figcaption>Hoja A4 con las ${n} notas y su posición de vara.</figcaption>
</figure>
<p><a class="tm-btn tm-btn-dorado" href="${base}.pdf" target="_blank" rel="noopener">Descargar las posiciones (PDF)</a>
<a class="tm-btn" href="${base}-rellenar.pdf" target="_blank" rel="noopener">Descargar la hoja para completar (PDF)</a></p>
${MARCA_FIN}`;
}

function bloqueCorneta(inst) {
  const cfg = INSTRUMENTOS[inst];
  const n = datos(inst).filas.length;
  const base = '/assets/img/digitaciones/fichas/ficha-digitaciones-' + inst;
  const prev = '/assets/img/digitaciones/fichas/preview-ficha-digitaciones-' + inst;
  return `${MARCA_INI}
<h2>Ficha para imprimir (PDF)</h2>
<p>La tabla de las ${n} notas de la corneta, con su pentagrama, en una cara de A4 para el atril. Y una <strong>segunda hoja para completar</strong>: los mismos pentagramas con el nombre de la nota en blanco, para practicar la lectura en clave de sol. La hoja de referencia hace de solucionario.</p>
<figure class="tm-staff">
  <a href="${base}.pdf" target="_blank" rel="noopener"><picture><source type="image/webp" srcset="${prev}.webp"><img src="${prev}.png" width="300" height="424" loading="lazy" alt="Ficha imprimible en PDF con las notas de la ${cfg.corto} y su pentagrama"></picture></a>
  <figcaption>Hoja A4 con las ${n} notas de la corneta.</figcaption>
</figure>
<p><a class="tm-btn tm-btn-dorado" href="${base}.pdf" target="_blank" rel="noopener">Descargar las notas (PDF)</a>
<a class="tm-btn" href="${base}-rellenar.pdf" target="_blank" rel="noopener">Descargar la hoja para completar (PDF)</a></p>
${MARCA_FIN}`;
}

function bloque(inst) {
  if (INSTRUMENTOS[inst].corneta) return bloqueCorneta(inst);
  if (INSTRUMENTOS[inst].vara) return bloqueVara(inst);
  if (INSTRUMENTOS[inst].doble) return bloqueDoble(inst);
  const cfg = INSTRUMENTOS[inst];
  const n = datos(inst).filas.length;
  const base = '/assets/img/digitaciones/fichas/ficha-digitaciones-' + inst;
  const prev = '/assets/img/digitaciones/fichas/preview-ficha-digitaciones-' + inst;
  return `${MARCA_INI}
<h2>Ficha para imprimir (PDF)</h2>
<p>La misma tabla en papel, en una cara de A4 a dos columnas, para el atril. Y una <strong>segunda hoja para completar</strong>: las ${n} notas con la columna de pistones en blanco, para escribir tú la digitación. La hoja de referencia hace de solución.</p>
<figure class="tm-staff">
  <a href="${base}.pdf" target="_blank" rel="noopener"><picture><source type="image/webp" srcset="${prev}.webp"><img src="${prev}.png" width="300" height="424" loading="lazy" alt="Ficha imprimible en PDF con las digitaciones de ${cfg.corto}"></picture></a>
  <figcaption>Hoja A4 con las ${n} notas y su digitación.</figcaption>
</figure>
<p><a class="tm-btn tm-btn-dorado" href="${base}.pdf" target="_blank" rel="noopener">Descargar las digitaciones (PDF)</a>
<a class="tm-btn" href="${base}-rellenar.pdf" target="_blank" rel="noopener">Descargar la hoja para completar (PDF)</a></p>
${MARCA_FIN}`;
}

/** Lo coloca DESPUES del diagrama interactivo: primero el dato, luego el juguete,
    luego el papel. Idempotente: si ya esta, lo sustituye en el sitio. */
function ponerBloque(inst) {
  const f = path.join(RAIZ, INSTRUMENTOS[inst].pagina.replace(/^\/+|\/+$/g, ''), 'index.html');
  let h = fs.readFileSync(f, 'utf8');
  const nuevo = bloque(inst);
  if (h.indexOf(MARCA_INI) > -1) {
    h = h.slice(0, h.indexOf(MARCA_INI)) + nuevo + h.slice(h.indexOf(MARCA_FIN) + MARCA_FIN.length);
    console.log(`  ${inst}: bloque de descarga sustituido`);
  } else {
    const motor = new RegExp(INSTRUMENTOS[inst].motor || ('tm' + inst[0].toUpperCase() + inst.slice(1) + 'Engine'), 'i');
    const m = motor.exec(h);
    if (!m) throw new Error(`${inst}: no encuentro el arranque del diagrama`);
    const sig = h.indexOf('<h2', m.index);
    const pos = sig > 0 ? sig : h.indexOf('</article>');
    h = h.slice(0, pos) + nuevo + String.fromCharCode(10, 10) + h.slice(pos);
    console.log(`  ${inst}: bloque de descarga insertado tras el diagrama`);
  }
  fs.writeFileSync(f, h);
}

if (require.main !== module) { module.exports = { html, datos }; return; }
if (EN && process.argv.includes('--poner')) { console.error('--poner solo vale para la edicion española'); process.exit(1); }

const { chromium } = require('playwright');
const sharp = require('sharp');

(async () => {
  const args = process.argv.slice(2);
  const quiere = args.includes('--todos') ? Object.keys(INSTRUMENTOS)
    : args.filter((a) => INSTRUMENTOS[a]);
  if (!quiere.length) { console.log('Instrumentos: ' + Object.keys(INSTRUMENTOS).join(', ') + ' (o --todos)'); process.exit(1); }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch();
  const png = (args.find((a) => a.startsWith('--png=')) || '').slice(6);
  const ALTO = Math.round(297 / 25.4 * 96);
  let avisos = 0;

  for (const inst of quiere) {
    for (const rellenar of [false, true]) {
      const page = await browser.newPage({ deviceScaleFactor: 3 });
      await page.setViewportSize({ width: 860, height: 1240 });
      await page.setContent(html(inst, rellenar));
      const nom = 'ficha-digitaciones-' + inst + (rellenar ? '-rellenar' : '');
      const pdfPath = path.join(OUT_DIR, nom + '.pdf');
      const esperadas = INSTRUMENTOS[inst].doble ? 2 : 1;
      const sobra = await page.evaluate((h) => Math.round(Math.max(...[...document.querySelectorAll('.hoja')].map((x) => x.scrollHeight)) - h), ALTO);
      await page.pdf({ path: pdfPath, format: 'A4', printBackground: true, margin: { top: '0', bottom: '0', left: '0', right: '0' } });
      const paginas = Number((fs.readFileSync(pdfPath).toString('latin1').match(/\/Count\s+(\d+)/) || [])[1] || 0);
      if (png) await page.screenshot({ path: path.join(png, nom + '.png'), fullPage: true });
      if (!rellenar) {
        const buf = await page.screenshot({ fullPage: true });
        const base = sharp(buf).extract({ left: 0, top: 0, width: 794 * 3, height: ALTO * 3 }).resize({ width: 300 });
        await base.clone().png({ compressionLevel: 9 }).toFile(path.join(OUT_DIR, 'preview-' + nom + '.png'));
        await base.clone().webp({ quality: 82 }).toFile(path.join(OUT_DIR, 'preview-' + nom + '.webp'));
      }
      await page.close();
      if (paginas !== esperadas) { console.log(`  ! ${nom}.pdf ocupa ${paginas} páginas y tenían que ser ${esperadas} (sobran ${sobra}px)`); avisos++; }
      else console.log(`  ✓ ${nom}.pdf  (margen ${-sobra}px)`);
    }
    if (args.includes('--poner')) ponerBloque(inst);
  }
  await browser.close();
  console.log(`\n${avisos ? avisos + ' aviso(s)' : 'Sin avisos'} · fichas en ${path.relative(RAIZ, OUT_DIR)}`);
  process.exit(avisos ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
