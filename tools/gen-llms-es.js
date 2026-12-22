#!/usr/bin/env node
// Escribe la parte española de llms.txt a partir de sitemap.xml y del título y la descripción de cada página:
//   node tools/gen-llms-es.js
// Se puede repetir: conserva la cabecera y la sección "## English edition" (esa la hace tools/en/gen-llms.js).
// Si aparece una sección nueva en el sitio, avisa y para: hay que decidir en SECCIONES o en FUERA qué se hace con ella.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://www.teoriamusical.com.es';

/* Lo que no se lista: páginas que no explican teoría o que son muchas fichas iguales (su índice sí se lista). */
const FUERA = [
  /^\/$/,
  /^\/(contacto|aviso-legal|politica-de-privacidad|politica-de-cookies)\//,
  /^\/agenda-conciertos-bandas-orquestas\/agrupaciones\/./,   // la ficha de cada agrupación
  /^\/blog\/certamenes\/.*\d{4}/,                             // cada edición de un certamen
  /^\/tecnico-especialista-en-laboratorio\//,                 // no es de música
];

/* [título, patrón, subsecciones]. Cada página va a la primera sección y subsección que la acepta. */
const D = '^/diccionario-musical/', E = '^/ejercicios/';
const SECCIONES = [
  ['Herramientas gratuitas', '^/herramientas/'],
  ['Diccionario musical', D, [
    ['Acordes', D + 'acordes/'],
    ['Armonía y contrapunto', D + '(armonia-avanzada|notas-extranas|contrapunto|cadencias|enlace-de-acordes|bajo-cifrado|dodecafonismo|funciones-tonales|modulacion)'],
    ['Claves musicales', D + 'claves-musicales/'],
    ['Compases', D + 'compases/'],
    ['Efectos de ejecución', D + 'efectos-de-ejecucion/'],
    ['Formas musicales', D + '(formas-musicales|la-frase-musical)/'],
    ['Instrumentos', D + '(notas-de-(la|las|los)-|notas-del-|notas-en-los-|tipos-de-(clarinete|saxofon)|instrumentos-|familias-de-|nombres-de-los-instrumentos)'],
    ['Intervalos', D + 'intervalos/'],
    ['Tonalidades y escalas', D + 'tonalidades/'],
    ['Otros conceptos', D],
  ]],
  ['Compositores', '^/compositores/'],
  ['Ejercicios interactivos', E, [
    ['Acordes', E + 'acordes/'],
    ['Auditivos', E + 'auditivos/'],
    ['Escalas y tonalidades', E + '(escalas|tonalidades)/'],
    ['Intervalos', E + 'ejercicios-de-intervalos-(musicales|en-pdf)/'],
    ['Lectura y escritura de notas', E + '(identificar|escribir)-notas/'],
    ['Figuras y compases', E + '(figuras|compases|grupos-de-valoracion-especial)/'],
    ['Armonía y contrapunto', E + '(armonia-cromatica|bajo-cifrado|cadencias|cifrado-romano|contrapunto|dodecafonismo|enlace-de-acordes|funciones-tonales|notas-extranas)'],
    ['Otros ejercicios', E],
  ]],
  ['Juegos musicales', '^/juegos/'],
  ['Blog', '^/blog/'],
  ['Agenda, oposiciones y sobre el autor', '^/(agenda|agenda-conciertos-bandas-orquestas|oposiciones-de-musica|sobre-mi)/'],
];

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'", '#039': "'", nbsp: ' ' };
const limpio = (s) => s.replace(/&(#?\w+);/g, (m, e) => ENT[e] ?? (/^#\d+$/.test(e) ? String.fromCodePoint(+e.slice(1)) : m)).replace(/\s+/g, ' ').trim();
const parar = (msg) => { console.error('! ' + msg + '\nllms.txt no se ha tocado.'); process.exit(1); };

const urls = [...new Set([...fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/www\.teoriamusical\.com\.es(\/[^<]*)<\/loc>/g)].map((m) => m[1]))]
  .filter((u) => !u.startsWith('/en/') && !FUERA.some((r) => r.test(u)));
if (urls.length < 300) parar('El sitemap solo da ' + urls.length + ' páginas en español');
const sinSeccion = urls.filter((u) => !SECCIONES.some(([, p]) => new RegExp(p).test(u)));
if (sinSeccion.length) parar('Páginas sin sección: ' + sinSeccion.join(', '));

const linea = (u) => {
  const f = path.join(ROOT, u, 'index.html');
  if (!fs.existsSync(f)) parar(u + ' está en el sitemap y no existe');
  const h = fs.readFileSync(f, 'utf8');
  const t = h.match(/<title>([\s\S]*?)<\/title>/), d = h.match(/<meta name="description" content="([^"]*)"/);
  if (!t || !d) parar(u + ' no tiene título o descripción');
  return `- [${limpio(t[1]).replace(/ [|·] (Teoría Musical|teoriamusical\.com\.es)$/i, '').replace(/[[\]]/g, '')}](${SITE}${u}): ${limpio(d[1])}`;
};
const orden = (a, b) => (a < b ? -1 : a > b ? 1 : 0);   // el índice de cada carpeta queda delante de sus páginas

const quedan = new Set(urls);
const coger = (p) => { const r = new RegExp(p), l = [...quedan].filter((u) => r.test(u)).sort(orden); l.forEach((u) => quedan.delete(u)); return l; };
let out = '';
for (const [nombre, patron, subs] of SECCIONES) {
  out += `## ${nombre}\n\n`;
  if (!subs) { out += coger(patron).map(linea).join('\n') + '\n\n'; continue; }
  const indice = coger(patron + '$');
  if (indice.length) out += indice.map(linea).join('\n') + '\n\n';
  for (const [sub, p] of subs) { const l = coger(p); if (l.length) out += `### ${sub}\n\n${l.map(linea).join('\n')}\n\n`; }
}

const f = path.join(ROOT, 'llms.txt');
const s = fs.readFileSync(f, 'utf8');
const ini = s.indexOf('\n## '), en = s.indexOf('\n## English edition');
if (ini < 0 || en < 0) parar('No encuentro la cabecera o "## English edition"');
fs.writeFileSync(f, s.slice(0, ini + 1) + out + s.slice(en + 1));
console.log('llms.txt: parte española,', urls.length, 'páginas');
