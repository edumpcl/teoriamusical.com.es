#!/usr/bin/env node
/* Verifica assets/js/acorde-instrumentos.js (piano y guitarra de los acordes de séptima):
   - ortografía: letras por terceras y alturas = intervalos del tipo;
   - piano: las teclas en orden ascendente dentro del teclado (Do4–Si5) y con las alturas del acorde;
   - guitarra: cada diagrama suena exactamente todas las notas del acorde (ni falta ni sobra ninguna), la más grave es la
     fundamental, entra en 4 trastes, cada dedo pisa un solo traste, y las notas caen dentro de las muestras (Mi2–Mi5).
   Uso: node tools/verificar-acorde-instrumentos.js [--sabotaje] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = fs.readFileSync(path.join(__dirname, '..', 'assets', 'js', 'acorde-instrumentos.js'), 'utf8');

function carga(src) {
  const win = {};
  const doc = { documentElement: { lang: 'es' }, readyState: 'complete', querySelectorAll: () => [], addEventListener() {} };
  vm.runInNewContext(src, { window: win, document: doc, console });
  return win.tmAcordeInstrumentos;
}
const pc = (x) => ((x % 12) + 12) % 12;

function verifica(A) {
  const errores = [];
  const err = (m) => errores.push(m);
  let nDiag = 0, nAc = 0;
  for (const tipo of Object.keys(A.TIPOS)) {
    const iv = A.TIPOS[tipo].iv;
    const vistas = new Set(); // las de las páginas y las del buscador
    for (const raiz of A.RAICES[tipo].concat(A.RAICES_BUSC ? A.RAICES_BUSC[tipo] : [])) {
      const clave = raiz.join(); if (vistas.has(clave)) continue; vistas.add(clave); nAc++;
      const cif = A.cifra(raiz, tipo);
      const notas = A.deletrea(raiz, tipo);
      const rp = pc({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[raiz[0]] + raiz[1]);
      const L = 'CDEFGAB';
      notas.forEach((n, k) => {
        if (n.L !== L[(L.indexOf(raiz[0]) + 2 * k) % 7]) err(`${cif}: la nota ${k + 1} no va por terceras (${n.L})`);
        if (n.pc !== pc(rp + iv[k])) err(`${cif}: la nota ${k + 1} no está a ${iv[k]} semitonos`);
        if (pc({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[n.L] + n.alt) !== n.pc) err(`${cif}: alteración mal calculada en ${n.L}`);
        if (Math.abs(n.alt) > 2) err(`${cif}: triple alteración en ${n.L}`);
        if (Math.abs(n.alt) > 1 && !(A.dobleAdmitida && A.dobleAdmitida(tipo, k, raiz))) err(`${cif}: doble alteración en ${n.L} (elegir otra enarmonía)`);
      });
      const set = new Set(notas.map((n) => n.pc));
      // piano
      const p = A.piano(notas, rp);
      p.midis.forEach((m, k) => {
        if (m < 60 || m > 83) err(`${cif}: tecla fuera del teclado (${m})`);
        if (k && m <= p.midis[k - 1]) err(`${cif}: teclas no ascendentes`);
        if (pc(m) !== notas[k].pc) err(`${cif}: tecla ${k + 1} no es la nota del acorde`);
      });
      if (p.midis[iv.length - 1] - p.midis[0] !== iv[iv.length - 1]) err(`${cif}: el piano no está en estado fundamental cerrado`);
      // guitarra
      const pos = A.posiciones(raiz, tipo);
      if (pos.length < 2) err(`${cif}: menos de dos posiciones de guitarra`);
      for (const d of pos) {
        nDiag++;
        const tag = `${cif} [${d.f.map((x) => (x == null ? 'x' : x)).join('-')}]`;
        const suenan = d.f.map((f, c) => (f == null ? null : A.AIRE[c] + f)).filter((x) => x != null);
        const s2 = new Set(suenan.map(pc));
        for (const x of s2) if (!set.has(x)) err(`${tag}: suena una nota que no es del acorde`);
        for (const x of set) if (!s2.has(x)) err(`${tag}: falta una nota del acorde`);
        if (pc(Math.min(...suenan)) !== rp) err(`${tag}: la nota grave no es la fundamental`);
        if (Math.min(...suenan) < 40 || Math.max(...suenan) > 76) err(`${tag}: fuera de las muestras Mi2–Mi5`);
        const pis = d.f.filter((x) => x != null && x > 0);
        if (pis.length && Math.max(...pis) - Math.min(...pis) > 3) err(`${tag}: no cabe en 4 trastes`);
        const dedoTraste = {};
        d.f.forEach((f, c) => {
          if (f == null) { if (d.d[c] != null) err(`${tag}: dedo en cuerda que no suena`); return; }
          if (f === 0) { if (d.d[c] !== 0) err(`${tag}: dedo en cuerda al aire`); return; }
          if (!(d.d[c] >= 1 && d.d[c] <= 4)) err(`${tag}: falta el dedo en la cuerda ${6 - c}`);
          if (dedoTraste[d.d[c]] != null && dedoTraste[d.d[c]] !== f) err(`${tag}: el dedo ${d.d[c]} pisa dos trastes`);
          dedoTraste[d.d[c]] = f;
        });
        // dedos en orden: un dedo más alto no pisa un traste más bajo que uno más bajo
        const ds = Object.keys(dedoTraste).map(Number).sort();
        for (let i = 1; i < ds.length; i++) if (dedoTraste[ds[i]] < dedoTraste[ds[i - 1]]) err(`${tag}: dedos cruzados (${ds[i - 1]}→${ds[i]})`);
      }
    }
  }
  return { errores, nDiag, nAc };
}

if (process.argv.includes('--sabotaje')) {
  const sabotajes = [
    ['intervalo de séptima', "iv: [0, 4, 7, 11]", "iv: [0, 4, 7, 10]", (A) => { A.TIPOS.maj7.iv = [0, 4, 7, 10]; }],
    ['posición abierta de C', 'C: { f: [null, 3, 2, 0, 0, 0]', 'C: { f: [null, 3, 2, 0, 1, 0]'],
    ['móvil maj7 6.ª cuerda', 'return [n, null, n + 1, n + 1, n, null]', 'return [n, null, n + 2, n + 1, n, null]'],
    ['móvil m7 5.ª cuerda', 'return [null, n, n + 2, n, n + 1, n]', 'return [null, n, n + 2, n + 2, n + 1, n]'],
    ['dedos de Dm7', 'd: [null, null, 0, 2, 1, 1]', 'd: [null, null, 0, 1, 2, 1]'],
    ['ortografía por terceras', '(li + 2 * k) % 7', '(li + 2 * k + (k === 2 ? 1 : 0)) % 7'],
    ['piano fuera del teclado', 'm = LOW + raizPc', 'm = LOW + raizPc + 12'],
    ['tríada aumentada', "iv: [0, 4, 8]", "iv: [0, 4, 7]"],
    ['móvil disminuido 5.ª cuerda', 'return [null, n, n + 1, n + 2, n + 1, null]', 'return [null, n, n + 2, n + 2, n + 1, null]'],
    ['móvil 7.ª de sensible sin traste mínimo', "{ cuerda: 6, min: 2, f: function (n) { return [n, null, n, n, n - 1, null]; }", "{ cuerda: 6, f: function (n) { return [n, null, n, n, n - 1, null]; }"],
    ['posición abierta de G', 'G: { f: [3, 2, 0, 0, 0, 3]', 'G: { f: [3, 2, 0, 0, 1, 3]'],
    ['dobles alteraciones', '(Math.abs(n.alt) < 2 || dobleAdmitida(t, k, r))', '(Math.abs(n.alt) < 3 || dobleAdmitida(t, k, r))']
  ];
  let ok = 0;
  for (const [nom, a, b] of sabotajes) {
    if (!SRC.includes(a)) { console.log(`✗ sabotaje «${nom}»: no encuentro el texto`); continue; }
    const r = verifica(carga(SRC.replace(a, b)));
    if (r.errores.length) { ok++; console.log(`✓ detectado: ${nom} (${r.errores[0]})`); }
    else console.log(`✗ NO detectado: ${nom}`);
  }
  console.log(`${ok}/${sabotajes.length} sabotajes detectados`);
  process.exit(ok === sabotajes.length ? 0 : 1);
}

const r = verifica(carga(SRC));
if (r.errores.length) { console.log(r.errores.join('\n')); console.log(`✗ ${r.errores.length} errores`); process.exit(1); }
const nAc = r.nAc;
console.log(`✓ ${nAc} acordes (${Object.keys(carga(SRC).TIPOS).length} tipos), piano y ${r.nDiag} diagramas de guitarra correctos`);
