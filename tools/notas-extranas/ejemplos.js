'use strict';
/* Ejemplos de notas extrañas. Los procesa tools/gen-notas-extranas.js (léelo para el formato).
   Voz: «altura/duración» con la duración en negras (1 = negra, .5 = corchea, 2 = blanca); «~» = ligada con la siguiente;
   «:tipo» = la nota extraña que ES (np, npa, fl, ap, ret, ant, esc, ped); «:ret=2-3» pone las cifras a mano.
   Todo lo que no lleva marca tiene que ser nota real: lo comprueba el clasificador del generador, que además busca
   quintas y octavas paralelas en los ejemplos escritos a mano.
   Acordes: [momento en negras desde el principio, grado]. El número romano va siempre en mayúscula, como en el resto de la web.
   SATB: soprano y contralto en el pentagrama 1 (capas 1 y 2), tenor y bajo en el 2.
   Fragmentos de obras («fuente»): copiados nota a nota del MusicXML del corpus de music21 con
   tools/notas-extranas/extraer.py (nunca del MIDI); solo se añaden las marcas y los grados. */
const S = (notas, pedal) => ({ nombre: 'soprano', pent: 1, capa: 1, notas, pedal: !!pedal });
const A = (notas) => ({ nombre: 'contralto', pent: 1, capa: 2, notas });
const T = (notas, pedal) => ({ nombre: 'tenor', pent: 2, capa: 1, notas, pedal: !!pedal });
const B = (notas, pedal) => ({ nombre: 'bajo', pent: 2, capa: 2, notas, pedal: !!pedal });
const DO = { tonica: 'c', modo: 'mayor', sig: '0', compas: [4, 4], tempo: 72 };
const ej = (o) => Object.assign({}, DO, o);
// Armonía más usada: I – IV (1.ª inversión) – V – I en Do mayor
const I_IV6_V_I = [[0, 'I'], [2, 'IV'], [4, 'V'], [6, 'I']];

module.exports = [
  /* ================= hub ================= */
  ej({
    id: 'todas', pagina: 'notas-extranas',
    titulo: { es: 'Frase en Do mayor con seis notas extrañas distintas', en: 'Phrase in C major with six different non-chord tones' },
    voces: [
      S('e5/1 d5/1:np c5/2~ c5/1:ret b4/1 c5/2 c5/1.5 d5/.5:esc b4/2 d5/1:ap c5/3'),
      A('g4/2 a4/2 g4/2 g4/2 a4/2 g4/1 f4/.5 e4/.5:ant e4/4'),
      T('c4/.5 d4/.5:fl c4/1 c4/2 f4/2 e4/2 f4/2 d4/2 c4/4'),
      B('c3/2 f3/2 g3/2 c3/2 f3/2 g3/2 c3/4'),
    ],
    acordes: [[0, 'I'], [2, 'IV'], [4, 'V7'], [6, 'I'], [8, 'IV'], [10, 'V'], [11, 'V7'], [12, 'I']],
  }),
  {
    id: 'bach-103', pagina: 'notas-extranas', tonica: 'b', modo: 'menor', sig: '2s', compas: [4, 4], tempo: 66,
    primerCompas: 3, finIncompleto: true,
    fuente: { es: 'J. S. Bach, coral final de la cantata BWV 103, cc. 3-4', en: 'J. S. Bach, closing chorale of Cantata BWV 103, mm. 3-4' },
    titulo: { es: 'Bach, coral BWV 103/6, compases 3 y 4 (Si menor)', en: 'Bach, chorale BWV 103/6, measures 3 and 4 (B minor)' },
    voces: [
      S('c#5/1 b4/1 e5/1 d5/.5 c#5/.5:ant c#5/2 b4/1'),
      A('f#4/.5 e4/.5:np d4/1 g4/1 f#4/.5 g#4/.5:np a#4/.5 b4/1:fl a#4/.5 f#4/1'),
      T('a#3/1 b3/1 b3/.5 c#4/.5:np d4/.5 e4/.5:np f#4/.5 c#4/.5 f#4/.5 e4/.5:np d4/1'),
      B('f#3/1 g3/.5 f#3/.5:np e3/1 b3/1 f#3/2 b2/1'),
    ],
    acordes: [[0, 'V'], [1, 'VI'], [2, 'IV'], [3, 'I'], [4, 'V'], [6, 'I']],
  },

  /* ================= nota de paso ================= */
  ej({
    id: 'np-descendente', pagina: 'nota-de-paso',
    titulo: { es: 'Nota de paso descendente en la soprano, Do mayor', en: 'Descending passing tone in the soprano, C major' },
    voces: [S('e5/1 d5/1:np c5/2 b4/2 c5/2'), A('g4/2 a4/2 g4/2 g4/2'), T('c4/2 c4/2 f4/2 e4/2'), B('c3/2 f3/2 g3/2 c3/2')],
    acordes: [[0, 'I'], [2, 'IV'], [4, 'V7'], [6, 'I']],
  }),
  ej({
    id: 'np-ascendente', pagina: 'nota-de-paso',
    titulo: { es: 'Nota de paso ascendente en el bajo, Do mayor', en: 'Ascending passing tone in the bass, C major' },
    voces: [S('g4/2 c5/2 c5/1 b4/1 c5/2'), A('e4/2 g4/2 a4/1 g4/1 g4/2'), T('c4/2 c4/2 f4/1 d4/1 e4/2'), B('c3/1 d3/1:np e3/2 f3/1 g3/1 c3/2')],
    acordes: [[0, 'I'], [4, 'IV'], [5, 'V'], [6, 'I']],
  }),
  ej({
    id: 'np-cromatica', pagina: 'nota-de-paso',
    titulo: { es: 'Nota de paso cromática (Do – Do sostenido – Re), Do mayor', en: 'Chromatic passing tone (C – C sharp – D), C major' },
    voces: [S('c5/1 c#5/1:np d5/2 b4/2 c5/2'), A('g4/2 a4/2 g4/2 g4/2'), T('e4/2 f4/2 d4/2 e4/2'), B('c3/2 f3/2 g3/2 c3/2')],
    acordes: [[0, 'I'], [2, 'II'], [4, 'V'], [6, 'I']],
  }),
  ej({
    id: 'np-doble', pagina: 'nota-de-paso',
    titulo: { es: 'Dos notas de paso seguidas (Sol – La – Si – Do), Do mayor', en: 'Two passing tones in a row (G – A – B – C), C major' },
    voces: [S('g4/1 a4/.5:np b4/.5:np c5/2 b4/2 c5/2'), A('e4/2 e4/2 f4/2 e4/2'), T('c4/2 c4/2 d4/2 c4/2'), B('c3/2 a2/2 g2/2 c3/2')],
    acordes: [[0, 'I'], [2, 'VI'], [4, 'V7'], [6, 'I']],
  }),
  ej({
    id: 'np-acentuada', pagina: 'nota-de-paso',
    titulo: { es: 'Nota de paso acentuada: cae a la vez que el acorde, Do mayor', en: 'Accented passing tone: it falls together with the chord, C major' },
    voces: [S('e5/2 d5/2 c5/1:npa b4/1 c5/2'), A('c5/2 a4/2 g4/2 g4/2'), T('g4/2 f4/2 d4/2 e4/2'), B('c3/2 f3/2 g3/2 c3/2')],
    acordes: [[0, 'I'], [2, 'II'], [4, 'V'], [6, 'I']],
  }),
  {
    id: 'bach-180', pagina: 'nota-de-paso', tonica: 'f', modo: 'mayor', sig: '1f', compas: [4, 4], tempo: 66, primerCompas: 4,
    fuente: { es: 'J. S. Bach, coral final de la cantata BWV 180, cc. 4-5', en: 'J. S. Bach, closing chorale of Cantata BWV 180, mm. 4-5' },
    titulo: { es: 'Bach, coral BWV 180/7, compases 4 y 5 (Fa mayor)', en: 'Bach, chorale BWV 180/7, measures 4 and 5 (F major)' },
    voces: [
      S('bb4/1 a4/.5 g4/.5:np f4/.5 g4/.5:np a4/1 g4/2 f4/2'),
      A('f4/1 f4/.5 e4/.5:np d4/.5 e4/.5:np f4/1~ f4/1:ret e4/1 c4/2'),
      T('d4/1 c4/1 d4/1 c4/1 c4/.5 bb3/.25 a3/.25:fl bb3/1 a3/2'),
      B('d3/.5 e3/.5:np f3/1 bb2/1 a2/.5 bb2/.5:np c3/2 f2/2'),
    ],
    acordes: [[0, 'IV'], [1, 'I'], [2, 'IV'], [3, 'I'], [4, 'V7'], [6, 'I']],
  },

  /* ================= floreo ================= */
  ej({
    id: 'fl-superior', pagina: 'floreo',
    titulo: { es: 'Floreo superior en la soprano (Mi – Fa – Mi), Do mayor', en: 'Upper neighbor in the soprano (E – F – E), C major' },
    voces: [S('e5/.5 f5/.5:fl e5/1 c5/2 b4/2 c5/2'), A('g4/2 f4/2 g4/2 g4/2'), T('c4/2 c4/2 d4/2 e4/2'), B('c3/2 a2/2 g2/2 c3/2')],
    acordes: I_IV6_V_I,
  }),
  ej({
    id: 'fl-inferior', pagina: 'floreo',
    titulo: { es: 'Floreo inferior en la soprano (Do – Si – Do), Do mayor', en: 'Lower neighbor in the soprano (C – B – C), C major' },
    voces: [S('e5/2 c5/2 b4/2 c5/.5 b4/.5:fl c5/1'), A('g4/2 f4/2 g4/2 g4/2'), T('c4/2 c4/2 d4/2 e4/2'), B('c3/2 a2/2 g2/2 c3/2')],
    acordes: I_IV6_V_I,
  }),
  ej({
    id: 'fl-cromatico', pagina: 'floreo',
    titulo: { es: 'Floreo cromático en la contralto (Sol – Fa sostenido – Sol), Do mayor', en: 'Chromatic neighbor in the alto (G – F sharp – G), C major' },
    voces: [S('e5/2 c5/2 b4/2 c5/2'), A('g4/.5 f#4/.5:fl g4/1 f4/2 g4/2 g4/2'), T('c4/2 c4/2 d4/2 e4/2'), B('c3/2 a2/2 g2/2 c3/2')],
    acordes: I_IV6_V_I,
  }),
  ej({
    id: 'fl-doble', pagina: 'floreo',
    titulo: { es: 'Doble floreo en la soprano (Mi – Fa – Re – Mi), Do mayor', en: 'Double neighbor in the soprano (E – F – D – E), C major' },
    voces: [S('e5/.5 f5/.5:fl d5/.5:fl e5/.5 c5/2 b4/2 c5/2'), A('g4/2 f4/2 g4/2 g4/2'), T('c4/2 c4/2 d4/2 e4/2'), B('c3/2 a2/2 g2/2 c3/2')],
    acordes: I_IV6_V_I,
  }),
  {
    id: 'bach-266', pagina: 'floreo', tonica: 'e', modo: 'menor', sig: '1s', compas: [3, 4], tempo: 66, primerCompas: 12,
    fuente: { es: 'J. S. Bach, coral BWV 266, cc. 12-13', en: 'J. S. Bach, chorale BWV 266, mm. 12-13' },
    titulo: { es: 'Bach, coral BWV 266, compases 12 y 13 (Mi menor)', en: 'Bach, chorale BWV 266, measures 12 and 13 (E minor)' },
    voces: [
      S('g4/2 g4/1 f#4/3'),
      A('e4/.5 d#4/.5:fl e4/2~ e4/1:ret d#4/2'),
      T('b3/2 b3/1 b3/3'),
      B('e3/1 g3/1 e3/1 b2/3'),
    ],
    acordes: [[0, 'I'], [3, 'V']],
  },

  /* ================= apoyatura ================= */
  ej({
    id: 'ap-superior', pagina: 'apoyatura',
    titulo: { es: 'Apoyatura superior por salto sobre el acorde final, Do mayor', en: 'Upper appoggiatura approached by leap on the final chord, C major' },
    voces: [S('e5/2 c5/2 b4/2 d5/1:ap c5/1'), A('g4/2 f4/2 g4/2 g4/2'), T('c4/2 c4/2 d4/2 e4/2'), B('c3/2 a2/2 g2/2 c3/2')],
    acordes: I_IV6_V_I,
  }),
  ej({
    id: 'ap-inferior', pagina: 'apoyatura',
    titulo: { es: 'Apoyatura inferior por salto que resuelve subiendo (Si – Do), Do mayor', en: 'Lower appoggiatura approached by leap, resolving upward (B – C), C major' },
    voces: [S('e5/2 b4/1:ap c5/1 b4/2 c5/2'), A('g4/2 a4/2 g4/2 g4/2'), T('c4/2 c4/2 f4/2 e4/2'), B('c3/2 f3/2 g3/2 c3/2')],
    acordes: [[0, 'I'], [2, 'IV'], [4, 'V7'], [6, 'I']],
  }),
  ej({
    id: 'ap-doble', pagina: 'apoyatura',
    titulo: { es: 'Cuarta y sexta cadencial (I 6/4 – V): doble apoyatura, Do mayor', en: 'Cadential six-four (I 6/4 – V): double appoggiatura, C major' },
    voces: [S('e5/2 d5/2 e5/1:ap d5/1 e5/2'), A('c5/2 a4/2 c5/1:ap b4/1 c5/2'), T('g4/2 f4/2 d4/2 c4/2'), B('c3/2 f3/2 g3/2 c3/2')],
    acordes: [[0, 'I'], [2, 'II', null, { es: 'II6', en: 'ii6' }], [4, 'V', null, { es: 'I 6/4', en: 'I 6/4' }], [5, 'V'], [6, 'I']],
  }),

  /* ================= retardo ================= */
  ej({
    id: 'ret-4-3', pagina: 'retardo',
    titulo: { es: 'Retardo 4-3 en la cadencia, Do mayor', en: '4-3 suspension at the cadence, C major' },
    voces: [S('e5/2 c5/2~ c5/1:ret b4/1 c5/2'), A('g4/2 f4/2 g4/2 g4/2'), T('c4/2 c4/2 d4/2 e4/2'), B('c3/2 a2/2 g2/2 c3/2')],
    acordes: I_IV6_V_I,
  }),
  ej({
    id: 'ret-9-8', pagina: 'retardo',
    titulo: { es: 'Retardo 9-8 sobre el acorde final, Do mayor', en: '9-8 suspension on the final chord, C major' },
    voces: [S('e5/2 d5/2 d5/2~ d5/1:ret c5/1'), A('c5/2 a4/2 b4/2 g4/2'), T('g4/2 f4/2 d4/2 e4/2'), B('c3/2 f3/2 g3/2 c3/2')],
    acordes: [[0, 'I'], [2, 'II'], [4, 'V'], [6, 'I']],
  }),
  ej({
    id: 'ret-7-6', pagina: 'retardo',
    titulo: { es: 'Retardo 7-6 sobre un acorde en primera inversión, Do mayor', en: '7-6 suspension over a first-inversion chord, C major' },
    voces: [S('c5/2~ c5/1:ret b4/1 c5/1 b4/1 c5/2'), A('g4/2 f4/2 g4/1 g4/1 g4/2'), T('e4/2 d4/2 c4/1 d4/1 e4/2'), B('c3/2 d3/2 e3/1 g3/1 c3/2')],
    acordes: [[0, 'I'], [2, 'VII'], [4, 'I'], [5, 'V'], [6, 'I']],
  }),
  ej({
    id: 'ret-2-3', pagina: 'retardo',
    titulo: { es: 'Retardo en el bajo (2-3), Do mayor', en: 'Bass suspension (2-3), C major' },
    voces: [S('e5/2 d5/2 c5/2 b4/1 c5/1'), A('g4/2 g4/2 g4/2 g4/1 g4/1'), T('c4/2 d4/2 e4/2 d4/1 e4/1'), B('c3/2~ c3/1:ret=2-3 b2/1 c3/2 g2/1 c3/1')],
    acordes: [[0, 'I'], [2, 'V'], [4, 'I'], [6, 'V'], [7, 'I']],
  }),
  ej({
    id: 'ret-ascendente', pagina: 'retardo',
    titulo: { es: 'Retardo ascendente de la sensible (7-8), Do mayor', en: 'Rising suspension of the leading tone (7-8), C major' },
    voces: [S('e5/2 c5/2 b4/2~ b4/1:ret c5/1'), A('g4/2 f4/2 g4/2 g4/2'), T('c4/2 c4/2 d4/2 e4/2'), B('c3/2 a2/2 g2/2 c3/2')],
    acordes: I_IV6_V_I,
  }),

  /* ================= anticipación ================= */
  ej({
    id: 'ant-cadencia', pagina: 'anticipacion',
    titulo: { es: 'Anticipación de la tónica en la soprano, Do mayor', en: 'Anticipation of the tonic in the soprano, C major' },
    voces: [S('e5/2 f5/2 d5/1 b4/.5 c5/.5:ant c5/2'), A('g4/2 a4/2 g4/1 f4/1 e4/2'), T('c4/2 c4/2 b3/1 d4/1 c4/2'), B('c3/2 f3/2 g3/2 c3/2')],
    acordes: [[0, 'I'], [2, 'IV'], [4, 'V'], [5, 'V7'], [6, 'I']],
  }),
  ej({
    id: 'ant-contralto', pagina: 'anticipacion',
    titulo: { es: 'Anticipación en una voz interior (contralto), Do mayor', en: 'Anticipation in an inner voice (alto), C major' },
    voces: [S('e5/2 f5/2 d5/1 b4/1 c5/2'), A('g4/2 a4/2 g4/1 f4/.5 e4/.5:ant e4/2'), T('c4/2 c4/2 b3/1 d4/1 c4/2'), B('c3/2 f3/2 g3/2 c3/2')],
    acordes: [[0, 'I'], [2, 'IV'], [4, 'V'], [5, 'V7'], [6, 'I']],
  }),

  /* ================= escapada ================= */
  ej({
    id: 'esc-superior', pagina: 'escapada',
    titulo: { es: 'Escapada superior en la cadencia (Re – Mi – Do), Do mayor', en: 'Upper escape tone at the cadence (D – E – C), C major' },
    voces: [S('e5/2 d5/2 d5/1 e5/1:esc c5/2'), A('c5/2 a4/2 b4/2 g4/2'), T('g4/2 f4/2 d4/2 e4/2'), B('c3/2 f3/2 g3/2 c3/2')],
    acordes: [[0, 'I'], [2, 'II'], [4, 'V'], [6, 'I']],
  }),
  ej({
    id: 'esc-inferior', pagina: 'escapada',
    titulo: { es: 'Escapada inferior (Re – Do – Mi), Do mayor', en: 'Lower escape tone (D – C – E), C major' },
    voces: [S('e5/2 d5/2 d5/1 c5/1:esc e5/2'), A('c5/2 a4/2 b4/2 c5/2'), T('g4/2 f4/2 d4/2 c4/2'), B('c3/2 f3/2 g3/2 c3/2')],
    acordes: [[0, 'I'], [2, 'II'], [4, 'V'], [6, 'I']],
  }),

  /* ================= nota pedal ================= */
  ej({
    id: 'ped-tonica', pagina: 'nota-pedal',
    titulo: { es: 'Pedal de tónica en el bajo, Do mayor', en: 'Tonic pedal in the bass, C major' },
    voces: [S('e5/2 f5/2 f5/2 e5/2'), A('g4/2 a4/2 g4/2 g4/2'), T('c4/2 c4/2 b3/2 c4/2'), B('c3/8:ped', true)],
    acordes: [[0, 'I'], [2, 'IV'], [4, 'V7'], [6, 'I']],
  }),
  ej({
    id: 'ped-dominante', pagina: 'nota-pedal',
    titulo: { es: 'Pedal de dominante en el bajo antes de la cadencia, Do mayor', en: 'Dominant pedal in the bass before the cadence, C major' },
    voces: [S('d5/2 e5/2 f5/2 d5/2 c5/4'), A('g4/2 g4/2 a4/2 g4/2 e4/4'), T('b3/2 c4/2 c4/2 b3/2 c4/4'), B('g2/8:ped c3/4', true)],
    acordes: [[0, 'V'], [2, 'I'], [4, 'IV'], [6, 'V'], [8, 'I']],
  }),
  ej({
    id: 'ped-superior', pagina: 'nota-pedal',
    titulo: { es: 'Pedal superior (invertida) en la soprano, Do mayor', en: 'Inverted pedal in the soprano, C major' },
    voces: [S('g4/8:ped', true), A('e4/2 f4/2 d4/2 e4/2'), T('c4/2 c4/2 b3/2 c4/2'), B('c3/2 a2/2 g2/2 c3/2')],
    acordes: [[0, 'I'], [2, 'IV'], [4, 'V'], [6, 'I']],
  }),
  ej({
    id: 'ped-doble', pagina: 'nota-pedal',
    titulo: { es: 'Pedal doble de tónica y dominante (Do y Sol), Do mayor', en: 'Double pedal on tonic and dominant (C and G), C major' },
    voces: [S('e5/2 f5/2 f5/2 e5/2'), A('c5/2 a4/2 b4/2 c5/2'), T('g3/8:ped', true), B('c3/8:ped', true)],
    acordes: [[0, 'I'], [2, 'IV'], [4, 'V7'], [6, 'I']],
  }),
];
