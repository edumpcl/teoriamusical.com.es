'use strict';
/**
 * Ejemplos de NOTAS EXTRAÑAS (/diccionario-musical/notas-extranas/ y sus 7 páginas, ES y EN), dibujados con Verovio.
 *
 *   node tools/gen-notas-extranas.js [id ...]        genera (todos o los pedidos) y verifica
 *   node tools/gen-notas-extranas.js --png [id ...]  además deja un PNG de cada uno en el scratchpad (TM_PNG=carpeta) para mirarlo
 *   node tools/gen-notas-extranas.js --sabotaje      comprueba que la verificación SABE fallar
 *
 * Fuente de los ejemplos: tools/notas-extranas/ejemplos.js (escritos a mano para la teoría y extraídos de la partitura,
 * MusicXML del corpus de music21, para los fragmentos de obras: nunca del MIDI).
 *
 * Por cada ejemplo escribe:
 *   assets/img/notas-extranas/<id>.svg       (rótulos en castellano: n.p., fl., ap., ret. 4-3…; grados I-VII)
 *   assets/img/en/notas-extranas/<id>.svg    (rótulos en inglés: P, N, APP, 4-3…; grados con mayúscula/minúscula por calidad)
 *   assets/js/notas-extranas/<id>.es.json    datos para notas-extranas.js: notas con id, momento, altura, tipo y explicación,
 *   assets/js/notas-extranas/<id>.en.json    y la versión «sin notas extrañas» para escucharla
 *   tools/notas-extranas/manifiesto.json     ancho, alto y texto alternativo de cada figura (lo usa poner-figuras.js)
 *
 * VERIFICACIÓN (vías independientes):
 *   1. CLASIFICADOR propio: cada nota se compara con el acorde que suena (sacado del grado y la tonalidad, no de la etiqueta)
 *      y con su nota anterior y siguiente en la misma voz; el tipo que sale TIENE que ser el escrito en el ejemplo, nota a nota.
 *      Una nota que no pertenece al acorde y no está marcada, o una marcada que sí pertenece, es un error.
 *   2. Cada compás suma lo que pide el compás en todas las voces (salvo la anacrusa y el último, si se declaran).
 *   3. El DIBUJO: tantas cabezas como notas escritas, cada una en el paso del pentagrama (y la clave) que le toca por su nombre,
 *      todas con el id de su nota (el JS de la página las busca por id) y los rótulos en el orden de las notas extrañas.
 *   4. El audio sale de los mismos datos (midi = altura escrita), y la versión «sin notas extrañas» conserva la duración total.
 */
const fs = require('fs');
const path = require('path');
const { RAIZ, OPCIONES, hash } = require('./gen-escalas-verovio.js');
const EJEMPLOS = require('./notas-extranas/ejemplos.js');

const PX_POR_UNIDAD = 11 / 7.2;
const ESPACIO = 180;
const LETRAS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const ALT = { '': 0, '#': 1, x: 2, b: -1, bb: -2 };
const NOMBRE = { c: 'Do', d: 'Re', e: 'Mi', f: 'Fa', g: 'Sol', a: 'La', b: 'Si' };
const SIGNO = { '-2': '𝄫', '-1': '♭', 0: '', 1: '♯', 2: '𝄪' };
const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

/* ---------- tipos ---------- */
const TIPOS = {
  np: { es: 'nota de paso', en: 'passing tone', abr: { es: 'n.p.', en: 'PT' }, color: '#1565c0' },
  npa: { es: 'nota de paso acentuada', en: 'accented passing tone', abr: { es: 'n.p.', en: 'APT' }, color: '#1565c0' },
  fl: { es: 'floreo', en: 'neighbor tone', abr: { es: 'fl.', en: 'NT' }, color: '#2e7d32' },
  ap: { es: 'apoyatura', en: 'appoggiatura', abr: { es: 'ap.', en: 'APP' }, color: '#c62828' },
  ret: { es: 'retardo', en: 'suspension', abr: { es: 'ret.', en: 'SUS' }, color: '#6a1b9a' },
  ant: { es: 'anticipación', en: 'anticipation', abr: { es: 'ant.', en: 'ANT' }, color: '#e65100' },
  esc: { es: 'escapada', en: 'escape tone', abr: { es: 'esc.', en: 'ET' }, color: '#00838f' },
  ped: { es: 'nota pedal', en: 'pedal point', abr: { es: 'ped.', en: 'Ped.' }, color: '#5d4037' },
};
const VOZ_EN = { soprano: 'soprano', contralto: 'alto', tenor: 'tenor', bajo: 'bass', melodía: 'melody', 'voz superior': 'upper voice', 'voz interior': 'inner voice' };

/* ---------- alturas ---------- */
function altura(tok) {
  const m = /^([a-g])(x|#|bb|b)?(\d)$/.exec(tok);
  if (!m) throw new Error(`altura mal escrita: «${tok}»`);
  const alt = ALT[m[2] || ''];
  const oct = Number(m[3]);
  return { letra: m[1], alt, oct, midi: (oct + 1) * 12 + SEMI[m[1]] + alt, paso: oct * 7 + LETRAS.indexOf(m[1]), pc: (SEMI[m[1]] + alt + 12) % 12 };
}
const nombreEs = (a) => NOMBRE[a.letra] + SIGNO[a.alt] + a.oct;
const nombreEn = (a) => a.letra.toUpperCase() + SIGNO[a.alt] + a.oct;
const nombrePcEs = (a) => NOMBRE[a.letra] + SIGNO[a.alt];
const nombrePcEn = (a) => a.letra.toUpperCase() + SIGNO[a.alt];

/* ---------- tonalidad y acordes ---------- */
// armadura: «0», «2s», «3f»
function armadura(sig) {
  const m = /^(\d)([sf]?)$/.exec(sig); const n = Number(m[1]);
  const orden = m[2] === 'f' ? ['b', 'e', 'a', 'd', 'g', 'c', 'f'] : ['f', 'c', 'g', 'd', 'a', 'e', 'b'];
  const r = {}; LETRAS.forEach((l) => { r[l] = 0; });
  orden.slice(0, n).forEach((l) => { r[l] = m[2] === 'f' ? -1 : 1; });
  return r;
}
// Notas (con su nombre) del acorde de un grado: se construye por terceras sobre la escala de la tonalidad.
// Menor: escala natural, y en V y VII (y en cualquier grado con «+»… no hace falta) la sensible elevada.
function acordeDeGrado(ej, r) {
  const m = /^(?:(V|VII)\/)?(VII|VI|V|IV|III|II|I)(7)?$/.exec(r);
  if (!m) return null;
  const ton = altura(ej.tonica + '4');
  const escala = (tonLetra, tonAlt, modo) => {
    const i0 = LETRAS.indexOf(tonLetra); const pcT = SEMI[tonLetra] + tonAlt;
    const ints = modo === 'mayor' ? [0, 2, 4, 5, 7, 9, 11] : [0, 2, 3, 5, 7, 8, 10];
    return ints.map((iv, k) => { const l = LETRAS[(i0 + k) % 7]; let alt = ((pcT + iv) - SEMI[l]) % 12; if (alt > 6) alt -= 12; if (alt < -6) alt += 12; return { letra: l, alt }; });
  };
  let esc = escala(ton.letra, ton.alt, ej.modo);
  let modoLocal = ej.modo;
  if (m[1]) { // dominante secundaria: la tonalidad local es la del grado de destino (mayor o menor según su tríada)
    const g = ROMANOS.indexOf(m[2]); const dest = esc[g];
    esc = escala(dest.letra, dest.alt, 'mayor'); modoLocal = 'mayor';
    const g2 = m[1] === 'V' ? 4 : 6;
    return construir(esc, g2, !!m[3], 'mayor', true);
  }
  return construir(esc, ROMANOS.indexOf(m[2]), !!m[3], modoLocal, false);
}
function construir(esc, g, septima, modo, secundaria) {
  const ns = [0, 2, 4].concat(septima ? [6] : []).map((k) => Object.assign({}, esc[(g + k) % 7]));
  if (modo === 'menor' && !secundaria) ns.forEach((n) => { if (n.letra === esc[6].letra && (g === 4 || g === 6)) n.alt += 1; });
  return ns.map((n) => ({ letra: n.letra, alt: n.alt, pc: (SEMI[n.letra] + n.alt + 120) % 12 }));
}
function calidad(ns) {
  const pcs = ns.map((n) => n.pc); const r = pcs[0];
  const iv = pcs.map((p) => (p - r + 12) % 12).join(',');
  return { '0,4,7': 'M', '0,3,7': 'm', '0,3,6': 'd', '0,4,8': 'A', '0,4,7,10': '7', '0,3,6,9': 'd7', '0,3,6,10': 'm7b5', '0,4,7,11': 'M7', '0,3,7,10': 'm7' }[iv] || '?';
}
function etiquetaEn(r, ns) {
  const m = /^((?:V|VII)\/)?(VII|VI|V|IV|III|II|I)(7)?$/.exec(r);
  const q = calidad(ns); const sec = m[1] || ''; const num = m[2];
  if (q === 'M' || q === 'A' || q === '7' || q === 'M7') return sec + num + (q === 'A' ? '+' : '') + (m[3] ? '7' : '');
  if (q === 'm' || q === 'm7') return sec + num.toLowerCase() + (m[3] ? '7' : '');
  if (q === 'd') return sec + num.toLowerCase() + '°';
  if (q === 'd7') return sec + num.toLowerCase() + '°7';
  if (q === 'm7b5') return sec + num.toLowerCase() + 'ø7';
  return r;
}
const listaEs = (ns) => ns.map(nombrePcEs).join('–');
const listaEn = (ns) => ns.map(nombrePcEn).join('–');

/* ---------- lectura de un ejemplo ---------- */
// Voz: «e5/1 d5/.5:np c5/.5 r/1 g4/2~ g4/1:ret» (duración en negras; «~» liga con la siguiente; «:tipo» la marca)
function leer(ej) {
  const qCompas = ej.compas[0] * 4 / ej.compas[1];
  const voces = ej.voces.map((v, iv) => {
    let t = 0; const notas = [];
    v.notas.trim().split(/\s+/).forEach((tok, k) => {
      const m = /^([a-gr][^/]*)\/([\d.]+)(~?)(?::(\w+)(?:=([\d-]+))?)?$/.exec(tok);
      if (!m) throw new Error(`${ej.id}: nota mal escrita «${tok}»`);
      const d = Number(m[2]);
      const n = { id: `${ej.id}-v${iv + 1}-${k + 1}`, voz: iv, t, d, ligada: !!m[3], marca: m[4] || null, cifrasMano: m[5] || null, silencio: m[1] === 'r' };
      if (!n.silencio) Object.assign(n, altura(m[1]));
      notas.push(n); t += d;
    });
    return { nombre: v.nombre, pent: v.pent, capa: v.capa, notas, fin: t, pedal: !!v.pedal };
  });
  const total = voces[0].fin;
  voces.forEach((v) => { if (Math.abs(v.fin - total) > 1e-9) throw new Error(`${ej.id}: la voz ${v.nombre} dura ${v.fin} negras y la primera ${total}`); });
  const acordes = ej.acordes.map(([t, r, notasExplicitas, rotulo], k) => {
    const ns = notasExplicitas ? notasExplicitas.split(' ').map((x) => { const a = altura(x + '4'); return { letra: a.letra, alt: a.alt, pc: a.pc }; }) : acordeDeGrado(ej, r);
    if (!ns) throw new Error(`${ej.id}: no sé construir el acorde «${r}»`);
    // rotulo: cifra que se dibuja si no es la del grado con el que se clasifica (p. ej. «I 6/4» sobre un V con doble apoyatura)
    const en = etiquetaEn(r, ns);
    return { t, r, ns, pcs: new Set(ns.map((n) => n.pc)), en, cifraEs: rotulo ? rotulo.es : r, cifraEn: rotulo ? rotulo.en : en };
  });
  acordes.forEach((a, k) => { a.fin = k + 1 < acordes.length ? acordes[k + 1].t : total; });
  return { qCompas, voces, acordes, total, anacrusa: ej.anacrusa || 0 };
}
const acordeEn = (L, t) => L.acordes.filter((a) => a.t <= t + 1e-9).pop();

/* ---------- 1. clasificador ---------- */
// Grado conjunto: letras vecinas (2.ª menor o mayor) o la misma letra a un semitono (paso cromático: Fa–Fa♯).
function pasoConjunto(a, b) {
  const dl = Math.abs(b.paso - a.paso), ds = Math.abs(b.midi - a.midi);
  return (dl === 1 && (ds === 1 || ds === 2)) || (dl === 0 && ds === 1);
}
function clasificar(L) {
  const res = new Map();
  L.voces.forEach((v) => {
    const ns = v.notas;
    ns.forEach((n, k) => {
      if (n.silencio) return;
      const ac = acordeEn(L, n.t);
      const prev = k > 0 && !ns[k - 1].silencio ? ns[k - 1] : null;
      const sig = k + 1 < ns.length && !ns[k + 1].silencio ? ns[k + 1] : null;
      // nota pedal: la voz marcada como pedal, nota que dura varios acordes y choca con alguno
      if (v.pedal) {
        const dentro = L.acordes.filter((a) => a.t < n.t + n.d - 1e-9 && a.fin > n.t + 1e-9);
        const choca = dentro.some((a) => !a.pcs.has(n.pc));
        res.set(n.id, dentro.length >= 2 && choca ? { tipo: 'ped', ac, dentro } : { tipo: ac.pcs.has(n.pc) ? 'real' : '?', ac });
        return;
      }
      // continuación ligada de una nota que ya sonaba: hereda lo que sea al cambiar de acorde
      const ligadaDesde = prev && prev.ligada && prev.midi === n.midi;
      if (ac.pcs.has(n.pc)) { res.set(n.id, { tipo: 'real', ac }); return; }
      const acentuada = Math.abs(ac.t - n.t) < 1e-9;           // la disonancia ataca con el acorde
      const preparada = prev && prev.midi === n.midi && Math.abs(prev.t + prev.d - n.t) < 1e-9 && acordeEn(L, prev.t).pcs.has(prev.pc) && acordeEn(L, prev.t) !== ac;
      const resuelve = sig && pasoConjunto(n, sig);
      const d1 = prev ? Math.sign(n.midi - prev.midi) : 0, d2 = sig ? Math.sign(sig.midi - n.midi) : 0;
      let tipo = '?';
      if ((preparada || ligadaDesde) && resuelve && acentuada) tipo = 'ret';
      else if (acentuada && resuelve) tipo = prev && pasoConjunto(prev, n) && d1 === d2 ? 'npa' : 'ap';
      else if (!acentuada && prev && sig) {
        if (pasoConjunto(prev, n) && pasoConjunto(n, sig)) tipo = d1 === d2 ? 'np' : (sig.midi === prev.midi ? 'fl' : '?');
        else if (sig.midi === n.midi && acordeEn(L, sig.t) !== ac && acordeEn(L, sig.t).pcs.has(n.pc)) tipo = 'ant';
        else if (pasoConjunto(prev, n) && !pasoConjunto(n, sig) && sig.midi !== n.midi && d1 !== d2 && acordeEn(L, sig.t).pcs.has(sig.pc)) tipo = 'esc';
      } else if (!acentuada && prev && !sig) tipo = '?';
      // doble floreo: X, vecina por un lado, vecina por el otro, X (las dos extrañas son floreo)
      if (tipo === '?' && !acentuada && prev && sig) {
        const p2 = ns[k - 2], s2 = ns[k + 2];
        const lados = (a, b, c) => Math.sign(b.midi - a.midi) === -Math.sign(c.midi - a.midi);
        if (s2 && !s2.silencio && s2.midi === prev.midi && pasoConjunto(prev, n) && pasoConjunto(sig, s2) && lados(prev, n, sig)) tipo = 'fl';
        else if (p2 && !p2.silencio && p2.midi === sig.midi && pasoConjunto(p2, prev) && pasoConjunto(n, sig) && lados(sig, n, prev)) tipo = 'fl';
      }
      // una nota de paso o floreo puede ir seguido de otra nota extraña (doble nota de paso): se admite si la siguiente sigue el camino
      if (tipo === '?' && !acentuada && prev && sig && pasoConjunto(prev, n) && pasoConjunto(n, sig) && d1 === d2) tipo = 'np';
      res.set(n.id, { tipo, ac, prev, sig, preparada: preparada || ligadaDesde, acentuada });
    });
  });
  return res;
}
// cifras del retardo: intervalo (simple) de la disonancia y de su resolución sobre la nota más grave que suena
function cifrasRetardo(L, n, sig, clas) {
  const extrana = (x) => clas && clas.get(x.id) && !['real', 'ped'].includes(clas.get(x.id).tipo);
  const bajo = (t) => {
    const b = L.voces.map((v) => v.notas.find((x) => !x.silencio && x.t <= t + 1e-9 && x.t + x.d > t + 1e-9)).filter(Boolean).sort((a, b) => a.midi - b.midi)[0];
    if (!b || !extrana(b) || b.id === n.id) return b;
    // si el bajo hace una nota extraña, la cifra se toma sobre la nota real de esa voz que la precede
    const notas = L.voces[b.voz].notas; let i = notas.indexOf(b);
    while (i > 0 && (notas[i].silencio || extrana(notas[i]))) i--;
    return extrana(notas[i]) ? b : notas[i];
  };
  const b1 = bajo(n.t), b2 = bajo(sig.t);
  if (!b1 || !b2 || b1.id === n.id) return null;
  const int = (a, b) => { const d = a.paso - b.paso; return d <= 0 ? null : ((d % 7) || 7) + 1 + (d >= 8 && (d % 7 === 1 || d % 7 === 0) ? 7 : 0); };
  let i1 = int(n, b1), i2 = int(sig, b2);
  if (i1 == null || i2 == null) return null;
  // 9-8 se dice así (no 2-1); el resto, intervalos simples
  const simple = (x) => (x > 9 ? ((x - 1) % 7) + 1 : x);
  i1 = simple(i1); i2 = simple(i2);
  if (i1 === 2 && i2 === 1) { i1 = 9; i2 = 8; }
  if (i2 === 1) i2 = 8;
  return `${i1}-${i2}`;
}

/* ---------- explicación de cada nota (ES y EN) ---------- */
function explicar(L, n, c, lang) {
  const es = lang === 'es';
  const nom = es ? nombreEs : nombreEn;
  const vozN = es ? L.voces[n.voz].nombre : (VOZ_EN[L.voces[n.voz].nombre] || L.voces[n.voz].nombre);
  // con la inversión (II6), salvo si el rótulo es otro acorde (I 6/4 sobre un V con doble apoyatura)
  const conInv = (cf, r) => (cf && cf.replace(/[0-9/ ]+$/, '') === r ? cf : r);
  const grado = es ? conInv(c.ac.cifraEs, c.ac.r) : conInv(c.ac.cifraEn, c.ac.en);
  const acTxt = es ? `${grado} (${listaEs(c.ac.ns)})` : `${grado} chord (${listaEn(c.ac.ns)})`;
  const cab = `${nom(n)} · ${vozN}`;
  const dir = (a, b) => (b.midi > a.midi ? (es ? 'subiendo' : 'up') : (es ? 'bajando' : 'down'));
  const P = c.prev, S = c.sig;
  switch (c.tipo) {
    case 'real': return { cab, tipo: es ? 'nota real' : 'chord tone', txt: es ? `Pertenece al acorde de ${acTxt}.` : `It belongs to the ${acTxt}.` };
    case 'np': return { cab, tipo: TIPOS.np[lang], txt: es ? `Está entre ${nom(P)} y ${nom(S)} y las une ${dir(P, n)} por grado conjunto, y no pertenece al acorde de ${acTxt}. Está en parte débil: rellena el hueco entre dos notas.` : `It connects ${nom(P)} and ${nom(S)}, moving ${dir(P, n)} by step, and does not belong to the ${acTxt}. It is unaccented: it fills the gap between two notes.` };
    case 'npa': return { cab, tipo: TIPOS.npa[lang], txt: es ? `Une ${nom(P)} y ${nom(S)} por grado conjunto en la misma dirección, pero cae en el momento en que entra el acorde de ${acTxt}: es una nota de paso acentuada.` : `It joins ${nom(P)} and ${nom(S)} by step in the same direction, but it falls just as the ${acTxt} arrives: an accented passing tone.` };
    case 'fl': return { cab, tipo: TIPOS.fl[lang], txt: es ? `Sale de ${nom(P)} por grado conjunto (${S.midi < n.midi ? 'floreo superior' : 'floreo inferior'}) y vuelve a la misma nota. No pertenece al acorde de ${acTxt} y va en parte débil.` : `It steps away from ${nom(P)} (${S.midi < n.midi ? 'upper' : 'lower'} neighbor) and returns to the same note. It does not belong to the ${acTxt} and is unaccented.` };
    case 'ap': return { cab, tipo: TIPOS.ap[lang], txt: es ? `Ataca a la vez que el acorde de ${acTxt} sin estar preparada${P ? ` (llega ${pasoConjunto(P, n) ? 'por grado conjunto' : 'por salto'} desde ${nom(P)})` : ''} y resuelve por grado conjunto en ${nom(S)}, que sí es nota del acorde.` : `It sounds together with the ${acTxt} without preparation${P ? ` (approached ${pasoConjunto(P, n) ? 'by step' : 'by leap'} from ${nom(P)})` : ''} and resolves by step to ${nom(S)}, a chord tone.` };
    case 'ret': { const cf = c.cifras ? ` ${c.cifras}` : '';
      if (c.cifras === '7-8') return { cab, tipo: TIPOS.ret[lang] + cf, txt: es ? `Preparación: ${nom(n)}, la sensible, ya sonaba como nota real del acorde anterior. Percusión: se mantiene cuando entra ${acTxt}, que ya no la contiene: choca con la tónica. Resolución: sube por grado conjunto a ${nom(S)}, la tónica. Es un retardo ascendente (7-8): solo es habitual con la sensible.` : `Preparation: ${nom(n)}, the leading tone, was already sounding as a chord tone of the previous chord. Suspension: it is held when the ${acTxt} arrives, which no longer contains it: it clashes with the tonic. Resolution: it rises by step to ${nom(S)}, the tonic. This is a rising suspension (7-8): it is normally found only on the leading tone.` }; return { cab, tipo: TIPOS.ret[lang] + cf, txt: es ? `Preparación: ${nom(n)} ya sonaba como nota real del acorde anterior. Percusión: se mantiene cuando entra ${acTxt}, donde ya no cabe. Resolución: ${S.midi < n.midi ? 'baja' : 'sube'} por grado conjunto a ${nom(S)}.` : `Preparation: ${nom(n)} was already sounding as a chord tone of the previous chord. Suspension: it is held when the ${acTxt} arrives, where it does not fit. Resolution: it moves ${S.midi < n.midi ? 'down' : 'up'} by step to ${nom(S)}.` }; }
    case 'ant': return { cab, tipo: TIPOS.ant[lang], txt: es ? `Suena antes de tiempo: no pertenece al acorde de ${acTxt}, pero sí al siguiente, donde se repite (${nom(S)}). Adelanta la nota que viene.` : `It arrives early: it does not belong to the ${acTxt} but to the next one, where it is repeated (${nom(S)}). It anticipates the note to come.` };
    case 'esc': return { cab, tipo: TIPOS.esc[lang], txt: es ? `Llega por grado conjunto desde ${nom(P)} y se abandona por salto en dirección contraria hasta ${nom(S)}. No pertenece al acorde de ${acTxt} y va en parte débil.` : `It is approached by step from ${nom(P)} and left by leap in the opposite direction to ${nom(S)}. It does not belong to the ${acTxt} and is unaccented.` };
    case 'ped': { const g = c.dentro.map((a) => (es ? a.r : a.en)).join(', ');
      // pedal de dominante en el bajo: el I de encima suena como 6/4, pero se cifra I
      const domBajo = n.voz === L.voces.length - 1 && c.dentro.some((a) => a.r === 'I' && a.ns[2] && a.ns[2].pc === n.pc);
      const nota6 = domBajo ? (es ? ' Los acordes se cifran sin contar la pedal: sobre ella, el I suena en realidad como un 6/4, pero se cifra I.' : ' The chords are labeled without counting the pedal: above it, the I chord actually sounds as a 6/4 chord, but it is labeled I.') : ''; return { cab, tipo: TIPOS.ped[lang], txt: es ? `Se mantiene mientras ${n.voz === 0 ? 'por debajo' : 'por encima'} pasan los acordes ${g}. Choca con los que no la contienen y vuelve a ser nota real al final.${nota6}` : `It is held while the chords ${g} sound ${n.voz === 0 ? 'below' : 'above'} it. It clashes with those that do not contain it and becomes a chord tone again at the end.${nota6}` }; }
    default: return { cab, tipo: '?', txt: '' };
  }
}

/* ---------- MEI ---------- */
const DURS = [[4, '1', 0], [3, '2', 1], [2, '2', 0], [1.5, '4', 1], [1, '4', 0], [0.75, '8', 1], [0.5, '8', 0], [0.25, '16', 0]];
function trocear(d) { const r = []; let q = d; while (q > 1e-9) { const x = DURS.find(([v]) => v <= q + 1e-9); if (!x) throw new Error(`duración imposible: ${d}`); r.push(x); q -= x[0]; } return r; }
function aMEI(ej, L, lang, clas, sab = {}) {
  const sig = armadura(ej.sig);
  const q = L.qCompas, ana = L.anacrusa;
  const limites = []; { let t = ana || q; limites.push([0, t]); while (t < L.total - 1e-9) { limites.push([t, Math.min(t + q, L.total)]); t += q; } }
  const pentagramas = [...new Set(L.voces.map((v) => v.pent))].sort();
  const claves = ej.claves || { 1: 'G', 2: 'F' };
  const out = [];
  const marcas = [];
  // estado de alteraciones por pentagrama y compás
  limites.forEach(([t0, t1], im) => {
    const nMed = (ej.primerCompas != null ? ej.primerCompas : (ana ? 0 : 1)) + im;
    let staves = '';
    pentagramas.forEach((p) => {
      const estado = {};
      const capas = L.voces.filter((v) => v.pent === p);
      let capasXml = '';
      // las alteraciones se deciden en orden de tiempo dentro del pentagrama (todas las capas)
      const eventos = [];
      capas.forEach((v) => v.notas.forEach((n) => { if (!n.silencio && n.t < t1 - 1e-9 && n.t + n.d > t0 + 1e-9) eventos.push(n); }));
      eventos.sort((a, b) => a.t - b.t);
      const accid = new Map();
      eventos.forEach((n) => {
        const clave = n.letra + n.oct;
        const actual = clave in estado ? estado[clave] : sig[n.letra];
        const empiezaAqui = n.t >= t0 - 1e-9;
        if (empiezaAqui && n.alt !== actual) accid.set(n.id, n.alt);
        estado[clave] = n.alt;
      });
      capas.forEach((v) => {
        const hay2 = capas.length > 1;
        let xml = ''; let grupo = []; let grupoBeat = null;
        const cierra = () => { if (grupo.length >= 2) xml += `<beam>${grupo.join('')}</beam>`; else xml += grupo.join(''); grupo = []; grupoBeat = null; };
        v.notas.forEach((n) => {
          const a = Math.max(n.t, t0), b = Math.min(n.t + n.d, t1);
          if (b <= a + 1e-9) return;
          const partes = trocear(b - a);
          let tt = a;
          partes.forEach(([dv, dur, dots], ip) => {
            const primero = Math.abs(tt - n.t) < 1e-9; const ultimo = Math.abs(tt + dv - (n.t + n.d)) < 1e-9;
            const id = primero ? n.id : `${n.id}-c${Math.round(tt * 4)}`;
            let el;
            if (n.silencio) el = `<rest xml:id="${id}" dur="${dur}"${dots ? ` dots="${dots}"` : ''}/>`;
            else {
              let tie = '';
              const sigue = !ultimo || n.ligada; const viene = !primero || (v.notas[v.notas.indexOf(n) - 1] || {}).ligada;
              if (sigue && viene) tie = 'm'; else if (sigue) tie = 'i'; else if (viene) tie = 't';
              const alt = primero && accid.has(n.id) ? accid.get(n.id) : null;
              const ac = alt == null ? '' : ` accid="${{ '-2': 'ff', '-1': 'f', 0: 'n', 1: 's', 2: 'x' }[alt]}"`;
              const ges = alt == null && n.alt !== 0 ? ` accid.ges="${{ '-2': 'ff', '-1': 'f', 1: 's', 2: 'ss' }[n.alt]}"` : '';
              const c = clas.get(n.id);
              const tipo = c && c.tipo !== 'real' ? ` type="ne-${c.tipo}"` : '';
              const plica = hay2 ? ` stem.dir="${v.capa === 1 ? 'up' : 'down'}"` : '';
              el = `<note xml:id="${id}" pname="${n.letra}" oct="${sab.octava && n.id === sab.octava ? n.oct + 1 : n.oct}" dur="${dur}"${dots ? ` dots="${dots}"` : ''}${ac}${ges}${tie ? ` tie="${tie}"` : ''}${plica}${tipo}/>`;
              if (primero && c && c.tipo !== 'real' && !ej.sinRotulos) marcas.push({ n, c, med: nMed, tstamp: 1 + (n.t - t0) * ej.compas[1] / 4, pent: p, capa: v.capa });
            }
            const corchea = dv <= 0.75 && !n.silencio;
            const beat = Math.floor((tt - t0 + 1e-9) / (ej.compas[1] === 8 ? 1.5 : 1));
            if (corchea && (grupoBeat === null || grupoBeat === beat)) { grupo.push(el); grupoBeat = beat; }
            else { cierra(); if (corchea) { grupo.push(el); grupoBeat = beat; } else xml += el; }
            tt += dv;
          });
        });
        cierra();
        capasXml += `<layer n="${v.capa}">${xml}</layer>`;
      });
      staves += `<staff n="${p}">${capasXml}</staff>`;
    });
    // grados (debajo del último pentagrama) y rótulos de las notas extrañas
    let ctrl = '';
    L.acordes.filter((a) => a.t >= t0 - 1e-9 && a.t < t1 - 1e-9).forEach((a, k) => {
      const ts = 1 + (a.t - t0) * ej.compas[1] / 4;
      ctrl += `<harm xml:id="h-${ej.id}-${Math.round(a.t * 4)}" staff="${pentagramas[pentagramas.length - 1]}" tstamp="${ts}" place="below">${lang === 'es' ? a.cifraEs : a.cifraEn}</harm>`;
    });
    marcas.filter((m) => m.med === nMed).forEach((m, k) => {
      const abr = m.c.tipo === 'ret' && m.c.cifras ? m.c.cifras : TIPOS[m.c.tipo].abr[lang];
      const lugar = m.capa === 1 ? 'above' : 'below';
      ctrl += `<dir xml:id="d-${m.n.id}" staff="${m.pent}" tstamp="${m.tstamp}" place="${lugar}" type="ne-r ne-${m.c.tipo}">${abr}</dir>`;
    });
    out.push(`<measure n="${nMed}"${im === 0 && ana ? ' metcon="false"' : ''}${im === limites.length - 1 ? (ej.fuente ? '' : ' right="end"') : ''}>${staves}${ctrl}</measure>`);
  });
  const sd = pentagramas.map((p) => { const cl = claves[p] || 'G'; return `<staffDef n="${p}" lines="5" clef.shape="${cl}" clef.line="${cl === 'F' ? 4 : 2}"/>`; }).join('');
  const grp = pentagramas.length > 1 ? `<staffGrp symbol="brace" bar.thru="true">${sd}</staffGrp>` : `<staffGrp>${sd}</staffGrp>`;
  const mei = `<?xml version="1.0" encoding="UTF-8"?><mei xmlns="http://www.music-encoding.org/ns/mei" meiversion="5.0"><meiHead><fileDesc><titleStmt><title/></titleStmt><pubStmt/></fileDesc></meiHead><music><body><mdiv><score><scoreDef meter.count="${ej.compas[0]}" meter.unit="${ej.compas[1]}"${ej.compasOculto ? ' meter.visible="false"' : ''} key.sig="${ej.sig}">${grp}</scoreDef><section>${out.join('')}</section></score></mdiv></body></music></mei>`;
  return { mei, marcas };
}

/* ---------- 3. verificación del dibujo ---------- */
function verificarSVG(ej, L, svg, marcas) {
  const err = [];
  const notas = L.voces.flatMap((v) => v.notas.filter((n) => !n.silencio).map((n) => Object.assign({ pent: v.pent }, n)));
  // pentagramas: cada <g class="staff"> con sus 5 líneas; las notas que contiene van dentro
  const trozos = svg.split(/(?=<g id="[^"]+" class="staff")/).slice(1);
  const vistos = new Map();
  trozos.forEach((tz) => {
    const lineas = [...new Set([...tz.matchAll(/<path d="M\d+ (\d+) L\d+ \d+" stroke-width="13"/g)].map((m) => Number(m[1])))].sort((a, b) => a - b).slice(0, 5);
    const cab = [...tz.matchAll(/<g id="([^"]+)" class="note[^"]*"[^>]*>[\s\S]*?<g class="notehead"[^>]*>\s*<use [^>]*transform="translate\(([\d.]+), ([\d.]+)\)/g)];
    cab.forEach((m) => { if (!vistos.has(m[1])) vistos.set(m[1], { y: Number(m[3]), lineas }); });
  });
  notas.forEach((n) => {
    const v = vistos.get(n.id);
    if (!v) { err.push(`no se ha dibujado la nota ${n.id}`); return; }
    if (v.lineas.length !== 5) { err.push(`${n.id}: el pentagrama no tiene 5 líneas`); return; }
    const clave = (ej.claves || { 1: 'G', 2: 'F' })[n.pent] || 'G';
    const pasoLineaInf = clave === 'F' ? 2 * 7 + 4 : 4 * 7 + 2;    // Sol2 / Mi4
    const dib = pasoLineaInf + Math.round((v.lineas[4] - v.y) / (ESPACIO / 2));
    if (dib !== n.paso) err.push(`${n.id} (${nombreEs(n)}) está dibujada en el paso ${dib} y le toca el ${n.paso}`);
  });
  const quiere = marcas.map((m) => `d-${m.n.id}`);
  const dibR = [...svg.matchAll(/<g id="(d-[^"]+)" class="dir[^"]*"/g)].map((m) => m[1]);
  if (JSON.stringify([...dibR].sort()) !== JSON.stringify([...quiere].sort())) err.push(`rótulos dibujados ${dibR.length}, pedidos ${quiere.length}`);
  return err;
}

/* ---------- audio ---------- */
function eventosDe(L, ej, clas, sin) {
  const s = 60 / (ej.tempo || 72);
  const ev = [];
  L.voces.forEach((v) => {
    const ns = v.notas;
    // une las ligadas en una sola nota que suena
    const sonidos = [];
    ns.forEach((n, k) => {
      if (n.silencio) return;
      const ant = sonidos[sonidos.length - 1];
      if (ant && ant.ligada && ant.midi === n.midi && Math.abs(ant.t + ant.d - n.t) < 1e-9) { ant.d += n.d; ant.ligada = n.ligada; ant.ids.push(n.id); ant.tipos.push((clas.get(n.id) || {}).tipo); return; }
      sonidos.push({ midi: n.midi, t: n.t, d: n.d, ligada: n.ligada, ids: [n.id], tipos: [(clas.get(n.id) || {}).tipo] });
    });
    if (sin) {
      // sin notas extrañas: las de parte débil se quitan y alarga la anterior; las acentuadas ceden su sitio a la resolución
      for (let k = 0; k < sonidos.length; k++) {
        const x = sonidos[k]; const tipoUlt = x.tipos[x.tipos.length - 1]; const tipoPri = x.tipos[0];
        if (['np', 'fl', 'esc', 'ant'].includes(tipoPri) && k > 0) { sonidos[k - 1].d += x.d; sonidos.splice(k, 1); k--; continue; }
        if (['ap', 'ret', 'npa'].includes(tipoUlt) && k + 1 < sonidos.length) {
          const idRet = x.ids[x.tipos.length - 1]; const nRet = ns.find((n) => n.id === idRet);
          const desde = nRet.t; const sigS = sonidos[k + 1];
          if (desde > x.t + 1e-9) { x.d = desde - x.t; sigS.d += sigS.t - desde; sigS.t = desde; }
          else { sigS.d += sigS.t - x.t; sigS.t = x.t; sonidos.splice(k, 1); k--; }
          continue;
        }
        if (tipoPri === 'ped') { sonidos.splice(k, 1); k--; }
      }
    }
    sonidos.forEach((x) => ev.push({ midi: x.midi, when: +(x.t * s).toFixed(4), dur: +(x.d * s * 0.97).toFixed(4), ids: x.ids }));
  });
  return ev.sort((a, b) => a.when - b.when);
}

/* ---------- texto alternativo ---------- */
function altDe(ej, L, clas, lang) {
  const es = lang === 'es';
  if (ej.alt && ej.alt[lang]) return ej.alt[lang];
  const nct = [];
  L.voces.forEach((v) => v.notas.forEach((n) => { const c = clas.get(n.id); if (c && c.tipo !== 'real') nct.push(`${(es ? nombreEs : nombreEn)(n)} (${es ? v.nombre : (VOZ_EN[v.nombre] || v.nombre)}): ${c.tipo === 'ret' && c.cifras ? (es ? 'retardo ' : 'suspension ') + c.cifras : TIPOS[c.tipo][lang]}`); }));
  const grados = L.acordes.map((a) => (es ? a.cifraEs : a.cifraEn)).join(', ');
  return es ? `${ej.titulo.es}. Acordes: ${grados}. Notas extrañas: ${nct.join('; ')}.` : `${ej.titulo.en}. Chords: ${grados}. Non-chord tones: ${nct.join('; ')}.`;
}

function preparar(svg, alt) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const w = Math.round(Number(vb[1]) * PX_POR_UNIDAD), h = Math.round(Number(vb[2]) * PX_POR_UNIDAD);
  const id = (svg.match(/<svg [^>]* id="([^"]+)"/) || [])[1];
  if (!id) throw new Error('el SVG no trae id en la raiz');
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const estilo = Object.entries(TIPOS).map(([k, t]) => `.ne-${k} .notehead use,.ne-${k} .accid use,.ne-${k} .dots ellipse,.ne-${k} .stem path{fill:${t.color};stroke:${t.color}}.dir.ne-${k} text{fill:${t.color}}`).join('');
  let s = svg.replace(/<desc>[\s\S]*?<\/desc>\s*/, '').replace(/xlink:href=/g, 'href=').replace(/\s*xmlns:xlink="[^"]*"/, '');
  s = s.replace(/<svg [^>]*>/, `<svg id="${id}" class="tm-ne-svg" viewBox="0 0 ${vb[1]} ${vb[2]}" width="${w}" height="${h}" role="img" xmlns="http://www.w3.org/2000/svg"><title>${esc(alt)}</title><style>${estilo}.dir.ne-r text{font-family:Arial,Helvetica,sans-serif;font-weight:700}</style>`);
  return { svg: s.trim() + '\n', w, h };
}

/* ---------- proceso ---------- */
function analizar(ej) {
  const L = leer(ej);
  const clas = clasificar(L);
  const err = [];
  L.voces.forEach((v) => v.notas.forEach((n) => {
    if (n.silencio) return;
    const c = clas.get(n.id);
    const quiere = n.marca || 'real';
    if (c.tipo !== quiere) err.push(`${n.id} ${nombreEs(n)} (${v.nombre}, t=${n.t}): el ejemplo dice «${quiere}» y el clasificador «${c.tipo}» (acorde ${c.ac.r} = ${listaEs(c.ac.ns)})`);
    if (c.tipo === 'ret' && c.sig) c.cifras = n.cifrasMano || cifrasRetardo(L, n, c.sig, clas);
    if (c.tipo === 'ret' && !c.cifras) err.push(`${n.id}: no sé las cifras del retardo (ponlas con «:ret=2-3»)`);
  }));
  if (!ej.fuente) {
    const momentos = [...new Set(L.voces.flatMap((v) => v.notas.map((n) => n.t)))].sort((a, b) => a - b);
    const suena = (v, t) => v.notas.find((n) => !n.silencio && n.t <= t + 1e-9 && n.t + n.d > t + 1e-9);
    for (let i = 0; i < L.voces.length; i++) for (let j = i + 1; j < L.voces.length; j++) {
      for (let k = 1; k < momentos.length; k++) {
        const a1 = suena(L.voces[i], momentos[k - 1]), a2 = suena(L.voces[i], momentos[k]);
        const b1 = suena(L.voces[j], momentos[k - 1]), b2 = suena(L.voces[j], momentos[k]);
        if (!a1 || !a2 || !b1 || !b2 || a1.midi === a2.midi || b1.midi === b2.midi) continue;
        const contrario = Math.sign(a2.midi - a1.midi) !== Math.sign(b2.midi - b1.midi);
        const i1 = Math.abs(a1.midi - b1.midi) % 12, i2 = Math.abs(a2.midi - b2.midi) % 12;
        if ((i1 === 7 && i2 === 7) || (i1 === 0 && i2 === 0)) err.push(`${i1 ? 'quintas' : 'octavas'} ${contrario ? 'por movimiento contrario' : 'paralelas'} entre ${L.voces[i].nombre} y ${L.voces[j].nombre} en t=${momentos[k - 1]}→${momentos[k]} (${nombreEs(a1)}/${nombreEs(b1)} → ${nombreEs(a2)}/${nombreEs(b2)})`);
      }
    }
  }
  // 2. compases completos
  const q = L.qCompas;
  const primero = L.anacrusa || q;
  if ((L.total - primero) % q > 1e-9 && !ej.finIncompleto) err.push(`la duración total (${L.total}) no cierra compases de ${q} negras`);
  return { L, clas, err };
}

async function main() {
  const args = process.argv.slice(2);
  const png = args.includes('--png');
  const pedidos = args.filter((a) => !a.startsWith('--'));
  const createVerovioModule = (await import('verovio/wasm')).default;
  const { VerovioToolkit } = await import('verovio/esm');
  const tk = new VerovioToolkit(await createVerovioModule());
  const dibuja = (ej, mei) => {
    tk.setOptions(Object.assign({}, OPCIONES, { xmlIdSeed: hash('ne-' + ej.id), spacingLinear: 0.3, spacingNonLinear: 0.6, spacingStaff: 16, pageMarginLeft: 60 }));
    if (!tk.loadData(mei)) throw new Error('Verovio no lee el MEI');
    return tk.renderToSVG(1);
  };
  if (args.includes('--sabotaje')) return sabotaje(dibuja);
  const manifiestoRuta = path.join(RAIZ, 'tools/notas-extranas/manifiesto.json');
  const manifiesto = fs.existsSync(manifiestoRuta) ? JSON.parse(fs.readFileSync(manifiestoRuta, 'utf8')) : {};
  let malos = 0;
  for (const ej of EJEMPLOS) {
    if (pedidos.length && !pedidos.includes(ej.id)) continue;
    const { L, clas, err } = analizar(ej);
    if (err.length) { console.log(`✗ ${ej.id}\n   ${err.join('\n   ')}`); malos++; continue; }
    const entrada = { pagina: ej.pagina };
    for (const lang of ['es', 'en']) {
      const { mei, marcas } = aMEI(ej, L, lang, clas);
      const svg = dibuja(ej, mei);
      const e2 = verificarSVG(ej, L, svg, marcas);
      if (e2.length) { console.log(`✗ ${ej.id} [${lang}]\n   ${e2.join('\n   ')}`); malos++; break; }
      const alt = altDe(ej, L, clas, lang);
      const listo = preparar(svg, alt);
      const dirImg = lang === 'es' ? 'assets/img/notas-extranas' : 'assets/img/en/notas-extranas';
      fs.mkdirSync(path.join(RAIZ, dirImg), { recursive: true });
      fs.writeFileSync(path.join(RAIZ, dirImg, ej.id + '.svg'), listo.svg);
      // datos para la página
      const notas = [];
      L.voces.forEach((v) => v.notas.forEach((n) => {
        if (n.silencio) return;
        const c = clas.get(n.id);
        const x = explicar(L, n, c, lang);
        notas.push({ id: n.id, tipo: c.tipo, cab: x.cab, t: x.tipo, txt: x.txt });
      }));
      const con = eventosDe(L, ej, clas, false), sin = eventosDe(L, ej, clas, true);
      const fin = (ev) => Math.max(...ev.map((e) => e.when + e.dur / 0.97));
      if (Math.abs(fin(con) - fin(sin)) > 1e-3) { console.log(`✗ ${ej.id}: la versión sin notas extrañas dura ${fin(sin)} s y la original ${fin(con)} s`); malos++; break; }
      const hayNct = notas.some((n) => n.tipo !== 'real');
      const datos = { notas, con, sin: hayNct ? sin : null, tipos: [...new Set(notas.map((n) => n.tipo).filter((t) => t !== 'real'))] };
      fs.mkdirSync(path.join(RAIZ, 'assets/js/notas-extranas'), { recursive: true });
      fs.writeFileSync(path.join(RAIZ, 'assets/js/notas-extranas', `${ej.id}.${lang}.json`), JSON.stringify(datos));
      entrada[lang] = { w: listo.w, h: listo.h, alt };
      if (png) await aPNG(listo.svg, `${ej.id}.${lang}.png`);
    }
    manifiesto[ej.id] = entrada;
    const nct = [...clas.values()].filter((c) => c.tipo !== 'real').map((c) => c.tipo + (c.cifras ? ' ' + c.cifras : ''));
    console.log(`✓ ${ej.id}  ${entrada.es ? entrada.es.w + '×' + entrada.es.h : ''}  [${nct.join(', ')}]`);
  }
  fs.writeFileSync(manifiestoRuta, JSON.stringify(manifiesto, null, 1));
  process.exit(malos ? 1 : 0);
}

async function aPNG(svg, nombre) {
  const sharp = require('sharp');
  const dir = process.env.TM_PNG || path.join(process.env.TEMP || '.', 'ne-png');
  fs.mkdirSync(dir, { recursive: true });
  await sharp(Buffer.from(svg), { density: 144 }).flatten({ background: '#ffffff' }).png().toFile(path.join(dir, nombre));
}

async function sabotaje(dibuja) {
  const base = EJEMPLOS.find((e) => e.id === 'np-descendente') || EJEMPLOS[0];
  const casos = [
    ['nota extraña sin marcar', Object.assign({}, base, { voces: base.voces.map((v, i) => (i === 0 ? Object.assign({}, v, { notas: v.notas.replace(/:np/, '') }) : v)) })],
    ['marca equivocada (floreo por nota de paso)', Object.assign({}, base, { voces: base.voces.map((v, i) => (i === 0 ? Object.assign({}, v, { notas: v.notas.replace(/:np/, ':fl') }) : v)) })],
    ['acorde equivocado', Object.assign({}, base, { acordes: base.acordes.map((a, i) => (i === 0 ? [a[0], 'II'] : a)) })],
    ['compás incompleto', Object.assign({}, base, { voces: base.voces.map((v) => Object.assign({}, v, { notas: v.notas + ' r/1' })) })],
  ];
  let mal = 0;
  for (const [desc, ej] of casos) {
    let e = [];
    try { e = analizar(ej).err; } catch (x) { e = [x.message]; }
    console.log(`  ${e.length ? '✓ detectado' : '✗ NO SE DETECTA'}: ${desc}${e.length ? ' → ' + e[0].slice(0, 140) : ''}`);
    if (!e.length) mal++;
  }
  // nota dibujada una octava más arriba de lo que dicen los datos
  const { L, clas } = analizar(base);
  const victima = L.voces[0].notas.find((n) => !n.silencio).id;
  const { mei, marcas } = aMEI(base, L, 'es', clas, { octava: victima });
  const e = verificarSVG(base, L, dibuja(base, mei), marcas);
  console.log(`  ${e.length ? '✓ detectado' : '✗ NO SE DETECTA'}: nota dibujada una octava más alta${e.length ? ' → ' + e[0] : ''}`);
  if (!e.length) mal++;
  console.log(mal ? `\n${mal} sabotaje(s) sin detectar` : '\nLa verificación detecta todos los sabotajes');
  process.exit(mal ? 1 : 0);
}

module.exports = { leer, clasificar, TIPOS, analizar, aMEI, verificarSVG, explicar, eventosDe, preparar, altDe, altura };
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
