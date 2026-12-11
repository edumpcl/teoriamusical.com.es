/* Comprobador INDEPENDIENTE de segunda, tercera y cuarta especie (dos voces), escrito aparte del analizador del ejercicio
   (assets/js/contrapunto-especies.js) para contrastar el banco y los ejemplos de las páginas en tools/verificar-contrapunto.js.
   Solo usa de contrapunto.js las alturas e intervalos. Reglas del estilo estricto (Fux):
   - 2.ª: parte fuerte consonante; parte débil consonante o nota de paso disonante (por grado conjunto, misma dirección).
   - 3.ª: la primera negra consonante; las demás consonantes o disonancias de paso, de bordadura o la cambiata de Fux.
   - 4.ª: la nota de la parte débil (preparación) consonante; la síncopa en la parte fuerte, si es disonante, resuelve bajando por
     grado conjunto a una consonancia (arriba: 7-6, 4-3, 9-8; abajo: 2-3, 4-5, 9-10); nada de 2-1 arriba.
   En todas: nada de quintas ni octavas seguidas (tampoco de parte fuerte a parte fuerte, y en 4.ª de parte débil a parte débil),
   unísono solo al principio y al final, ni notas repetidas, ni saltos aumentados, disminuidos o de séptima; empezar con
   consonancia perfecta (abajo, unísono u octava), acabar en octava o unísono, y llegar a la final con sexta mayor (arriba) o
   tercera menor (abajo) por grado conjunto y movimiento contrario. Devuelve una lista de fallos (texto); vacía si está bien. */
const C = require('../assets/js/contrapunto.js');

function comprobarEspecie(especie, cfTxt, cpTxt, op) {
  op = op || {};   // op.parcial: a medias (sin reglas del final); op.pos: 'arriba' (por defecto) | 'abajo'
  const abajo = op.pos === 'abajo';
  const fallos = [];
  const cf = C.sonidos(C.leerVoz(cfTxt)), cp = C.sonidos(C.leerVoz(cpTxt));
  const compas = 4, fin = cf[cf.length - 1].t;
  const deCF = (t) => cf.filter((s) => s.t <= t && s.t + s.dur > t)[0];
  const ivK = (cfk, cpk) => abajo ? C.intervalo(cpk, cfk) : C.intervalo(cfk, cpk);
  const iv = (s) => ivK(deCF(s.t).k, s.k);
  const fuerte = (s) => s.t % compas === 0;
  const pasos = (a, b) => C.nota(b.k).d - C.nota(a.k).d;
  const nombre = (s) => C.nombre(s.k) + '@' + (Math.floor(s.t / compas) + 1);
  cp.forEach((s, i) => {
    const v = iv(s), ant = cp[i - 1], sig = cp[i + 1];
    if (v.cruce) fallos.push('cruce ' + nombre(s));
    const cons = C.consonante(v);
    if (v.pasos === 0 && i > 0 && s.t < fin && fuerte(s)) fallos.push('unísono en parte fuerte ' + nombre(s));
    if (especie === 2 || especie === 3) {
      if (fuerte(s) && !cons) fallos.push('disonancia en parte fuerte ' + nombre(s) + ' ' + C.nombreIntervalo(v));
      if (!fuerte(s) && !cons) {
        const paso = ant && sig && Math.abs(pasos(ant, s)) === 1 && pasos(s, sig) === pasos(ant, s);
        const bordadura = especie === 3 && ant && sig && Math.abs(pasos(ant, s)) === 1 && pasos(ant, sig) === 0;
        const cambiata = especie === 3 && ant && sig && pasos(ant, s) === -1 && pasos(s, sig) === -2 && (s.t % compas) === 1;
        if (!paso && !bordadura && !cambiata && !(op.parcial && !sig)) fallos.push('disonancia sin tratar ' + nombre(s) + ' ' + C.nombreIntervalo(v));
      }
    }
  });
  if (especie === 4) {
    cp.forEach((s, i) => {
      const prep = iv(s);
      if (!C.consonante(prep)) fallos.push('nota de parte débil disonante ' + nombre(s));
      const finCompas = s.t - (s.t % compas) + compas;
      if (s.t % compas !== 0 && s.t + s.dur > finCompas) {   // ligada a la parte fuerte siguiente
        const v2 = ivK(deCF(finCompas).k, s.k);
        if (v2.cruce) fallos.push('cruce en la síncopa ' + nombre(s));
        if (v2.pasos === 0) fallos.push('síncopa en unísono ' + nombre(s));
        if (!C.consonante(v2)) {
          const sig = cp[i + 1];
          const tipos = abajo ? [2, 4] : [7, 4, 2];
          const ok = sig && pasos(s, sig) === -1 && C.consonante(iv(sig)) && tipos.includes(v2.simple) && !(v2.simple === 2 && v2.pasos === 1 && !abajo);
          if (!ok && !(op.parcial && !sig)) fallos.push('retardo mal resuelto ' + nombre(s) + ' (' + C.nombreIntervalo(v2) + ')');
        }
      }
    });
  }
  // consonancias perfectas seguidas
  const tiempos = Array.from(new Set(cf.map((s) => s.t).concat(cp.map((s) => s.t)))).sort((a, b) => a - b);
  const momentos = [];
  tiempos.forEach((t) => { const a = cp.filter((s) => s.t <= t && s.t + s.dur > t)[0]; if (a) momentos.push({ t, cpk: a.k, cfk: deCF(t).k }); });
  const clase = (x) => C.clasePerfecta(ivK(x.cfk, x.cpk));
  for (let i = 1; i < momentos.length; i++) {
    const a = momentos[i - 1], b = momentos[i];
    const c1 = clase(a), c2 = clase(b);
    const mb = Math.sign(C.nota(b.cfk).m - C.nota(a.cfk).m), ma = Math.sign(C.nota(b.cpk).m - C.nota(a.cpk).m);
    if (c2 && c1 === c2 && mb !== 0 && ma !== 0) fallos.push((c2 === 5 ? 'quintas' : 'octavas') + ' seguidas @' + (Math.floor(b.t / compas) + 1));
    if (c2 && c1 !== c2 && mb !== 0 && mb === ma && b.t % compas === 0) fallos.push('directa @' + (b.t / compas + 1));
  }
  const fuertes = momentos.filter((x) => x.t % compas === 0);
  for (let i = 1; i < fuertes.length; i++) {
    const c1 = clase(fuertes[i - 1]), c2 = clase(fuertes[i]);
    if (c1 && c1 === c2 && fuertes[i - 1].cpk !== fuertes[i].cpk) fallos.push((c2 === 5 ? 'quintas' : 'octavas') + ' de parte fuerte a parte fuerte @' + (fuertes[i].t / compas + 1));
  }
  if (especie === 4) {
    const debiles = momentos.filter((x) => x.t % compas !== 0);
    for (let i = 1; i < debiles.length; i++) {
      const c1 = clase(debiles[i - 1]), c2 = clase(debiles[i]);
      if (c1 && c1 === c2) fallos.push((c2 === 5 ? 'quintas' : 'octavas') + ' de parte débil a parte débil @' + (Math.floor(debiles[i].t / compas) + 1));
    }
  }
  // melodía
  for (let i = 1; i < cp.length; i++) {
    const m = C.intervalo(cp[i - 1].k, cp[i].k);
    if (m.pasos === 0 && m.semitonos === 0) fallos.push('nota repetida ' + nombre(cp[i]));
    if (/A|d/.test(m.q)) fallos.push('salto ' + C.nombreIntervalo(m) + ' ' + nombre(cp[i]));
    if (m.simple === 7 || m.pasos > 7) fallos.push('salto de ' + C.nombreIntervalo(m) + ' ' + nombre(cp[i]));
  }
  // principio y final
  if (!cp.length) return fallos;
  const v0 = iv(cp[0]);
  if (abajo ? C.clasePerfecta(v0) !== 8 : !C.perfecta(v0)) fallos.push('no empieza en consonancia perfecta');
  if (op.parcial || cp.length < 2) return fallos;
  const ult = cp[cp.length - 1], pen = cp[cp.length - 2];
  if (C.clasePerfecta(iv(ult)) !== 8) fallos.push('no acaba en octava o unísono');
  const vp = iv(pen);
  const okIv = abajo ? (vp.simple === 3 && vp.q === 'm') : (vp.simple === 6 && vp.q === 'M');
  const cfPen = deCF(pen.t), cfUlt = deCF(ult.t);
  const okMov = Math.abs(pasos(pen, ult)) === 1 && Math.abs(pasos(cfPen, cfUlt)) === 1 && Math.sign(pasos(pen, ult)) === -Math.sign(pasos(cfPen, cfUlt));
  if (!okIv || !okMov) fallos.push('cadencia: ' + C.nombreIntervalo(vp) + ' antes de la final');
  return fallos;
}
module.exports = { comprobarEspecie };
