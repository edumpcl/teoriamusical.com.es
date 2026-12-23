'use strict';
/* Comprueba assets/js/circulo-modulacion.js en las 30 × 30 parejas de tonalidades y con todos los acordes comunes, con cuentas propias. */
const C = require('../assets/js/circulo-quintas.js'), D = require('../assets/js/circulo-modulacion.js');
const SEMI = { Do: 0, Re: 2, Mi: 4, Fa: 5, Sol: 7, La: 9, Si: 11 }, AC = { '𝄫': -2, '♭': -1, '': 0, '♯': 1, '𝄪': 2 }, ABC = Object.keys(SEMI), P = (x) => ((x % 12) + 12) % 12;
const lee = (s) => { const m = /^(Do|Re|Mi|Fa|Sol|La|Si)(𝄫|♭|♯|𝄪|)$/.exec(s); if (!m) throw new Error('ilegible ' + s); return { l: ABC.indexOf(m[1]), pc: P(SEMI[m[1]] + AC[m[2]]) }; };
const nn = (c) => c.notas.map((f) => C.nota(f)), id = (k) => C.nota(C.tonica(k)) + k.modo;
let n = 0, mal = 0, max = 0, planes = 0, tmax = 0; const ok = (c, t) => { n++; if (!c && mal++ < 25) console.log('✗', t); };
const parte = (process.argv[2] || '0/1').split('/').map(Number), K = []; for (let p = -7; p <= 7; p++) for (const m of ['M', 'm']) K.push({ pos: p, modo: m });
const diat = (k) => { const l = [0, 1, 2, 3, 4, 5, 6].map((g) => C.acorde(k, 'natural', g)); if (k.modo === 'm') l.push(C.acorde(k, 'armonica', 4), C.acorde(k, 'armonica', 6)); return l.map((c) => nn(c).join()); };
K.forEach((a0, i) => { if (i % parte[1] !== parte[0]) return; K.forEach((b0) => {
  const r0 = D.plan(a0, b0); if (r0.nada) return;
  const pc = (k) => lee(C.nota(C.tonica(k))).pc; ok(pc(r0.a) === pc(a0) && pc(r0.b) === pc(b0), id(a0) + '→' + id(b0) + ': cambia de tonalidad');
  // acordes comunes: los mismos que salen de cruzar las dos listas de nombres
  const da = diat(r0.a), db = diat(r0.b); ok([...new Set(r0.comunes.map((x) => nn(x.a).join()))].sort().join('|') === [...new Set(da.filter((x) => db.includes(x)))].sort().join('|'), id(a0) + '→' + id(b0) + ': acordes comunes');
  const dist = Math.min(P(b0.pos - a0.pos), P(a0.pos - b0.pos)); ok(Math.abs(r0.pasos) === dist, id(a0) + '→' + id(b0) + ': distancia');
  if (!r0.directa) ok(r0.camino.length === dist + 1 && r0.a.pos === a0.pos && r0.b.pos === b0.pos && r0.camino.slice(1, -1).every((k) => Math.abs(k.pos) <= 6), id(a0) + '→' + id(b0) + ': camino');
  const op = r0.directa ? r0.comunes.map((_, j) => j) : [0];
  op.forEach((j) => {
    const r = D.plan(a0, b0, j), q = id(r.a) + '→' + id(r.b) + (r.directa ? ' por ' + nn(r.comunes[j].a) : ''), t0 = Date.now(), v = D.voces(r.acordes); tmax = Math.max(tmax, Date.now() - t0); planes++; max = Math.max(max, r.acordes.length);
    ok(!!v, q + ': sin realización'); if (!v) return;
    const u = r.acordes.length; ok(r.acordes[u - 1].c.g === 0 && nn(r.acordes[u - 1].c)[0] === C.nota(C.tonica(r.b)) && r.acordes[u - 2].c.cal7 === '7', q + ': no acaba V7–I');
    ok(r.acordes.some((x) => x.piv), q + ': sin acorde común');
    ok(v[u - 1][0].m <= 57, q + ': el último bajo queda por encima del La3');
    r.acordes.forEach((x, t) => {
      const s = q + ' acorde ' + (t + 1), N = nn(x.c).map(lee), b = v[t].map((z) => z.m);
      if (x.piv) { const M = nn(x.piv.c).map(lee); ok(M.every((z, h) => z.pc === N[h].pc), s + ': el común no es el mismo acorde'); }
      ok(b.every((m) => N.some((z) => z.pc === P(m))) && N.every((z, h) => h === 2 || b.some((m) => P(m) === z.pc)), s + ': notas'); ok(P(b[0]) === (x.c.cal === 'dis' ? N[1].pc : N[0].pc), s + ': bajo');
      ok(b[0] < b[1] && b[1] <= b[2] && b[2] < b[3] && b[3] - b[2] <= 12 && b[2] - b[1] <= 12 && b[0] >= 40 && b[3] <= 79, s + ': disposición ' + b);
      const sen = P(lee(C.nota(C.tonica(x.k))).pc - 1); if (x.c.g === 4 && x.c.cal === 'M' || x.c.g === 6 && x.c.cal === 'dis' && N[0].pc === sen) ok(b.filter((m) => P(m) === sen).length === 1, s + ': sensible duplicada');
      if (!t) return; const a = v[t - 1].map((z) => z.m), w = r.acordes[t - 1], L = nn(w.c).map(lee), cruza = w.k.sh !== x.k.sh && (w.k.sh || x.k.sh);
      for (let y = 0; y < 4; y++) for (let z = y + 1; z < 4; z++) { const e = P(a[z] - a[y]), f = P(b[z] - b[y]); ok(!(a[y] !== b[y] && a[z] !== b[z] && e === f && (e === 0 || e === 7)), s + ': paralelas ' + a + ' → ' + b); }
      for (let y = 0; y < 4; y++) {
        const l0 = L.find((z) => z.pc === P(a[y])), l1 = N.find((z) => z.pc === P(b[y])), dd = b[y] - a[y], st = Math.abs(dd), gr = dd > 0 ? P7(l1.l - l0.l) : P7(l0.l - l1.l);
        if (!cruza && st && st < 12) ok(st <= [1, 2, 4, 5, 7, 9, 11][gr], s + ': intervalo aumentado en la voz ' + y + ' ' + a + ' → ' + b);
        if (w.c.cal7 && L[3].pc === P(a[y])) ok(dd === -1 || dd === -2, s + ': la séptima no baja');
        if (w.c.g === 4 && x.c.g === 0 && w.k.pos === x.k.pos && w.c.cal === 'M' && L[1].pc === P(a[y])) ok(dd === 1 || (y < 3 && dd === -4), s + ': la sensible no resuelve');
      }
    });
  });
}); });
function P7(x) { return ((x % 7) + 7) % 7; }
console.log(planes + ' modulaciones, ' + n + ' comprobaciones, ' + mal + ' errores; la más larga ' + max + ' acordes; cálculo máx. ' + tmax + ' ms'); process.exit(mal ? 1 : 0);
