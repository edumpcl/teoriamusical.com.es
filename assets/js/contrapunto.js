/* Contrapunto: núcleo (alturas, intervalos con su ortografía, reglas de la primera especie, buscador de soluciones) + ejemplos de las páginas.

   Ejemplos en las páginas (dos voces, con audio y los números de los intervalos debajo):
     <figure class="tm-cp-ej" data-ej="primera"><figcaption>…</figcaption></figure>      (data-ej: una clave de EJEMPLOS)
   Núcleo para el ejercicio y para las pruebas en Node:  window.tmContrapunto / module.exports.

   Las reglas siguen el estilo estricto de Fux (Gradus ad Parnassum, 1725) para la primera especie a dos voces:
   ERRORES (no se admiten) y CONSEJOS (lo que el estilo evita, sin ser falta grave). */
(function (raiz) {
  'use strict';
  var EN = typeof document !== 'undefined' && document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };

  /* ---------- Alturas ---------- */
  var LETRAS = 'cdefgab';
  var BASE = [0, 2, 4, 5, 7, 9, 11];
  var NOMBRE_LETRA = T(['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'], ['C', 'D', 'E', 'F', 'G', 'A', 'B']);

  /* 'c#/5' -> { l: 0, a: 1, o: 5, d: diatónica absoluta, m: midi } */
  var MEMO = {};
  function nota(k) {
    if (!k) return null;
    return MEMO[k] || (MEMO[k] = leerNota(k));
  }
  function leerNota(k) {
    var p = k.split('/'), l = LETRAS.indexOf(p[0][0]), acc = p[0].slice(1), o = +p[1];
    var a = acc === '#' ? 1 : acc === '##' ? 2 : acc === 'b' ? -1 : acc === 'bb' ? -2 : 0;
    return { k: k, l: l, a: a, o: o, d: o * 7 + l, m: 12 * (o + 1) + BASE[l] + a };
  }
  function clave(l, a, o) { return LETRAS[l] + (a === 1 ? '#' : a === -1 ? 'b' : a === 2 ? '##' : a === -2 ? 'bb' : '') + '/' + o; }
  function desdeD(d, a) { return clave(((d % 7) + 7) % 7, a || 0, Math.floor(d / 7)); }
  function nombre(k) { var n = nota(k); return NOMBRE_LETRA[n.l] + (n.a === 1 ? '♯' : n.a === -1 ? '♭' : n.a === 2 ? '𝄪' : n.a === -2 ? '𝄫' : ''); }

  /* ---------- Intervalos (de la nota grave a la aguda) ---------- */
  /* { pasos: 0 = unísono, 7 = octava…, num: 1, 8, 10…, simple: 1-7, q: 'J'|'M'|'m'|'A'|'d'|'AA'|'dd', cruce: la «grave» está por encima } */
  var MEMO_IV = {};
  function intervalo(x, y) { var c = x + '>' + y; return MEMO_IV[c] || (MEMO_IV[c] = calcIntervalo(x, y)); }
  function calcIntervalo(x, y) {
    var a = nota(x), b = nota(y), cruce = false;
    if (b.d < a.d || (b.d === a.d && b.m < a.m)) { var t = a; a = b; b = t; cruce = true; }
    var pasos = b.d - a.d, s = pasos % 7, oct = Math.floor(pasos / 7);
    var dif = (b.m - a.m) - 12 * oct - BASE[s];
    var justo = s === 0 || s === 3 || s === 4, q;
    if (justo) q = dif === 0 ? 'J' : dif === 1 ? 'A' : dif === -1 ? 'd' : dif > 1 ? 'AA' : 'dd';
    else q = dif === 0 ? 'M' : dif === -1 ? 'm' : dif === 1 ? 'A' : dif === -2 ? 'd' : dif > 1 ? 'AA' : 'dd';
    return { pasos: pasos, num: pasos + 1, simple: s + 1, q: q, semitonos: b.m - a.m, cruce: cruce };
  }
  var NUM_ES = ['unísono', 'segunda', 'tercera', 'cuarta', 'quinta', 'sexta', 'séptima', 'octava', 'novena', 'décima', 'undécima', 'duodécima', 'decimotercera', 'decimocuarta', 'decimoquinta'];
  var NUM_EN = ['unison', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'octave', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'double octave'];
  var Q_ES = { J: 'justa', M: 'mayor', m: 'menor', A: 'aumentada', d: 'disminuida', AA: 'doble aumentada', dd: 'doble disminuida' };
  var Q_EN = { J: 'perfect', M: 'major', m: 'minor', A: 'augmented', d: 'diminished', AA: 'doubly augmented', dd: 'doubly diminished' };
  function aEn(s) { return (/^[aeiou]/i.test(s) ? 'an ' : 'a ') + s; }
  function nombreIntervalo(iv) {
    var n = iv.pasos < 15 ? iv.pasos : iv.simple - 1;
    if (EN) return (n === 0 && iv.q === 'J' ? 'perfect unison' : n === 14 && iv.q === 'J' ? 'double octave' : Q_EN[iv.q] + ' ' + NUM_EN[n]);
    if (n === 0) return iv.q === 'J' ? 'unísono' : 'unísono ' + Q_ES[iv.q].replace(/a$/, 'o');
    return NUM_ES[n] + ' ' + Q_ES[iv.q];
  }
  function consonante(iv) {
    var s = iv.simple;
    if (s === 1 || s === 5) return iv.q === 'J';                  // unísono, octava, quinta (y compuestas)
    if (s === 3 || s === 6) return iv.q === 'M' || iv.q === 'm';  // terceras y sextas
    return false;                                                  // la cuarta justa es disonancia a dos voces
  }
  function perfecta(iv) { return (iv.simple === 1 || iv.simple === 5) && iv.q === 'J'; }
  function clasePerfecta(iv) { return !perfecta(iv) ? null : iv.simple === 5 ? 5 : 8; }   // 5 = quintas; 8 = unísono y octavas

  /* ---------- Cantus firmus de Fux (Gradus ad Parnassum, 1725), uno por modo ---------- */
  var CF = {
    dorico: { nombre: T('Re dórico', 'D Dorian'), notas: 'd/4 f/4 e/4 d/4 g/4 f/4 a/4 g/4 f/4 e/4 d/4' },
    frigio: { nombre: T('Mi frigio', 'E Phrygian'), notas: 'e/4 c/4 d/4 c/4 a/3 a/4 g/4 e/4 f/4 e/4' },
    lidio: { nombre: T('Fa lidio', 'F Lydian'), notas: 'f/4 g/4 a/4 f/4 d/4 e/4 f/4 c/5 a/4 f/4 g/4 f/4' },
    mixolidio: { nombre: T('Sol mixolidio', 'G Mixolydian'), notas: 'g/3 c/4 b/3 g/3 c/4 e/4 d/4 g/4 e/4 c/4 d/4 b/3 a/3 g/3' },
    eolio: { nombre: T('La eolio', 'A Aeolian'), notas: 'a/3 c/4 b/3 d/4 c/4 e/4 f/4 e/4 d/4 c/4 b/3 a/3' },
    jonico: { nombre: T('Do jónico', 'C Ionian'), notas: 'c/4 e/4 f/4 g/4 e/4 a/4 g/4 e/4 f/4 e/4 d/4 c/4' }
  };
  Object.keys(CF).forEach(function (id) { CF[id].notas = CF[id].notas.split(' '); });

  /* ---------- Reglas de la primera especie ---------- */
  var TIPOS = {
    disonancia: T('Disonancia', 'Dissonance'),
    inicio: T('Comienzo', 'Beginning'),
    final: T('Final', 'Ending'),
    cadencia: T('Cadencia', 'Cadence'),
    unisono: T('Unísono en medio', 'Unison in the middle'),
    quintas: T('Quintas paralelas o consecutivas', 'Parallel or consecutive fifths'),
    octavas: T('Octavas paralelas o consecutivas', 'Parallel or consecutive octaves'),
    directas: T('Quinta u octava directa (oculta)', 'Direct (hidden) fifth or octave'),
    cruce: T('Voces cruzadas', 'Crossed voices'),
    salto: T('Salto prohibido', 'Forbidden leap'),
    alteracion: T('Alteración', 'Accidental')
  };
  function mov(a, b) { return b > a ? 1 : b < a ? -1 : 0; }
  function nn(k) { return nombre(k); }

  /* analizar(cf, cp, pos[, op]): cf y cp son listas de claves ('d/4'); cp puede tener huecos (null). pos: 'arriba' | 'abajo'.
     op.hasta: solo las columnas 0..hasta (para el buscador).
     Devuelve { errores: [{ tipo, cols, texto }], consejos: [...], intervalos: [iv|null], faltan: número de huecos } */
  function analizar(cf, cp, pos, op) {
    op = op || {};
    var n = cf.length, hasta = op.hasta != null ? op.hasta : n - 1;
    var E = [], C = [];
    var err = function (tipo, cols, texto) { E.push({ tipo: tipo, cols: cols, texto: texto }); };
    var con = function (tipo, cols, texto) { C.push({ tipo: tipo, cols: cols, texto: texto }); };
    var grave = function (i) { return pos === 'arriba' ? cf[i] : cp[i]; };
    var aguda = function (i) { return pos === 'arriba' ? cp[i] : cf[i]; };
    var ivs = [], faltan = 0, i;
    for (i = 0; i <= hasta; i++) {
      if (!cp[i]) { ivs.push(null); faltan++; continue; }
      ivs.push(intervalo(grave(i), aguda(i)));
    }
    var par = function (i) { return nn(grave(i)) + '–' + nn(aguda(i)); };

    for (i = 0; i <= hasta; i++) {
      var iv = ivs[i]; if (!iv) continue;
      // cruce de voces
      if (iv.cruce) err('cruce', [i], T('El contrapunto cruza al otro lado del cantus firmus (' + nn(cp[i]) + ' frente a ' + nn(cf[i]) + '). Cada voz se queda en su lado.',
        'The counterpoint crosses to the other side of the cantus firmus (' + nn(cp[i]) + ' against ' + nn(cf[i]) + '). Each voice stays on its own side.'));
      // consonancia
      if (!consonante(iv)) err('disonancia', [i], T('Disonancia: ' + nombreIntervalo(iv) + ' (' + par(i) + '). En primera especie todos los intervalos son consonancias: unísono, terceras, quintas, sextas y octavas.',
        'Dissonance: ' + nombreIntervalo(iv) + ' (' + par(i) + '). In first species every interval is a consonance: unison, thirds, fifths, sixths and octaves.'));
      // comienzo
      if (i === 0 && consonante(iv)) {
        var okIni = pos === 'arriba' ? perfecta(iv) : clasePerfecta(iv) === 8;
        if (!okIni) err('inicio', [0], pos === 'arriba'
          ? T('El primer intervalo debe ser una consonancia perfecta: unísono, quinta u octava. Aquí hay una ' + nombreIntervalo(iv) + '.', 'The first interval must be a perfect consonance: unison, fifth or octave. Here it is ' + aEn(nombreIntervalo(iv)) + '.')
          : T('Con el contrapunto debajo, el primer intervalo debe ser unísono u octava: una quinta por debajo del cantus firmus haría oír otra tónica.', 'With the counterpoint below, the first interval must be a unison or an octave: a fifth below the cantus firmus would make you hear a different tonic.'));
      }
      // final
      if (i === n - 1 && clasePerfecta(iv) !== 8) err('final', [i], T('El último intervalo debe ser unísono u octava.', 'The last interval must be a unison or an octave.'));
      // unísono en medio
      if (i > 0 && i < n - 1 && iv.pasos === 0) err('unisono', [i], T('Unísono en el compás ' + (i + 1) + ': en primera especie el unísono solo se usa en el primer y en el último compás.', 'Unison in measure ' + (i + 1) + ': in first species the unison is only used in the first and last measures.'));
      // separación entre las voces
      if (!iv.cruce && iv.pasos > 11) con('separacion', [i], T('Las voces se separan más de una duodécima (' + par(i) + '). Mejor que no pasen de la décima.', 'The voices are more than a twelfth apart (' + par(i) + '). Better to stay within a tenth.'));
    }

    // de un compás al siguiente
    var rachaImp = 0, similares = 0, movs = 0;
    for (i = 1; i <= hasta; i++) {
      var a = ivs[i - 1], b = ivs[i];
      if (!a || !b) { rachaImp = 0; continue; }
      var mg = mov(nota(grave(i - 1)).m, nota(grave(i)).m), ma = mov(nota(aguda(i - 1)).m, nota(aguda(i)).m);
      var c1 = clasePerfecta(a), c2 = clasePerfecta(b), cols = [i - 1, i];
      movs++;
      if (mg !== 0 && mg === ma) similares++;
      if (c2 && mg !== 0 && ma !== 0) {
        if (c1 === c2) {
          var tipo = c2 === 5 ? 'quintas' : 'octavas', mismo = mg === ma;
          var nomb = c2 === 5 ? T('Quintas', 'Fifths') : T('Octavas', 'Octaves');
          err(tipo, cols, mismo
            ? T(nomb + ' paralelas entre los compases ' + i + ' y ' + (i + 1) + ' (' + par(i - 1) + ', ' + par(i) + '): dos consonancias perfectas iguales seguidas quitan independencia a las voces.',
              'Parallel ' + nomb.toLowerCase() + ' between measures ' + i + ' and ' + (i + 1) + ' (' + par(i - 1) + ', ' + par(i) + '): two perfect consonances of the same kind in a row take away the independence of the voices.')
            : T(nomb + ' consecutivas por movimiento contrario entre los compases ' + i + ' y ' + (i + 1) + ' (' + par(i - 1) + ', ' + par(i) + '): en el estilo estricto también se evitan.',
              'Consecutive ' + nomb.toLowerCase() + ' in contrary motion between measures ' + i + ' and ' + (i + 1) + ' (' + par(i - 1) + ', ' + par(i) + '): the strict style avoids them too.'));
        } else if (mg === ma) {
          err('directas', cols, T((c2 === 5 ? 'Quinta' : 'Octava') + ' directa (u oculta) en el compás ' + (i + 1) + ': se llega a una consonancia perfecta con las dos voces en la misma dirección. A dos voces, en el estilo estricto, se llega a ella por movimiento contrario u oblicuo.',
            'Direct (hidden) ' + (c2 === 5 ? 'fifth' : 'octave') + ' in measure ' + (i + 1) + ': a perfect consonance is reached with both voices moving in the same direction. In strict two-voice writing it is approached in contrary or oblique motion.'));
        }
      }
      // terceras o sextas paralelas: más de tres seguidas
      var imp = (b.simple === 3 || b.simple === 6) && a.simple === b.simple && mg !== 0 && mg === ma;
      rachaImp = imp ? (rachaImp || 1) + 1 : 0;
      if (rachaImp === 4) con('paralelas', [i - 3, i - 2, i - 1, i], T('Cuatro ' + (b.simple === 3 ? 'terceras' : 'sextas') + ' paralelas seguidas (compases ' + (i - 2) + '–' + (i + 1) + '): con tres basta; luego conviene cambiar de intervalo o de movimiento.',
        'Four parallel ' + (b.simple === 3 ? 'thirds' : 'sixths') + ' in a row (measures ' + (i - 2) + '–' + (i + 1) + '): three is enough; then change the interval or the motion.'));
    }
    if (hasta === n - 1 && faltan === 0 && movs > 4 && similares > movs / 2) con('movimiento', [], T('Más de la mitad de los movimientos son directos. Busca más movimiento contrario: es el que da independencia a las voces.',
      'More than half of the motions are similar. Look for more contrary motion: it gives the voices their independence.'));

    // la melodía del contrapunto
    var saltosSeguidos = 0;
    for (i = 1; i <= hasta; i++) {
      if (!cp[i - 1] || !cp[i]) { saltosSeguidos = 0; continue; }
      var m = intervalo(cp[i - 1], cp[i]), dir = mov(nota(cp[i - 1]).m, nota(cp[i]).m), cs = [i - 1, i];
      var mel = nn(cp[i - 1]) + '–' + nn(cp[i]);
      if (m.pasos === 0 && m.semitonos === 0) con('repetida', cs, T('Nota repetida (' + nn(cp[i]) + ', compases ' + i + '–' + (i + 1) + '): en primera especie se evita, porque la melodía se para.', 'Repeated note (' + nn(cp[i]) + ', measures ' + i + '–' + (i + 1) + '): first species avoids it, because the melody stops.'));
      else if (m.q === 'A' || m.q === 'd' || m.q === 'AA' || m.q === 'dd') err('salto', cs, T('Intervalo melódico ' + (m.q[0] === 'A' ? 'aumentado' : 'disminuido') + ': ' + nombreIntervalo(m) + ' (' + mel + '). No se canta bien y el estilo lo prohíbe.', 'Melodic ' + (m.q[0] === 'A' ? 'augmented' : 'diminished') + ' interval: ' + nombreIntervalo(m) + ' (' + mel + '). It is hard to sing and the style forbids it.'));
      else if (m.simple === 7 || m.pasos > 7) err('salto', cs, T('Salto de ' + nombreIntervalo(m) + ' (' + mel + '): en el contrapunto estricto no se salta una séptima ni más de una octava.', 'Leap of ' + aEn(nombreIntervalo(m)) + ' (' + mel + '): strict counterpoint does not leap a seventh or more than an octave.'));
      else if (m.simple === 6 && (m.q === 'M' || dir < 0)) con('sexta', cs, T('Salto de ' + nombreIntervalo(m) + (dir < 0 ? ' descendente' : '') + ' (' + mel + '): Fux solo admite la sexta menor ascendente.', 'Leap of ' + aEn(nombreIntervalo(m)) + (dir < 0 ? ' downward' : '') + ' (' + mel + '): Fux only allows the ascending minor sixth.'));
      var salto = m.pasos >= 2;
      if (salto && i + 1 <= hasta && cp[i + 1] && m.pasos >= 3) {   // tras un salto de cuarta o mayor, cambiar de dirección
        var dir2 = mov(nota(cp[i]).m, nota(cp[i + 1]).m);
        if (dir2 === dir || dir2 === 0) con('salto-sin-compensar', [i - 1, i, i + 1], T('Tras el salto ' + mel + ' la melodía no cambia de dirección. Después de un salto grande, mejor volver por grado conjunto hacia el otro lado.', 'After the leap ' + mel + ' the melody does not change direction. After a large leap, better to come back by step the other way.'));
      }
      if (salto && i >= 2 && cp[i - 2]) {
        var mPrev = intervalo(cp[i - 2], cp[i - 1]), dPrev = mov(nota(cp[i - 2]).m, nota(cp[i - 1]).m);
        if (mPrev.pasos >= 2 && dPrev === dir) {
          var tot = intervalo(cp[i - 2], cp[i]);
          con('dos-saltos', [i - 2, i - 1, i], T('Dos saltos seguidos en la misma dirección (' + nn(cp[i - 2]) + '–' + nn(cp[i - 1]) + '–' + nn(cp[i]) + ', una ' + nombreIntervalo(tot) + ' en total). Mejor alternar saltos y grados conjuntos.',
            'Two leaps in a row in the same direction (' + nn(cp[i - 2]) + '–' + nn(cp[i - 1]) + '–' + nn(cp[i]) + ', ' + aEn(nombreIntervalo(tot)) + ' in total). Better to alternate leaps and steps.'));
        }
      }
    }
    // ámbito del contrapunto
    var hechas = cp.slice(0, hasta + 1).filter(Boolean).map(nota);
    if (hechas.length > 1) {
      var lo = hechas.reduce(function (x, y) { return y.d < x.d ? y : x; }), hi = hechas.reduce(function (x, y) { return y.d > x.d ? y : x; });
      if (hi.d - lo.d > 9) con('ambito', [], T('El contrapunto abarca más de una décima (de ' + nn(lo.k) + ' a ' + nn(hi.k) + '). Una voz cantable se mueve en una octava o una décima.', 'The counterpoint spans more than a tenth (from ' + nn(lo.k) + ' to ' + nn(hi.k) + '). A singable line stays within an octave or a tenth.'));
    }
    // alteraciones: solo la sensible de la cadencia (y el Si bemol, que evita el tritono)
    for (i = 0; i <= hasta; i++) {
      if (!cp[i]) continue;
      var q = nota(cp[i]);
      if (q.a !== 0 && !(i === n - 2 && q.a === 1) && !(q.l === 6 && q.a === -1)) con('alteracion', [i], T(nn(cp[i]) + ' en el compás ' + (i + 1) + ': en el estilo estricto solo se altera la sensible del penúltimo compás (y el Si bemol para evitar el tritono).', nn(cp[i]) + ' in measure ' + (i + 1) + ': the strict style only alters the leading tone in the next-to-last measure (and B♭ to avoid the tritone).'));
    }

    // cadencia: penúltimo intervalo sexta mayor -> octava o tercera menor -> unísono, por grado conjunto y movimiento contrario
    if (hasta >= n - 2 && ivs[n - 2]) {
      var p = ivs[n - 2], okIv = (p.simple === 6 && p.q === 'M') || (p.simple === 3 && p.q === 'm');
      var okMov = true;
      if (hasta === n - 1 && ivs[n - 1]) {
        var g1 = nota(grave(n - 2)), g2 = nota(grave(n - 1)), a1 = nota(aguda(n - 2)), a2 = nota(aguda(n - 1));
        okMov = Math.abs(g2.d - g1.d) === 1 && Math.abs(a2.d - a1.d) === 1 && mov(g1.m, g2.m) === -mov(a1.m, a2.m);
      }
      if (!p.cruce && (!okIv || !okMov)) {
        var pista = '';
        if (p.simple === 6 && p.q === 'm') pista = T(' Esa sexta es menor: subiendo medio tono la nota de arriba (la sensible) se hace mayor.', ' That sixth is minor: raising the upper note a half step (the leading tone) makes it major.');
        if (p.simple === 3 && p.q === 'M') pista = T(' Esa tercera es mayor: debe ser menor, con la sensible en la voz de abajo.', ' That third is major: it must be minor, with the leading tone in the lower voice.');
        err('cadencia', [n - 2, n - 1], T('Cadencia: el penúltimo intervalo debe ser una sexta mayor que se abre a la octava, o una tercera menor que se cierra en el unísono, con las dos voces por grado conjunto y en movimiento contrario. Aquí hay una ' + nombreIntervalo(p) + '.' + pista,
          'Cadence: the next-to-last interval must be a major sixth opening to the octave, or a minor third closing to the unison, with both voices moving by step in contrary motion. Here it is ' + aEn(nombreIntervalo(p)) + '.' + pista));
      }
    }
    return { errores: E, consejos: C, intervalos: ivs, faltan: faltan };
  }

  /* ---------- Buscador de soluciones (búsqueda en profundidad con poda) ---------- */
  function candidatos(cf, pos, i) {
    var n = cf.length, ds = cf.map(function (k) { return nota(k).d; });
    var lo = pos === 'arriba' ? Math.min.apply(null, ds) : Math.min.apply(null, ds) - 10;
    var hi = pos === 'arriba' ? Math.max.apply(null, ds) + 10 : Math.max.apply(null, ds);
    var fin = nota(cf[n - 1]), r = [];
    for (var d = lo; d <= hi; d++) {
      var l = ((d % 7) + 7) % 7;
      r.push(desdeD(d, 0));
      // la sensible en el penúltimo compás: la nota un grado por debajo de la final, si queda a un tono de ella
      if (i === n - 2 && l === (fin.l + 6) % 7 && (BASE[fin.l] - BASE[l] + 12) % 12 === 2) r.push(desdeD(d, 1));
      if (l === 6 && i !== n - 2) r.push(desdeD(d, -1));
    }
    return r;
  }
  function aleatorio(semilla) { var s = semilla >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  /* resolver(cf, pos, { semilla, intentos, maxConsejos }) -> la mejor solución encontrada (lista de claves) o null */
  function resolver(cf, pos, op) {
    op = op || {};
    var rnd = aleatorio(op.semilla || 1), n = cf.length, mejor = null, mejorC = 1e9, presupuesto;
    var pesos = function (cp, i, k) {   // orden de prueba: grados conjuntos y consonancias imperfectas primero, algo de azar
      var w = rnd() * 2;
      if (i > 0) { var s = Math.abs(nota(k).d - nota(cp[i - 1]).d); w += s === 1 ? 0 : s === 2 ? 1 : s <= 4 ? 2.5 : 5; }
      var iv = intervalo(pos === 'arriba' ? cf[i] : k, pos === 'arriba' ? k : cf[i]);
      if (iv.simple === 3 || iv.simple === 6) w -= 0.6;
      if (nota(k).a === -1) w += 3;
      return w;
    };
    function dfs(cp, i) {
      if (--presupuesto < 0) return;
      if (i === n) {
        var r = analizar(cf, cp, pos);
        if (!r.errores.length && r.consejos.length < mejorC) { mejorC = r.consejos.length; mejor = cp.slice(); }
        return;
      }
      var cs = candidatos(cf, pos, i).map(function (k) { return { k: k, w: pesos(cp, i, k) }; }).sort(function (a, b) { return a.w - b.w; });
      for (var j = 0; j < cs.length; j++) {
        cp[i] = cs[j].k;
        var r = analizar(cf, cp, pos, { hasta: i });
        var malos = r.errores.filter(function (e) { return e.cols.indexOf(i) >= 0; });
        if (!malos.length && r.consejos.length <= (op.maxConsejos != null ? op.maxConsejos : 3)) dfs(cp, i + 1);
        cp[i] = null;
        if (mejorC === 0 || presupuesto < 0) return;
      }
    }
    var intentos = op.intentos || 8;
    for (var t = 0; t < intentos && mejorC > 0; t++) { presupuesto = op.presupuesto || 2500; dfs(new Array(n).fill(null), 0); }
    return mejor;
  }

  /* ---------- Ejemplos de las páginas ---------- */
  /* Cada voz: compases separados por «|»; cada figura «nota:duración», con «~» si se liga a la siguiente y «*» para marcarla (disonancia).
     Duraciones: w redonda, h blanca, q negra. Silencio: «r:h». */
  var CF_DOR = 'd/4:w | f/4:w | e/4:w | d/4:w | g/4:w | f/4:w | a/4:w | g/4:w | f/4:w | e/4:w | d/4:w';
  var EJEMPLOS = {
    // primera especie sobre el cantus firmus dórico de Fux, contrapunto arriba y abajo (comprobados por tools/verificar-contrapunto.js)
    primera: { voces: [{ clave: 'sol', v: 'd/5:w | c/5:w | e/5:w | f/5:w | e/5:w | d/5:w | c/5:w | b/4:w | a/4:w | c#/5:w | d/5:w' }, { clave: 'sol', v: CF_DOR, cf: true }] },
    primeraAbajo: { voces: [{ clave: 'sol', v: CF_DOR, cf: true }, { clave: 'fa', v: 'd/3:w | a/3:w | g/3:w | f/3:w | e/3:w | d/3:w | f/3:w | g/3:w | a/3:w | c#/4:w | d/4:w' }] },
    // los cuatro movimientos
    movContrario: { voces: [{ clave: 'sol', v: 'c/5:w | d/5:w' }, { clave: 'sol', v: 'a/4:w | f/4:w', cf: true }], sinBarraFinal: true },
    movDirecto: { voces: [{ clave: 'sol', v: 'a/4:w | e/5:w' }, { clave: 'sol', v: 'f/4:w | g/4:w', cf: true }], sinBarraFinal: true },
    movParalelo: { voces: [{ clave: 'sol', v: 'a/4:w | b/4:w' }, { clave: 'sol', v: 'f/4:w | g/4:w', cf: true }], sinBarraFinal: true },
    movOblicuo: { voces: [{ clave: 'sol', v: 'c/5:w | b/4:w' }, { clave: 'sol', v: 'e/4:w | e/4:w', cf: true }], sinBarraFinal: true },
    // lo que se evita
    quintasParalelas: { voces: [{ clave: 'sol', v: 'g/4:w | a/4:w' }, { clave: 'sol', v: 'c/4:w | d/4:w', cf: true }], mal: [0, 1], sinBarraFinal: true },
    octavaDirecta: { voces: [{ clave: 'sol', v: 'c/5:w | f/5:w' }, { clave: 'sol', v: 'e/4:w | f/4:w', cf: true }], mal: [1], sinBarraFinal: true },
    // segunda especie: dos blancas contra una
    segunda: { voces: [{ clave: 'sol', v: 'r:h a/5:h | f/5:h d/5:h | c/5:h b/4:h | d/5:h c/5:h | b/4:h c/5:h | d/5:h e/5:h | f/5:h e/5:h | g/5:h e/5:h | d/5:h a/4:h | b/4:h c#/5:h | d/5:w' }, { clave: 'sol', v: CF_DOR, cf: true }], marcarDisonancias: true },
    // tercera especie: cuatro negras contra una
    tercera: { voces: [{ clave: 'sol', v: 'd/5:q c/5:q b/4:q c/5:q | d/5:q c/5:q b/4:q a/4:q | g/4:q a/4:q b/4:q c/5:q | d/5:q c/5:q b/4:q a/4:q | b/4:q c/5:q d/5:q e/5:q | d/5:q e/5:q f/5:q d/5:q | c/5:q d/5:q e/5:q f/5:q | e/5:q d/5:q c/5:q b/4:q | a/4:q b/4:q c/5:q a/4:q | g/4:q a/4:q b/4:q c#/5:q | d/5:w' }, { clave: 'sol', v: CF_DOR, cf: true }], marcarDisonancias: true, negra: 0.32 },
    // cuarta especie: síncopas y retardos
    cuarta: { voces: [{ clave: 'sol', v: 'r:h a/5:h~ | a/5:h d/5:h~ | d/5:h c/5:h~ | c/5:h b/4:h~ | b/4:h d/5:h~ | d/5:h a/5:h~ | a/5:h f/5:h~ | f/5:h e/5:h~ | e/5:h d/5:h~ | d/5:h c#/5:h | d/5:w' }, { clave: 'sol', v: CF_DOR, cf: true }], marcarDisonancias: true },
    // canon al unísono: Martinillo (Frère Jacques), canción popular; la segunda voz entra a los dos compases
    martinillo: {
      voces: [
        { clave: 'sol', v: 'c/5:q d/5:q e/5:q c/5:q | c/5:q d/5:q e/5:q c/5:q | e/5:q f/5:q g/5:h | e/5:q f/5:q g/5:h | g/5:8=1 a/5:8=1 g/5:8=2 f/5:8=2 e/5:q c/5:q | g/5:8=1 a/5:8=1 g/5:8=2 f/5:8=2 e/5:q c/5:q | c/5:q g/4:q c/5:h | c/5:q g/4:q c/5:h' },
        { clave: 'sol', v: 'r:w | r:w | c/5:q d/5:q e/5:q c/5:q | c/5:q d/5:q e/5:q c/5:q | e/5:q f/5:q g/5:h | e/5:q f/5:q g/5:h | g/5:8=1 a/5:8=1 g/5:8=2 f/5:8=2 e/5:q c/5:q | g/5:8=1 a/5:8=1 g/5:8=2 f/5:8=2 e/5:q c/5:q' }
      ], sinNumeros: true, compas: [4, 4], negra: 0.45
    }
  };
  var DUR = { w: 4, h: 2, q: 1, 8: 0.5 };
  function leerVoz(txt) {
    return txt.split('|').map(function (c) {
      return c.trim().split(/\s+/).map(function (f) {
        var marca = /\*$/.test(f); f = f.replace(/\*$/, '');
        var liga = /~$/.test(f); f = f.replace(/~$/, '');
        var barra = /=(\d+)$/.exec(f); f = f.replace(/=\d+$/, '');
        var p = f.split(':');
        if (p[0] === 'r') return { silencio: true, d: p[1] };
        var ev = { k: p[0], d: p[1], liga: liga, marca: marca };
        if (barra) ev.barra = +barra[1];
        return ev;
      });
    });
  }
  /* las notas que suenan: [{ k, t (en negras), dur }] (las ligadas se juntan) */
  function sonidos(compases) {
    var r = [], t = 0, abierta = null;
    compases.forEach(function (c) {
      c.forEach(function (f) {
        var d = DUR[f.d];
        if (f.silencio) { t += d; return; }
        if (abierta && abierta.k === f.k) { abierta.dur += d; } else { abierta = { k: f.k, t: t, dur: d }; r.push(abierta); }
        if (!f.liga) abierta = null;
        t += d;
      });
    });
    return r;
  }

  var nucleo = {
    T: T, EN: EN, LETRAS: LETRAS, nota: nota, clave: clave, desdeD: desdeD, nombre: nombre,
    intervalo: intervalo, nombreIntervalo: nombreIntervalo, consonante: consonante, perfecta: perfecta, clasePerfecta: clasePerfecta,
    CF: CF, TIPOS: TIPOS, analizar: analizar, resolver: resolver, candidatos: candidatos,
    EJEMPLOS: EJEMPLOS, leerVoz: leerVoz, sonidos: sonidos, DUR: DUR
  };
  raiz.tmContrapunto = nucleo;
  if (typeof module === 'object' && module.exports) { module.exports = nucleo; return; }
  if (typeof document === 'undefined') return;

  /* ---------- Dibujo compartido (también lo usa el ejercicio) ---------- */
  var CSS = [
    '.tm-cp-ej{margin:24px 0;background:#fff;border:1px solid #e8e0cc;border-radius:10px;padding:14px 14px 12px}',
    '.tm-cp-ej figcaption{font-size:.95rem;color:#333;margin:10px 0 0}',
    '.tm-cp-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch}',
    '.tm-cp-lienzo{margin:0 auto}',
    '.tm-cp-pent{position:relative;display:flex;justify-content:center;min-height:90px;align-items:center}',
    '.tm-cp-pent svg{max-width:100%;height:auto}',
    '.tm-cp-desliza{display:none;font-size:.85rem;color:#555;margin:4px 0 0}',
    '.tm-cp-nums{position:relative;height:24px;margin:2px 0 0;font-size:.9rem;font-weight:700;color:#5c4a10}',
    '.tm-cp-nums span{position:absolute;top:2px;transform:translateX(-50%);white-space:nowrap}',
    '.tm-cp-nums span.tm-cp-mal{color:#b3261e}',
    '.tm-cp-cargando{color:#555;font-size:.95rem}',
    '.tm-cp-play{font:inherit;font-weight:800;padding:10px 16px;border:none;border-radius:6px;background:#1a1a1a;color:#fff;cursor:pointer;min-height:44px;margin-top:8px}',
    '.tm-cp-play:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}'
  ].join('');
  function estilos() {
    if (document.querySelector('style[data-tm-cp]')) return;
    var st = document.createElement('style'); st.setAttribute('data-tm-cp', ''); st.textContent = CSS; document.head.appendChild(st);
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  /* voces: [{ clave, compases: [[{k|silencio, d, liga, marca, color}]] }] -> sistema de tm-mei */
  function sistema(voces, op) {
    op = op || {};
    var pent = voces.map(function (v) {
      return {
        clave: v.clave,
        compases: v.compases.map(function (c, ci) {
          var previaLigada = false;
          return c.map(function (f, fi) {
            if (f.espacio) return { espacio: true, d: f.d };
            if (f.silencio) return { silencio: true, d: f.d };
            var prev = fi > 0 ? c[fi - 1] : (ci > 0 ? v.compases[ci - 1][v.compases[ci - 1].length - 1] : null);
            previaLigada = !!(prev && prev.liga && prev.k === f.k);
            var u = f.liga && previaLigada ? 'm' : f.liga ? 'i' : previaLigada ? 't' : undefined;
            var ev = { notas: [f.k], d: f.d };
            if (u) ev.union = u;
            if (f.barra) ev.barra = f.barra;
            if (f.color) ev.color = f.color; else if (f.marca) ev.color = '#8b6914';
            return ev;
          });
        })
      };
    });
    var s = { pentagramas: pent, barraFinal: op.sinBarraFinal ? undefined : 'end' };
    if (op.compas) { s.num = op.compas[0]; s.den = op.compas[1]; }
    return s;
  }
  /* cabezas de nota por pentagrama: [[{ x, y }]] en px relativos al contenedor `ref` */
  function cabezasPorPentagrama(svg, ref) {
    var r0 = ref.getBoundingClientRect(), res = [];
    Array.prototype.forEach.call(svg.querySelectorAll('.measure'), function (m) {
      Array.prototype.forEach.call(m.querySelectorAll('.staff'), function (st, si) {
        res[si] = res[si] || [];
        Array.prototype.forEach.call(st.querySelectorAll('.notehead use'), function (u) {
          var b = u.getBoundingClientRect(); res[si].push({ x: b.left - r0.left + b.width / 2, y: b.top - r0.top + b.height / 2 });
        });
      });
    });
    return res;
  }
  /* las líneas de cada pentagrama (en el primer compás): [[y×5]] relativas a `ref`; y los límites x de cada compás */
  function lineasPorPentagrama(svg, ref) {
    var r0 = ref.getBoundingClientRect(), res = [], comp = [];
    Array.prototype.forEach.call(svg.querySelectorAll('.measure'), function (m, mi) {
      Array.prototype.forEach.call(m.querySelectorAll('.staff'), function (st, si) {
        var ys = [], izq = 1e9, der = -1e9;
        Array.prototype.forEach.call(st.children, function (p) {
          if (p.tagName.toLowerCase() !== 'path') return;
          var b = p.getBoundingClientRect(); if (b.width < 4 * b.height) return;
          ys.push(Math.round((b.top + b.height / 2 - r0.top) * 100) / 100); izq = Math.min(izq, b.left - r0.left); der = Math.max(der, b.right - r0.left);
        });
        if (mi === 0) res[si] = ys.sort(function (a, b) { return a - b; }).slice(0, 5);
        if (si === 0) comp[mi] = { izq: izq, der: der };
      });
    });
    return { lineas: res, compases: comp };
  }
  /* audio de varias voces: [{ k, t, dur }] por voz */
  function tocarVoces(listas, negra) {
    if (!window.tmPiano) return Promise.resolve(0);
    negra = negra || 0.42;
    var ev = [];
    listas.forEach(function (l) { l.forEach(function (s) { ev.push({ midi: nota(s.k).m, when: s.t * negra, dur: s.dur * negra * 0.95 }); }); });
    return window.tmPiano.playEvents(ev);
  }
  nucleo.sistema = sistema; nucleo.cabezasPorPentagrama = cabezasPorPentagrama; nucleo.lineasPorPentagrama = lineasPorPentagrama;
  nucleo.tocarVoces = tocarVoces; nucleo.estilos = estilos; nucleo.esc = esc;

  /* ---------- Ejemplos estáticos ---------- */
  var cuenta = 0;
  function montarEjemplo(el) {
    var ej = EJEMPLOS[el.getAttribute('data-ej')]; if (!ej) return;
    var uid = 'tmcp' + (++cuenta), cap = el.querySelector('figcaption');
    var voces = ej.voces.map(function (v) { return { clave: v.clave, cf: v.cf, compases: leerVoz(v.v) }; });
    var mal = ej.mal || [];
    if (mal.length) voces.forEach(function (v) { mal.forEach(function (ci) { v.compases[ci].forEach(function (f) { if (!f.silencio) f.color = '#b3261e'; }); }); });
    var cfI = voces.map(function (v) { return !!v.cf; }).indexOf(true), otra = cfI === 0 ? 1 : 0;
    var son = voces.map(function (v) { return sonidos(v.compases); });
    if (ej.marcarDisonancias && cfI >= 0) {   // en dorado, cada figura del contrapunto que forma disonancia con el cantus firmus al sonar
      var t = 0;
      voces[otra].compases.forEach(function (c) {
        c.forEach(function (f) {
          if (!f.silencio) {
            var b = son[cfI].filter(function (x) { return x.t <= t && x.t + x.dur > t; })[0];
            if (b && !consonante(intervalo(otra === 0 ? b.k : f.k, otra === 0 ? f.k : b.k))) f.marca = true;
          }
          t += DUR[f.d];
        });
      });
    }
    var etiquetas = [];
    if (!ej.sinNumeros && cfI >= 0) {
      son[cfI].forEach(function (s) {
        var o = son[otra].filter(function (x) { return x.t <= s.t && x.t + x.dur > s.t; })[0];
        if (!o) { etiquetas.push(''); return; }
        var iv = intervalo(otra === 0 ? s.k : o.k, otra === 0 ? o.k : s.k);
        etiquetas.push(String(iv.cruce ? '×' : iv.num));
      });
    }
    var alt = T('Pentagrama: ', 'Staff: ') + voces.map(function (v) { return son[voces.indexOf(v)].map(function (s) { return nombre(s.k); }).join(', '); }).join(T(' — contra — ', ' — against — '));
    var caja = document.createElement('div');
    caja.innerHTML = '<div class="tm-cp-scroll"><div class="tm-cp-lienzo"><div class="tm-cp-pent"><span class="tm-cp-cargando">' + esc(T('Cargando el pentagrama…', 'Loading the staff…')) + '</span></div>' +
      (etiquetas.length ? '<div class="tm-cp-nums" aria-hidden="true"></div>' : '') + '</div></div>' +
      '<p class="tm-cp-desliza">' + esc(T('Desliza el pentagrama hacia los lados para verlo entero.', 'Swipe the staff sideways to see all of it.')) + '</p>' +
      '<button type="button" class="tm-cp-play">▶ ' + esc(T('Escuchar', 'Listen')) + '</button>';
    el.insertBefore(caja, cap || null);
    var pent = caja.querySelector('.tm-cp-pent'), nums = caja.querySelector('.tm-cp-nums'), b = caja.querySelector('.tm-cp-play');
    var scroll = caja.querySelector('.tm-cp-scroll'), aviso = caja.querySelector('.tm-cp-desliza');
    function colocar() {
      var svg = pent.querySelector('svg'); if (!svg) return;
      // los ejemplos largos no se encogen por debajo de un tamaño legible: en el móvil, el pentagrama se desliza
      var lienzo = caja.querySelector('.tm-cp-lienzo'), nat = +svg.getAttribute('width') || svg.getBoundingClientRect().width, cont = scroll.clientWidth;
      var minimo = voces[0].compases.length > 4 ? Math.min(640, voces[0].compases.length * 58) : 0;
      var ancho = Math.min(nat, Math.max(cont, minimo));
      if (ancho > cont + 1) { lienzo.style.width = ancho + 'px'; svg.style.width = ancho + 'px'; svg.style.maxWidth = 'none'; }
      else { lienzo.style.width = ''; svg.style.width = ''; svg.style.maxWidth = '100%'; }
      aviso.style.display = scroll.scrollWidth > scroll.clientWidth + 2 ? 'block' : 'none';
      if (!nums) return;
      var heads = cabezasPorPentagrama(svg, nums)[cfI] || [];
      nums.innerHTML = heads.map(function (h, i) {
        var malo = mal.indexOf(i) >= 0;
        return etiquetas[i] ? '<span' + (malo ? ' class="tm-cp-mal"' : '') + ' style="left:' + h.x.toFixed(1) + 'px">' + etiquetas[i] + '</span>' : '';
      }).join('');
    }
    function dibujar() {
      window.tmNotacion.dibujar(pent, sistema(voces, { compas: ej.compas, sinBarraFinal: ej.sinBarraFinal }), { escala: 0.9, separacion: 0.35, id: uid, alt: alt }).then(colocar).catch(function () {
        pent.innerHTML = '<span class="tm-cp-cargando">' + esc(T('No se ha podido dibujar el pentagrama.', 'The staff could not be drawn.')) + '</span>';
      });
    }
    var sonando = 0;
    function parar(solo) { if (!solo && window.tmPiano && window.tmPiano.stopAll) window.tmPiano.stopAll(); sonando++; b.removeAttribute('data-sonando'); b.textContent = '▶ ' + T('Escuchar', 'Listen'); }
    b.addEventListener('click', function () {
      if (!window.tmPiano) return;
      if (b.getAttribute('data-sonando')) { parar(); return; }
      if (window.tmPiano.stopAll) window.tmPiano.stopAll();
      var g = ++sonando; b.setAttribute('data-sonando', '1'); b.textContent = '■ ' + T('Parar', 'Stop');
      tocarVoces(son, ej.negra || (ej.compas ? 0.42 : 0.3)).then(function (t) { setTimeout(function () { if (g === sonando) parar(true); }, (t || 0) * 1000); });
    });
    window.addEventListener('resize', function () { if (pent.querySelector('svg')) colocar(); });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); dibujar(); } }, { rootMargin: '300px' });
      io.observe(el);
    } else dibujar();
  }

  function iniciar() { estilos(); Array.prototype.forEach.call(document.querySelectorAll('.tm-cp-ej[data-ej]'), montarEjemplo); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})(typeof self !== 'undefined' ? self : this);
