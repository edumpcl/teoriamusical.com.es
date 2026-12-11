'use strict';
/* Auditoría de assets/js/armonia-cromatica-datos.js (plantillas de armonía cromática) en TODAS las tonalidades.
   No se fía del armonizador ni del transporte: lee las notas ya transportadas y lo recalcula todo con su propia aritmética.
     1. Cada acorde es el que dice su cifrado: fundamental y especie sacadas de las notas, comparadas con lo que pide el grado
        en la tonalidad (dominante secundaria = acorde de séptima de dominante una quinta por encima del grado al que va, y ese
        grado llega después; napolitana = tríada mayor sobre el 2.º grado rebajado con el 4.º grado en el bajo; sextas aumentadas
        con el 6.º grado rebajado en el bajo y el 4.º elevado a distancia de sexta aumentada, bien escrita…).
     2. Conducción de voces: tesituras, sin cruces ni superposiciones, distancia entre voces, quintas y octavas consecutivas
        (también por movimiento contrario), directas entre extremas con salto de la soprano, saltos aumentados.
     3. Resoluciones: sensibles (también las de las dominantes secundarias) suben un semitono, séptimas bajan por grado, la
        sexta aumentada se abre a la octava, la nota rebajada de la napolitana baja.
     4. Las notas pintadas como cromáticas son exactamente las que no son de la tonalidad; los gemelos son diatónicos.
     5. La alteración del cifrado ({3}) es la que lleva la tercera sobre el bajo.
     6. Novena y trecena de dominante (V9, V♭9, V13): fundamental en el bajo, solo notas del acorde bien escritas (3.ª mayor, 7.ª menor,
        9.ª mayor o menor según el modo y el cifrado, 13.ª mayor), la novena o la trecena por encima de la sensible y a más de una
        novena del bajo; resoluciones (al I: sensible sube, séptima y novena bajan por grado, la trecena baja una tercera o se
        mantiene; al V7: la novena baja a la fundamental); se pintan la novena o la trecena y las notas ajenas a la tonalidad.
   Uso: node tools/verificar-armonia-cromatica.js [--sabotaje] */
const AC = require('../assets/js/armonia-cromatica-datos.js');

const LET = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
const NAT = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const AL = { '': 0, '#': 1, b: -1, '##': 2, bb: -2 };
const parse = (k) => { const m = /^([a-g])(##|bb|#|b)?\/(\d)$/.exec(k); return { l: m[1], a: AL[m[2] || ''], o: +m[3], paso: +m[3] * 7 + LET.indexOf(m[1]), midi: (+m[3] + 1) * 12 + NAT[m[1]] + AL[m[2] || ''] }; };
const mod = (x, n = 12) => ((x % n) + n) % n;
const ESC_M = [0, 2, 4, 5, 7, 9, 11], ESC_m = [0, 2, 3, 5, 7, 8, 10];   // mayor y menor natural (la sensible se trata aparte)
const ROM = { I: 0, II: 1, III: 2, IV: 3, V: 4, VI: 5, VII: 6 };
const SIG = { '-2': '𝄫', '-1': '♭', 0: '♮', 1: '♯', 2: '𝄪' };
const ORD_S = 'fcgdaeb', ORD_B = 'beadgcf';
const altArm = (arm, l) => (arm > 0 && ORD_S.slice(0, arm).includes(l) ? 1 : arm < 0 && ORD_B.slice(0, -arm).includes(l) ? -1 : 0);

let fallos = 0, compr = 0;
const errores = [];
const ok = (c, m) => { compr++; if (!c) { fallos++; errores.push(m); } };

function tonicaPc(t) { return mod(NAT[t.letra] + t.alt); }
function gradoPc(t, g) { return mod(tonicaPc(t) + (t.modo === 'M' ? ESC_M : ESC_m)[g]); }
function diatonicaPropia(t, x) {
  const g = mod(LET.indexOf(x.l) - LET.indexOf(t.letra), 7), pcx = mod(NAT[x.l] + x.a);
  if (pcx === gradoPc(t, g)) return true;
  return t.modo === 'm' && g === 6 && pcx === mod(gradoPc(t, 6) + 1);   // la sensible de la menor armónica
}
// fundamental y especie por terceras apiladas (letras), sin mirar el cifrado
const ESPECIES = { '0,4,7': 'M', '0,3,7': 'm', '0,3,6': 'dis', '0,4,8': 'aum', '0,4,7,10': '7', '0,3,6,9': 'dis7', '0,3,6,10': 'semi7', '0,4,7,11': 'maj7', '0,3,7,10': 'm7' };
function analiza(notas) {
  const xs = notas.map(parse);
  const letras = [...new Set(xs.map((x) => x.l))];
  for (const r of letras) {
    const ri = LET.indexOf(r);
    const pos = letras.map((l) => mod(LET.indexOf(l) - ri, 7));
    if (!pos.every((p) => p % 2 === 0)) continue;   // todas a distancia de tercera, quinta o séptima
    const raiz = xs.find((x) => x.l === r);
    const ints = [...new Set(xs.map((x) => mod(x.midi - raiz.midi)))].sort((a, b) => a - b);
    // con la quinta omitida
    let esp = ESPECIES[ints.join()];
    if (!esp && ints.length === 3 && ints.includes(10) && ints.includes(4)) esp = '7';
    if (!esp && ints.length === 2 && ints.join() === '0,4') esp = 'M';
    if (!esp && ints.length === 2 && ints.join() === '0,3') esp = 'm';
    if (esp) return { raiz: r, raizPc: mod(NAT[r] + raiz.a), raizAlt: raiz.a, esp, bajo: xs[0], xs };
  }
  return null;
}
// qué tiene que ser cada acorde según su cifrado (inglés: lleva la especie en el propio número romano)
function esperado(t, cifEn, sig) {
  const r = cifEn.r, s = cifEn.s, f = cifEn.f.map((x) => x.t).join('/');
  if (r === 'It' || r === 'Fr' || r === 'Ger') return { sexta: r };
  if (r === 'N') return { raizPc: mod(tonicaPc(t) + 1), raizGrado: 1, esp: 'M', inv: 1 };
  if (s) {   // dominante secundaria: V7/X o vii°7/X
    const X = s.slice(1).replace('°', ''), gx = ROM[X.toUpperCase()];
    const destino = gradoPc(t, gx);
    if (r === 'V') return { raizPc: mod(destino + 7), raizGrado: mod(gx + 4, 7), esp: f.includes('7') || f === '6/5' ? '7' : 'M', inv: f === '6/5' ? 1 : 0, va: { pc: destino, grado: gx }, sensible: 4, septima: 10 };
    if (r === 'vii°') return { raizPc: mod(destino - 1), raizGrado: mod(gx - 1, 7), esp: 'dis7', inv: 0, va: { pc: destino, grado: gx }, sensible: 0, septima: 9 };
  }
  const bemol = r.startsWith('♭'), base = r.replace('♭', '').replace(/[°ø]/, '');
  const g = ROM[base.toUpperCase()];
  let pcR = gradoPc(t, g);
  if (t.modo === 'm' && g === 6 && !bemol) pcR = mod(pcR + 1);   // VII de la menor armónica (sensible)
  if (bemol) pcR = mod(gradoPc(t, g) - (t.modo === 'M' ? 1 : 0));
  const menor = base === base.toLowerCase();
  let esp = r.includes('°') ? (f.includes('7') ? 'dis7' : 'dis') : r.includes('ø') ? 'semi7' : f.includes('7') ? (menor ? 'm7' : (g === 4 ? '7' : g === 3 && t.modo === 'M' ? 'maj7' : null)) : menor ? 'm' : 'M';
  const inv = f === '6' ? 1 : f === '6/4' ? 2 : f === '4/3' ? 2 : 0;
  return { raizPc: pcR, raizGrado: g, esp, inv, espLibre: esp === null };
}
const INV_INT = (esp) => [0, esp === 'M' || esp === '7' || esp === 'maj7' || esp === 'aum' ? 4 : 3, esp.startsWith('dis') ? 6 : esp === 'aum' ? 8 : 7];

function revisa(pl, t, sab) {
  const es = AC.realizar(pl, t.id, 'es'), en = AC.realizar(pl, t.id, 'en');
  const id = `${pl.id} en ${t.id}`;
  ok(es && en, `${id}: no se puede transportar`);
  if (!es || !en) return;
  if (sab) sab(es, en);
  const A = es.acordes, V = A.map((a) => a.notas.map((n) => parse(n.key)));
  const destDe = {};   // índice de acorde → índices de voz de la novena o la trecena
  A.forEach((a, i) => {
    const cifEn = en.acordes[i].cif, fEn = cifEn.f.map((x) => x.t);
    if (cifEn.r === 'V' && !cifEn.s && fEn.some((x) => /9|13/.test(x))) {   // 6. novena y trecena de dominante
      const nom = `${id}, acorde ${i + 1} (${AC.cifTexto(cifEn)})`, xs = V[i];
      const rPc = mod(tonicaPc(t) + 7), rL = mod(LET.indexOf(t.letra) + 4, 7);
      const trece = fEn.includes('13'), nov9 = fEn.includes('♭9') || t.modo === 'm' ? 1 : 2;
      const ROL = { 0: 0, 2: 4, 4: 7, 6: 10 }; if (trece) ROL[5] = 9; else ROL[1] = nov9;
      ok(mod(xs[0].midi - rPc) === 0 && LET.indexOf(xs[0].l) === rL, `${nom}: la fundamental de la dominante no está en el bajo`);
      const rol = xs.map((x) => { const st = mod(LET.indexOf(x.l) - rL, 7); return ROL[st] !== undefined && mod(x.midi - rPc) === ROL[st] ? st : -1; });
      ok(rol.every((r) => r >= 0), `${nom}: hay notas que no son del acorde o están mal escritas (${xs.map((x) => x.l + x.a).join(' ')})`);
      const ext = trece ? 5 : 1;
      [0, 2, 6, ext].forEach((r) => ok(rol.includes(r), `${nom}: falta la nota ${{ 0: 'fundamental', 2: 'tercera', 6: 'séptima', 1: 'novena', 5: 'trecena' }[r]}`));
      const iE = rol.indexOf(ext), i3 = rol.indexOf(2);
      if (iE >= 0 && i3 >= 0) ok(xs[iE].midi > xs[i3].midi && xs[iE].midi - xs[0].midi >= 13, `${nom}: la ${trece ? 'trecena' : 'novena'} no está por encima de la sensible a distancia de novena`);
      destDe[i] = [iE];
      const sig = V[i + 1], cifSig = en.acordes[i + 1] && en.acordes[i + 1].cif;
      if (sig) {
        const aV7 = cifSig.r === 'V' && cifSig.f.length && cifSig.f[0].t === '7';
        rol.forEach((r, v) => { const x = xs[v], y = sig[v];
          if (aV7) { if (r === 1) ok(y.paso === x.paso - 1 && mod(y.midi - rPc) === 0, `${nom}: la novena no baja a la fundamental`); return; }
          if (r === 2) ok(y.midi === x.midi + 1 && y.paso === x.paso + 1, `${nom}: la sensible no sube a la tónica`);
          if (r === 6 || r === 1) ok(y.paso === x.paso - 1 && x.midi - y.midi <= 2, `${nom}: la ${r === 6 ? 'séptima' : 'novena'} no baja por grado`);
          if (r === 5) ok(y.midi === x.midi || (y.paso === x.paso - 2 && x.midi - y.midi <= 4), `${nom}: la trecena ni baja una tercera ni se mantiene`);
        });
        if (!aV7) ok(mod(sig[0].midi - tonicaPc(t)) === 0, `${nom}: no resuelve en la tónica`);
      }
    }
  });
  A.forEach((a, i) => {
    if (destDe[i]) { revisaComun(a, i); return; }
    const an = analiza(a.notas.map((n) => n.key));
    const exp = esperado(t, en.acordes[i].cif, i);
    const nom = `${id}, acorde ${i + 1} (${AC.cifTexto(en.acordes[i].cif)})`;
    if (exp.sexta) {
      const xs = V[i], b = xs[0];
      ok(mod(b.midi - tonicaPc(t)) === 8 && mod(LET.indexOf(b.l) - LET.indexOf(t.letra), 7) === 5, `${nom}: el bajo no es el 6.º grado rebajado`);
      const s4 = xs.find((x) => mod(x.midi - tonicaPc(t)) === 6 && mod(LET.indexOf(x.l) - LET.indexOf(t.letra), 7) === 3);
      ok(s4, `${nom}: falta el 4.º grado elevado`);
      if (s4) ok(mod(s4.paso - b.paso, 7) === 5 && mod(s4.midi - b.midi) === 10, `${nom}: no forma sexta aumentada con el bajo`);
      const pcs = [...new Set(xs.map((x) => mod(x.midi - tonicaPc(t))))].sort((x, y) => x - y).join();
      const quiere = { It: '0,6,8', Fr: '0,2,6,8', Ger: '0,3,6,8' }[exp.sexta];
      ok(pcs === quiere, `${nom}: notas ${pcs} y la sexta ${exp.sexta} lleva ${quiere}`);
      const s4i = xs.indexOf(s4), sig = V[i + 1];
      if (sig && s4) {
        ok(sig[0].midi === b.midi - 1 && sig[s4i].midi === s4.midi + 1, `${nom}: la sexta aumentada no se abre a la octava`);
        ok(mod(sig[0].midi - tonicaPc(t)) === 7, `${nom}: no resuelve sobre la dominante`);
      }
    } else {
      ok(an, `${nom}: no es un acorde por terceras`);
      if (!an) return;
      ok(an.raizPc === exp.raizPc, `${nom}: la fundamental es ${an.raiz} y tocaba otra (pc ${exp.raizPc})`);
      ok(mod(LET.indexOf(an.raiz) - LET.indexOf(t.letra), 7) === exp.raizGrado, `${nom}: la fundamental ${an.raiz}${an.raizAlt} está mal escrita (grado)`);
      if (!exp.espLibre) ok(an.esp === exp.esp, `${nom}: especie ${an.esp} y tocaba ${exp.esp}`);
      const bajoInt = mod(an.bajo.midi - an.raizPc);
      ok(bajoInt === INV_INT(an.esp)[exp.inv], `${nom}: el bajo no corresponde a la inversión`);
      if (exp.va) {   // dominante secundaria: resuelve en el grado que dice
        const sig = A[i + 1] && analiza(A[i + 1].notas.map((n) => n.key));
        ok(sig && sig.raizPc === exp.va.pc, `${nom}: no va al grado que dice`);
        V[i].forEach((x, v) => {
          const r = mod(x.midi - an.raizPc), y = V[i + 1] && V[i + 1][v];
          if (!y) return;
          if (r === exp.sensible) ok(y.midi === x.midi + 1 && y.paso === x.paso + 1, `${nom}: la sensible (${x.l}) no sube un semitono`);
          if (r === exp.septima) ok(y.paso === x.paso - 1 && x.midi - y.midi <= 2, `${nom}: la séptima (${x.l}) no baja por grado`);
        });
      }
      if (en.acordes[i].cif.r === 'N') {
        V[i].forEach((x, v) => { const y = V[i + 1] && V[i + 1][v];
          if (y && mod(x.midi - tonicaPc(t)) === 1) ok(y.midi < x.midi && (y.paso === x.paso - 1 || (y.paso === x.paso - 2 && x.midi - y.midi === 2)), `${nom}: el 2.º grado rebajado no baja`); });
        ok(mod(an.bajo.midi - tonicaPc(t)) === 5, `${nom}: la napolitana no tiene el 4.º grado en el bajo`);
      }
      // sensible de la tonalidad en la dominante diatónica: sube a la tónica si sigue el I
      if (en.acordes[i].cif.r === 'V' && !en.acordes[i].cif.s && A[i + 1]) {
        const sig = analiza(A[i + 1].notas.map((n) => n.key));
        if (sig && sig.raizPc === tonicaPc(t)) V[i].forEach((x, v) => { if (mod(x.midi - tonicaPc(t)) === 11) ok(V[i + 1][v].midi === x.midi + 1, `${nom}: la sensible no sube a la tónica`); });
      }
    }
    revisaComun(a, i);
  });
  function revisaComun(a, i) {
    const nom = `${id}, acorde ${i + 1} (${AC.cifTexto(en.acordes[i].cif)})`;
    // 4. pintadas = no diatónicas (y la novena o la trecena de la dominante)
    a.notas.forEach((n, v) => { const d = !!destDe[i] && destDe[i].includes(v);
      ok(n.crom === (d || !diatonicaPropia(t, parse(n.key))), `${nom}: ${n.key} ${n.crom ? 'pintada sin motivo' : 'sin pintar'}`); });
    if (a.crom && !a.sinCrom) ok(a.notas.some((n) => n.crom), `${nom}: el acorde cromático no tiene ninguna nota cromática`);
    if (a.gemelo) ok(a.gemelo.notas.every((n) => diatonicaPropia(t, parse(n.key))), `${nom}: el gemelo no es diatónico`);
    // 5. alteración del cifrado
    a.cif.f.forEach((f) => { if (/^[♭♮♯𝄫𝄪]$/.test(f.t)) {
      const b = V[i][0], l3 = LET[mod(LET.indexOf(b.l) + 2, 7)], x3 = V[i].find((x) => x.l === l3);
      ok(x3 && f.t === SIG[x3.a] && x3.a !== altArm(t.arm, l3), `${nom}: la alteración ${f.t} del cifrado no es la de la tercera`); } });
    // 2. disposición
    const v = V[i];
    const R = [[40, 62], [47, 69], [53, 76], [59, 81]];
    v.forEach((x, k) => ok(x.midi >= R[k][0] && x.midi <= R[k][1], `${nom}: voz ${k} fuera de tesitura (${x.l}${x.o})`));
    ok(v[0].midi < v[1].midi && v[1].midi < v[2].midi && v[2].midi < v[3].midi, `${nom}: voces cruzadas`);
    ok(v[3].midi - v[2].midi <= 12 && v[2].midi - v[1].midi <= 12, `${nom}: más de una octava entre voces superiores`);
  }
  // 2-3. enlaces
  for (let i = 1; i < V.length; i++) {
    const p = V[i - 1], q = V[i], nom = `${id}, enlace ${i}→${i + 1}`;
    for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) {
      const x = mod(p[b].midi - p[a].midi), y = mod(q[b].midi - q[a].midi);
      if (p[a].midi !== q[a].midi && p[b].midi !== q[b].midi && x === y && (x === 0 || x === 7)) ok(false, `${nom}: ${x ? 'quintas' : 'octavas'} consecutivas entre las voces ${a} y ${b}`);
    }
    for (let a = 0; a < 4; a++) {
      ok(!(a < 3 && q[a].midi >= p[a + 1].midi) && !(a > 0 && q[a].midi <= p[a - 1].midi), `${nom}: superposición de voces`);
      const pasos = Math.abs(q[a].paso - p[a].paso), semis = Math.abs(q[a].midi - p[a].midi);
      const simple = pasos % 7, s = semis - 12 * Math.floor(pasos / 7);
      ok(!(simple > 0 && s === [0, 2, 4, 5, 7, 9, 11][simple] + 1), `${nom}: salto aumentado en la voz ${a}`);
      if (a > 0) ok(semis <= 7, `${nom}: salto de más de una quinta en la voz ${a}`);
    }
    const dB = q[0].midi - p[0].midi, dS = q[3].midi - p[3].midi, iv = mod(q[3].midi - q[0].midi);
    ok(!(dB && Math.sign(dB) === Math.sign(dS) && (iv === 0 || iv === 7) && Math.abs(dS) > 2), `${nom}: ${iv ? 'quinta' : 'octava'} directa entre extremas`);
  }
}

const sabotaje = process.argv.includes('--sabotaje');
if (!sabotaje) {
  let n = 0;
  for (const pl of AC.PLANTILLAS) for (const t of AC.tonalidadesDe(pl.modo)) { revisa(pl, t); n++; }
  errores.slice(0, 40).forEach((e) => console.log('✗', e));
  console.log(`\n${AC.PLANTILLAS.length} plantillas, ${n} realizaciones, ${compr} comprobaciones, ${fallos} fallos`);
  process.exit(fallos ? 1 : 0);
} else {
  const P = (id) => AC.plantilla(id), T = (id) => AC.tonalidad(id);
  const cambia = (i, v, key) => (es) => { es.acordes[i].notas[v].key = key; };
  const pruebas = [
    ['V7/V sin la sensible alterada (Fa en vez de Fa♯)', 'V7-V', 'C', cambia(1, 2, 'f/4')],
    ['la sexta alemana escrita con Sol♭ (no es sexta aumentada)', 'Al6', 'cm', cambia(2, 1, 'gb/3')],
    ['la napolitana con Do♯ en vez de Re♭', 'N6-m', 'cm', cambia(1, 3, 'c#/5')],
    ['sexta alemana directa al V (quintas paralelas)', 'Al6', 'cm', (es, en) => { es.acordes[3] = es.acordes[4]; en.acordes[3] = en.acordes[4]; }],
    ['nota cromática sin pintar', 'iv', 'C', (es) => { es.acordes[2].notas[3].crom = false; }],
    ['alteración del cifrado equivocada', 'iv', 'E', (es) => { es.acordes[2].cif.f[0].t = '♭'; }],
    ['novena por debajo de la sensible', 'V9-M', 'C', cambia(2, 3, 'a/3')],
    ['novena mayor en modo menor (La en vez de La♭)', 'V9-m', 'cm', cambia(2, 3, 'a/4')],
    ['la novena no baja (se mantiene)', 'V9-M', 'C', cambia(3, 3, 'a/4')],
    ['novena sin pintar', 'V9-M', 'G', (es) => { es.acordes[2].notas.find((n) => n.dest).crom = false; }],
  ];
  let mal = 0;
  for (const [desc, id, ton, f] of pruebas) {
    const antes = fallos; errores.length = 0;
    revisa(P(id), T(ton), f);
    const det = fallos > antes;
    console.log(`  ${det ? '✓ detectado' : '✗ NO SE DETECTA'}: ${desc}${det ? ' → ' + errores[0] : ''}`);
    if (!det) mal++;
  }
  console.log(mal ? `\n${mal} sabotaje(s) sin detectar` : '\nLa verificación detecta todos los sabotajes');
  process.exit(mal ? 1 : 0);
}
