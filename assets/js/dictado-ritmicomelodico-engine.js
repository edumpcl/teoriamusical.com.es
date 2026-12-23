/* Motor — «Dictado ritmicomelódico»: altura y ritmo a la vez. Cinco niveles.
   Decidido por Eduardo (23-12-2026): el pulso suena SOLO en el compás previo; escuchas como en su clase: 2 veces entero, 4 cada sección
   (de 2 compases) y 2 entero; algunos compases ya escritos. La primera nota de cada compás suena más fuerte.
   - Se elige la figura y se toca el pentagrama a la altura de la nota (con lupa); el compás no deja pasarse de tiempos.
   - Tocar una nota ya puesta la elige: se sube o se baja arrastrando, se le cambia la figura o se borra.
   - Al corregir, ritmo y altura por separado; todos los ▶ se pausan y siguen; el cursor va en lo escrito y en lo correcto a la vez.
   Depende de tm-piano-audio.js y de tm-mei.js + tm-notacion.js. */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en', T = function (es, en) { return EN ? en : es; };
  var LA4 = 69, PAUSA = 1.9, CLAVE_LS = 'tm_dictado_ritmicomelodico_v1', ENT1 = 2, SECC = 4, ENT2 = 2;
  var ROJO = '#c62828', VERDE = '#2e7d32', DORADO = '#8b6914', AZUL = '#1a5fb4', NEGRO = '#1a1a1a';
  var LET = ['c', 'd', 'e', 'f', 'g', 'a', 'b'], NAT = [0, 2, 4, 5, 7, 9, 11];
  var NOM = EN ? ['C', 'D', 'E', 'F', 'G', 'A', 'B'] : ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  var ALTA = -2, BAJA = 6.5;   // registro que se puede tocar: do6 … sol3

  /* ---------- Notas { d: octava*7 + letra, a: alteración } y eventos { f: figura, n: nota (los silencios no llevan) } ---------- */
  var letra = function (d) { return ((d % 7) + 7) % 7; }, oct = function (d) { return Math.floor(d / 7); };
  function midi(x) { return 12 * (oct(x.d) + 1) + NAT[letra(x.d)] + x.a; }
  function clave(x) { return LET[letra(x.d)] + (x.a > 0 ? '#' : x.a < 0 ? 'b' : '') + '/' + oct(x.d); }
  function nombre(x) { return NOM[letra(x.d)] + (x.a > 0 ? '♯' : x.a < 0 ? '♭' : ''); }
  function altArm(arm, l) { return arm > 0 && [3, 0, 4, 1, 5, 2, 6].slice(0, arm).indexOf(l) > -1 ? 1 : arm < 0 && [6, 2, 5, 1, 4, 0, 3].slice(0, -arm).indexOf(l) > -1 ? -1 : 0; }
  /* u: duración en doceavos de negra (así caben semicorcheas, 3, y corcheas de tresillo, 4); p: puntillo; s: silencio; t: de tresillo */
  var FIG = {
    r: { u: 48, d: 'w', n: T('redonda', 'whole note') },
    bp: { u: 36, d: 'h', p: 1, n: T('blanca con puntillo', 'dotted half note') }, b: { u: 24, d: 'h', n: T('blanca', 'half note') }, np: { u: 18, d: 'q', p: 1, n: T('negra con puntillo', 'dotted quarter note') },
    n: { u: 12, d: 'q', n: T('negra', 'quarter note') }, cp: { u: 9, d: '8', p: 1, n: T('corchea con puntillo', 'dotted eighth note') }, c: { u: 6, d: '8', n: T('corchea', 'eighth note') },
    s: { u: 3, d: '16', n: T('semicorchea', 'sixteenth note') }, tc: { u: 4, d: '8', t: 1, n: T('corchea de tresillo', 'triplet eighth note') },
    sb: { u: 24, d: 'h', s: 1, n: T('silencio de blanca', 'half rest') }, snp: { u: 18, d: 'q', p: 1, s: 1, n: T('silencio de negra con puntillo', 'dotted quarter rest') }, sn: { u: 12, d: 'q', s: 1, n: T('silencio de negra', 'quarter rest') },
    sc: { u: 6, d: '8', s: 1, n: T('silencio de corchea', 'eighth rest') }, stc: { u: 4, d: '8', t: 1, s: 1, n: T('silencio de corchea de tresillo', 'triplet eighth rest') }
  };
  /* Compases por su número de arriba: u, lo que cabe; pulso, lo que dura cada parte */
  var MET = { 2: { den: 4, u: 24, pulso: 12 }, 3: { den: 4, u: 36, pulso: 12 }, 4: { den: 4, u: 48, pulso: 12 }, 6: { den: 8, u: 36, pulso: 18 } };
  var ocupa = function (c) { return c.reduce(function (s, e) { return s + FIG[e.f].u; }, 0); };
  /* cuántas figuras de tresillo hay sueltas al final (0: ninguno a medias) */
  var tresSueltas = function (c) { for (var i = c.length, n = 0; i-- && FIG[c[i].f].t;) n++; return n % 3; };
  var TON = {
    do: { d: 28, arm: 0, n: T('Do mayor', 'C major') }, sol: { d: 32, arm: 1, n: T('Sol mayor', 'G major') }, fa: { d: 31, arm: -1, n: T('Fa mayor', 'F major') },
    re: { d: 29, arm: 2, n: T('Re mayor', 'D major') }, sib: { d: 34, arm: -2, n: T('Si♭ mayor', 'B♭ major') }, la: { d: 33, arm: 3, n: T('La mayor', 'A major') }, mib: { d: 30, arm: -3, n: T('Mi♭ mayor', 'E♭ major') },
    lam: { d: 33, arm: 0, men: 1, n: T('La menor', 'A minor') }, mim: { d: 30, arm: 1, men: 1, n: T('Mi menor', 'E minor') }, rem: { d: 29, arm: -1, men: 1, n: T('Re menor', 'D minor') },
    sim: { d: 34, arm: 2, men: 1, n: T('Si menor', 'B minor') }, solm: { d: 32, arm: -2, men: 1, n: T('Sol menor', 'G minor') }, fasm: { d: 31, arm: 3, men: 1, n: T('Fa♯ menor', 'F♯ minor') }, dom: { d: 28, arm: -3, men: 1, n: T('Do menor', 'C minor') }
  };
  /* Por compás (2, 3, 4 = 6/8 es 6): figs, las de la paleta; ritmos; fin: último compás (y el cuarto, si son ocho); nec: figuras o giros que tienen que salir.
     nc: compases; dados: los ya escritos; sil: silencios (mínimo de compases con alguno por escribir, máximo en total); bpm: por pulso */
  var NIVELES = [
    { t: T('Negras, blancas y silencio de negra', 'Quarter notes, half notes and quarter rests'), s: T('4 compases de 2/4, 2 ya escritos · Do mayor, grados conjuntos', '4 measures of 2/4, 2 already written · C major, stepwise'),
      nc: 4, tons: ['do'], tiempos: [2], figs: { 2: ['n', 'b', 'sn'] }, nec: { 2: [['n', 'b']] }, salto: 1, sil: [0, 1], dados: [0, 2], test: 5, bpm: 60, lo: 28, hi: 37, ritmos: { 2: ['n n', 'n n', 'n n', 'b', 'b', 'n sn', 'n sn'] }, fin: { 2: ['b', 'b', 'n sn'] } },
    { t: T('Con corcheas y más silencios', 'With eighth notes and more rests'), s: T('4 compases de 2/4 o 3/4, 1 ya escrito · Do, Sol y Fa mayor, con terceras', '4 measures of 2/4 or 3/4, 1 already written · C, G and F major, with 3rds'),
      nc: 4, tons: ['do', 'sol', 'fa'], tiempos: [2, 3], figs: { 2: ['c', 'n', 'b', 'sn'], 3: ['c', 'n', 'b', 'bp', 'sn'] }, nec: { 2: ['c', 'n'], 3: ['c', 'n'] }, salto: 2, sil: [1, 2], dados: [0], test: 5, bpm: 60, lo: 27, hi: 38,
      ritmos: { 2: ['n n', 'c c n', 'n c c', 'c c c c', 'b', 'n sn', 'sn n', 'c c sn', 'sn c c'], 3: ['n n n', 'c c n n', 'n c c n', 'n n c c', 'b n', 'n n sn', 'b c c', 'sn n n', 'n sn n', 'c c n sn', 'n sn c c'] }, fin: { 2: ['b', 'n sn'], 3: ['b sn', 'bp'] } },
    { t: T('Negra con puntillo y silencio de corchea', 'Dotted quarter notes and eighth rests'), s: T('8 compases de 2/4, 3/4 o 4/4, 2 ya escritos · Mayores y menores hasta 1 alteración, saltos de hasta cuarta', '8 measures of 2/4, 3/4 or 4/4, 2 already written · Major and minor keys up to 1 sharp or flat, leaps up to a 4th'),
      nc: 8, tons: ['do', 'lam', 'sol', 'rem', 'fa', 'mim'], tiempos: [2, 3, 4], salto: 3, rep: 0.25, sil: [2, 5], dados: [0, 4], test: 3, bpm: 60, lo: 26, hi: 39,
      figs: { 2: ['c', 'n', 'np', 'b', 'sc', 'sn'], 3: ['c', 'n', 'np', 'b', 'bp', 'sc', 'sn'], 4: ['c', 'n', 'np', 'b', 'bp', 'r', 'sc', 'sn', 'sb'] }, nec: { 2: ['np', 'sc'], 3: ['np', 'sc'], 4: ['np', 'sc'] },
      ritmos: { 2: ['n n', 'c c n', 'n c c', 'c c c c', 'np c', 'np c', 'np c', 'b', 'sc c n', 'n sc c', 'n sn', 'c c sc c', 'sc c c c'],
        3: ['n n n', 'b n', 'np c n', 'np c n', 'n np c', 'c c n n', 'n c c n', 'n n c c', 'sc c n n', 'n sc c n', 'n sn n', 'b c c', 'np c sn', 'bp'],
        4: ['n n n n', 'b n n', 'n n b', 'np c n n', 'np c b', 'b np c', 'c c n c c n', 'n c c b', 'sb n n', 'n n sb', 'sc c n b', 'b sc c n', 'np c n sn', 'bp n', 'n n n c c'] },
      fin: { 2: ['b', 'n sn'], 3: ['b sn', 'bp'], 4: ['b sb', 'r', 'bp sn'] } },
    { t: T('Semicorcheas y 6/8', 'Sixteenth notes and 6/8'), s: T('8 compases de 2/4, 6/8 o 3/4, 1 ya escrito · Mayores y menores hasta 2 alteraciones, saltos de hasta quinta', '8 measures of 2/4, 6/8 or 3/4, 1 already written · Major and minor keys up to 2 sharps or flats, leaps up to a 5th'),
      nc: 8, tons: ['re', 'mim', 'sib', 'solm', 'sol', 'sim', 'fa', 'rem'], tiempos: [2, 6, 3], salto: 4, rep: 0.25, sil: [2, 5], dados: [0], test: 3, bpm: 50, lo: 26, hi: 39,
      figs: { 2: ['s', 'c', 'cp', 'n', 'np', 'b', 'sc', 'sn'], 3: ['s', 'c', 'cp', 'n', 'np', 'b', 'bp', 'sc', 'sn'], 6: ['c', 'n', 'np', 'bp', 'sc', 'snp'] }, nec: { 2: ['s', 'cp'], 3: ['s', 'cp'], 6: ['np', 'n c', 'c c c'] },
      ritmos: { 2: ['s s s s n', 'n s s s s', 'c s s n', 's s c n', 'n c s s', 'n s s c', 'c c s s c', 'cp s n', 'cp s n', 'n cp s', 'c c n', 'n n', 'n sn', 'sc c n', 'n sc c', 's s s s c c', 'np c'],
        3: ['n n s s s s', 's s s s n n', 'c s s n n', 'cp s n n', 'n cp s n', 'n c s s n', 's s c n n', 'b n', 'n n n', 'c c n sn', 'n sc c n', 'sc c n n', 'b cp s', 'np c n', 'bp'],
        6: ['np np', 'c c c np', 'c c c np', 'np c c c', 'n c np', 'np n c', 'n c n c', 'c c c c c c', 'n c c c c', 'c c c n c', 'np snp', 'np sc c c', 'sc c c np', 'c c c snp', 'n sc np'] },
      fin: { 2: ['b', 'n sn'], 3: ['b sn', 'bp'], 6: ['np snp', 'bp'] } },
    { t: T('Síncopas, contratiempos y tresillos', 'Syncopation, off-beats and triplets'), s: T('8 compases de 2/4, 3/4 o 4/4, sin nada escrito · Mayores y menores hasta 3 alteraciones, saltos de hasta quinta', '8 measures of 2/4, 3/4 or 4/4, nothing written · Major and minor keys up to 3 sharps or flats, leaps up to a 5th'),
      nc: 8, tons: ['la', 'dom', 'mib', 'fasm', 're', 'solm', 'sib', 'sim'], tiempos: [2, 3, 4], salto: 4, rep: 0.25, sil: [2, 5], dados: [], test: 3, bpm: 50, lo: 26, hi: 39,
      figs: { 2: ['s', 'c', 'n', 'b', 'tc', 'stc', 'sc', 'sn'], 3: ['c', 'n', 'b', 'bp', 'tc', 'stc', 'sc', 'sn'], 4: ['c', 'n', 'b', 'bp', 'r', 'tc', 'stc', 'sc', 'sn', 'sb'] }, nec: { 2: ['tc tc', ['c n c', 's c s']], 3: ['tc tc', 'c n c'], 4: ['tc tc', ['c n c', 'n b n']] },
      ritmos: { 2: ['c n c', 'c n c', 'n tc tc tc', 'tc tc tc n', 'sc c sc c', 'sc c sc c', 'sc c sc c', 'sc c n', 's c s n', 'n s c s', 'stc tc tc n', 'n stc tc tc', 'c c tc tc tc', 'n n', 'c c n', 'b', 'n sn'],
        3: ['c n c n', 'c n c n', 'n c n c', 'tc tc tc n n', 'n tc tc tc n', 'n n tc tc tc', 'sc c sc c n', 'n sc c sc c', 'sc c sc c n', 'stc tc tc n n', 'b n', 'n n n', 'n n sn', 'c c n n'],
        4: ['c n c n n', 'n n c n c', 'c n c b', 'tc tc tc n b', 'n n tc tc tc n', 'sc c sc c b', 'n n sc c sc c', 'sc c sc c b', 'c n c c n c', 'b tc tc tc n', 'stc tc tc n b', 'n b n', 'n n n n', 'b n sn', 'n n sb', 'c c n b'] },
      fin: { 2: ['b', 'n sn'], 3: ['b sn', 'bp'], 4: ['b sb', 'r', 'bp sn'] } }
  ];
  var PORSEC = 2;   // compases por sección
  var rnd = function (n) { return Math.floor(Math.random() * n); }, elige = function (a) { return a[rnd(a.length)]; }, g7 = function (x) { return ((x % 7) + 7) % 7; };
  var AC = { I: [0, 2, 4], IV: [3, 5, 0], V: [4, 6, 1] }, PROG = [['I', 'IV', 'V', 'I'], ['I', 'V', 'V', 'I'], ['I', 'I', 'V', 'I'], ['I', 'V', 'I', 'I'], ['I', 'IV', 'I', 'I'], ['I', 'I', 'IV', 'I'], ['V', 'I', 'V', 'I'], ['I', 'V', 'IV', 'I'], ['V', 'IV', 'V', 'I']];
  /* ocho compases: una frase hasta la dominante y otra hasta la tónica */
  var ANTE = [['I', 'IV', 'I', 'V'], ['I', 'V', 'I', 'V'], ['I', 'I', 'IV', 'V'], ['I', 'IV', 'V', 'V']], CONS = [['I', 'IV', 'V', 'I'], ['I', 'I', 'V', 'I'], ['I', 'V', 'V', 'I'], ['IV', 'I', 'V', 'I']];
  var figsDe = function (c) { return c.map(function (e) { return e.f; }).join(' '); };

  /* Una melodía: nota del acorde al empezar cada compás, sin tritonos, los saltos de más de tercera entre notas del acorde y compensados después,
     la sensible sube a la tónica (en menor, con su alteración y sin segunda aumentada), y termina en la tónica. */
  function intentar(nv, kt, tp) {
    var NC = nv.nc, t = TON[kt], pr = NC === 8 ? elige(ANTE).concat(elige(CONS)) : elige(PROG), cs = [], ant = null, ant2 = null, ant3 = null, i, saltos = 0;
    for (i = 0; i < NC; i++) cs.push(elige(((i + 1) % 4 ? nv.ritmos : nv.fin)[tp]).split(' ').map(function (f) { return { f: f }; }));
    if (NC === 8 && Math.random() < 0.5) [0, 1].forEach(function (k) { if (!k || Math.random() < 0.5) cs[k + 4] = cs[k].map(function (e) { return { f: e.f }; }); });   // la segunda frase empieza con el ritmo de la primera
    var R = cs.map(figsDe), todo = ' ' + R.filter(function (x, k) { return nv.dados.indexOf(k) < 0; }).join(' | ') + ' ';   // lo que escribe el alumno: ahí tiene que salir lo propio del nivel
    if (!nv.nec[tp].every(function (x) { return [].concat(x).some(function (y) { return todo.indexOf(' ' + y + ' ') > -1; }); })) return null;
    /* Silencios (sil: mínimo de compases con alguno entre los que escribe el alumno antes del último, y máximo en total): el primer compás no empieza con uno. */
    var haySil = function (c) { return c.filter(function (e) { return FIG[e.f].s; }).length; }, sil = cs.slice(0, NC - 1).reduce(function (s, c) { return s + haySil(c); }, 0);
    var pide = cs.slice(0, NC - 1).filter(function (c, k) { return nv.dados.indexOf(k) < 0 && haySil(c); }).length;
    if (FIG[cs[0][0].f].s || sil > nv.sil[1] || pide < nv.sil[0] || (NC === 4 && sil === nv.sil[1] && tp === 2 && cs[NC - 1].length > 1)) return null;
    for (i = 2; i < NC; i++) if (R[i] === R[i - 1] && R[i] === R[i - 2]) return null;
    var alt = function (d, x) { return altArm(t.arm, letra(d)) + (t.men && g7(x) === 6 ? 1 : 0); }, nota = function (x) { return { d: t.d + x, a: alt(t.d + x, x) }; };
    for (i = 0; i < NC; i++) for (var j = 0; j < cs[i].length; j++) {
      var e = cs[i][j], ops = [], x, prev = ant === null ? 0 : ant - ant2; if (FIG[e.f].s) continue;
      for (x = ant === null ? -3 : ant - nv.salto; x <= (ant === null ? 7 : ant + nv.salto); x++) {
        var d = t.d + x, m = Math.abs(x - ant), en = AC[pr[i]].indexOf(g7(x)) > -1; if (d < nv.lo || d > nv.hi) continue;
        if (ant === null) { if ([-3, 0, 2, 4, 7].indexOf(x) < 0) continue; }
        else {
          if (x === ant && !(nv.rep && FIG[e.f].u > 4 && Math.random() < nv.rep)) continue;   // repetida, pero no en semicorcheas ni tresillos
          if (g7(ant) === 6 && x !== ant + 1 && !(!t.men && ant2 === ant + 1 && x === ant - 1)) continue;   // en mayor puede bajar si viene de la tónica: Do-Si-La
          if (x === ant2 && ant === ant3 && x !== ant) continue;   // ni vaivenes (Do-Re-Do-Re)
          if (m > 1 && Math.abs(prev) > 1 && (x - ant) * prev > 0 && Math.abs(x - ant2) === 6) continue;   // ni dos saltos seguidos que sumen una séptima
          if (m > 2 && (!en || AC[pr[i]].indexOf(g7(ant)) < 0)) continue;
          var st = Math.abs(midi(nota(x)) - midi(nota(ant))); if ((m === 1 && st > 2) || (m === 2 && (st < 3 || st > 4)) || (m === 3 && st !== 5) || (m === 4 && st !== 7)) continue;
          if (ant2 !== null && Math.abs(prev) > 2 && (m > 1 || (x - ant) * prev > 0)) continue;   // tras un salto grande, grado conjunto en sentido contrario
        }
        if (!cs[i].slice(0, j).some(function (y) { return y.n; }) && !en) continue;
        if (ant2 !== null && x === ant2 && Math.random() < 0.5) continue;
        if (NC === 8 && i === 3 && g7(x) === 6 && Math.random() < 0.6) continue;   // la primera frase descansa mejor en el 2.º o el 5.º grado
        ops.push(x); if (m === 1) ops.push(x);
      }
      if (!ops.length) return null;
      x = elige(ops); if (ant !== null && Math.abs(x - ant) > 1) saltos++;
      ant3 = ant2; ant2 = ant; ant = x; e.n = nota(x);
    }
    if ([1, 4, 6].indexOf(g7(ant2)) < 0) return null;   // a la tónica final se llega desde el 2.º, el 5.º o la sensible
    if (g7(ant) !== 0 || (nv.salto > 1 && (saltos < NC / 4 || saltos > NC * 1.25))) return null;
    if (nv.salto > 2 && !cs.some(function (c) { return c.some(function (e) { return e.n && t.men && g7(e.n.d - t.d) === 6; }); }) && t.men) return null;   // en menor, que se oiga la sensible
    return { ton: kt, tiempos: tp, cs: cs };
  }
  var idDe = function (m) { return m.ton + m.tiempos + m.cs.map(function (c) { return c.map(function (e) { return e.f + (e.n ? e.n.d : ''); }).join(); }).join('|'); };
  /* usados: las que ya han salido; enTest: las de este test, que no se repiten nunca aunque se agoten las demás. */
  function generar(nv, usados, kt, tp, enTest) {
    enTest = enTest || {};
    for (var i = 0; i < 20000; i++) {
      if (i === 6000) Object.keys(usados).forEach(function (k) { if (!enTest[k]) delete usados[k]; });
      var m = intentar(nv, kt || elige(nv.tons), tp || elige(nv.tiempos)); if (m) { m.id = idDe(m); if (!usados[m.id]) { usados[m.id] = enTest[m.id] = 1; return m; } } }
    throw new Error('sin melodía');
  }

  /* ---------- Dibujo ---------- */
  /* Un compás → eventos de tm-mei: las figuras con corchete, unidas dentro de cada parte; los tresillos, en `tup`; lo que falta, huecos invisibles. */
  function compasMEI(c, tp, color, ci, tup) {
    var M = MET[tp], pos = 0, out = [], b = 0, ant = -1, n3 = 0;
    var tres = function (relleno) { if (!n3 && !relleno) tup.push({ c: ci, ini: out.length, fin: out.length + 2, num: 3, numbase: 2 }); n3 = (n3 + 1) % 3; };
    c.forEach(function (e, i) {
      var F = FIG[e.f], o = { d: F.d, color: color ? color(e, i) : NEGRO }, parte = Math.floor(pos / M.pulso), une = !F.s && F.u < 12;
      if (F.p) o.puntillo = true; if (F.t) tres();
      if (F.s) o.silencio = true; else o.key = clave(e.n);
      if (une) { if (ant !== parte) b++; o.barra = b; ant = parte; } else ant = -1;
      pos += F.u; out.push(o);
    });
    while (n3) { out.push({ espacio: true, d: '8' }); pos += 4; tres(true); }
    [[3, '16'], [6, '8'], [12, 'q']].forEach(function (x, i, L) { while (pos < M.u && (i === 2 || pos % L[i + 1][0])) { out.push({ espacio: true, d: x[1] }); pos += x[0]; } });
    return out;
  }
  /* Volumen de cada muestra del piano (dB, primeros 0,4 s): se igualan para que el acento del primer tiempo se oiga siempre. */
  var DB = { A3: -28.7, C4: -21.1, Ds4: -23.3, Fs4: -22.9, A4: -25.2, C5: -30.3, Ds5: -27.7, Fs5: -24.8, A5: -27.9 };
  function vol(m, fuerte) {
    var pc = m % 12, o = Math.floor(m / 12) - 1, k = pc === 11 ? 'C' + (o + 1) : ['C', 'C', 'Ds', 'Ds', 'Ds', 'Fs', 'Fs', 'Fs', 'A', 'A', 'A'][pc] + o;
    return (fuerte ? 1 : 0.6) * (k in DB ? Math.pow(10, (-26 - DB[k]) / 20) : 1);
  }

  var CSS = [
    '.tm-rm,.tm-rm *{box-sizing:border-box}.tm-rm{margin-bottom:1.5rem;scroll-margin-top:105px}',
    '.tm-rm .tm-card{background:#fff;border:1px solid #d8d0b8;border-top:4px solid #8b6914;border-radius:12px;padding:20px 22px;box-shadow:0 10px 30px rgba(0,0,0,.05)}',
    '.tm-rm button{font:inherit;cursor:pointer}.tm-rm button:focus-visible,.tm-rm .pent:focus-visible{outline:3px solid #1a5fb4;outline-offset:2px}',
    '.tm-rm fieldset{border:0;padding:0;margin:0 0 18px;min-width:0}.tm-rm legend{font-weight:700;color:#1a1a2e;margin-bottom:8px;padding:0}',
    '.tm-rm .niv{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px}',
    '.tm-rm .niv button{padding:10px 12px;text-align:left;border:2px solid #d8d0b8;border-radius:10px;background:#faf8f3;color:#1a1a2e;font-weight:700;line-height:1.25;min-height:44px}.tm-rm .niv small{display:block;font-weight:400;color:#555;font-size:.84rem;margin-top:2px}',
    '.tm-rm [aria-pressed=true]{border-color:#8b6914!important;background:#fdf3d9!important}',
    '.tm-rm .pri{padding:12px 24px;border:0;border-radius:999px;background:#8b6914;color:#fff;font-weight:800;min-height:48px}',
    '.tm-rm .sec{padding:8px 14px;border:1px solid #cbbf9c;border-radius:999px;background:#f8f4e8;color:#1a1a2e;font-weight:700;min-height:44px}',
    '.tm-rm button[aria-disabled=true]{cursor:default;opacity:.55}',
    '.tm-rm .cab{display:flex;align-items:center;gap:12px;font-size:.9rem;color:#555;margin-bottom:8px}.tm-rm .cab i{flex:1;height:6px;border-radius:3px;background:#e4e9f2;overflow:hidden}.tm-rm .cab i b{display:block;height:100%;background:#8b6914}',
    '.tm-rm .lnk{margin:-10px -6px -10px 0;padding:10px 6px;min-height:44px;border:0;background:none;color:#6b5010;text-decoration:underline;font-size:.9rem}',
    '.tm-rm .oir{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px}.tm-rm .oir p{margin:0;color:#555;font-size:.92rem;flex:1 1 200px;min-height:1.5em}',
    '.tm-rm .sc{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0 4px;font-weight:700;color:#1a1a2e;font-size:.92rem}.tm-rm .sc .sec{white-space:nowrap;flex:none;font-size:.9rem;padding:6px 14px}',
    '.tm-rm .dib{display:flow-root}.tm-rm .pent{position:relative;background:#fdfcf9;border:1px solid #e8e0cc;border-radius:10px;overflow:hidden;padding:0 5px;touch-action:none;cursor:crosshair;user-select:none;-webkit-user-select:none}.tm-rm .pent.fin{cursor:default;touch-action:auto}',
    '.tm-rm .hue{position:absolute;pointer-events:none;border:2px dashed #94875f;border-radius:8px}.tm-rm .hue.act{border-color:#8b6914;background:rgba(139,105,20,.08)}.tm-rm .hue.nota{border:2px solid #8b6914;background:rgba(139,105,20,.14)}',
    '.tm-rm .raya{position:absolute;height:2px;width:34px;margin-left:-17px;background:rgba(139,105,20,.7);pointer-events:none;display:none}',
    '.tm-rm .lupa{position:fixed;display:none;width:max-content;pointer-events:none;z-index:9999;background:#fdfcf9;border:2px solid #333;border-radius:12px;padding:4px 8px 6px;box-shadow:0 8px 28px rgba(0,0,0,.35);transform:translate(-50%,calc(-100% - 22px));overflow:hidden}.tm-rm .lupa div{display:flow-root;line-height:0;overflow:hidden}.tm-rm .lupa svg{max-width:none!important}',
    '.tm-rm .pal{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0 0}.tm-rm .pal .fig{width:56px;height:56px;padding:0;border:2px solid #d8d0b8;border-radius:10px;background:#fff;overflow:hidden;line-height:0}.tm-rm .pal .fig svg{display:block;margin:0 auto}.tm-rm .pal .sec{align-self:center}',
    '.tm-rm .pal .fig{position:relative}.tm-rm .pal .fig i{position:absolute;top:3px;right:5px;font-size:.8rem;font-weight:700;font-style:normal;line-height:1;color:#1a1a1a}.tm-rm .pal .alt{width:46px;font-size:1.5rem;line-height:1;color:#1a1a1a}',
    '.tm-rm .cuenta{text-align:center;color:#555;font-size:.92rem;margin:8px 0 0;min-height:1.5em}',
    '.tm-rm .acc{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:10px}',
    '.tm-rm .fb{padding:12px 14px;border-radius:8px;line-height:1.5}.tm-rm .fb.ok{background:#e8f5e9;color:#1b5e20}.tm-rm .fb.ko{background:#ffebee;color:#8e1616}',
    '.tm-rm .ley{font-size:.88rem;color:#444;text-align:center;margin:10px 0 0}.tm-rm .ley b{font-weight:700}',
    '.tm-rm .cur{position:absolute;display:none;pointer-events:none;border-radius:8px;background:rgba(26,95,180,.1)}.tm-rm .cur.suena{background:rgba(26,95,180,.24)}',
    '.tm-rm .av{text-align:center;color:#8e1616;font-size:.92rem;margin:8px 0 0}.tm-rm .av:empty{display:none}',
    '.tm-rm .res{text-align:center;font-size:1.05rem;margin:0 0 14px}.tm-rm .res b{display:block;font-size:2.6rem;line-height:1.1;color:#8b6914}',
    '@media(max-width:480px){.tm-rm .pal{gap:6px}.tm-rm .pal .fig{width:50px;height:52px}.tm-rm .tm-card{padding:14px 10px}.tm-rm .oir .pri,.tm-rm .acc .pri{width:100%}.tm-rm .oir p{text-align:center}}'
  ].join('\n');
  function css() { if (!document.getElementById('tm-rm-css')) { var s = document.createElement('style'); s.id = 'tm-rm-css'; s.textContent = CSS; document.head.appendChild(s); } }

  function motor(contId) {
    var wrap = document.getElementById(contId); if (!wrap) return;
    css(); wrap.className = 'tm-rm';
    var N = window.tmNotacion, nivel = 0, J = null, p = null, rep = null, reloj = [], gen = 0, usados = {}, medidas = {}, nDib = 0;
    try { nivel = NIVELES[+localStorage.getItem(CLAVE_LS)] ? +localStorage.getItem(CLAVE_LS) : 0; } catch (e) {}
    var q = function (s) { return wrap.querySelector(s); }, qa = function (s) { return Array.prototype.slice.call(wrap.querySelectorAll(s)); };
    var cap = function () { return MET[p.m.tiempos].u; }, seg = function () { return 60 / J.nv.bpm / MET[p.m.tiempos].pulso; }, NC = 4, NSEC = 2, figs = [];   // seg: segundos por unidad
    function aLaVista() { var r = wrap.getBoundingClientRect(); if (r.top < 85 || r.bottom > innerHeight) wrap.scrollIntoView({ block: 'start', behavior: 'instant' }); }

    /* ---- sonido: rep = { id, ev, fin, des, run, cur } ---- */
    var FALLO = T('No se ha podido reproducir el sonido. Comprueba la conexión y vuelve a pulsar.', 'The sound could not be played. Check your connection and press again.');
    function callar() { gen++; reloj.forEach(clearTimeout); reloj = []; if (window.tmPiano) window.tmPiano.stopAll(); var a = q('.av'); if (a) a.textContent = ''; }
    function parar() { callar(); rep = null; if (p) p.pend = {}; cursor(); }
    function luego(fn, s) { reloj.push(setTimeout(fn, s * 1000)); }
    function estado(t) { var e = q('.oir p'); if (e) e.textContent = t; }
    /* de: primer compás; los eventos llevan u (corchea en la que entran, desde el principio) para el cursor */
    function musica(cs, de, t0, parte) {
      var ev = [], cu = cap();
      cs.forEach(function (c, i) {
        var pos = 0; c.forEach(function (e) {
          var F = FIG[e.f], w = t0 + (i * cu + pos) * seg();
          var u = (de + i) * cu + pos;
          if (F.s) ev.push({ marca: true, when: w, dur: F.u * seg(), u: u, parte: parte });
          else ev.push({ midi: midi(e.n), when: w, dur: F.u * seg() * 0.97, vel: vol(midi(e.n), pos === 0), u: u, parte: parte });
          pos += F.u;
        });
      });
      return ev;
    }
    function pulso(t0) { var ev = []; for (var k = 0, P = MET[p.m.tiempos].pulso; k < cap() / P; k++) ev.push({ click: true, acento: k === 0, when: t0 + k * P * seg(), dur: P * seg(), vel: 0.7 }); return ev; }
    var dura = function (n) { return n * cap() * seg(); };
    /* Lo que sonaba del dictado queda en pausa, para poder seguirlo después sin gastar otra escucha. */
    function guardar() { if (rep && rep.run) pausar(); if (rep && /^(ent|s\d)$/.test(rep.id)) p.pend[rep.id] = rep; rep = null; }
    function sonar(id, ev, fin) { guardar(); callar(); rep = { id: id, ev: ev, fin: fin, des: 0 }; seguir(); }
    function seguir() {
      callar(); var R = rep, g = gen, des = R.des; R.run = true; R.t = 0; botones();
      var lista = R.ev.filter(function (e) { return !e.marca && e.when >= des - 1e-6; }).map(function (e) { return e.click ? { click: true, acento: e.acento, when: e.when - des, vel: e.vel } : { midi: e.midi, when: e.when - des, dur: e.dur, vel: e.vel }; });
      /* tmPiano deja sonar más la última nota: con una muda detrás se corta a su tiempo y «negra y silencio» no parece una blanca */
      var fin = lista.filter(function (e) { return e.midi; }).pop(); lista.push({ midi: fin.midi, when: fin.when + fin.dur + 0.1, dur: 0.1, vel: 0.0002 });
      if (!p.hecho && R.id !== 'mio') estado(T('Suena el dictado…', 'The dictation is playing…'));
      window.tmPiano.playEvents(lista).then(function (d) {
        if (g !== gen) return;
        if (!d) { R.run = false; var a = q('.av'); if (a) a.textContent = FALLO; estado(''); if (!des) { if (R.gasto) p.esc[R.gasto]--; rep = null; } return botones(); }
        R.t = performance.now() + 60;
        R.ev.forEach(function (e) { if (e.u !== undefined && e.when >= des - 1e-6) luego(function () { R.cur = e; cursor(); }, e.when - des + 0.06); });
        luego(function () { rep = null; cursor(); botones(); if (!p.hecho && R.id !== 'mio') estado(consejo()); }, R.fin - des);
      });
    }
    function pausar() {
      var R = rep, t = R.t ? R.des + Math.max(0, performance.now() - R.t) / 1000 : R.des; callar(); R.run = false;
      R.ev.forEach(function (e) { if (e.when <= t && t < e.when + e.dur) t = e.when; });
      var son = R.ev.filter(function (e) { return !e.marca; });
      R.des = Math.min(t, son[son.length - 1].when); botones(); if (!p.hecho && R.id !== 'mio') estado(T('En pausa.', 'Paused.'));
    }
    var oidas = function () { for (var s = 0, n = 0; s < NSEC; s++) n += p.esc['s' + s]; return n; };
    /* Escuchas del dictado entero: 2 al principio y otras 2 cuando se han oído todas las secciones (las del principio que no se usen no se suman). */
    var todas = function () { for (var s = 0; s < NSEC; s++) if (!p.esc['s' + s]) return false; return true; };
    var quedaEnt = function () { return todas() ? ENT2 - p.esc.fin : ENT1 - p.esc.ent; }, queda = function (id) { return id === 'ent' ? quedaEnt() : SECC - p.esc[id]; };
    function consejo() {
      if (quedaEnt() > 0 && !oidas()) return p.esc.ent ? T('Escúchalo otra vez entero o pasa a las secciones.', 'Listen to the whole melody again or move on to the sections.') : T('Empieza por escucharlo entero.', 'Start by listening to the whole melody.');
      if (!p.esc.s0) return T('Ahora, la primera sección.', 'Now listen to the first section.');
      for (var s = 1; s < NSEC; s++) if (!p.esc['s' + s]) return T('Cuando la tengas, la ' + ['', 'segunda', 'tercera', 'cuarta'][s] + ' sección.', 'Once you have it, move on to the ' + ['', 'second', 'third', 'fourth'][s] + ' section.');
      return quedaEnt() > 0 ? T('Para repasar, escúchalo entero.', 'To check your work, listen to the whole melody.') : T('Termina y corrige.', 'Finish and check your answer.');
    }
    function boton(id) {
      if (rep && rep.id === id) return rep.run ? pausar() : seguir();
      if (p.pend[id]) { var P = p.pend[id]; guardar(); callar(); delete p.pend[id]; rep = P; return seguir(); }
      var bar = dura(1), ev, f;
      if (id === 'ent' || /^s\d$/.test(id)) {
        if (p.hecho || queda(id) <= 0) return;
        var g = id === 'ent' && todas() ? 'fin' : id; p.esc[g]++;
        var t0 = id === 'ent' ? PAUSA : 0, k = id === 'ent' ? 0 : +id[1] * PORSEC, cs = id === 'ent' ? p.m.cs : p.m.cs.slice(k, k + PORSEC);
        ev = (id === 'ent' ? [{ midi: LA4, when: 0, dur: 1.1, vel: 0.8 }] : []).concat(pulso(t0), musica(cs, k, t0 + bar)); f = t0 + dura(cs.length + 1) + 0.4;
        sonar(id, ev, f); rep.gasto = g; return;
      }
      var n = dura(NC);
      if (id === 'comp') sonar(id, pulso(0).concat(musica(p.mias, 0, bar, 'tuyo'), pulso(bar + n), musica(p.m.cs, 0, 2 * bar + n, 'bien')), 2 * (n + bar) + 0.4);
      else sonar(id, pulso(0).concat(musica(id === 'bien' ? p.m.cs : p.mias, 0, bar, id)), n + bar + 0.4);
    }
    var ROT = { mio: T('Oír lo que llevo', 'Hear what I have'), tuyo: T('Lo tuyo', 'Yours'), bien: T('Lo correcto', 'Correct'), comp: T('Los dos seguidos', 'Both, back to back'), ent: T('Entero', 'Whole melody'), s0: T('Escuchar', 'Listen') }; ROT.s1 = ROT.s2 = ROT.s3 = ROT.s0;
    function botones() {
      qa('[data-son]').forEach(function (b) {
        var id = b.dataset.son, R = rep && rep.id === id ? rep : p.pend[id] || null, dict = id === 'ent' || /^s\d$/.test(id), k = dict ? queda(id) : 1;
        var t = R ? (R.run ? T('❚❚ Pausar', '❚❚ Pause') : id === 'ent' ? T('▶ Seguir entero', '▶ Resume whole melody') : T('▶ Seguir', '▶ Resume')) : '▶ ' + ROT[id] + (id === 'ent' ? T(' (' + (k === 1 ? 'queda 1' : 'quedan ' + k) + ')', ' (' + k + ' left)') : dict ? ' (' + k + ')' : '');
        if (!R && id === 'ent' && k <= 0 && !todas()) t = T('Entero: 2 más al final', 'Whole melody: 2 more at the end');
        if (b.textContent !== t) { if (R && b.offsetWidth) b.style.minWidth = b.offsetWidth + 'px'; b.textContent = t; }
        b.setAttribute('aria-label', t.replace(/^[▶❚]+ /, '').replace(/ \(\d\)$/, '') + (id[0] === 's' && dict ? ': ' + T('compases ', 'measures ') + (id[1] * 2 + 1) + '-' + (id[1] * 2 + 2) + (R ? '' : T(', escuchas que quedan: ', ', listens left: ') + k) : R ? ': ' + ROT[id] : ''));
        b.setAttribute('aria-disabled', dict ? !R && k <= 0 : id === 'mio' ? !hayMias() || !!(rep && rep.run && rep.id !== 'mio') : false);
      });
      var m = q('[data-bor]'); if (m) m.setAttribute('aria-disabled', !hayMias());
    }
    var dado = function (c) { return J.nv.dados.indexOf(c) > -1; };
    function hayMias() { return p.mias.some(function (c, i) { return c.length && !dado(i); }); }

    /* ---- pentagramas: una fila por sección, o una por compás si en el móvil no caben dos ---- */
    var minima = function () { return ['s', 'c', 'n'].filter(function (f) { return figs.indexOf(f) > -1; })[0]; }, maxFig = function () { return Math.min(8, cap() / FIG[minima()].u); };   // ningún ritmo pasa de 8 figuras por compás; si el alumno escribe más, esa fila se encoge
    function dibujarFila(caja, cs, s, color) {
      var el = caja.querySelector('.dib'), w = el.clientWidth, arm = TON[p.m.ton].arm, kk = w + '|' + p.m.ton + p.m.tiempos + nivel + '|' + (s === 0 ? 'p' : s === NC / p.pf - 1 ? 'u' : 'm');
      var fila = function (x) { var f = { clave: 'sol', armadura: arm, compases: x }; if (s === 0) { f.num = p.m.tiempos; f.den = MET[p.m.tiempos].den; } if (s === NC / p.pf - 1) f.barraFinal = 'end'; return f; };
      var md = medidas[kk];
      if (!md) {   // el compás más lleno posible decide tamaño y separación: así el pentagrama no baila mientras se escribe
        var lleno = [], f = minima(); for (var i = 0; i < maxFig(); i++) lleno.push({ f: f, n: { d: 34, a: altArm(arm, letra(34)) } });
        var C = compasMEI(lleno, p.m.tiempos), F = fila(p.pf > 1 ? [C, C] : [C]), esc = w > 520 ? 1.25 : 1.05, a = 0.08, b = 1, m, cabe = function (x) { return N.svgSync(F, { escala: esc, separacion: x }).ancho <= w; };
        while (!cabe(a) && esc > 0.6) esc = Math.round((esc - 0.05) * 100) / 100;
        if (cabe(b)) a = b; else for (i = 0; i < 6; i++) { m = (a + b) / 2; if (cabe(m)) a = m; else b = m; }
        md = medidas[kk] = [esc, a];
      }
      var L = N.lupaDe(md[0], ALTA + 0.4, BAJA - 0.2); el.style.height = L.alto + 'px';
      var tup = [], FF = fila(cs.map(function (c, i) { return compasMEI(c, p.m.tiempos, function (e, j) { return color(s * p.pf + i, e, j); }, i, tup); })); FF.tuplets = tup;
      var r = N.dibujarAlineado(el, FF, { id: contId + 'f' + (++nDib), alt: '', escala: md[0], separacion: md[1], top: L.top });
      r.elemento.style.marginLeft = '0'; r.elemento.removeAttribute('role'); r.elemento.setAttribute('aria-hidden', 'true');
      var sv = r.elemento, B = caja.getBoundingClientRect(), X = function (x) { return x - B.left - caja.clientLeft; }, S = sv.getBoundingClientRect(), g = N.geometria(sv), cc = N.compases(sv), xs = [];
      Array.prototype.forEach.call(sv.querySelectorAll('g.measure'), function (me, i) {
        xs[i] = Array.prototype.map.call(me.querySelectorAll('g.note, g.rest'), function (n) { var z = (n.querySelector('.notehead') || n).getBoundingClientRect(); return X(z.left + z.width / 2); });
      });
      return { l0: g.lineas[0] + S.top - B.top - caja.clientTop, sp: (g.lineas[4] - g.lineas[0]) / 4, izq: cc.map(function (c) { return c.izq + S.left - B.left - caja.clientLeft; }), der: cc.map(function (c) { return c.der + S.left - B.left - caja.clientLeft; }), xs: xs };
    }
    /* x donde empieza lo que falta por escribir en un compás (en el primero de la fila hay que saltarse clave, armadura y compás) */
    function desde(g, i, s) { var x = g.xs[i]; if (x.length) return x[x.length - 1] + g.sp * 1.1; return g.izq[i] + (i ? 4 : g.sp * (3.7 + (TON[p.m.ton].arm ? 0.8 : 0) + Math.abs(TON[p.m.ton].arm) * 1.05 + (s ? 0 : 2.2))); }
    function caja2(cont, cls, x, w, g) { var h = document.createElement('div'); h.className = cls; h.style.cssText = 'left:' + x + 'px;width:' + w + 'px;top:' + (g.l0 - 2 * g.sp) + 'px;height:' + 8.2 * g.sp + 'px'; cont.appendChild(h); return h; }
    function pintar() {
      if (!p || !q('.pent')) return;
      qa('.pent[data-s]').forEach(function (c) {
        var s = +c.dataset.s, bien = c.dataset.b, cs = (bien ? p.m.cs : p.mias).slice(s * p.pf, s * p.pf + p.pf);
        var G = bien ? p.geoB : p.geo, kk = c.clientWidth + '|' + p.hecho + JSON.stringify(cs), g = G[s];   // solo se redibuja la fila que cambia
        if (!g || c.dataset.k !== kk) { g = G[s] = dibujarFila(c, cs, s, function (ci, e, j) { return dado(ci) ? NEGRO : bien ? NEGRO : !p.hecho ? DORADO : p.juicio[ci][j]; }); c.dataset.k = kk; }
        Array.prototype.forEach.call(c.querySelectorAll('.hue'), function (h) { h.parentNode.removeChild(h); });
        if (p.hecho) return;
        cs.forEach(function (co, i) {
          var ci = s * p.pf + i; if (dado(ci)) return;
          if (ocupa(co) < cap()) { var x = desde(g, i, s); caja2(c, 'hue' + (ci === p.act && !p.sel ? ' act' : ''), x, Math.max(12, g.der[i] - x - (ci === NC - 1 ? 14 : 4)), g); }
          if (p.sel && p.sel.c === ci && g.xs[i][p.sel.j] !== undefined) caja2(c, 'hue nota', g.xs[i][p.sel.j] - 13, 26, g);
        });
      });
      var falta = p.mias.filter(function (c) { return ocupa(c) < cap(); }).length, b = q('[data-corr]');
      if (b) b.setAttribute('aria-disabled', falta > 0);
      if (!p.hecho) {
        q('.cuenta').textContent = p.msg || (p.sel ? (p.mias[p.sel.c][p.sel.j].n ? T('Nota elegida: arrástrala, cámbiale la figura o bórrala. Tócala otra vez para soltarla.', 'Note selected: drag it, change its value or erase it. Tap it again to deselect it.') : T('Silencio elegido: cámbiale la figura o bórralo. Tócalo otra vez para soltarlo.', 'Rest selected: change its value or erase it. Tap it again to deselect it.')) : falta ? (hayMias() ? '' : T('Elige la figura y toca el pentagrama. ', 'Choose a note value and tap the staff. ')) + T('Falta' + (falta > 1 ? 'n ' + falta + ' compases.' : ' 1 compás.'), falta + (falta > 1 ? ' measures to go.' : ' measure to go.')) : T('Ya puedes corregir.', 'You can check your answer now.'));
        qa('[data-fig]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.fig === (p.sel ? p.mias[p.sel.c][p.sel.j].f : p.fig)); });
      }
      if (!p.hecho) { qa('[data-alt]').forEach(function (x) { var n = p.sel && p.mias[p.sel.c][p.sel.j].n; x.setAttribute('aria-pressed', n ? n.a === +x.dataset.alt && n.a !== altArm(TON[p.m.ton].arm, letra(n.d)) : p.alt === +x.dataset.alt); }); paleta(); }
      botones(); cursor();
    }
    /* Con ocho compases, la paleta va debajo de la sección en la que se escribe; se corrige el desplazamiento para que nada salte bajo el dedo. */
    function paleta() {
      if (NSEC < 3) return; var c = p.sel ? p.sel.c : p.act, S = q('[data-sec="' + Math.floor(c / PORSEC) + '"]'), P = q('.pal'), ref = q('.pent[data-s="' + Math.floor((p.ult === null ? c : p.ult) / p.pf) + '"]'); if (!S || P.parentNode === S) return;
      var y = ref.getBoundingClientRect().top; S.appendChild(P); y = ref.getBoundingClientRect().top - y; if (Math.abs(y) > 1 && p.ult !== null) window.scrollBy({ top: y, behavior: 'instant' });
    }
    function repintar() { if (p && !p.hecho && rep && rep.id === 'mio' && !rep.run) rep = null; N.trasPintar(pintar); }
    /* El cursor: en cada pentagrama, la figura que ocupa ese momento; más marcado en el que suena. */
    function cursor() {
      var e = p && p.hecho && rep && rep.cur;
      qa('.pent[data-s]').forEach(function (c) {
        var k = c.querySelector('.cur'), s = +c.dataset.s, bien = !!c.dataset.b, g = p && (bien ? p.geoB : p.geo)[s], ci = e ? Math.floor(e.u / cap()) : -1;
        if (!e || !g || Math.floor(ci / p.pf) !== s) { if (k) k.style.display = 'none'; return; }
        var pos = e.u % cap(), t = 0, j = 0, co = (bien ? p.m.cs : p.mias)[ci];
        co.forEach(function (x, i) { if (t <= pos) j = i; t += FIG[x.f].u; });
        if (!k) k = caja2(c, 'cur', 0, 0, g);
        k.className = 'cur' + (e.parte === (bien ? 'bien' : 'tuyo') ? ' suena' : ''); k.style.display = 'block'; k.style.left = g.xs[ci % p.pf][j] - 13 + 'px'; k.style.width = '26px';
        k.style.top = g.l0 - 2 * g.sp + 'px'; k.style.height = 8.2 * g.sp + 'px';
        if (k.className === 'cur suena' && NSEC > 2 && rep.run) { var R = c.getBoundingClientRect(), fila = rep.id + s; if (rep.fila !== fila) { rep.fila = fila; if (R.top < 75 || R.bottom > innerHeight - 110) window.scrollBy({ top: R.top - innerHeight * 0.3, behavior: 'smooth' }); } }   // la página sigue al cursor, fila a fila
      });
    }

    /* ---- escribir ---- */
    var decir = function (e) { var v = q('.lee'); if (v) v.textContent = e ? (e.n ? nombre(e.n) + ' ' + oct(e.n.d) + ', ' : '') + FIG[e.f].n : T('Borrado', 'Erased'); };
    function siguienteHueco() { if (ocupa(p.mias[p.act]) < cap()) return; for (var k = 1; k <= NC; k++) { var c = (p.act + k) % NC; if (ocupa(p.mias[c]) < cap()) { p.act = c; return; } } }
    /* La nota de una altura con su alteración: la elegida o, si no, la que ya lleve en ese compás o en la armadura */
    function conAlt(d, c, j, alt) {
      var a = altArm(TON[p.m.ton].arm, letra(d)); p.mias[c].slice(0, j).forEach(function (e) { if (e.n && e.n.d === d) a = e.n.a; });
      return { d: d, a: alt === null || alt === undefined ? a : alt };
    }
    function alterar(a) {
      p.msg = ''; var n = p.sel && p.mias[p.sel.c][p.sel.j].n;
      if (n) { var v = conAlt(n.d, p.sel.c, p.sel.j).a; n.a = n.a === a && a !== v ? v : a; decir(p.mias[p.sel.c][p.sel.j]); } else p.alt = p.alt === a ? null : a;
      repintar();
    }
    function anadir(c, x) {
      var libre = cap() - ocupa(p.mias[c]), F = FIG[p.fig]; p.sel = null;
      if (F.u > libre) { p.msg = T('No cabe una ' + F.n + ' en lo que queda del compás.', (/^[aeio]/.test(F.n) ? 'An ' : 'A ') + F.n + ' does not fit in what is left of the measure.').replace('una silencio', 'un silencio'); p.act = c; return repintar(); }
      if (!F.t && tresSueltas(p.mias[c])) { p.msg = T('Completa antes el tresillo: faltan ' + (3 - tresSueltas(p.mias[c])) + ' de sus tres partes.', 'Finish the triplet first: ' + (3 - tresSueltas(p.mias[c])) + (tresSueltas(p.mias[c]) === 2 ? ' of its three parts is' : ' of its three parts are') + ' missing.').replace('faltan 1 ', 'falta 1 '); p.act = c; return repintar(); }
      if (F.t && !tresSueltas(p.mias[c]) && libre < 12) { p.msg = T('No cabe un tresillo en lo que queda del compás.', 'A triplet does not fit in what is left of the measure.'); p.act = c; return repintar(); }
      p.msg = ''; var e = F.s ? { f: p.fig } : { f: p.fig, n: conAlt(x.d, c, p.mias[c].length, p.alt) }; if (!F.s) p.alt = null; p.mias[c].push(e); p.ult = c; p.act = c; decir(e); siguienteHueco(); repintar();
    }
    function figura(f) {
      p.msg = ''; p.fig = f;
      if (p.sel) {
        var c = p.mias[p.sel.c], e = c[p.sel.j], libre = cap() - ocupa(c) + FIG[e.f].u;
        if (f !== e.f && (FIG[f].t || FIG[e.f].t) && !(FIG[f].t && FIG[e.f].t)) p.msg = T('Para cambiar un tresillo, bórralo y escribe la figura nueva.', 'To change a triplet, erase it and write the new value.');
        else if (FIG[f].u > libre) p.msg = T('Ahí no cabe: borra antes otra nota del compás.', 'It does not fit there: erase another note in the measure first.');
        else { c[p.sel.j] = FIG[f].s ? { f: f } : { f: f, n: e.n || vecina(p.sel.c, p.sel.j) }; decir(c[p.sel.j]); if (ocupa(c) < cap()) p.act = p.sel.c; }
      }
      repintar();
    }
    function vecina(c, j) { for (; c >= 0; c--, j = 99) for (var k = Math.min(j, p.mias[c].length) - 1; k >= 0; k--) if (p.mias[c][k].n) return p.mias[c][k].n; var d = 32; return { d: d, a: altArm(TON[p.m.ton].arm, letra(d)) }; }
    function borrar() {
      p.msg = '';
      if (p.sel) {   // un tresillo ya completo se borra entero
        var S = p.mias[p.sel.c], j = p.sel.j, k = j; if (FIG[S[j].f].t) { while (k && FIG[S[k - 1].f].t) k--; k += Math.floor((j - k) / 3) * 3; if (S[k + 2] && FIG[S[k + 2].f].t) { S.splice(k, 3); p.msg = T('Se ha borrado el tresillo entero.', 'The whole triplet has been erased.'); } else S.splice(j, 1); } else S.splice(j, 1);
        p.act = p.sel.c;
      }
      else { var c = p.ult != null && p.mias[p.ult].length ? p.ult : -1; if (c < 0) p.mias.forEach(function (x, i) { if (x.length && !dado(i)) c = i; }); if (c < 0) return; p.mias[c].pop(); p.act = p.ult = c; }
      p.sel = null; decir(null); repintar();
    }
    function altura(caja, g, cy) { var L = Math.round((cy - caja.getBoundingClientRect().top - g.l0) / g.sp * 2) / 2; L = Math.max(ALTA, Math.min(BAJA, L)); var d = 38 - 2 * L; return { L: L, x: { d: d, a: altArm(TON[p.m.ton].arm, letra(d)) } }; }
    /* Qué hay bajo el dedo: una nota puesta (se elige) o el hueco de un compás (se añade). Sobre lo ya dado, nada. */
    function bajo(caja, cx) {
      var s = +caja.dataset.s, g = p.geo[s], x = cx - caja.getBoundingClientRect().left, i = g.izq.length > 1 && x >= g.izq[1] ? 1 : 0, c = s * p.pf + i; if (dado(c)) return null;
      var m = -1, dist = 1e9, lleno = ocupa(p.mias[c]) >= cap(); g.xs[i].forEach(function (y, j) { if (Math.abs(y - x) < dist) { dist = Math.abs(y - x); m = j; } });
      if (m > -1 && (dist < Math.min(15, g.sp * 1.3) || lleno)) return dist < 34 ? { c: c, j: m, x: g.xs[i][m] } : null;
      if (lleno || x < desde(g, i, s) - 14 && !g.xs[i].length) return null;
      return { c: c, j: -1, x: Math.max(x, desde(g, i, s) + 8) };
    }
    /* Deslizar rápido con el dedo mueve la página, aunque se empiece sobre un pentagrama; mantener y arrastrar coloca la nota. */
    var LENTO = 180, TIRON = 24, FUERA = 30, inercia = 0, freno = false;
    document.addEventListener('pointerdown', function () { freno = !!inercia; cancelAnimationFrame(inercia); inercia = 0; }, true);   // tocar mientras la página se desliza solo la frena
    function impulso(v) { cancelAnimationFrame(inercia); var t = performance.now(); (function paso(a) { var dt = Math.min(40, Math.max(0, a - t)); t = a; window.scrollBy({ top: v * dt, behavior: 'instant' }); v *= Math.pow(0.997, dt); inercia = Math.abs(v) > 0.06 ? requestAnimationFrame(paso) : 0; })(t); }
    function conectar(pent) {
      var raya = pent.querySelector('.raya'), lupa = q('.lupa'), dib = lupa.firstChild, arr = null, ult = null;
      function ver(e) {
        var g = p.geo[pent.dataset.s], b = arr ? arr.b : bajo(pent, e.clientX), h = altura(pent, g, e.clientY); if (!b) { quitar(); return h; }
        var f = b.j > -1 ? p.mias[b.c][b.j].f : p.fig;
        if (!FIG[f].s) { raya.style.display = 'block'; raya.style.left = b.x + 'px'; raya.style.top = g.l0 + h.L * g.sp - 1 + 'px'; }
        if (arr && !FIG[f].s) {
          lupa.style.display = 'block'; lupa.style.transform = ''; lupa.style.left = e.clientX + 'px'; lupa.style.top = e.clientY + 'px';
          if (ult !== h.L) { ult = h.L; var G = N.lupaGeom(1.15, ALTA, BAJA); dib.style.height = G.alto + 'px'; N.dibujarAlineado(dib, { clave: 'sol', armadura: 0, sinBarraFinal: true, compases: [[{ key: clave({ d: h.x.d, a: b.j < 0 && p.alt || 0 }), becuadro: b.j < 0 && p.alt === 0, d: FIG[f].d, puntillo: !!FIG[f].p, color: DORADO }]] }, { escala: G.escala, separacion: 0.4, top: G.top, id: contId + 'l', alt: '' }).elemento.style.maxWidth = 'none'; }
          var r = lupa.getBoundingClientRect(); if (r.left < 8) lupa.style.left = e.clientX - r.left + 8 + 'px'; else if (r.right > innerWidth - 8) lupa.style.left = e.clientX - (r.right - innerWidth + 8) + 'px';
          if (r.top < 8) lupa.style.transform = 'translate(-50%,28px)';
        }
        return h;
      }
      function quitar() { raya.style.display = lupa.style.display = 'none'; ult = null; }
      pent.addEventListener('pointerdown', function (e) { if (p.hecho || arr || !p.geo[pent.dataset.s] || e.button || !e.isPrimary) return; e.preventDefault(); pent.focus({ preventScroll: true });
        arr = { id: e.pointerId, freno: freno, b: freno ? null : bajo(pent, e.clientX), x: e.clientX, y: e.clientY, t: performance.now(), dedo: e.pointerType !== 'mouse' }; try { pent.setPointerCapture(e.pointerId); } catch (x) {} arr.h = arr.b ? ver(e) : null;
      });
      pent.addEventListener('pointermove', function (e) { if (p.hecho || !p.geo[pent.dataset.s] || !e.isPrimary || arr && e.pointerId !== arr.id) return;
        if (arr) {
          var ahora = performance.now(), dy = e.clientY - arr.y;
          if (!arr.pag && arr.dedo && (!arr.b || ahora - arr.t < LENTO) && Math.abs(dy) > TIRON && Math.abs(dy) > Math.abs(e.clientX - arr.x)) { arr.pag = { y: arr.y, t: arr.t, v: 0 }; quitar(); }
          if (arr.pag) { var P = arr.pag, d = P.y - e.clientY, dt = ahora - P.t; if (dt > 0) P.v = 0.6 * d / dt + 0.4 * P.v; P.y = e.clientY; P.t = ahora; window.scrollBy({ top: d, behavior: 'instant' }); return; }
          if (!arr.b) return;
          if (Math.abs(dy) > 5) arr.movido = true;
          var r = pent.getBoundingClientRect(); arr.fuera = e.clientY < r.top - FUERA || e.clientY > r.bottom + FUERA; if (arr.fuera) quitar(); else arr.h = ver(e);
        } else if (e.pointerType === 'mouse') ver(e); });
      pent.addEventListener('pointerup', function (e) {
        if (!arr || e.pointerId !== arr.id) return; var a = arr, b = a.b; arr = null; quitar();
        if (a.pag) { if (performance.now() - a.pag.t < 60 && Math.abs(a.pag.v) > 0.15) impulso(Math.max(-4, Math.min(4, a.pag.v))); return; }
        if (a.fuera || a.freno) return; if (!b) { if (p.sel) { p.sel = null; repintar(); } return; } p.msg = '';
        if (b.j < 0) return anadir(b.c, a.h.x);
        var n = p.mias[b.c][b.j]; if (!a.movido && p.sel && p.sel.c === b.c && p.sel.j === b.j) { p.sel = null; return repintar(); }
        p.sel = { c: b.c, j: b.j }; p.fig = n.f; if (a.movido && n.n && n.n.d !== a.h.x.d) n.n = conAlt(a.h.x.d, b.c, b.j); decir(n); repintar();   // un toque sin arrastrar solo la elige
      });
      pent.addEventListener('pointercancel', function (e) { if (arr && e.pointerId !== arr.id) return; arr = null; quitar(); });
      pent.addEventListener('pointerleave', function () { if (!arr) quitar(); });
      pent.addEventListener('keydown', function (e) {
        if (p.hecho) return; var k = e.key, fs = figs;
        if (/^\d$/.test(k) && fs[(+k || 10) - 1]) figura(fs[(+k || 10) - 1]);
        else if (nivel > 1 && '+-='.indexOf(k) > -1) alterar(k === '+' ? 1 : k === '-' ? -1 : 0);
        else if (k === 'Enter' || k === ' ') { p.sel = null; if (ocupa(p.mias[p.act]) < cap()) { var a = p.act; anadir(a, vecina(a, p.mias[a].length)); if (!p.msg) p.sel = { c: a, j: p.mias[a].length - 1 }; } }
        else if (k === 'ArrowLeft' || k === 'ArrowRight') {
          var l = []; p.mias.forEach(function (c, i) { if (!dado(i)) c.forEach(function (x, j) { l.push({ c: i, j: j }); }); }); if (!l.length) return;
          var i = p.sel ? l.findIndex(function (x) { return x.c === p.sel.c && x.j === p.sel.j; }) + (k === 'ArrowLeft' ? -1 : 1) : l.length - 1; p.sel = l[(i + l.length) % l.length]; p.fig = p.mias[p.sel.c][p.sel.j].f; decir(p.mias[p.sel.c][p.sel.j]); repintar();
        } else if ((k === 'ArrowUp' || k === 'ArrowDown') && p.sel && p.mias[p.sel.c][p.sel.j].n) {
          var n = p.mias[p.sel.c][p.sel.j], d = Math.max(25, Math.min(42, n.n.d + (k === 'ArrowUp' ? 1 : -1))); n.n = conAlt(d, p.sel.c, p.sel.j); decir(n); repintar();
        } else if (k === 'Delete' || k === 'Backspace') borrar(); else return;
        e.preventDefault();
      });
    }

    /* ---- pantallas ---- */
    function inicio(foco) {
      parar(); J = p = null;
      wrap.innerHTML = '<div class="tm-card"><fieldset><legend>' + T('Elige el nivel', 'Choose a level') + '</legend><div class="niv">' + NIVELES.map(function (n, i) { return '<button type="button" data-niv="' + i + '" aria-pressed="' + (i === nivel) + '">' + (i + 1) + '. ' + n.t + '<small>' + n.s + '</small></button>'; }).join('') + '</div></fieldset><button type="button" class="pri" data-go>' + T('Empezar', 'Start') + '</button></div>';
      if (foco) { q('[data-go]').focus({ preventScroll: true }); aLaVista(); }
    }
    function empezar() {
      try { localStorage.setItem(CLAVE_LS, nivel); } catch (e) {}
      N.listo().catch(function () { var c = q('.cuenta'); if (c) c.textContent = T('No se ha podido cargar el pentagrama. Comprueba la conexión y recarga la página.', 'The staff could not be loaded. Check your connection and reload the page.'); });
      J = { nv: NIVELES[nivel], dt: nivel ? rnd(24) : 0, dm: nivel ? rnd(24) : 0, vistos: {}, n: 0, bien: 0, rit: 0, ritDe: 0, alt: 0, altDe: 0 }; siguiente();
    }
    function filaHTML(s, bien) { var c1 = s * p.pf + 1, c2 = c1 + p.pf - 1, uno = c1 === c2; return '<div class="pent' + (p.hecho ? ' fin' : '') + '" data-s="' + s + '"' + (bien ? ' data-b="1"' : '') + (p.hecho ? '' : ' tabindex="0" role="application" aria-label="' + T((uno ? 'Compás ' + c1 : 'Compases ' + c1 + ' y ' + c2) + '. Números: elegir figura; Intro: añadir; flechas: elegir la nota y cambiar su altura; ' + (nivel > 1 ? 'más, menos e igual: sostenido, bemol y becuadro; ' : '') + 'Supr: borrar.', (uno ? 'Measure ' + c1 : 'Measures ' + c1 + ' and ' + c2) + '. Number keys: choose a note value; Enter: add; arrow keys: choose a note and change its pitch; ' + (nivel > 1 ? 'plus, minus and equals: sharp, flat and natural; ' : '') + 'Delete: erase.') + '"') + '><div class="dib" style="height:' + N.lupaDe(wrap.clientWidth > 560 ? 1.25 : 1.05, ALTA + 0.4, BAJA - 0.2).alto + 'px"></div><div class="raya"></div></div>'; }
    var listar = function (n, fn) { for (var i = 0, o = ''; i < n; i++) o += fn(i); return o; };
    var filasDe = function (s, fn) { return listar(PORSEC / p.pf, function (k) { return fn(s * PORSEC / p.pf + k); }); };   // filas de una sección
    function cabecera() { return '<div class="cab"><span>' + T('Dictado ', 'Dictation ') + J.n + T(' de ', ' of ') + J.nv.test + '</span><i><b style="width:' + (J.n - 1) / J.nv.test * 100 + '%"></b></i><span>✓ ' + J.bien + '<span class="sr-only"> ' + T('dictados perfectos', 'perfect dictations') + '</span></span><button type="button" class="lnk" data-ini aria-label="' + T('Opciones: dejar el test y cambiarlas', 'Options: quit this test and change the settings') + '">' + T('Opciones', 'Options') + '</button></div>'; }
    var porFila = function () { return NC > 4 && wrap.clientWidth - 110 < 2 * 22 * maxFig() ? 1 : 2; };
    function siguiente() {
      parar(); if (J.n >= J.nv.test) return resultado();
      var nv = J.nv, m = generar(nv, usados, nv.tons[(J.n + J.dt) % nv.tons.length], nv.tiempos[(J.n + J.dm) % nv.tiempos.length], J.vistos); J.n++;
      NC = m.cs.length; NSEC = NC / PORSEC; figs = nv.figs[m.tiempos]; var esc = { ent: 0, fin: 0 }; for (var i = 0; i < NSEC; i++) esc['s' + i] = 0;
      p = { m: m, mias: m.cs.map(function (c, i) { return dado(i) ? c : []; }), esc: esc, alt: null, pf: 2, pend: {}, geo: {}, geoB: {}, fig: 'n', sel: null, ult: null, act: 0, msg: '', hecho: false };
      p.pf = porFila();
      siguienteHueco();
      wrap.innerHTML = '<div class="tm-card">' + cabecera() + '<div class="oir"><button type="button" class="pri" data-son="ent"></button><p role="status">' + consejo() + '</p></div>' +
        listar(NSEC, function (s) { return '<div class="secc" data-sec="' + s + '"><div class="sc"><span>' + (s ? '' : TON[m.ton].n + ' · ') + T('Compases ', 'Measures ') + (s * 2 + 1) + '\u2011' + (s * 2 + 2) + '</span><button type="button" class="sec" data-son="s' + s + '"></button></div>' + filasDe(s, filaHTML) + '</div>'; }) +
        '<div class="lupa" aria-hidden="true"><div></div></div><div class="pal">' + figs.map(function (f) { return '<button type="button" class="fig" data-fig="' + f + '" aria-label="' + FIG[f].n + '" title="' + FIG[f].n + '"></button>'; }).join('') + (nivel > 1 ? [[1, '♯', T('Sostenido', 'Sharp')], [-1, '♭', T('Bemol', 'Flat')], [0, '♮', T('Becuadro', 'Natural')]].map(function (x) { return '<button type="button" class="fig alt" data-alt="' + x[0] + '" aria-pressed="false" aria-label="' + x[2] + '" title="' + x[2] + '">' + x[1] + '</button>'; }).join('') : '') + '<button type="button" class="sec" data-bor>' + T('Borrar', 'Erase') + '</button></div>' +
        '<p class="cuenta" aria-live="polite"></p><span class="sr-only lee" aria-live="polite"></span><div class="acc"><button type="button" class="sec" data-son="mio"></button><button type="button" class="pri" data-corr aria-disabled="true">' + T('Corregir', 'Check') + '</button></div><p class="av" role="status"></p></div>';
      qa('.pent').forEach(conectar); botones(); q('[data-son=ent]').focus({ preventScroll: true }); aLaVista();
      N.trasPintar(function () { pintar(); qa('[data-fig]').forEach(tarjeta); });
    }
    /* La figura sola, centrada en su tarjeta */
    function tarjeta(b) {
      var F = FIG[b.dataset.fig], sv = N.dibujarSync(b, { clave: 'sol', sinClave: true, sinBarraFinal: true, compases: [[F.s ? { silencio: true, d: F.d, puntillo: !!F.p } : { key: 'a/4', d: F.d, puntillo: !!F.p, plica: 'up' }]] }, { escala: 0.95, separacion: 0.3, id: contId + 't' + b.dataset.fig, alt: '' }).elemento;
      Array.prototype.forEach.call(sv.querySelectorAll('.staff > path'), function (x) { x.style.display = 'none'; });
      if (F.t) b.insertAdjacentHTML('beforeend', '<i>3</i>');
      sv.style.maxWidth = 'none'; var z = sv.querySelector('g.note, g.rest').getBoundingClientRect(), c = b.getBoundingClientRect();
      sv.style.transform = 'translate(' + (c.left + c.width / 2 - z.left - z.width / 2) + 'px,' + (c.top + c.height / 2 - z.top - z.height / 2) + 'px)';
    }
    /* Ritmo: compases con las mismas figuras (los silencios, por el hueco que dejan). Altura: las notas de cada compás, por orden, sin mirar el ritmo:
       así un fallo de ritmo no cuenta también como fallo de altura. Se busca la mayor coincidencia posible (si sobran o faltan notas). */
    var ritmo = function (c) { var o = [], u = 0; c.forEach(function (e) { if (FIG[e.f].s) { u += FIG[e.f].u; return; } if (u) o.push('-' + u); u = 0; o.push(e.f); }); if (u) o.push('-' + u); return o.join(); };
    function juzgar() {
      var r = { rit: 0, ritDe: 0, alt: 0, altDe: 0 };
      p.juicio = p.mias.map(function (c, i) {
        if (dado(i)) return [];
        var ok = p.m.cs[i], calla = {}, t = 0, lista = function (c) { var u = 0, o = []; c.forEach(function (e, j) { if (e.n) o.push({ e: e, u: u, j: j }); u += FIG[e.f].u; }); return o; };
        ok.forEach(function (e) { for (var k = 0; k < FIG[e.f].u; k++) calla[t++] = !!FIG[e.f].s; });
        var A = lista(c), B = lista(ok), V = [], col = {}, x, y, vale = function (a, b) { return a.e.n.d !== b.e.n.d || a.e.n.a !== b.e.n.a ? 0 : a.u === b.u && a.e.f === b.e.f ? 1001 : 1000; };
        for (x = A.length; x >= 0; x--) { V[x] = []; for (y = B.length; y >= 0; y--) V[x][y] = x === A.length || y === B.length ? 0 : Math.max(V[x + 1][y], V[x][y + 1], vale(A[x], B[y]) ? vale(A[x], B[y]) + V[x + 1][y + 1] : 0); }
        for (x = y = 0; x < A.length && y < B.length;) { var v = vale(A[x], B[y]); if (v && V[x][y] === v + V[x + 1][y + 1]) { col[A[x].j] = v > 1000 ? VERDE : AZUL; r.alt++; x++; y++; } else if (V[x][y] === V[x + 1][y]) x++; else y++; }
        r.altDe += B.length; r.ritDe++; if (ritmo(c) === ritmo(ok)) r.rit++;
        var pos = 0; return c.map(function (e, j) {
          var de = pos, si = true; pos += FIG[e.f].u; if (e.n) return col[j] || ROJO;
          for (var k = de; k < pos; k++) si = si && calla[k]; return si ? VERDE : ROJO;
        });
      });
      return r;
    }
    /* Las filas ya corregidas. Con un compás por fila, cada una lleva su rótulo: si no, el segundo compás del alumno parece parte de la solución. */
    function corregidas(todo) {
      var rot = function (t) { return '<div class="sc"><span>' + t + '</span></div>'; };
      return listar(NC / p.pf, function (k) {
        var c = k * p.pf + 1, r = p.pf === 1 ? T('Compás ', 'Measure ') + c : T('Compases ', 'Measures ') + c + '\u2011' + (c + 1);
        return todo ? (p.pf === 1 && k % 2 ? '' : rot(p.pf === 1 ? T('Compases ', 'Measures ') + c + '\u2011' + (c + 1) : r)) + filaHTML(k, true) : rot(r + T(' · lo tuyo', ' · yours')) + filaHTML(k) + rot(T('Lo correcto', 'Correct answer')) + filaHTML(k, true);
      });
    }
    /* Al girar el móvil puede cambiar cuántos compases caben por fila: se rehacen las filas sin perder lo escrito. */
    function ajustar() {
      if (porFila() === p.pf) return repintar();
      p.pf = porFila(); p.geo = {}; p.geoB = {};
      if (p.hecho) q('.vis').innerHTML = corregidas(!q('[data-son=tuyo]'));
      else qa('[data-sec]').forEach(function (S) { Array.prototype.forEach.call(S.querySelectorAll('.pent'), function (x) { S.removeChild(x); }); S.querySelector('.sc').insertAdjacentHTML('afterend', filasDe(+S.dataset.sec, filaHTML)); Array.prototype.forEach.call(S.querySelectorAll('.pent'), conectar); });
      repintar();
    }
    function corregir() {
      if (p.hecho || p.mias.some(function (c) { return ocupa(c) < cap(); })) return;
      parar(); p.hecho = true; p.sel = null; var r = juzgar(), todo = r.rit === r.ritDe && r.alt === r.altDe, ult = J.n >= J.nv.test;
      J.rit += r.rit; J.ritDe += r.ritDe; J.alt += r.alt; J.altDe += r.altDe; if (todo) J.bien++;
      wrap.innerHTML = '<div class="tm-card">' + cabecera() + '<div class="fb ' + (todo ? 'ok' : 'ko') + '" role="status"><strong>' + (todo ? T('✓ ¡Dictado perfecto!', '✓ Perfect dictation!') : T('Ritmo: ', 'Rhythm: ') + r.rit + T(' de ' + r.ritDe + (r.ritDe > 1 ? ' compases' : ' compás') + ' bien · Altura: ', ' of ' + r.ritDe + ' measures right · Pitch: ') + r.alt + T(' de ', ' of ') + r.altDe + T(' notas bien', ' notes right')) + '</strong></div>' +
        '<div class="acc"><button type="button" class="pri" data-sig>' + (ult ? T('Ver resultado →', 'See results →') : T('Siguiente →', 'Next →')) + '</button></div><div class="acc">' + (todo ? '' : '<button type="button" class="sec" data-son="tuyo"></button>') + '<button type="button" class="sec" data-son="bien"></button>' + (todo ? '' : '<button type="button" class="sec" data-son="comp"></button>') + '</div>' +
        '<div class="vis">' + corregidas(todo) + '</div>' +
        (todo ? '' : '<p class="ley"><b style="color:' + VERDE + '">' + T('Verde', 'Green') + '</b>: ' + T('bien', 'right') + ' · <b style="color:' + AZUL + '">' + T('azul', 'blue') + '</b>: ' + T('altura bien, ritmo mal', 'right pitch, wrong rhythm') + ' · <b style="color:' + ROJO + '">' + T('rojo', 'red') + '</b>: ' + T('altura mal, nota que sobra o silencio mal puesto', 'wrong pitch, extra note or misplaced rest') + '</p>') + '<p class="av" role="status"></p></div>';
      botones(); q('[data-sig]').focus({ preventScroll: true }); aLaVista(); repintar();
    }
    function resultado() {
      var sube = (J.rit / J.ritDe + J.alt / J.altDe) / 2 >= 0.85 && NIVELES[nivel + 1];
      wrap.innerHTML = '<div class="tm-card"><p class="res" role="status"><b>' + J.bien + '/' + J.nv.test + '</b>' + T('dictados perfectos', 'perfect dictations') + '<br>' + T('Ritmo: ', 'Rhythm: ') + J.rit + T(' de ', ' of ') + J.ritDe + T(' compases · Altura: ', ' measures · Pitch: ') + J.alt + T(' de ', ' of ') + J.altDe + T(' notas', ' notes') + '</p><div class="acc">' + (sube ? '<button type="button" class="pri" data-sube>' + T('Pasar al nivel ', 'Go to level ') + (nivel + 2) + '</button>' : '') + '<button type="button" class="' + (sube ? 'sec' : 'pri') + '" data-go>' + T('Repetir el nivel', 'Repeat the level') + '</button><button type="button" class="sec" data-ini>' + T('Elegir nivel', 'Choose a level') + '</button></div></div>';
      p = null; q('.pri').focus({ preventScroll: true }); aLaVista();
    }
    wrap.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || b.getAttribute('aria-disabled') === 'true') return; var d = b.dataset;
      if (d.niv) { nivel = +d.niv; qa('[data-niv]').forEach(function (x) { x.setAttribute('aria-pressed', +x.dataset.niv === nivel); }); }
      else if ('go' in d) empezar(); else if (d.son) boton(d.son); else if (d.fig) figura(d.fig); else if (d.alt) alterar(+d.alt); else if ('bor' in d) borrar(); else if ('corr' in d) corregir();
      else if ('sig' in d) siguiente(); else if ('sube' in d) { nivel++; empezar(); } else if ('ini' in d) inicio(true);
    });
    var tam, anchoW = 0; window.addEventListener('resize', function () { clearTimeout(tam); tam = setTimeout(function () { if (wrap.clientWidth === anchoW) return; anchoW = wrap.clientWidth; if (p) ajustar(); }, 200); });
    inicio();
    return { estado: function () { return { J: J, p: p }; } };
  }
  window.tmDictadoRitmicomelodico = motor;
  window.tmDictadoRitmicomelodicoDatos = { NIVELES: NIVELES, TON: TON, FIG: FIG, generar: generar, midi: midi, clave: clave };   // para las pruebas
})();
