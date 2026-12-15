#!/usr/bin/env node
/* Verifica assets/js/escala-instrumentos.js (escalas menores y mayores en el pentagrama, el piano y la guitarra):
   - ortografía: cada tónica y tipo da las mismas notas que la tabla de su página del diccionario (fuente independiente);
   - pentagrama: existe la imagen de cada tónica;
   - piano: 8 teclas de tónica a tónica, subiendo, dentro de Do4–Si5 y con los intervalos del tipo (y la forma descendente en la melódica);
   - guitarra: cada posición empieza en la tónica en su cuerda, sube sin saltarse ninguna nota de la escala, no repite sonidos,
     no vuelve a una cuerda más grave, cabe en el tramo de trastes, llega al menos a la octava y no se sale de Mi2–Sol♯5.
   Uso: node tools/verificar-escala-instrumentos.js [--sabotaje] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(RAIZ, 'assets', 'js', 'escala-instrumentos.js'), 'utf8');
const PAGINAS = {
  armonica: 'diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/index.html',
  melodica: 'diccionario-musical/tonalidades/escalas-menores/escalas-menores-melodicas/index.html',
  natural: 'diccionario-musical/tonalidades/escalas-menores/escalas-menores-naturales/index.html',
  dorica: 'diccionario-musical/tonalidades/escalas-menores/escalas-menores-doricas/index.html',
  mayor: 'diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-naturales/index.html',
  mixolidia: 'diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixolidias/index.html',
  'mixta-principal': 'diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixtas-principales/index.html',
  'mixta-secundaria': 'diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixtas-secundarias/index.html',
  'hispano-arabe': 'diccionario-musical/tonalidades/escala-hispano-arabe/index.html',
  oriental: 'diccionario-musical/tonalidades/escala-oriental/index.html',
  'pentatonica-mayor': 'diccionario-musical/tonalidades/escala-pentatonica/index.html',
  'pentatonica-menor': 'diccionario-musical/tonalidades/escala-pentatonica/index.html',
  blues: 'diccionario-musical/tonalidades/escala-de-blues/index.html',
  'tonos-enteros': 'diccionario-musical/tonalidades/escala-de-tonos-enteros/index.html',
  cromatica: 'diccionario-musical/tonalidades/escala-cromatica/index.html'
};
/* lo que se espera de cada tipo, escrito aquí aparte del componente: intervalos (subida y, si la hay, bajada),
   grados que cambian, tónicas (de la tabla de su página) y nombre de su imagen */
const ESP = {
  natural: { iv: [[0, 2, 3, 5, 7, 8, 10]], alt: [], img: 'menor-natural' },
  armonica: { iv: [[0, 2, 3, 5, 7, 8, 11]], alt: [6], img: 'menor-armonica' },
  melodica: { iv: [[0, 2, 3, 5, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10]], alt: [5, 6], img: 'menor-melodica' },
  dorica: { iv: [[0, 2, 3, 5, 7, 9, 10]], alt: [5], img: 'menor-dorica' },
  mayor: { iv: [[0, 2, 4, 5, 7, 9, 11]], alt: [], img: 'mayor', mayor: true },
  mixolidia: { iv: [[0, 2, 4, 5, 7, 9, 10]], alt: [6], img: 'mixolidia', mayor: true },
  'mixta-principal': { iv: [[0, 2, 4, 5, 7, 8, 11]], alt: [5], img: 'mixta-principal', mayor: true },
  'mixta-secundaria': { iv: [[0, 2, 4, 5, 7, 8, 10]], alt: [5, 6], img: 'mixta-secundaria', mayor: true },
  // 12 tónicas (una por sonido, con armadura real); su tabla trae 15 tónicas escritas sin armadura: se comparan las comunes
  'hispano-arabe': { iv: [[0, 1, 4, 5, 7, 8, 10]], alt: [2], img: 'hispano-arabe',
    ton: 'Mi Si Fa♯ Do♯ Sol♯ La Re Sol Do Fa Si♭ Mi♭' },
  oriental: { iv: [[0, 2, 3, 6, 7, 8, 11]], alt: [3, 6], img: 'oriental',
    ton: 'La Mi Si Fa♯ Do♯ Re Sol Do Fa Si♭ Mi♭ La♭' },
  // escalas de 5, 6 y 12 notas: pasos = letra de cada grado; nTabla = filas de su tabla; tabla = cuál de las tablas
  // de 15/12 filas de la página (la pentatónica tiene dos: mayor y menor)
  'pentatonica-mayor': { iv: [[0, 2, 4, 7, 9]], alt: [], img: 'pentatonica-mayor', mayor: true, pasos: [0, 1, 2, 4, 5], tabla: 0 },
  'pentatonica-menor': { iv: [[0, 3, 5, 7, 10]], alt: [], img: 'pentatonica-menor', pasos: [0, 2, 3, 4, 6], tabla: 1 },
  blues: { iv: [[0, 3, 5, 6, 7, 10]], alt: [3], img: 'blues-menor', pasos: [0, 2, 3, 4, 4, 6] },
  'tonos-enteros': { iv: [[0, 2, 4, 6, 8, 10]], alt: [], img: 'tonos-enteros', otra: true, pasos: [0, 1, 2, 3, 4, 5], nTabla: 12,
    ton: 'Do Do♯ Re Mi♭ Mi Fa Fa♯ Sol La♭ La Si♭ Si' },
  cromatica: { iv: [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]], alt: [], img: 'cromatica', otra: true, crom: true, nTabla: 12,
    ton: 'Do Do♯ Re Mi♭ Mi Fa Fa♯ Sol La♭ La Si♭ Si' }
};
const SLUG = { C: 'do', D: 're', E: 'mi', F: 'fa', G: 'sol', A: 'la', B: 'si' };
const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const pc = (x) => ((x % 12) + 12) % 12;
const norm = (s) => s.replace(/<[^>]+>/g, '').replace(/[×x]$/, '𝄪').replace(/♭♭/g, '𝄫').replace(/♮/g, '').trim();

function carga(src) {
  const win = {};
  const doc = { documentElement: { lang: 'es' }, readyState: 'complete', querySelectorAll: () => [], addEventListener() {} };
  vm.runInNewContext(src, { window: win, document: doc, console });
  return win.tmEscalaInstrumentos;
}

/* Tabla de la página: { 'La': ['La','Si',...7], ... } (primera tabla .tm-scales con la fila «X menor») */
function tablaPagina(tipo) {
  const f = path.join(RAIZ, PAGINAS[tipo]);
  if (!fs.existsSync(f)) return null;
  const html = fs.readFileSync(f, 'utf8');
  // la primera tabla de la página (o la n.º E.tabla) con filas «X mayor» / «X menor» (o solo «X») y todas las notas
  const E = ESP[tipo], n = E.iv[0].length, sinModo = E.ton || E.pasos;
  let vistas = 0;
  for (const m of html.match(/<table[\s\S]*?<\/table>/g) || []) {
    const out = {};
    for (const fila of m.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || []) {
      let celdas = [...fila.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((x) => norm(x[1]));
      if (celdas.length === 2) celdas = [celdas[0]].concat(celdas[1].split(/[\s·]+/).filter(Boolean));   // «Do Do♯ Re …» en una celda
      if (celdas.length < n + 1 || !(/ (mayor|menor)/.test(celdas[0]) || sinModo && /^(Do|Re|Mi|Fa|Sol|La|Si)[♯♭]?$/.test(celdas[0]))) continue;
      out[celdas[0].replace(/ (mayor|menor).*$/, '')] = celdas.slice(1, n + 1);
    }
    if (Object.keys(out).length >= (E.nTabla || 15)) { if (vistas++ === (E.tabla || 0)) return out; }
  }
  return null;
}

function verifica(A) {
  const errores = [];
  const err = (m) => errores.push(m);
  let nPos = 0, nEsc = 0;
  for (const tipo of Object.keys(A.TIPOS)) {
    const TT = A.TIPOS[tipo];
    const E = ESP[tipo];
    if (!E) { err(`${tipo}: tipo desconocido`); continue; }
    const tabla = tablaPagina(tipo);
    if (!tabla || Object.keys(tabla).length !== (E.nTabla || 15)) err(`${tipo}: no se pudo leer la tabla de ${E.nTabla || 15} escalas de la página`);
    const ESPERADO = E.iv;
    if (JSON.stringify(TT.asc) !== JSON.stringify(ESPERADO[0])) err(`${tipo}: intervalos subiendo incorrectos`);
    if (JSON.stringify(TT.desc || null) !== JSON.stringify(ESPERADO[1] || null)) err(`${tipo}: forma descendente incorrecta`);
    if (JSON.stringify(TT.alt) !== JSON.stringify(E.alt)) err(`${tipo}: grados en rojo incorrectos`);
    const lasTon = A.tonicas(tipo);
    const nuestros = lasTon.map((t) => norm(A.nombre({ L: t[0], alt: t[1] }))).join(' ');
    if (E.ton) {
      if (nuestros !== E.ton) err(`${tipo}: tónicas ${nuestros} ≠ previstas ${E.ton}`);
      if (tabla && lasTon.filter((t) => tabla[A.nombre({ L: t[0], alt: t[1] })]).length < (E.nTabla ? 12 : 11)) err(`${tipo}: faltan tónicas comparables con la tabla`);
    } else if (tabla) {
      const nombresTabla = Object.keys(tabla).slice(0, 15).join(' ');
      if (nombresTabla !== nuestros) err(`${tipo}: las tónicas no son las de la tabla (${nuestros} ≠ ${nombresTabla})`);
    }
    for (const ton of lasTon) {
      nEsc++;
      const nomTon = A.nombre({ L: ton[0], alt: ton[1] });
      const id = `${nomTon} ${TT.es}`;
      const tp = pc(SEMI[ton[0]] + ton[1]);
      // ortografía
      const notas = A.deletrea(ton, TT.asc, TT);
      const L = 'CDEFGAB';
      if (notas.length !== TT.asc.length) err(`${id}: número de notas`);
      notas.forEach((n, k) => {
        if (!E.crom && n.L !== L[(L.indexOf(ton[0]) + (E.pasos ? E.pasos[k] : k)) % 7]) err(`${id}: el grado ${k + 1} no lleva la letra que le toca (${n.L})`);
        if (E.crom && k && n.alt < 0) err(`${id}: la cromática subiendo se escribe con sostenidos`);
        if (n.pc !== pc(tp + TT.asc[k])) err(`${id}: el grado ${k + 1} no está a ${TT.asc[k]} semitonos`);
        if (pc(SEMI[n.L] + n.alt) !== n.pc) err(`${id}: alteración mal calculada en ${n.L}`);
      });
      if (tabla) {
        const ref = tabla[nomTon];
        if (!ref) { if (!E.ton) err(`${id}: no está en la tabla de la página`); }
        else {
          const nuestras = notas.map((n) => norm(A.nombre(n)));
          if (nuestras.join(' ') !== ref.join(' ')) err(`${id}: ${nuestras.join(' ')} ≠ tabla de la página ${ref.join(' ')}`);
        }
      }
      // pentagrama
      const sinArm = E.otra || E.mayor && ton[0] === 'C' && ton[1] === 0;
      const nomImg = `${SLUG[ton[0]]}${ton[1] === 1 ? '-sostenido' : ton[1] === -1 ? '-bemol' : ''}-${E.img}-${sinArm ? 'dentro' : 'armadura'}.svg`;
      if (A.imagen(ton, tipo) !== '/assets/img/escalas/' + nomImg) err(`${id}: imagen equivocada (${A.imagen(ton, tipo)})`);
      if (!fs.existsSync(path.join(RAIZ, 'assets', 'img', 'escalas', nomImg))) err(`${id}: falta la imagen ${nomImg}`);
      // piano
      for (const baja of TT.desc ? [false, true] : [false]) {
        const iv = baja ? TT.desc : TT.asc;
        const p = A.piano(ton, tipo, baja);
        const m = p.midis, N = iv.length;
        if (m.length !== N + 1) err(`${id}: el piano no tiene ${N + 1} teclas`);
        if (m[0] < 60 || m[N] > 83) err(`${id}: el piano se sale de Do4–Si5`);
        if (pc(m[0]) !== tp || m[N] !== m[0] + 12) err(`${id}: el piano no va de tónica a tónica`);
        for (let k = 0; k < N; k++) if (m[k] - m[0] !== iv[k]) err(`${id}${baja ? ' (bajando)' : ''}: tecla ${k + 1} mal`);
        if (p.notas.length !== N + 1) err(`${id}: faltan nombres en el piano`);
      }
      // guitarra (en la melódica, también la forma de bajada, que es la natural)
      for (const baja of TT.desc ? [false, true] : [false]) {
      const pcs = (baja ? TT.desc : TT.asc).map((s) => pc(tp + s));
      const lasPos = A.posiciones(ton, tipo, baja);
      if (lasPos.map((p) => p.cuerda).join() !== '6,5') err(`${id}: las posiciones no son las de tónica en la 6.ª y la 5.ª cuerda`);
      for (const pos of lasPos) {
        nPos++;
        const tag = `${id}${baja ? ' (bajando)' : ''}, ${pos.titulo}`;
        const ns = pos.notas;
        if (!ns.length) { err(`${tag}: vacía`); continue; }
        const ci = 6 - pos.cuerda;
        if (ns[0].c !== ci || pc(ns[0].m) !== tp) err(`${tag}: no empieza en la tónica de la ${pos.cuerda}.ª cuerda`);
        const frets = ns.map((n) => n.f);
        const fretsSinExt = ns.filter((n) => !n.ext).map((n) => n.f);
        if (Math.min(...frets) < pos.a || Math.max(...fretsSinExt) > pos.a + A.ANCHO - 1) err(`${tag}: se sale del tramo de ${A.ANCHO} trastes`);
        ns.forEach((n, k) => { if (n.ext && (k !== ns.length - 1 || n.g !== 0 || n.f !== pos.a + A.ANCHO || n.c !== ns[k - 1].c)) err(`${tag}: extensión mal puesta`); });
        if (pc(ns[ns.length - 1].m) !== tp) err(`${tag}: no acaba en la tónica`);
        const porCuerda = {};
        ns.forEach((n, k) => {
          if (n.m !== A.AIRE[n.c] + n.f) err(`${tag}: altura mal calculada`);
          if (pcs.indexOf(pc(n.m)) < 0) err(`${tag}: nota ajena a la escala (midi ${n.m})`);
          if (pcs.indexOf(pc(n.m)) !== n.g) err(`${tag}: grado mal etiquetado`);
          if (n.m < 40 || n.m > 80) err(`${tag}: fuera del registro`);
          if (!n.ext) porCuerda[n.c] = (porCuerda[n.c] || 0) + 1;   // la extensión de un traste no cuenta
          if (k) {
            const prev = ns[k - 1];
            if (n.m <= prev.m) err(`${tag}: no sube`);
            if (n.c < prev.c) err(`${tag}: vuelve a una cuerda más grave`);
            // ninguna nota de la escala entre prev y n
            for (let x = prev.m + 1; x < n.m; x++) if (pcs.indexOf(pc(x)) >= 0) err(`${tag}: se salta una nota de la escala`);
          }
        });
        if (Object.values(porCuerda).some((v) => v > (E.crom ? A.ANCHO : 4))) err(`${tag}: demasiadas notas en una cuerda`);
        if (ns[ns.length - 1].m - ns[0].m < 12) err(`${tag}: no llega a la octava`);
      }
      }
      // audio de la guitarra: sube por la posición de subida y baja por la de bajada, sin saltos
      const sube = A.posiciones(ton, tipo, false), bajaP = A.posiciones(ton, tipo, true);
      for (let i = 0; i < 2; i++) {
        const tag = `${id}, audio de ${sube[i].titulo}`;
        const ms = A.idaYVuelta(sube[i], bajaP[i]);
        const up = sube[i].notas.map((n) => n.m), dn = bajaP[i].notas.map((n) => n.m);
        if (up[0] !== dn[0] || up[up.length - 1] !== dn[dn.length - 1]) err(`${tag}: la subida y la bajada no abarcan lo mismo`);
        const k = ms.indexOf(Math.max(...ms));
        if (ms[0] !== ms[ms.length - 1] || pc(ms[0]) !== tp) err(`${tag}: no empieza y acaba en la tónica`);
        for (let j = 1; j < ms.length; j++) if (j <= k ? ms[j] <= ms[j - 1] : ms[j] >= ms[j - 1]) err(`${tag}: no sube y luego baja`);
        const ivDn = (TT.desc || TT.asc).map((s) => pc(tp + s));
        ms.slice(k).forEach((m) => { if (ivDn.indexOf(pc(m)) < 0) err(`${tag}: al bajar suena una nota ajena (midi ${m})`); });
      }
    }
  }
  return { errores, nPos, nEsc };
}

function informe(A, titulo) {
  const r = verifica(A);
  if (titulo) return r.errores.length > 0;
  if (r.errores.length) {
    console.log(`✗ ${r.errores.length} errores`);
    r.errores.slice(0, 40).forEach((e) => console.log('  ' + e));
    process.exit(1);
  }
  console.log(`✓ ${r.nEsc} escalas (${Object.keys(ESP).length} tipos; 15 tónicas, o 12 en la hispano-árabe, la oriental, tonos enteros y cromática): ortografía igual que las tablas, imágenes, piano y ${r.nPos} posiciones de guitarra`);
}

if (process.argv.includes('--sabotaje')) {
  const sab = [
    ['intervalo de la armónica', "armonica: { modo: 'menor', asc: [0, 2, 3, 5, 7, 8, 11]", "armonica: { modo: 'menor', asc: [0, 2, 3, 5, 7, 8, 10]"],
    ['letras saltadas', 'LETRAS[(li + (TT && TT.pasos ? TT.pasos[k] : k)) % 7]', 'LETRAS[(li + 2 * k) % 7]'],
    ['tramo de guitarra demasiado corto', 'var ANCHO = 5;', 'var ANCHO = 2;'],
    ['piano en otra octava', 'var t = 60 + pc(', 'var t = 48 + pc('],
    ['melódica sin forma descendente natural', 'desc: NAT', 'desc: [0, 2, 3, 5, 7, 9, 11]'],
    ['guitarra en la cuerda equivocada', 'return [6, 5].map', 'return [5, 4].map'],
    ['la guitarra baja como la subida en la melódica', 'function posiciones(ton, tipo, bajando) {', 'function posiciones(ton, tipo, bajando) { bajando = false;'],
    ['tónicas mayores cambiadas', "['F', 0], ['B', -1], ['E', -1], ['A', -1], ['D', -1], ['G', -1], ['C', -1]]", "['F', 0], ['B', -1], ['E', -1], ['A', -1], ['D', -1], ['G', -1], ['B', 0]]"],
    ['mixolidia con el 6.º bajado', "mixolidia: { modo: 'mayor', asc: [0, 2, 4, 5, 7, 9, 10]", "mixolidia: { modo: 'mayor', asc: [0, 2, 4, 5, 7, 8, 10]"],
    ['hispano-árabe con la 3.ª menor', "'hispano-arabe': { modo: 'frigio', asc: [0, 1, 4,", "'hispano-arabe': { modo: 'frigio', asc: [0, 1, 3,"],
    ['oriental sin el 4.º subido', "oriental: { modo: 'menor', asc: [0, 2, 3, 6,", "oriental: { modo: 'menor', asc: [0, 2, 3, 5,"],
    ['tónicas de la oriental cambiadas', "['B', -1], ['E', -1], ['A', -1]];", "['B', -1], ['E', -1], ['D', -1]];"],
    ['pentatónica menor con el 4.º grado en otra letra', "pasos: [0, 2, 3, 4, 6], lab:", "pasos: [0, 2, 4, 4, 6], lab:"],
    ['blues sin la blue note en rojo', "img: 'blues-menor', desde: true,", "img: 'blues-menor', desde: true, alt: [],"],
    ['cromática escrita con bemoles', "var q = k ? SOST[pc(base + s)] : ton;", "var q = k ? [SOST[pc(base + s + 1)][0], -1] : ton;"],
    ['nota repetida en la guitarra', 'for (var m = raiz; m <= raiz + 24; m++) {', 'for (var m = raiz; m <= raiz + 24; m++) { if (notas.length === 3) { notas.push(notas[2]); }']
  ];
  let ok = 0;
  for (const [nombre, de, a] of sab) {
    if (!SRC.includes(de)) { console.log(`  ? sabotaje «${nombre}»: no encuentro el texto`); continue; }
    let detectado;
    try { detectado = informe(carga(SRC.replace(de, a)), nombre); } catch (e) { detectado = true; }
    console.log(`  ${detectado ? '✓' : '✗'} ${nombre}`);
    if (detectado) ok++;
  }
  console.log(`${ok}/${sab.length} sabotajes detectados`);
  process.exit(ok === sab.length ? 0 : 1);
} else {
  informe(carga(SRC));
}
