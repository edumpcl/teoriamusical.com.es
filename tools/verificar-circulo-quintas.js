'use strict';
/* Comprueba assets/js/circulo-quintas.js en las 30 tonalidades, con tablas propias (no usa las del motor):
   escalas y su escritura, armadura, acordes, su sitio en la rueda, vecinas, homónimas y la conducción de voces. */
const C = require('../assets/js/circulo-quintas.js');
const SEMI = { Do: 0, Re: 2, Mi: 4, Fa: 5, Sol: 7, La: 9, Si: 11 }, AC = { '𝄫': -2, '♭': -1, '': 0, '♯': 1, '𝄪': 2 }, ABC = Object.keys(SEMI);
const lee = (s) => { const m = /^(Do|Re|Mi|Fa|Sol|La|Si)(𝄫|♭|♯|𝄪|)$/.exec(s); if (!m) throw new Error('nota ilegible: ' + s); return { l: ABC.indexOf(m[1]), alt: AC[m[2]], pc: (SEMI[m[1]] + AC[m[2]] + 12) % 12 }; };
const M = 'Do♭ Sol♭ Re♭ La♭ Mi♭ Si♭ Fa Do Sol Re La Mi Si Fa♯ Do♯'.split(' '), m = 'La♭ Mi♭ Si♭ Fa Do Sol Re La Mi Si Fa♯ Do♯ Sol♯ Re♯ La♯'.split(' ');
const SEMIS = { mayor: [0, 2, 4, 5, 7, 9, 11], natural: [0, 2, 3, 5, 7, 8, 10], armonica: [0, 2, 3, 5, 7, 8, 11], melodica: [0, 2, 3, 5, 7, 9, 11] };
const TRI = { M: '4,7', m: '3,7', dis: '3,6', aum: '4,8' }, SEP = { maj7: '4,7,11', 7: '4,7,10', m7: '3,7,10', 'm(maj7)': '3,7,11', 'm7♭5': '3,6,10', dim7: '3,6,9', 'maj7♯5': '4,8,11' };
const PC = (x) => ((x % 12) + 12) % 12; let mal = 0, n = 0;
const ok = (c, t) => { n++; if (!c) { mal++; console.log('✗', t); } };
for (let pos = -7; pos <= 7; pos++) for (const modo of ['M', 'm']) for (const forma of modo === 'M' ? ['mayor'] : ['natural', 'armonica', 'melodica']) {
  const k = { pos, modo }, ton = (modo === 'M' ? M : m)[pos + 7], id = ton + ' ' + forma, e = C.escala(k, forma).map((f) => C.nota(f)), r = e.map(lee);
  ok(e[0] === ton, id + ': tónica ' + e[0]);
  r.forEach((x, i) => { ok(x.l === (r[0].l + i) % 7, id + ': letra del grado ' + (i + 1)); ok(PC(x.pc - r[0].pc) === SEMIS[forma][i], id + ': distancia del grado ' + (i + 1)); });
  if (forma === 'mayor' || forma === 'natural') ok(r.reduce((s, x) => s + x.alt, 0) === pos, id + ': no salen ' + pos + ' alteraciones');
  for (let g = 0; g < 7; g++) for (const s of [false, true]) {
    const c = C.acorde(k, forma, g, s), nn = c.notas.map((f) => lee(C.nota(f))), d = nn.slice(1).map((x) => PC(x.pc - nn[0].pc)).join();
    ok(d === (s ? SEP[c.cal7] : TRI[c.cal]), id + ' grado ' + (g + 1) + ': ' + c.cal + '/' + c.cal7 + ' ' + d);
    ok(nn.every((x, i) => x.l === (nn[0].l + 2 * i) % 7), id + ' grado ' + (g + 1) + ': no va por terceras');
    ok(C.midisAcorde(c).every((x, i, a) => x >= 60 && x <= 83 && PC(x) === nn[i].pc && (!i || x > a[i - 1])), id + ' grado ' + (g + 1) + ': fuera del teclado');
    const p = C.sitio(c, k), t = (p.a === 'M' ? M : m)[C.OPC[p.i][0] + 7]; ok(lee(t).pc === nn[0].pc, id + ' grado ' + (g + 1) + ': sector equivocado');
  }
  // la dominante, siempre el sector siguiente en el sentido del reloj y en el anillo de la tónica; la subdominante, el anterior
  const st = [0, 3, 4].map((g) => C.sitio(C.acorde(k, forma, g), k)); ok(st.every((x) => x.a === modo) && st[2].i === (st[0].i + 1) % 12 && st[1].i === (st[0].i + 11) % 12, id + ': IV y V no están a los lados');
  const V = C.acorde(k, forma, 4); ok(V.cal === (forma === 'natural' ? 'm' : 'M') && PC(lee(C.nota(V.raiz)).pc - r[0].pc) === 7, id + ': dominante');
  const me = C.midisEscala(k, forma); ok(me.sube.every((x, i) => PC(x) === r[i % 7].pc && (!i || x > me.sube[i - 1])) && me.sube[7] - me.sube[0] === 12, id + ': midis de la escala');
  // vecinas = tonalidades con una alteración de diferencia como mucho; y en modo mayor o menor natural, las tónicas de sus acordes mayores y menores
  const v = C.vecinas(k); ok(v.length === (Math.abs(pos) === 7 ? 3 : 5), id + ': ' + v.length + ' vecinas');
  if (forma === 'mayor' || forma === 'natural') { const ac = [1, 2, 3, 4, 5, 6].map((g) => C.acorde(k, forma, g)).filter((c) => c.cal !== 'dis').map((c) => C.nota(c.raiz) + c.cal); v.forEach((x) => ok(ac.includes((x.modo === 'M' ? M : m)[x.pos + 7] + x.modo), id + ': vecina que no es un acorde suyo')); }
  const h = C.homonima(k); ok(Math.abs(h.pos) <= 7 && lee((h.modo === 'M' ? M : m)[h.pos + 7]).pc === r[0].pc && h.modo !== modo && (h.pos !== h.real || (h.modo === 'M' ? M : m)[h.pos + 7] === ton), id + ': homónima');
  if (forma === 'armonica' || forma === 'mayor') for (const [nom, l] of [['cadencia', C.cadencia(k)], ['vuelta', C.vuelta(k)]]) l.forEach((x, i) => {
    const q = id + ' ' + nom + ' acorde ' + (i + 1), b = x.midis, pcs = x.c.notas.map((f) => lee(C.nota(f)).pc);
    ok(PC(b[0]) === pcs[0], q + ': bajo'); ok(pcs.every((p) => b.slice(1).some((z) => PC(z) === p)) && b.every((z) => pcs.includes(PC(z))), q + ': notas');
    ok(b.every((z, j) => !j || z > b[j - 1]), q + ': cruce ' + b); ok(b[0] >= 36 && b[3] <= 79, q + ': registro ' + b);
    if (!i) return; const a = l[i - 1].midis;
    for (let y = 0; y < 4; y++) for (let z = y + 1; z < 4; z++) { const u = PC(a[z] - a[y]), w = PC(b[z] - b[y]); ok(!(a[y] !== b[y] && u === w && (u === 0 || u === 7)), q + ': ' + (u ? 'quintas' : 'octavas') + ' paralelas ' + a + ' → ' + b); }
    for (let y = 1; y < 4; y++) { ok(Math.abs(a[y] - b[y]) <= 4, q + ': salto en una voz'); const f = (l0, j) => { const c = l0.c; return lee(C.nota(c.notas.find((f) => lee(C.nota(f)).pc === PC(l0.midis[j])))); }; const s = Math.abs(a[y] - b[y]), dl = Math.min((f(l[i], y).l - f(l[i - 1], y).l + 7) % 7, (f(l[i - 1], y).l - f(l[i], y).l + 7) % 7); ok(!(s === 3 && dl === 1), q + ': segunda aumentada'); }
    if (i === l.length - 1) { const sen = PC(r[0].pc - 1), j = a.findIndex((z) => PC(z) === sen); ok(b[j] - a[j] === 1, q + ': la sensible no sube a la tónica'); }
  });
}
/* transporte: con los intervalos del convertidor de la web (transposicion-engine.js) y contando semitonos nota a nota */
{
  const TC = require('../assets/js/circulo-quintas.js'), txt = require('fs').readFileSync(require('path').join(__dirname, '../assets/js/transposicion-engine.js'), 'utf8'), SM = {}, m12 = (x) => ((x % 12) + 12) % 12;
  for (const m of txt.matchAll(/(\w+): \{ pasos: -?\d+, semis: (-?\d+)/g)) SM[m[1]] = +m[2];
  const IT = {}; for (const m of txt.matchAll(/\['([\w-]+)', T\([^)]*(?:\([^)]*\)[^)]*)*\), '(\w+)'\]/g)) IT[m[1]] = SM[m[2]];
  TC.TRANS.forEach((g) => g.l.forEach((x) => {
    if (x[0] !== 'flauta-sol') ok(IT[x[0]] === x[2], 'transporte: ' + x[0] + ' ' + x[2] + ' ≠ ' + IT[x[0]]);
    for (let pos = -7; pos <= 7; pos++) for (const modo of ['M', 'm']) for (const sg of [1, -1]) {
      const a = { pos, modo }, b = TC.transporta(a, sg * g.d).k, F = modo === 'm' ? 'natural' : '', ea = TC.escala(a, F), eb = TC.escala(b, F);
      ok(Math.abs(b.pos) <= 6 && b.modo === modo, 'transporte: ' + x[0] + ' ' + pos + ' sale ' + b.pos);
      ea.forEach((f, i) => ok(m12(TC.pc(eb[i]) + sg * x[2]) === m12(TC.pc(f)), 'transporte: ' + x[0] + ' ' + pos + modo + ' grado ' + (i + 1)));
    }
  }));
}
console.log(n + ' comprobaciones, ' + mal + ' errores'); process.exit(mal ? 1 : 0);
