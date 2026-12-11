/* Contrapunto por especies a dos voces (1.ª a 4.ª) para el ejercicio de escribir y para «¿Dónde está el fallo?».
   Necesita contrapunto.js (window.tmContrapunto / require). Se expone en window.tmContrapunto.especies y en module.exports.

   El ritmo del contrapunto es fijo, como en Fux:
     1.ª  una redonda por compás.
     2.ª  dos blancas (el primer compás empieza con silencio de blanca); redonda final.
     3.ª  cuatro negras; redonda final.
     4.ª  síncopas: silencio de blanca y blanca ligada en el primer compás; en los demás, la blanca ligada que viene del compás
          anterior y otra blanca que se liga al siguiente; en el penúltimo, la segunda blanca ya no se liga; redonda final.
   El alumno solo escribe las notas «libres»; las ligadas repiten la anterior.

   Reglas (estilo estricto de Fux, Gradus ad Parnassum, 1725), además de las comunes con la primera especie
   (consonancias perfectas al empezar y al acabar, cadencia, quintas y octavas, directas, saltos, cruce):
     2.ª  parte fuerte consonante; en la débil, disonancia solo de paso (llega y se va por grado conjunto en la misma dirección).
     3.ª  primera negra consonante; las demás, consonantes o disonancias de paso, de bordadura o la cambiata.
     4.ª  la blanca de la parte débil (preparación) es consonante; la síncopa en la parte fuerte, si es disonante, resuelve
          bajando por grado conjunto a una consonancia: 7-6, 4-3 y 9-8 con el contrapunto arriba; 2-3, 4-5 y 9-10 con el
          contrapunto abajo. No se admiten el 2-1 (arriba) ni el 7-8 (abajo). Tampoco quintas u octavas de parte débil a parte
          débil, aunque las separe la síncopa (criterio conservador).
     En 2.ª, 3.ª y 4.ª, además, nada de quintas u octavas de parte fuerte a parte fuerte. */
(function (raiz) {
  'use strict';
  var C = raiz.tmContrapunto || (typeof require === 'function' ? require('./contrapunto.js') : null);
  if (!C) return;
  var T = C.T, nota = C.nota, intervalo = C.intervalo, nombreIntervalo = C.nombreIntervalo;
  var consonante = C.consonante, perfecta = C.perfecta, clasePerfecta = C.clasePerfecta;
  var nn = C.nombre;
  function aEn(s) { return (/^[aeiou]/i.test(s) ? 'an ' : 'a ') + s; }
  function mov(a, b) { return b > a ? 1 : b < a ? -1 : 0; }

  var TIPOS = {
    disonancia: T('Disonancia mal tratada', 'Badly handled dissonance'),
    retardo: T('Síncopa mal preparada o mal resuelta', 'Badly prepared or resolved syncopation'),
    inicio: C.TIPOS.inicio, final: C.TIPOS.final, cadencia: C.TIPOS.cadencia, unisono: C.TIPOS.unisono,
    quintas: C.TIPOS.quintas, octavas: C.TIPOS.octavas, directas: C.TIPOS.directas, cruce: C.TIPOS.cruce, salto: C.TIPOS.salto
  };
  var NOMBRE_ESPECIE = { 1: T('primera', 'first'), 2: T('segunda', 'second'), 3: T('tercera', 'third'), 4: T('cuarta', 'fourth') };

  /* ritmo(esp, n): lista de casillas { m (compás), t (en negras desde el principio), d, tipo: 'libre'|'silencio'|'ligada', liga } */
  function ritmo(esp, n, penRedonda) {
    var r = [];
    function add(m, off, d, tipo, liga) { r.push({ m: m, t: m * 4 + off, d: d, tipo: tipo, liga: !!liga }); }
    for (var m = 0; m < n; m++) {
      if (m === n - 1 || esp === 1 || (penRedonda && m === n - 2)) { add(m, 0, 'w', 'libre'); continue; }
      if (esp === 2) { if (m === 0) add(m, 0, 'h', 'silencio'); else add(m, 0, 'h', 'libre'); add(m, 2, 'h', 'libre'); }
      else if (esp === 3) { for (var q = 0; q < 4; q++) add(m, q, 'q', 'libre'); }
      else if (esp === 4) {
        if (m === 0) add(m, 0, 'h', 'silencio'); else add(m, 0, 'h', 'ligada');
        add(m, 2, 'h', 'libre', m < n - 2);
      }
    }
    // índice de la nota libre de cada casilla (las ligadas apuntan a la libre de la que vienen)
    var j = -1;
    r.forEach(function (c) { if (c.tipo === 'libre') c.j = ++j; else if (c.tipo === 'ligada') c.j = j; });
    return r;
  }
  function libres(esp, n, pr) { return ritmo(esp, n, pr).filter(function (c) { return c.tipo === 'libre'; }); }

  /* las voces para dibujar: compases del contrapunto [[{k|silencio|espacio, d, liga, color}]] */
  function compasesCP(esp, n, notas, colores, pr) {
    colores = colores || [];
    var comp = []; for (var m = 0; m < n; m++) comp.push([]);
    ritmo(esp, n, pr).forEach(function (c) {
      if (c.tipo === 'silencio') { comp[c.m].push({ silencio: true, d: c.d }); return; }
      var k = notas[c.j];
      if (!k) { comp[c.m].push({ espacio: true, d: c.d }); return; }
      var ev = { k: k, d: c.d, liga: c.liga && !!notas[c.j] };
      if (colores[c.j]) ev.color = colores[c.j];
      comp[c.m].push(ev);
    });
    return comp;
  }
  /* lo que suena: [{ k, t, dur, j }] (las ligadas se juntan con su nota) */
  function sonidosCP(esp, n, notas, pr) {
    var r = [], abierta = null;
    ritmo(esp, n, pr).forEach(function (c) {
      var dur = C.DUR[c.d];
      if (c.tipo === 'silencio' || !notas[c.j]) { abierta = null; return; }
      if (c.tipo === 'ligada' && abierta && abierta.j === c.j) { abierta.dur += dur; return; }
      abierta = { k: notas[c.j], t: c.t, dur: dur, j: c.j }; r.push(abierta);
    });
    return r;
  }

  /* analizarEspecie(esp, cf, notas, pos[, op]): notas = una clave por nota libre (null si falta). op.hasta: solo hasta esa nota libre.
     Devuelve { errores: [{ tipo, cols (compases), notas (índices libres), texto }], consejos, cabezas: [{ j, m, t, iv }], faltan } */
  function analizarEspecie(esp, cf, notas, pos, op) {
    op = op || {};
    var n = cf.length, rit = ritmo(esp, n, op.penRedonda), L = rit.filter(function (c) { return c.tipo === 'libre'; }).length;
    var hasta = op.hasta != null ? op.hasta : L - 1, completo = hasta === L - 1;
    var E = [], K = [];
    var err = function (tipo, cols, js, texto) { E.push({ tipo: tipo, cols: cols, notas: js, texto: texto }); };
    var con = function (tipo, cols, js, texto) { K.push({ tipo: tipo, cols: cols, notas: js, texto: texto }); };
    var arriba = pos === 'arriba';
    var par = function (cfk, cpk) { return arriba ? nn(cfk) + '–' + nn(cpk) : nn(cpk) + '–' + nn(cfk); };
    var ivDe = function (cfk, cpk) { return arriba ? intervalo(cfk, cpk) : intervalo(cpk, cfk); };
    var cmp = function (m) { return T('compás ' + (m + 1), 'measure ' + (m + 1)); };
    var faltan = 0;
    for (var x = 0; x <= hasta; x++) if (!notas[x]) faltan++;
    if (!completo) faltan += L - 1 - hasta;

    // cabezas del contrapunto (incluidas las ligadas), con su intervalo frente al cantus firmus
    var cab = [];
    rit.forEach(function (c) {
      if (c.tipo === 'silencio' || c.j > hasta || !notas[c.j]) return;
      cab.push({ j: c.j, m: c.m, t: c.t, d: c.d, ligada: c.tipo === 'ligada', liga: c.liga, k: notas[c.j], iv: ivDe(cf[c.m], notas[c.j]) });
    });
    // sonidos (las ligadas juntas), en orden
    var son = [];
    cab.forEach(function (h) { if (!h.ligada) son.push(h); });
    var sigSon = function (h) { var i = son.indexOf(h); return i >= 0 && i + 1 < son.length && son[i + 1].j === h.j + 1 ? son[i + 1] : null; };
    var antSon = function (h) { var i = son.indexOf(h); return i > 0 && son[i - 1].j === h.j - 1 ? son[i - 1] : null; };
    var pasos = function (a, b) { return nota(b.k).d - nota(a.k).d; };
    var ultimaJ = L - 1, penJ = L - 2;

    cab.forEach(function (h) {
      var iv = h.iv, fuerte = h.t % 4 === 0;
      if (iv.cruce) err('cruce', [h.m], [h.j], T('El contrapunto cruza al otro lado del cantus firmus (' + nn(h.k) + ' frente a ' + nn(cf[h.m]) + ', ' + cmp(h.m) + '). Cada voz se queda en su lado.',
        'The counterpoint crosses to the other side of the cantus firmus (' + nn(h.k) + ' against ' + nn(cf[h.m]) + ', ' + cmp(h.m) + '). Each voice stays on its own side.'));
      if (fuerte && iv.pasos === 0 && h.m > 0 && h.m < n - 1) err('unisono', [h.m], [h.j], T('Unísono en la parte fuerte del ' + cmp(h.m) + ': solo se usa al principio y al final.', 'Unison on the strong beat of ' + cmp(h.m) + ': it is only used at the beginning and the end.'));
      if (!iv.cruce && iv.pasos > 11) con('separacion', [h.m], [h.j], T('Las voces se separan más de una duodécima (' + par(cf[h.m], h.k) + ', ' + cmp(h.m) + '). Mejor que no pasen de la décima.', 'The voices are more than a twelfth apart (' + par(cf[h.m], h.k) + ', ' + cmp(h.m) + '). Better to stay within a tenth.'));
      if (consonante(iv) || h.ligada) return;
      var desc = nombreIntervalo(iv) + ' (' + par(cf[h.m], h.k) + ', ' + cmp(h.m) + ')';
      if (esp === 1 || h.j === ultimaJ) { err('disonancia', [h.m], [h.j], T('Disonancia: ' + desc + '. Aquí todos los intervalos tienen que ser consonancias.', 'Dissonance: ' + desc + '. Every interval here must be a consonance.')); return; }
      if (esp === 4) { err('retardo', [h.m], [h.j], T('Disonancia en la parte débil: ' + desc + '. En cuarta especie la blanca de la parte débil prepara la síncopa y tiene que ser consonante.', 'Dissonance on the weak beat: ' + desc + '. In fourth species the half note on the weak beat prepares the suspension and must be consonant.')); return; }
      if (fuerte) { err('disonancia', [h.m], [h.j], T('Disonancia en la parte fuerte: ' + desc + '. En ' + NOMBRE_ESPECIE[esp] + ' especie la primera nota de cada compás es consonante.', 'Dissonance on the strong beat: ' + desc + '. In ' + NOMBRE_ESPECIE[esp] + ' species the first note of each measure is consonant.')); return; }
      // parte débil: de paso, bordadura (3.ª) o cambiata (3.ª)
      var a = antSon(h), s = sigSon(h);
      if (!s && h.j + 1 > hasta) return;           // aún no se sabe cómo sigue
      var p1 = a ? pasos(a, h) : null, p2 = s ? pasos(h, s) : null;
      var dePaso = a && s && Math.abs(p1) === 1 && p2 === p1;
      var bordadura = esp === 3 && a && s && Math.abs(p1) === 1 && p2 === -p1;
      var cambiata = esp === 3 && a && s && h.t % 4 === 1 && p1 === -1 && p2 === -2;
      if (dePaso || bordadura || cambiata) return;
      err('disonancia', [h.m], [h.j], esp === 2
        ? T('Disonancia en la parte débil que no es de paso: ' + desc + '. En segunda especie la disonancia solo vale de paso: se llega y se sale por grado conjunto, en la misma dirección.', 'Dissonance on the weak beat that is not a passing tone: ' + desc + '. In second species a dissonance is only allowed as a passing tone: approached and left by step, in the same direction.')
        : T('Disonancia sin tratar: ' + desc + '. En tercera especie una negra disonante tiene que ser nota de paso, bordadura o cambiata.', 'Dissonance not handled correctly: ' + desc + '. In third species a dissonant quarter note must be a passing tone, a neighbor tone or a cambiata.'));
    });

    // cuarta especie: la síncopa
    if (esp === 4) {
      cab.forEach(function (h) {
        if (!h.ligada || consonante(h.iv)) return;
        var iv = h.iv, s = son.filter(function (x) { return x.j === h.j + 1; })[0];
        var desc = nombreIntervalo(iv) + ' (' + par(cf[h.m], h.k) + ', ' + cmp(h.m) + ')';
        var buena = arriba ? (iv.simple === 7 || iv.simple === 4 || (iv.simple === 2 && iv.pasos >= 7)) : (iv.simple === 2 || iv.simple === 4);
        if (!buena) {
          err('retardo', [h.m], [h.j], arriba
            ? T('Síncopa disonante que no puede resolver: ' + desc + '. Con el contrapunto arriba se usan 7-6, 4-3 y 9-8; la segunda resolvería en el unísono.', 'A dissonant suspension that cannot resolve: ' + desc + '. With the counterpoint above, use 7-6, 4-3 and 9-8; a second (2-1) would resolve to a unison.')
            : T('Síncopa disonante que no puede resolver: ' + desc + '. Con el contrapunto abajo se usan 2-3, 4-5 y 9-10; la séptima resolvería en la octava.', 'A dissonant suspension that cannot resolve: ' + desc + '. With the counterpoint below, use 2-3, 4-5 and 9-10; a seventh would resolve to an octave.'));
          return;
        }
        if (!s) { if (h.j + 1 > hasta) return; }
        var ok = s && pasos(h, s) === -1 && consonante(s.iv);
        if (!ok) err('retardo', [h.m], s ? [h.j, s.j] : [h.j], T('La síncopa disonante (' + desc + ') tiene que resolver bajando un grado a una consonancia en la parte débil.', 'The dissonant suspension (' + desc + ') must resolve down a step to a consonance on the weak beat.'));
      });
    }

    // quintas y octavas: entre momentos seguidos en que se mueven las dos voces; directas en la parte fuerte
    var momentos = [];
    for (var m = 0; m < n; m++) {
      [0, 1, 2, 3].forEach(function (q) {
        var t = m * 4 + q;
        var h = null;
        for (var i = cab.length - 1; i >= 0; i--) { if (cab[i].t <= t && cab[i].t + C.DUR[cab[i].d] > t) { h = cab[i]; break; } }
        if (!h) return;
        var ataque = q === 0 || h.t === t;
        if (!ataque) return;
        momentos.push({ t: t, m: m, h: h, cfk: cf[m], cpk: h.k, iv: h.iv });
      });
    }
    for (var i2 = 1; i2 < momentos.length; i2++) {
      var A = momentos[i2 - 1], B = momentos[i2];
      if (B.t - A.t > 4) continue;   // hay un hueco entre medias
      var mc = mov(nota(A.cfk).m, nota(B.cfk).m), mp = mov(nota(A.cpk).m, nota(B.cpk).m);
      var c1 = clasePerfecta(A.iv), c2 = clasePerfecta(B.iv);
      if (!c2 || A.iv.cruce || B.iv.cruce) continue;
      var js = [A.h.j, B.h.j].filter(function (v, k, ar) { return ar.indexOf(v) === k; });
      var lugar = A.m === B.m ? cmp(B.m) : T('compases ' + (A.m + 1) + '–' + (B.m + 1), 'measures ' + (A.m + 1) + '–' + (B.m + 1));
      if (c1 === c2 && mc !== 0 && mp !== 0) {
        var nomb = c2 === 5 ? T('Quintas', 'Fifths') : T('Octavas', 'Octaves');
        err(c2 === 5 ? 'quintas' : 'octavas', [A.m, B.m].filter(function (v, k, ar) { return ar.indexOf(v) === k; }), js, mc === mp
          ? T(nomb + ' paralelas (' + par(A.cfk, A.cpk) + ', ' + par(B.cfk, B.cpk) + ', ' + lugar + ').', 'Parallel ' + nomb.toLowerCase() + ' (' + par(A.cfk, A.cpk) + ', ' + par(B.cfk, B.cpk) + ', ' + lugar + ').')
          : T(nomb + ' consecutivas por movimiento contrario (' + par(A.cfk, A.cpk) + ', ' + par(B.cfk, B.cpk) + ', ' + lugar + '): en el estilo estricto también se evitan.', 'Consecutive ' + nomb.toLowerCase() + ' in contrary motion (' + par(A.cfk, A.cpk) + ', ' + par(B.cfk, B.cpk) + ', ' + lugar + '): the strict style avoids them too.'));
      } else if (c1 !== c2 && mc !== 0 && mc === mp && B.t % 4 === 0) {
        err('directas', [B.m], js, T((c2 === 5 ? 'Quinta' : 'Octava') + ' directa (u oculta) en el ' + cmp(B.m) + ': se llega a una consonancia perfecta con las dos voces en la misma dirección.', 'Direct (hidden) ' + (c2 === 5 ? 'fifth' : 'octave') + ' in ' + cmp(B.m) + ': a perfect consonance is reached with both voices moving in the same direction.'));
      }
    }
    // 2.ª: de parte fuerte a parte fuerte; 4.ª: de parte débil a parte débil
    function seguidas(lista, txtEs, txtEn) {
      for (var i = 1; i < lista.length; i++) {
        var a = lista[i - 1], b = lista[i];
        if (b.m - a.m !== 1) continue;
        var c1 = clasePerfecta(a.iv), c2 = clasePerfecta(b.iv);
        if (!c2 || c1 !== c2 || a.cpk === b.cpk || a.iv.cruce || b.iv.cruce) continue;
        if (esp === 4 && c2 === 8 && b.m === n - 1) continue;
        var nomb = c2 === 5 ? T('Quintas', 'Fifths') : T('Octavas', 'Octaves');
        err(c2 === 5 ? 'quintas' : 'octavas', [a.m, b.m], [a.h.j, b.h.j], T(nomb + ' ' + txtEs + ' (' + par(a.cfk, a.cpk) + ', ' + par(b.cfk, b.cpk) + ', compases ' + (a.m + 1) + '–' + (b.m + 1) + '): la nota de en medio no las disimula.',
          nomb + ' ' + txtEn + ' (' + par(a.cfk, a.cpk) + ', ' + par(b.cfk, b.cpk) + ', measures ' + (a.m + 1) + '–' + (b.m + 1) + '): the note in between does not hide them.'));
      }
    }
    if (esp > 1) seguidas(momentos.filter(function (x) { return x.t % 4 === 0; }), 'de parte fuerte a parte fuerte', 'from strong beat to strong beat');
    if (esp === 4) seguidas(momentos.filter(function (x) { return x.t % 4 === 2; }), 'de parte débil a parte débil', 'from weak beat to weak beat');

    // la melodía
    for (var s1 = 1; s1 < son.length; s1++) {
      var u = son[s1 - 1], v = son[s1];
      if (v.j !== u.j + 1) continue;
      var mel = intervalo(u.k, v.k), dir = mov(nota(u.k).m, nota(v.k).m), ml = nn(u.k) + '–' + nn(v.k);
      var dnde = u.m === v.m ? cmp(v.m) : T('compases ' + (u.m + 1) + '–' + (v.m + 1), 'measures ' + (u.m + 1) + '–' + (v.m + 1));
      if (mel.pasos === 0 && mel.semitonos === 0) con('repetida', [v.m], [u.j, v.j], T('Nota repetida (' + nn(v.k) + ', ' + dnde + '): la melodía se para.', 'Repeated note (' + nn(v.k) + ', ' + dnde + '): the melody stops.'));
      else if (/^(A|d|AA|dd)$/.test(mel.q)) err('salto', [v.m], [u.j, v.j], T('Intervalo melódico ' + (mel.q[0] === 'A' ? 'aumentado' : 'disminuido') + ': ' + nombreIntervalo(mel) + ' (' + ml + ', ' + dnde + ').', 'Melodic ' + (mel.q[0] === 'A' ? 'augmented' : 'diminished') + ' interval: ' + nombreIntervalo(mel) + ' (' + ml + ', ' + dnde + ').'));
      else if (mel.simple === 7 || mel.pasos > 7) err('salto', [v.m], [u.j, v.j], T('Salto de ' + nombreIntervalo(mel) + ' (' + ml + ', ' + dnde + '): no se salta una séptima ni más de una octava.', 'Leap of ' + aEn(nombreIntervalo(mel)) + ' (' + ml + ', ' + dnde + '): no leaps of a seventh or more than an octave.'));
      else if (mel.simple === 6 && (mel.q === 'M' || dir < 0)) con('sexta', [v.m], [u.j, v.j], T('Salto de ' + nombreIntervalo(mel) + (dir < 0 ? ' descendente' : '') + ' (' + ml + ', ' + dnde + '): Fux solo admite la sexta menor ascendente.', 'Leap of ' + aEn(nombreIntervalo(mel)) + (dir < 0 ? ' downward' : '') + ' (' + ml + ', ' + dnde + '): Fux only allows the ascending minor sixth.'));
      if (mel.pasos >= 3 && s1 + 1 < son.length && son[s1 + 1].j === v.j + 1) {
        var d2 = mov(nota(v.k).m, nota(son[s1 + 1].k).m);
        if (d2 === dir || d2 === 0) con('salto-sin-compensar', [v.m], [u.j, v.j, son[s1 + 1].j], T('Tras el salto ' + ml + ' (' + dnde + ') la melodía no cambia de dirección. Después de un salto grande, mejor volver por grado conjunto.', 'After the leap ' + ml + ' (' + dnde + ') the melody does not change direction. After a large leap, better to come back by step.'));
      }
      if (mel.pasos >= 2 && s1 >= 2 && son[s1 - 2].j === u.j - 1) {
        var w = son[s1 - 2], mp2 = intervalo(w.k, u.k);
        if (mp2.pasos >= 2 && mov(nota(w.k).m, nota(u.k).m) === dir) con('dos-saltos', [v.m], [w.j, u.j, v.j], T('Dos saltos seguidos en la misma dirección (' + nn(w.k) + '–' + nn(u.k) + '–' + nn(v.k) + '). Mejor alternar saltos y grados conjuntos.', 'Two leaps in a row in the same direction (' + nn(w.k) + '–' + nn(u.k) + '–' + nn(v.k) + '). Better to alternate leaps and steps.'));
      }
    }
    if (son.length > 1) {
      var lo = son.reduce(function (p, q) { return nota(q.k).d < nota(p.k).d ? q : p; }), hi = son.reduce(function (p, q) { return nota(q.k).d > nota(p.k).d ? q : p; });
      if (nota(hi.k).d - nota(lo.k).d > 9) con('ambito', [], [], T('El contrapunto abarca más de una décima (de ' + nn(lo.k) + ' a ' + nn(hi.k) + '). Una voz cantable se mueve en una octava o una décima.', 'The counterpoint spans more than a tenth (from ' + nn(lo.k) + ' to ' + nn(hi.k) + '). A singable line stays within an octave or a tenth.'));
    }
    son.forEach(function (h) {
      var q = nota(h.k);
      if (q.a !== 0 && !(h.j === penJ && q.a === 1) && !(q.l === 6 && q.a === -1)) con('alteracion', [h.m], [h.j], T(nn(h.k) + ' en el ' + cmp(h.m) + ': en el estilo estricto solo se altera la sensible de la cadencia (y el Si bemol para evitar el tritono).', nn(h.k) + ' in ' + cmp(h.m) + ': the strict style only alters the leading tone of the cadence (and B♭ to avoid the tritone).'));
    });

    // comienzo, final y cadencia
    var primera = son[0] && son[0].j === 0 ? son[0] : null;
    if (primera && consonante(primera.iv) && !primera.iv.cruce) {
      var okIni = arriba ? perfecta(primera.iv) : clasePerfecta(primera.iv) === 8;
      if (!okIni) err('inicio', [primera.m], [0], arriba
        ? T('La primera nota debe formar una consonancia perfecta con el cantus firmus: unísono, quinta u octava. Aquí hay una ' + nombreIntervalo(primera.iv) + '.', 'The first note must form a perfect consonance with the cantus firmus: unison, fifth or octave. Here it is ' + aEn(nombreIntervalo(primera.iv)) + '.')
        : T('Con el contrapunto debajo, la primera nota debe formar unísono u octava con el cantus firmus.', 'With the counterpoint below, the first note must form a unison or an octave with the cantus firmus.'));
    }
    var fin = cab.filter(function (h) { return h.j === ultimaJ; })[0];
    if (fin && clasePerfecta(fin.iv) !== 8) err('final', [n - 1], [ultimaJ], T('La última nota debe formar unísono u octava con el cantus firmus.', 'The last note must form a unison or an octave with the cantus firmus.'));
    var pen = son.filter(function (h) { return h.j === penJ; })[0];
    if (pen && !pen.iv.cruce) {
      var pv = pen.iv, okIv = (pv.simple === 6 && pv.q === 'M') || (pv.simple === 3 && pv.q === 'm'), okMov = true;
      if (fin) {
        var g1 = nota(cf[n - 2]), g2 = nota(cf[n - 1]), a1 = nota(pen.k), a2 = nota(fin.k);
        okMov = Math.abs(g2.d - g1.d) === 1 && Math.abs(a2.d - a1.d) === 1 && mov(g1.m, g2.m) === -mov(a1.m, a2.m);
      }
      if (!okIv || !okMov) {
        var pista = '';
        if (pv.simple === 6 && pv.q === 'm') pista = T(' Esa sexta es menor: hay que subir la sensible.', ' That sixth is minor: raise the leading tone.');
        if (pv.simple === 3 && pv.q === 'M') pista = T(' Esa tercera es mayor: hay que subir la sensible.', ' That third is major: raise the leading tone.');
        err('cadencia', [n - 2, n - 1], [penJ, ultimaJ], T('Cadencia: la última nota antes de la final debe formar una sexta mayor (contrapunto arriba) o una tercera menor (abajo) y llegar a la final por grado conjunto, en movimiento contrario al cantus firmus. Aquí hay una ' + nombreIntervalo(pv) + '.' + pista,
          'Cadence: the last note before the final must form a major sixth (counterpoint above) or a minor third (below) and reach the final by step, in contrary motion to the cantus firmus. Here it is ' + aEn(nombreIntervalo(pv)) + '.' + pista));
      }
    }
    return { errores: E, consejos: K, cabezas: cab, faltan: faltan };
  }

  /* ---------- Buscador de soluciones (para generar el banco con tools/verificar-contrapunto.js) ---------- */
  function candidatosEsp(esp, cf, pos, j, rit) {
    var n = cf.length, ds = cf.map(function (k) { return nota(k).d; });
    var lo = pos === 'arriba' ? Math.min.apply(null, ds) + 2 : Math.min.apply(null, ds) - 10;
    var hi = pos === 'arriba' ? Math.max.apply(null, ds) + 10 : Math.max.apply(null, ds) - 2;
    var fin = nota(cf[n - 1]), r = [], L = rit.filter(function (c) { return c.tipo === 'libre'; }).length;
    for (var d = lo; d <= hi; d++) {
      var l = ((d % 7) + 7) % 7;
      r.push(C.desdeD(d, 0));
      if (j === L - 2 && l === (fin.l + 6) % 7 && ([0, 2, 4, 5, 7, 9, 11][fin.l] - [0, 2, 4, 5, 7, 9, 11][l] + 12) % 12 === 2) r.push(C.desdeD(d, 1));
    }
    return r;
  }
  /* resolverEsp(esp, cf, pos, { semilla, presupuesto, maxConsejos, minRetardos }) -> una solución (lista de notas libres) o null */
  function retardosDisonantes(r) { return r.cabezas.filter(function (h) { return h.ligada && !consonante(h.iv); }).length; }
  function resolverEsp(esp, cf, pos, op) {
    op = op || {};
    var rnd = (function (s) { s = s >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })(op.semilla || 1);
    var rit = ritmo(esp, cf.length, op.penRedonda), lib = rit.filter(function (c) { return c.tipo === 'libre'; }), L = lib.length, n = cf.length;
    var notas = new Array(L).fill(null), presupuesto = op.presupuesto || 60000, sol = null, maxC = op.maxConsejos || 0;
    var ivCon = function (cfk, k) { return pos === 'arriba' ? intervalo(cfk, k) : intervalo(k, cfk); };
    function dfs(j) {
      if (sol || --presupuesto < 0) return;
      if (op.traza && j > (op.traza.j || 0)) { op.traza.j = j; op.traza.notas = notas.slice(0, j); }
      if (j === L) {
        var r = analizarEspecie(esp, cf, notas, pos, { penRedonda: op.penRedonda });
        if (!r.errores.length && r.consejos.length <= maxC && (!op.minRetardos || retardosDisonantes(r) >= op.minRetardos)) sol = notas.slice();
        return;
      }
      var cs = candidatosEsp(esp, cf, pos, j, rit).map(function (k) {
        var w = rnd() * 1.5;
        if (j > 0) {
          var s = Math.abs(nota(k).d - nota(notas[j - 1]).d);
          w += s === 1 ? 0 : s === 2 ? 1 : s <= 4 ? 3 : 8;
          if (s === 0) w += 8;
          if (j > 1 && k === notas[j - 2]) w += 1.2;          // el vaivén entre dos notas
        }
        var iv = ivCon(cf[lib[j].m], k);
        if (iv.simple === 3 || iv.simple === 6) w -= 0.5;
        if (iv.pasos > 9) w += 2;
        if (esp === 4 && lib[j].m + 1 < n - 1) {             // la síncopa disonante en el compás siguiente, si puede resolver
          var v2 = ivCon(cf[lib[j].m + 1], k);
          if (!consonante(v2) && !v2.cruce) w -= 2;
        }
        return { k: k, w: w };
      }).sort(function (a, b) { return a.w - b.w; });
      for (var i = 0; i < cs.length; i++) {
        notas[j] = cs[i].k;
        var r = analizarEspecie(esp, cf, notas, pos, { hasta: j, penRedonda: op.penRedonda });
        if (!r.errores.length && r.consejos.length <= maxC) dfs(j + 1);
        notas[j] = null;
        if (sol || presupuesto < 0) return;
      }
    }
    dfs(0);
    return sol;
  }

  /* Casos especiales con los cantus firmi de Fux:
     - 2.ª especie, La eolio con el contrapunto arriba: con dos blancas no hay cadencia posible (sobre el Si solo vale la octava,
       que da octavas de parte fuerte a parte fuerte con la final); como permite Fux, el penúltimo compás es una redonda.
     - 4.ª especie, Sol mixolidio con el contrapunto abajo: con todas las síncopas ligadas no tiene solución (el 4-5 inicial lleva
       a quintas de parte débil a parte débil); Fux rompería la síncopa, y el ejercicio no lo ofrece. */
  var PEN_REDONDA = { '2:eolio:arriba': true };
  var SIN_SOLUCION = { '4:mixolidio:abajo': true };
  function opciones(esp, cfId, pos) { return { penRedonda: !!PEN_REDONDA[esp + ':' + cfId + ':' + pos], sinSolucion: !!SIN_SOLUCION[esp + ':' + cfId + ':' + pos] }; }

  var api = { opciones: opciones, TIPOS: TIPOS, ritmo: ritmo, libres: libres, compasesCP: compasesCP, sonidosCP: sonidosCP, analizarEspecie: analizarEspecie, resolverEsp: resolverEsp, NOMBRE_ESPECIE: NOMBRE_ESPECIE };
  C.especies = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : this);
