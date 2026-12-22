const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { H, F, howTo, crumbs, table, scripts } = require('../ncts');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/non-chord-tones/pedal-point/',
  esPath: '/diccionario-musical/notas-extranas/nota-pedal/',
  title: 'Pedal Point in Music: Tonic, Dominant and Inverted',
  description: 'A pedal point is a note held, usually in the bass, while the chords above it change. Tonic, dominant, inverted and double pedals, with scores and audio.',
  h1: 'Pedal Point',
  crumbs,
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-09', dateModified: '2026-12-09',
  scripts,
  body: `<p>A <strong>pedal point</strong> (or simply <strong>pedal</strong>) is a note that <strong>is held</strong> (sustained or repeated) while the <strong>chords above it change</strong>. It starts as a chord tone of the first chord, clashes with the chords that do not contain it, and becomes a chord tone again at the end. It is almost always in the bass and almost always the <strong>tonic</strong> or the <strong>dominant</strong>. The name comes from the organ, where the organist holds it with a foot on the pedal keyboard.</p>

${F('ped-tonica', 'C major: the bass holds C while I, IV, V7 and I sound above it. Over the V7 chord (G, B, D, F) the bass C is a non-chord tone: it is a tonic pedal.', 'ped')}

<h2>How to recognize a pedal point</h2>
<ul>
  <li>It is a <strong>long or repeated</strong> note that lasts <strong>several chords</strong>.</li>
  <li>At least one of those chords <strong>does not contain it</strong>: there it clashes with the harmony.</li>
  <li>It <strong>begins and ends as a chord tone</strong>.</li>
  <li>When analyzing, the chords above are labeled as if the pedal were not there (so over a dominant pedal the tonic chord is labeled I even though it sounds as a 6/4, and it is not a cadential six-four); the pedal is marked separately with the word <em>pedal</em> and the note.</li>
</ul>
<p class="tm-nota">Convention: here the chords above a dominant pedal are labeled as if the pedal were not there, so the tonic is labeled I even though, with the dominant in the bass, it sounds as a second-inversion (6/4) chord. Some American textbooks would write I 6/4 or V 6-4 there.</p>
<ul>
</ul>
<p>Unlike the other <a href="${H}">non-chord tones</a>, a pedal does not decorate a melody: it is a fixed background over which the harmony moves. If you want a sustained note for practicing intonation, use the <a href="/herramientas/drone/">tuning drone</a>.</p>

<h2>Tonic pedal and dominant pedal</h2>
<p>They have opposite effects. A <strong>tonic pedal</strong>, like the one above, gives a sense of rest and stability: it is typical of <strong>endings</strong> (the last measures of many fugues and preludes rest on the tonic; Bach's Prelude in C major, BWV 846, ends this way) and of openings. A <strong>dominant pedal</strong> creates tension and <strong>announces the return of the tonic</strong>: it is typical of the end of the development in <a href="/diccionario-musical/formas-musicales/forma-sonata/">sonata form</a>, just before the recapitulation, and of passages that prepare a cadence.</p>
${F('ped-dominante', 'C major: the bass holds G through V, I, IV and V. Over the IV chord (F, A, C) the G clashes with the harmony. At the end the bass moves to C. Dominant pedal.')}

<h2>Inverted, inner and double pedals</h2>
<p>A pedal does not have to be in the bass. In the highest voice it is called an <strong>inverted pedal</strong>; in a middle voice, an <strong>inner pedal</strong>.</p>
${F('ped-superior', 'C major: the soprano holds G while I, IV, V and I sound below it. Over the IV chord, the G is a non-chord tone. Inverted pedal.')}
<p>When the tonic and the dominant are held together (the open fifth C – G) we speak of a <strong>double pedal</strong>. It is the drone of the bagpipe and the musette, and appears in many pieces of pastoral character.</p>
${F('ped-doble', 'C major: the bass and tenor hold C and G while I, IV, V7 and I sound above them. Double pedal on tonic and dominant.')}

${howTo}

<h2>Pedal points in the repertoire</h2>
<ul>
  <li>In Beethoven's <a href="/diccionario-musical/formas-musicales/rondo/">Für Elise</a>, the second episode is built over a pedal A that the bass repeats without a break: you can hear it with the score on its page.</li>
  <li>In a <a href="/diccionario-musical/formas-musicales/fuga/">fugue</a> a dominant pedal before the last entry of the subject and a tonic pedal in the final measures are very common.</li>
  <li>In Classical <a href="/diccionario-musical/formas-musicales/forma-sonata/">sonatas</a>, the end of the development often rests on the dominant to prepare the recapitulation.</li>
</ul>

<h2>Practice: find the pedal point</h2>
<p>The <a href="/ejercicios/notas-extranas/nota-pedal/">pedal point exercise</a> gives you four-part chorales in many keys: mark the ones you find, check, and each note explains why it is a chord tone or a non-chord tone. Once you have mastered them all, try the <a href="/ejercicios/notas-extranas/todas/">exercise with all of them mixed</a>.</p>

<h2>Compared with the other non-chord tones</h2>
${table('nota-pedal')}

${faq([
  ['What is a pedal point in music?', 'It is a note held, sustained or repeated, while the chords above it change. It begins and ends as a chord tone and clashes with the chords that do not contain it. It is almost always in the bass.'],
  ['What is a dominant pedal?', 'A pedal point on the fifth degree of the key. It creates tension and announces the return of the tonic; it is typical of the end of the development in sonata form and of passages that prepare a cadence.'],
  ['What is an inverted pedal?', 'A pedal point in the highest voice instead of the bass.'],
  ['Why is it called a pedal point?', 'Because of the organ: the organist holds the low note with a foot on the pedal keyboard while the hands change chords.'],
])}`,
});
