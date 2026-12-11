/* Verificador de los motores de contrapunto (assets/js/contrapunto.js y assets/js/ejercicio-contrapunto.js).
   node tools/verificar-contrapunto.js            comprueba todo
   node tools/verificar-contrapunto.js --banco    además vuelve a generar el banco de soluciones y lo escribe en ejercicio-contrapunto.js
   1) intervalos: el cálculo con ortografía frente a otro hecho de forma independiente (semitonos y nombres de nota);
   2) reglas: casos de prueba que deben dar (o no) cada error;
   3) banco: cada solución sin errores ni consejos según el analizador, y comprobada otra vez con reglas propias (semitonos);
   4) ejemplos de las páginas: primera especie con el analizador; segunda, tercera y cuarta con tools/contrapunto-especies.js;
   5) «¿Dónde está el fallo?»: 2000 preguntas de primera especie y 600 de cada una de las demás; cada una tiene errores de un solo tipo, el que
      se pregunta, difiere en una nota de una solución del banco y la comprobación independiente también ve algo mal;
   6) segunda a cuarta especie (assets/js/contrapunto-especies.js): casos de prueba de cada regla y banco BANCO_ESP, cada solución sin errores
      según el analizador y sin fallos según tools/contrapunto-especies.js (escrito aparte). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const C = require('../assets/js/contrapunto.js');
const E = require('../assets/js/contrapunto-especies.js');
const { comprobarEspecie } = require('./contrapunto-especies.js');
const RAIZ = path.join(__dirname, '..'), EJ = path.join(RAIZ, 'assets/js/ejercicio-contrapunto.js');
let fallos = 0;
const mal = (m) => { fallos++; if (fallos < 40) console.log('FALLO', m); };

/* ---------- 1. intervalos ---------- */
const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, ORD = 'cdefgab';
const NOMBRES = ['1', '2', '3', '4', '5', '6', '7'];
const ESPERADO = { 1: { 0: 'J', 1: 'A', '-1': 'd' }, 4: { 5: 'J', 6: 'A', 4: 'd' }, 5: { 7: 'J', 8: 'A', 6: 'd' },
  2: { 2: 'M', 1: 'm', 3: 'A', 0: 'd' }, 3: { 4: 'M', 3: 'm', 5: 'A', 2: 'd' }, 6: { 9: 'M', 8: 'm', 10: 'A', 7: 'd' }, 7: { 11: 'M', 10: 'm', 12: 'A', 9: 'd' } };
const todas = [];
for (let o = 2; o <= 6; o++) for (const l of ORD) for (const acc of ['', '#', 'b']) todas.push(l + acc + '/' + o);
const midi = (k) => { const [p, o] = k.split('/'); return 12 * (+o + 1) + SEMI[p[0]] + (p[1] === '#' ? 1 : p[1] === 'b' ? -1 : 0); };
const diat = (k) => { const [p, o] = k.split('/'); return +o * 7 + ORD.indexOf(p[0]); };
let nIv = 0;
for (const a of todas) for (const b of todas) {
  if (diat(b) < diat(a) || (diat(b) === diat(a) && midi(b) < midi(a))) continue;
  const pasos = diat(b) - diat(a), semis = midi(b) - midi(a), simple = pasos % 7 + 1, oct = Math.floor(pasos / 7);
  const q = (ESPERADO[simple] || {})[semis - 12 * oct];
  if (!q) continue;   // dobles aumentadas, etc.: fuera de la prueba
  const iv = C.intervalo(a, b); nIv++;
  if (iv.simple !== simple || iv.q !== q || iv.pasos !== pasos) mal('intervalo ' + a + '–' + b + ': ' + iv.simple + iv.q + ' en vez de ' + simple + q);
  const cons = (simple === 1 || simple === 5) ? q === 'J' : (simple === 3 || simple === 6) ? (q === 'M' || q === 'm') : false;
  if (C.consonante(iv) !== cons) mal('consonancia ' + a + '–' + b);
}

/* ---------- 2. reglas: casos de prueba ---------- */
const CFd = C.CF.dorico.notas;
const BUENA = 'd/5 c/5 e/5 f/5 e/5 d/5 c/5 b/4 a/4 c#/5 d/5'.split(' ');
const casos = [
  { cp: BUENA, sin: true },
  { cambia: [9, 'c/5'], tipo: 'cadencia' },                 // la sensible sin alterar: sexta menor
  { cambia: [1, 'b/4'], tipo: 'disonancia' },               // Fa–Si: cuarta aumentada
  { cambia: [0, 'f/5'], tipo: 'inicio' },                   // empieza en décima
  { cambia: [10, 'f/5'], tipo: 'final' },
  { cambia: [3, 'd/4'], tipo: 'unisono' },
  { cambia: [7, 'd/5'], tipo: 'quintas', con: [[6, 'e/5']] },   // La–Mi, Sol–Re: quintas paralelas
  { cambia: [5, 'e/4'], tipo: 'cruce' },
  { cambia: [4, 'g/5'], tipo: 'directas', con: [[3, 'b/4']] }   // Re–Si y Sol–Sol subiendo las dos: octava directa
];
for (const cs of casos) {
  const cp = BUENA.slice();
  if (cs.cambia) cp[cs.cambia[0]] = cs.cambia[1];
  (cs.con || []).forEach(([i, k]) => { cp[i] = k; });
  const r = C.analizar(CFd, cp, 'arriba');
  if (cs.sin && (r.errores.length || r.consejos.length)) mal('el contrapunto bueno da ' + r.errores.concat(r.consejos).map((e) => e.tipo));
  if (cs.tipo && !r.errores.some((e) => e.tipo === cs.tipo)) mal('no detecta ' + cs.tipo + ' en ' + cp.join(' ') + ' (da: ' + r.errores.map((e) => e.tipo) + ')');
}
// salto aumentado y de séptima en la melodía
{ const cp = BUENA.slice(); cp[2] = 'b/5'; cp[1] = 'f/5'; const r = C.analizar(CFd, cp, 'arriba'); if (!r.errores.some((e) => e.tipo === 'salto')) mal('no detecta el salto Fa–Si'); }
// quintas por movimiento contrario y octavas paralelas con el contrapunto abajo
{ const cp = 'd/3 a/3 g/3 f/3 e/3 d/3 f/3 g/3 a/3 c#/4 d/4'.split(' '); const r = C.analizar(CFd, cp, 'abajo'); if (r.errores.length || r.consejos.length) mal('el ejemplo de abajo da ' + r.errores.concat(r.consejos).map((e) => e.tipo)); }
{ const cp = 'd/3 d/3 e/3 f/3 e/3 d/3 f/3 g/3 a/3 c#/4 d/4'.split(' '); cp[1] = 'f/3'; cp[0] = 'd/3'; cp[2] = 'e/3'; const r = C.analizar(CFd, cp, 'abajo'); if (!r.errores.some((e) => e.tipo === 'octavas')) mal('no detecta octavas paralelas Re–Re, Fa–Fa (abajo)'); }

/* ---------- reglas propias para la comprobación independiente ---------- */
function independiente(cf, cp, pos) {
  const f = [], n = cf.length;
  const lo = (i) => (pos === 'arriba' ? cf[i] : cp[i]), hi = (i) => (pos === 'arriba' ? cp[i] : cf[i]);
  const semi = (i) => midi(hi(i)) - midi(lo(i)), st = (i) => diat(hi(i)) - diat(lo(i));
  for (let i = 0; i < n; i++) {
    if (st(i) < 0) f.push('cruce ' + i);
    const s = ((semi(i) % 12) + 12) % 12, g = st(i) % 7;
    const ok = (g === 0 && s === 0) || (g === 4 && s === 7) || (g === 2 && (s === 3 || s === 4)) || (g === 5 && (s === 8 || s === 9));
    if (!ok) f.push('disonancia ' + i);
    if (i > 0 && i < n - 1 && st(i) === 0) f.push('unísono ' + i);
  }
  const perf = (i) => { const s = ((semi(i) % 12) + 12) % 12; return s === 0 || s === 7 ? s : null; };
  for (let i = 1; i < n; i++) {
    const ml = Math.sign(midi(lo(i)) - midi(lo(i - 1))), mh = Math.sign(midi(hi(i)) - midi(hi(i - 1)));
    if (perf(i) !== null && ml && mh && (perf(i - 1) === perf(i) || ml === mh)) f.push('consonancia perfecta mal llegada ' + i);
    const m = Math.abs(midi(cp[i]) - midi(cp[i - 1])), dm = Math.abs(diat(cp[i]) - diat(cp[i - 1]));
    const PERMITIDOS = ['0,0', '1,1', '1,2', '2,3', '2,4', '3,5', '4,7', '5,8', '5,9', '7,12'];   // grados, semitonos
    if (!PERMITIDOS.includes(dm + ',' + m)) f.push('salto ' + i);
  }
  const s0 = ((semi(0) % 12) + 12) % 12, sN = ((semi(n - 1) % 12) + 12) % 12;
  if (!(s0 === 0 || (s0 === 7 && pos === 'arriba'))) f.push('inicio');
  if (sN !== 0) f.push('final');
  const sp = ((semi(n - 2) % 12) + 12) % 12;
  const pasoLo = diat(lo(n - 1)) - diat(lo(n - 2)), pasoHi = diat(hi(n - 1)) - diat(hi(n - 2));
  if (!(sp === 9 || sp === 3) || Math.abs(pasoLo) !== 1 || Math.abs(pasoHi) !== 1 || pasoLo === pasoHi) f.push('cadencia');
  return f;
}

/* ---------- 3. banco ---------- */
function puntuar(cf, sol, pos) {
  const r = C.analizar(cf, sol, pos);
  const imp = r.intervalos.filter((i) => i.simple === 3 || i.simple === 6).length;
  let saltos = 0; for (let i = 1; i < sol.length; i++) saltos += Math.max(0, Math.abs(C.nota(sol[i]).d - C.nota(sol[i - 1]).d) - 1);
  return imp * 2 - saltos;
}
let banco;
if (process.argv.includes('--banco')) {
  banco = {};
  for (const id of Object.keys(C.CF)) {
    banco[id] = {};
    for (const pos of ['arriba', 'abajo']) {
      const vistas = new Map(), cf = C.CF[id].notas;
      for (let s = 1; s <= 70 && vistas.size < 40; s++) {
        const sol = C.resolver(cf, pos, { semilla: s * 104729, intentos: 2 });
        if (!sol) continue;
        const r = C.analizar(cf, sol, pos);
        if (!r.errores.length && !r.consejos.length) vistas.set(sol.join(' '), puntuar(cf, sol, pos));
      }
      banco[id][pos] = [...vistas.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map((x) => x[0]);
      console.log('banco', id, pos, banco[id][pos].length, 'de', vistas.size);
    }
  }
  const src = fs.readFileSync(EJ, 'utf8');
  const nuevo = src.replace(/\/\*BANCO\*\/[\s\S]*?\/\*FIN-BANCO\*\//, '/*BANCO*/var BANCO = ' + JSON.stringify(banco) + ';/*FIN-BANCO*/');
  fs.writeFileSync(EJ, nuevo);
}

/* ---------- 6a. banco de segunda a cuarta especie ---------- */
const textoCP = (k, notas) => E.compasesCP(k.esp, k.n, notas, [], k.pr).map((c) => c.map((f) => f.silencio ? 'r:' + f.d : f.k + ':' + f.d + (f.liga ? '~' : '')).join(' ')).join(' | ');
const textoCF = (cf) => cf.map((x) => x + ':w').join(' | ');
const confE = (esp, id, pos) => { const o = E.opciones(esp, id, pos), n = C.CF[id].notas.length; return { esp, cfId: id, pos, cf: C.CF[id].notas, n, pr: o.penRedonda, sin: o.sinSolucion }; };
function puntuarEsp(k, sol) {
  const r = E.analizarEspecie(k.esp, k.cf, sol, k.pos, { penRedonda: k.pr });
  let p = -20 * r.consejos.length;
  for (let i = 1; i < sol.length; i++) { const s = Math.abs(C.nota(sol[i]).d - C.nota(sol[i - 1]).d); if (s > 2) p -= (s - 2) * 2; if (s >= 7) p -= 6; if (i > 1 && sol[i] === sol[i - 2]) p -= 1; }
  if (k.esp === 4) p += 3 * r.cabezas.filter((h) => h.ligada && !C.consonante(h.iv)).length;
  p += r.cabezas.filter((h) => h.iv.simple === 3 || h.iv.simple === 6).length * 0.5;
  return p;
}
if (process.argv.includes('--banco')) {
  const be = {};
  for (const esp of [2, 3, 4]) {
    be[esp] = {};
    for (const id of Object.keys(C.CF)) {
      be[esp][id] = {};
      for (const pos of ['arriba', 'abajo']) {
        const k = confE(esp, id, pos);
        if (k.sin) { be[esp][id][pos] = []; continue; }
        const vistas = new Map();
        if (esp === 4) {   // la cuarta especie, con todas las síncopas ligadas, tiene pocas soluciones: se buscan todas
          const ds = k.cf.map((x) => C.nota(x).d), lo = pos === 'arriba' ? Math.min(...ds) + 2 : Math.min(...ds) - 10, hi = pos === 'arriba' ? Math.max(...ds) + 10 : Math.max(...ds) - 2;
          const cand = []; for (let d = lo; d <= hi; d++) cand.push(C.desdeD(d, 0));
          const fin = C.nota(k.cf[k.n - 1]), L = E.libres(4, k.n).length, notas = new Array(L).fill(null), todas = [];
          const vale = (r) => !r.errores.length && !r.consejos.some((c) => c.tipo === 'repetida') && r.consejos.length <= 2;
          (function dfs(j) {
            if (todas.length >= 400) return;
            if (j === L) { const r = E.analizarEspecie(4, k.cf, notas, pos); if (vale(r)) todas.push(notas.join(' ')); return; }
            let cs = cand; if (j === L - 2) cs = cand.concat(cand.filter((x) => C.nota(x).l === (fin.l + 6) % 7).map((x) => x.replace('/', '#/')));
            for (const x of cs) { notas[j] = x; const r = E.analizarEspecie(4, k.cf, notas, pos, { hasta: j }); if (!r.errores.length && !r.consejos.some((c) => c.tipo === 'repetida')) dfs(j + 1); notas[j] = null; }
          })(0);
          todas.forEach((x) => vistas.set(x, puntuarEsp(k, x.split(' '))));
        }
        const sinRepetidas = (sol) => !E.analizarEspecie(esp, k.cf, sol, pos, { penRedonda: k.pr }).consejos.some((c) => c.tipo === 'repetida');
        for (const [mc, ret] of [[0, 3], [1, 3], [0, 2], [1, 2], [1, 1]]) {
          if (esp === 4 || (esp !== 4 && ret < 3)) break;
          for (let s = 1; s <= 60 && vistas.size < 14; s++) {
            const sol = E.resolverEsp(esp, k.cf, pos, { semilla: s * 7919, maxConsejos: mc, presupuesto: esp === 4 ? 30000 : 12000, penRedonda: k.pr, minRetardos: esp === 4 ? ret : 0 });
            if (sol && sinRepetidas(sol)) vistas.set(sol.join(' '), puntuarEsp(k, sol));
          }
          if (vistas.size >= 4) break;
        }
        be[esp][id][pos] = [...vistas.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map((x) => x[0]);
        console.log('banco', esp + '.ª', id, pos, be[esp][id][pos].length, 'de', vistas.size);
      }
    }
  }
  const src = fs.readFileSync(EJ, 'utf8');
  fs.writeFileSync(EJ, src.replace(/\/\*BANCO-ESP\*\/[\s\S]*?\/\*FIN-BANCO-ESP\*\//, '/*BANCO-ESP*/var BANCO_ESP = ' + JSON.stringify(be) + ';/*FIN-BANCO-ESP*/'));
}
// cargar el ejercicio con un DOM de mentira para leer el banco y probar generarFallo
const ventana = { tmContrapunto: Object.assign({}, C, { estilos() {} }), addEventListener() {} };
const doc = { readyState: 'complete', querySelector: () => ({}), querySelectorAll: () => [], createElement: () => ({ setAttribute() {} }), head: { appendChild() {} } };
vm.runInNewContext(fs.readFileSync(EJ, 'utf8'), { window: ventana, document: doc, console, setTimeout });
const EJM = ventana.tmContrapuntoEjercicio;
banco = EJM.BANCO();
let nSol = 0;
for (const id of Object.keys(C.CF)) for (const pos of ['arriba', 'abajo']) {
  const lista = (banco[id] || {})[pos] || [];
  if (lista.length < 4) mal('banco con pocas soluciones: ' + id + ' ' + pos + ' (' + lista.length + ')');
  for (const s of lista) {
    nSol++;
    const cp = s.split(' '), cf = C.CF[id].notas;
    if (cp.length !== cf.length) { mal('longitud ' + id + ' ' + pos); continue; }
    const r = C.analizar(cf, cp, pos);
    if (r.errores.length || r.consejos.length) mal('banco ' + id + ' ' + pos + ' ' + s + ': ' + r.errores.concat(r.consejos).map((e) => e.tipo));
    const ind = independiente(cf, cp, pos);
    if (ind.length) mal('banco (comprobación independiente) ' + id + ' ' + pos + ' ' + s + ': ' + ind);
  }
}


/* ---------- 6b. banco de especies y reglas de 2.ª a 4.ª ---------- */
const bancoE = EJM.BANCO_ESP();
let nSolE = 0;
for (const esp of [2, 3, 4]) for (const id of Object.keys(C.CF)) for (const pos of ['arriba', 'abajo']) {
  const k = confE(esp, id, pos), lista = ((bancoE[esp] || {})[id] || {})[pos] || [];
  if (k.sin) { if (lista.length) mal('banco ' + esp + ' ' + id + ' ' + pos + ': debería estar vacío'); continue; }
  if (lista.length < (esp === 4 ? 2 : 3)) mal('banco de especies con pocas soluciones: ' + esp + '.ª ' + id + ' ' + pos + ' (' + lista.length + ')');
  for (const s of lista) {
    nSolE++;
    const sol = s.split(' ');
    if (sol.length !== E.libres(esp, k.n, k.pr).length) { mal('longitud especie ' + esp + ' ' + id + ' ' + pos); continue; }
    const r = E.analizarEspecie(esp, k.cf, sol, pos, { penRedonda: k.pr });
    if (r.errores.length || r.consejos.length > (esp === 4 ? 2 : 1) || r.consejos.some((c) => c.tipo === 'repetida')) mal('banco ' + esp + '.ª ' + id + ' ' + pos + ': ' + r.errores.concat(r.consejos).map((e) => e.tipo));
    const f = comprobarEspecie(esp, textoCF(k.cf), textoCP(k, sol), { pos });
    if (f.length) mal('banco ' + esp + '.ª ' + id + ' ' + pos + ' (comprobación independiente): ' + f.join('; ') + ' · ' + s);
  }
}
// casos de prueba sobre los ejemplos de las páginas (contrapunto arriba del dórico)
{
  const kd = (esp) => confE(esp, 'dorico', 'arriba');
  const libresDe = (id, esp) => { const ev = C.leerVoz(C.EJEMPLOS[id].voces[0].v).flat(); const r = E.ritmo(esp, 11), out = []; r.forEach((c, i) => { if (c.tipo === 'libre') out.push(ev[i].k); }); return out; };
  const caso = (esp, id, cambios, tipo, txt) => {
    const sol = libresDe(id, esp); cambios.forEach(([j, k]) => { sol[j] = k; });
    const r = E.analizarEspecie(esp, kd(esp).cf, sol, 'arriba');
    if (tipo === null) { if (r.errores.length) mal('caso ' + txt + ': da ' + r.errores.map((e) => e.tipo)); return; }
    if (!r.errores.some((e) => e.tipo === tipo)) mal('caso ' + txt + ': no detecta ' + tipo + ' (da ' + r.errores.map((e) => e.tipo) + ')');
    if (!comprobarEspecie(esp, textoCF(kd(esp).cf), textoCP(kd(esp), sol)).length) mal('caso ' + txt + ': la comprobación independiente no ve nada');
  };
  caso(2, 'segunda', [], null, '2.ª buena');
  caso(3, 'tercera', [], null, '3.ª buena');
  caso(4, 'cuarta', [], null, '4.ª buena');
  caso(2, 'segunda', [[2, 'e/5']], 'disonancia', '2.ª: Mi sobre Fa en la parte fuerte');            // compás 2, parte fuerte: Fa–Mi séptima
  caso(2, 'segunda', [[7, 'd/5']], 'disonancia', '2.ª: disonancia débil que no es de paso');          // Re–Do–Re sobre Re: bordadura, no vale en 2.ª
  caso(3, 'tercera', [[4, 'e/5']], 'disonancia', '3.ª: primera negra disonante');                      // Mi sobre Fa
  caso(4, 'cuarta', [[2, 'e/5']], 'retardo', '4.ª: retardo que no resuelve bajando');                 // Re ligado (7.ª sobre Mi) seguido de Mi
  caso(4, 'cuarta', [[1, 'g/5']], 'retardo', '4.ª: preparación disonante');                           // Sol sobre Fa en la parte débil
}
// 2-1 con el contrapunto arriba (Fa ligado sobre Mi) y 7-8 con el contrapunto abajo (Fa3 ligado bajo Mi4): no pueden resolver
{
  const k = confE(4, 'dorico', 'arriba'), sol = 'a/4 f/4 c/5 b/4 d/5 a/5 f/5 e/5 d/5 c#/5 d/5'.split(' ');
  const r = E.analizarEspecie(4, k.cf, sol, 'arriba');
  if (!r.errores.some((e) => e.tipo === 'retardo' && /2-1|unísono|unison/.test(e.texto))) mal('no detecta el 2-1 con el contrapunto arriba: ' + r.errores.map((e) => e.texto));
  const sol2 = 'd/3 f/3 e/3 d/3 e/3 d/3 f/3 e/3 d/3 c#/3 d/3'.split(' ');
  const r2 = E.analizarEspecie(4, k.cf, sol2, 'abajo');
  if (!r2.errores.some((e) => e.tipo === 'retardo' && /7-8|octava|octave/.test(e.texto))) mal('no detecta el 7-8 con el contrapunto abajo: ' + r2.errores.map((e) => e.texto));
}
/* ---------- 4. ejemplos de las páginas ---------- */
const voz = (v) => C.sonidos(C.leerVoz(v)).map((s) => s.k);
for (const id of ['primera', 'primeraAbajo']) {
  const e = C.EJEMPLOS[id], ci = e.voces.findIndex((v) => v.cf), pos = ci === 1 ? 'arriba' : 'abajo';
  const cf = voz(e.voces[ci].v), cp = voz(e.voces[1 - ci].v);
  const r = C.analizar(cf, cp, pos);
  if (r.errores.length || r.consejos.length) mal('ejemplo ' + id + ': ' + r.errores.concat(r.consejos).map((x) => x.tipo));
  const ind = independiente(cf, cp, pos); if (ind.length) mal('ejemplo ' + id + ' (independiente): ' + ind);
}
for (const [id, esp] of [['segunda', 2], ['tercera', 3], ['cuarta', 4]]) {
  const e = C.EJEMPLOS[id], f = comprobarEspecie(esp, e.voces[1].v, e.voces[0].v);
  if (f.length) mal('ejemplo ' + id + ': ' + f.join('; '));
}
// los ejemplos de movimiento y de lo que se evita: el movimiento y el fallo que dice el texto
const movDe = (e) => { const a = voz(e.voces[0].v), b = voz(e.voces[1].v); const ma = Math.sign(midi(a[1]) - midi(a[0])), mb = Math.sign(midi(b[1]) - midi(b[0]));
  if (!ma || !mb) return 'oblicuo'; if (ma !== mb) return 'contrario'; return (midi(a[1]) - midi(b[1])) === (midi(a[0]) - midi(b[0])) ? 'paralelo' : 'directo'; };
[['movContrario', 'contrario'], ['movDirecto', 'directo'], ['movParalelo', 'paralelo'], ['movOblicuo', 'oblicuo']].forEach(([id, m]) => { if (movDe(C.EJEMPLOS[id]) !== m) mal('ejemplo ' + id + ' no es movimiento ' + m); });
[['movContrario'], ['movDirecto'], ['movParalelo'], ['movOblicuo']].forEach(([id]) => { const e = C.EJEMPLOS[id]; voz(e.voces[0].v).forEach((k, i) => { if (!C.consonante(C.intervalo(voz(e.voces[1].v)[i], k))) mal('ejemplo ' + id + ': disonancia'); }); });
{ const e = C.EJEMPLOS.quintasParalelas, r = C.analizar(voz(e.voces[1].v), voz(e.voces[0].v), 'arriba'); if (!r.errores.some((x) => x.tipo === 'quintas')) mal('quintasParalelas no tiene quintas'); }
{ const e = C.EJEMPLOS.octavaDirecta, r = C.analizar(voz(e.voces[1].v), voz(e.voces[0].v), 'arriba'); if (!r.errores.some((x) => x.tipo === 'directas') || r.errores.some((x) => x.tipo === 'salto')) mal('octavaDirecta mal'); }
// Martinillo: canon al unísono, la segunda voz es la primera dos compases después
{ const e = C.EJEMPLOS.martinillo, a = C.sonidos(C.leerVoz(e.voces[0].v)), b = C.sonidos(C.leerVoz(e.voces[1].v));
  b.forEach((s, i) => { if (s.k !== a[i].k || s.t !== a[i].t + 8 || s.dur !== a[i].dur) mal('martinillo: la segunda voz no imita a la primera en la nota ' + i); }); }

/* ---------- 5. ¿Dónde está el fallo? ---------- */
const cuenta = {};
for (const esp of [1, 2, 3, 4]) {
  const N = esp === 1 ? 2000 : 600;
  for (let q = 0; q < N; q++) {
    const it = EJM.generarFallo(esp);
    if (!it) { mal('generarFallo(' + esp + ') no devolvió nada'); continue; }
    cuenta[esp + ':' + it.tipo] = (cuenta[esp + ':' + it.tipo] || 0) + 1;
    const r = EJM.analizarGen(it.k, it.cp);
    const tipos = [...new Set(r.errores.map((e) => e.tipo))];
    if (tipos.length !== 1 || tipos[0] !== it.tipo) mal('fallo ' + esp + ' ' + it.tipo + ' da ' + tipos);
    const base = esp === 1 ? (banco[it.cfId][it.pos] || []).map((s) => s.split(' ')) : (((bancoE[esp] || {})[it.cfId] || {})[it.pos] || []).map((s) => s.split(' '));
    if (!base.some((b) => b.length === it.cp.length && b.filter((x, i) => x !== it.cp[i]).length === 1)) mal('fallo: no difiere en una nota de ninguna solución del banco');
    if (esp === 1) { if (independiente(it.cf, it.cp, it.pos).length === 0) mal('fallo ' + it.tipo + ': la comprobación independiente no ve nada en ' + it.cp.join(' ')); }
    else if (!comprobarEspecie(esp, textoCF(it.cf), textoCP(it.k, it.cp), { pos: it.pos }).length) mal('fallo ' + esp + '.ª ' + it.tipo + ': la comprobación independiente no ve nada en ' + it.cp.join(' '));
  }
}
/* ---------- 7. ejercicios breves (movimiento, paso, imitación, intervalo de la imitación), con clasificación propia ---------- */
const B = require('../assets/js/ejercicio-contrapunto-breve.js');
const cuentaB = {};
const semiMod = (lo, hi) => ((midi(hi) - midi(lo)) % 12 + 12) % 12;
const consInd = (lo, hi) => { const g = (diat(hi) - diat(lo)) % 7, sm = semiMod(lo, hi); return (g === 0 && sm === 0) || (g === 4 && sm === 7) || (g === 2 && (sm === 3 || sm === 4)) || (g === 5 && (sm === 8 || sm === 9)); };
const perfInd = (lo, hi) => { const g = (diat(hi) - diat(lo)) % 7, sm = semiMod(lo, hi); return g === 0 && sm === 0 ? 8 : g === 4 && sm === 7 ? 5 : null; };
for (let q = 0; q < 3000; q++) {
  const m = B.generarMovimiento(); if (!m) { mal('generarMovimiento nulo'); continue; }
  const [b1, b2] = m.abajo, [a1, a2] = m.arriba, mb = Math.sign(midi(b2) - midi(b1)), ma = Math.sign(midi(a2) - midi(a1));
  const t = !mb || !ma ? 'oblicuo' : mb !== ma ? 'contrario' : (diat(a1) - diat(b1)) === (diat(a2) - diat(b2)) ? 'paralelo' : 'directo';
  if (t !== m.tipo) mal('movimiento: dice ' + m.tipo + ' y es ' + t + ' (' + [b1, a1, b2, a2] + ')');
  if (!consInd(b1, a1) || !consInd(b2, a2) || diat(a1) <= diat(b1) || diat(a2) <= diat(b2)) mal('movimiento con disonancia o cruce: ' + [b1, a1, b2, a2]);
  cuentaB['mov:' + m.tipo] = (cuentaB['mov:' + m.tipo] || 0) + 1;
  const p = B.generarPaso(); if (!p) { mal('generarPaso nulo'); continue; }
  const [c1, c2] = p.abajo, [d1, d2] = p.arriba, nb = Math.sign(midi(c2) - midi(c1)), na = Math.sign(midi(d2) - midi(d1));
  const f1 = perfInd(c1, d1), f2 = perfInd(c2, d2);
  const tp = f2 && nb && na ? (f1 === f2 ? (f2 === 5 ? 'quintas' : 'octavas') : nb === na ? 'directas' : 'correcto') : 'correcto';
  if (tp !== p.tipo) mal('paso: dice ' + p.tipo + ' y es ' + tp + ' (' + [c1, d1, c2, d2] + ')');
  if (!consInd(c1, d1) || !consInd(c2, d2)) mal('paso con disonancia: ' + [c1, d1, c2, d2]);
  cuentaB['paso:' + p.tipo] = (cuentaB['paso:' + p.tipo] || 0) + 1;
  const im = B.generarImitacion(); if (!im) { mal('generarImitacion nulo'); continue; }
  const g = im.guia.ds, sg = im.sigue.ds, rg = im.guia.ritmo, rs = im.sigue.ritmo, D = { w: 4, h: 2, q: 1, 8: 0.5 };
  const igual = (x, y) => x.length === y.length && x.every((v, i) => v === y[i]);
  const cands = {
    octava: igual(sg, g.map((x) => x - 7)) && igual(rs, rg),
    quinta: igual(sg, g.map((x) => x - 4)) && igual(rs, rg),
    inversion: igual(sg, g.map((x) => 2 * g[0] - x - 7)) && igual(rs, rg),
    retrograda: igual(sg, g.slice().reverse().map((x) => x - 7)) && igual(rs, rg.slice().reverse()),
    aumentacion: igual(sg, g.map((x) => x - 7)) && rs.every((x, i) => D[x] === 2 * D[rg[i]]),
    disminucion: igual(sg, g.map((x) => x - 7)) && rs.every((x, i) => D[x] * 2 === D[rg[i]])
  };
  const vale = Object.keys(cands).filter((k) => cands[k]);
  if (vale.length !== 1 || vale[0] !== im.tipo) mal('imitación ' + im.tipo + ': encaja con ' + vale);
  if (rg.reduce((a, x) => a + D[x], 0) !== 4) mal('imitación: el motivo no ocupa un compás');
  cuentaB['imi:' + im.tipo] = (cuentaB['imi:' + im.tipo] || 0) + 1;
  const iv = B.generarIntervalo(); if (!iv) { mal('generarIntervalo nulo'); continue; }
  const difs = iv.sigue.ds.map((x, i) => x - iv.guia.ds[i]);
  if (!difs.every((x) => x === difs[0]) || Math.abs(difs[0]) + 1 !== iv.num || Math.sign(difs[0]) !== iv.dir) mal('intervalo de imitación mal: ' + iv.num + ' ' + difs);
  cuentaB['int:' + iv.num] = (cuentaB['int:' + iv.num] || 0) + 1;
}
console.log('ejercicios breves:', JSON.stringify(cuentaB));
console.log('intervalos comprobados:', nIv, '· soluciones del banco: 1.ª', nSol, '· 2.ª-4.ª', nSolE, '· preguntas de fallo por especie y tipo:', JSON.stringify(cuenta));
console.log(fallos ? fallos + ' FALLOS' : 'OK: contrapunto sin fallos');
process.exit(fallos ? 1 : 0);
