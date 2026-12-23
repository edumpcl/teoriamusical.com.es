'use strict';
/**
 * Datos de las 15 armaduras en las 7 claves para el círculo de quintas (assets/js/circulo-quintas-datos.js).
 *   node tools/gen-circulo-quintas.js
 * Verovio dibuja cada armadura (105) y de cada SVG se guardan los trazos de los glifos, la posición de la clave y la de cada
 * alteración: la rueda pinta exactamente lo que ha colocado Verovio, sin cargar Verovio (1,7 MB) en la página.
 * Comprobación independiente: la nota que cae en la altura de cada alteración, leída en su clave, tiene que ser la del orden
 * Fa Do Sol Re La Mi Si (sostenidos) o su inverso (bemoles).
 */
const fs = require('fs'), path = require('path');
const { OPCIONES, ESPACIO } = require('./gen-escalas-verovio.js');
const CLAVES = { sol: ['G', 2], fa4: ['F', 4], fa3: ['F', 3], do1: ['C', 1], do2: ['C', 2], do3: ['C', 3], do4: ['C', 4] };
const NOTA_CLAVE = { G: 4, F: 3, C: 0 };           // letra (Do = 0) de la línea de la clave
const ORDEN = [3, 0, 4, 1, 5, 2, 6];               // Fa Do Sol Re La Mi Si

(async () => {
  const mod = await require('verovio/wasm').default ? require('verovio/wasm').default : require('verovio/wasm');
  const { VerovioToolkit } = await import('verovio/esm');
  const tk = new VerovioToolkit(await mod());
  const glifos = {}, claves = {};
  let mal = 0, n = 0;
  for (const [c, [shape, line]] of Object.entries(CLAVES)) {
    claves[c] = { k: null, s: null, b: null };
    for (let q = -7; q <= 7; q++) {
      const sig = q ? ` key.sig="${Math.abs(q)}${q > 0 ? 's' : 'f'}"` : '';
      tk.setOptions(Object.assign({}, OPCIONES, { spacingLinear: 0.25 }));
      if (!tk.loadData('<?xml version="1.0" encoding="UTF-8"?><mei xmlns="http://www.music-encoding.org/ns/mei" meiversion="5.0"><meiHead><fileDesc><titleStmt><title/></titleStmt><pubStmt/></fileDesc></meiHead><music><body><mdiv><score><scoreDef><staffGrp>'
        + `<staffDef n="1" lines="5" clef.shape="${shape}" clef.line="${line}"${sig}/></staffGrp></scoreDef><section><measure n="1" right="invis"><staff n="1"><layer n="1"><space dur="1"/></layer></staff></measure></section></score></mdiv></body></music></mei>`)) throw new Error('MEI');
      const s = tk.renderToSVG(1);
      for (const m of s.matchAll(/<g id="(E[0-9A-F]+)[^"]*">\s*<path transform="scale\(1,-1\)" d="([^"]+)"/g)) glifos[m[1]] = m[2].trim();
      const lin = [...new Set([...s.matchAll(/<path d="M0 (\d+) L\d+ \d+"/g)].map((m) => +m[1]))].sort((a, b) => a - b);
      if (lin.length !== 5) throw new Error('líneas');
      const y0 = lin[4];   // línea inferior = 0; hacia arriba, positivo
      const cl = /class="clef">\s*<use [^>]*href="#(E[0-9A-F]+)[^>]*translate\(([\d.]+), ([\d.]+)\) scale\(([\d.]+)/.exec(s);
      const acc = [...s.matchAll(/class="keyAccid">\s*<use [^>]*href="#(E[0-9A-F]+)[^>]*translate\(([\d.]+), ([\d.]+)\) scale\(([\d.]+)/g)].map((m) => ({ g: m[1], x: +m[2], y: y0 - m[3], e: +m[4] }));
      n++;
      const err = [];
      if (acc.length !== Math.abs(q)) err.push('número de alteraciones');
      acc.forEach((a, i) => {
        if (a.g !== (q > 0 ? 'E262' : 'E260')) err.push('signo');
        const pasos = a.y / (ESPACIO / 2);          // posición diatónica desde la línea inferior
        const letra = (((NOTA_CLAVE[shape] - (line - 1) * 2 + pasos) % 7) + 7) % 7;
        if (letra !== (q > 0 ? ORDEN[i] : ORDEN[6 - i])) err.push(`la alteración ${i + 1} cae en otra nota`);
        if (pasos < -1 || pasos > 9) err.push('fuera del pentagrama');
      });
      if (err.length) { mal++; console.error(c, q, err.join('; ')); }
      claves[c].k = [cl[1], +cl[2], y0 - cl[3]];
      if (q === 7) claves[c].s = acc.map((a) => [a.x, a.y]);
      if (q === -7) claves[c].b = acc.map((a) => [a.x, a.y]);
      claves[c]['q' + q] = acc.map((a) => [a.x, a.y]);
      glifos.e = +cl[4];
    }
    // con menos alteraciones, las posiciones son las primeras de la armadura de 7
    for (let q = -7; q <= 7; q++) {
      const t = q > 0 ? claves[c].s : claves[c].b;
      if (JSON.stringify(claves[c]['q' + q]) !== JSON.stringify(t.slice(0, Math.abs(q)))) { mal++; console.error(c, q, 'posiciones distintas de la de 7'); }
      delete claves[c]['q' + q];
    }
  }
  if (mal) { console.error(mal + ' errores: no se escribe nada'); process.exit(1); }
  const js = '/* Generado por tools/gen-circulo-quintas.js con Verovio (fuente Leland): no editar a mano.\n   Unidades de Verovio: un espacio del pentagrama = ' + ESPACIO + '; y = altura sobre la línea inferior. */\n'
    + 'window.tmCirculoDatos = ' + JSON.stringify({ esp: ESPACIO, glifos, claves }) + ';\n';
  fs.writeFileSync(path.join(__dirname, '..', 'assets/js/circulo-quintas-datos.js'), js);
  console.log(n + ' armaduras comprobadas, 0 errores;', js.length, 'bytes');
})().catch((e) => { console.error(e); process.exit(1); });
