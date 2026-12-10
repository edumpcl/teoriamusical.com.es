const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { H, F, howTo, table, scripts } = require('../ncts');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/non-chord-tones/',
  esPath: '/diccionario-musical/notas-extranas/',
  title: 'Non-Chord Tones: Passing Tone, Suspension and More',
  description: 'What non-chord tones are and their types: passing tone, neighbor tone, appoggiatura, suspension, anticipation, escape tone and pedal point, with scores to hear.',
  h1: 'Non-Chord Tones',
  crumbs: [['Music Dictionary', '/diccionario-musical/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-09', dateModified: '2026-12-09',
  scripts,
  body: `<p><strong>Non-chord tones</strong> (also called <strong>nonharmonic tones</strong> or <strong>embellishing tones</strong>) are notes that sound in one voice <strong>without belonging to the chord</strong> of that moment. The notes that do form the chord are the <strong>chord tones</strong>. If the melody moves through a D over a C major chord (C, E, G), that D is a non-chord tone: it is not in the chord, it clashes with it, and it soon moves on to a note that is.</p>

<p>In tonal harmony they almost never appear at random: they are approached and left in a particular way, and that way gives each one its name. Recognizing them is essential for <strong>labeling chords correctly</strong> in an analysis: if you do not set the non-chord tones aside, you will see chords that are not there.</p>

<h2>Six non-chord tones in one phrase</h2>

<p>This phrase in C major has a passing tone, a neighbor tone, a suspension, an escape tone, an anticipation and an appoggiatura. Each one has its own color and abbreviation:</p>

${F('todas', 'Four-part phrase in C major with six non-chord tones. Each type has its own color: tap any note to see what it is and why.', 'todos')}

${howTo}

<h2>Types of non-chord tones</h2>

<p>To classify a non-chord tone you only need to look at three things: <strong>how it is approached</strong> (from the previous note in the same voice), <strong>how it is left</strong> (to the next note), and <strong>where it falls in the measure (UK: bar)</strong>: together with the chord or after it.</p>

${table(null)}

<p>Names vary a little between textbooks. The neighbor tone is also called an <em>auxiliary tone</em> or <em>auxiliary note</em>; Spanish-language manuals say <em>floreo</em> or <em>bordadura</em>, and some use <em>nota de adorno</em> for any non-chord tone. The escape tone is also known by its French name <em>échappée</em>, and not every book defines it in the same way (see its page).</p>
<p class="tm-nota"><strong>A note on conventions.</strong> This site follows the Spanish conservatory tradition, so a few choices may differ from the American textbooks you know: the cadential six-four is labeled I 6/4 (many American books write V 6-4 or “Cad 6/4”), the tonic over a dominant pedal is labeled I, and the escape tone follows the definition explained on its page. Each page says where this matters. Roman numerals in the scores follow American usage: upper case for major, lower case for minor, ° for diminished.</p>

<h2>Accented and unaccented</h2>

<p>Metric position splits non-chord tones into two families worth telling apart from the start:</p>
<ul>
  <li><strong>Unaccented</strong>: the <a href="${H}nota-de-paso/">passing tone</a>, the <a href="${H}floreo/">neighbor tone</a>, the <a href="${H}escapada/">escape tone</a> and the <a href="${H}anticipacion/">anticipation</a>. They sound <strong>after</strong> the chord has arrived, on the weak part of the beat, and decorate the way from one chord tone to another. You hear them in passing.</li>
  <li><strong>Accented</strong>: the <a href="${H}apoyatura/">appoggiatura</a> and the <a href="${H}retardo/">suspension</a> (and the accented passing tone). They sound <strong>together with the chord</strong>, on the strong part, and take the place of the chord tone, which arrives later. The dissonance is much more audible: these are the most expressive non-chord tones.</li>
</ul>
<p>The <a href="${H}nota-pedal/">pedal point</a> is different: it is not a short decorating note but a long one (almost always in the bass) held while the chords above it change.</p>

<h2>How to analyze non-chord tones step by step</h2>
<ol>
  <li><strong>Label the chords</strong> on the strong beats, which is where the harmony usually changes. A note that lasts only half a beat rarely makes a new chord.</li>
  <li><strong>Mark the notes that do not belong</strong> to the chord sounding at that moment.</li>
  <li>For each one, look at the <strong>previous and next note</strong> in the same voice: is it approached by step, by leap, or is it the same note repeated or tied? Is it left by step, by leap, or repeated?</li>
  <li>Check <strong>whether it sounds with the chord or after it</strong>, and name it with the table.</li>
</ol>
<p>Sometimes two readings are possible, and both can be defended. The best-known case is the cadential six-four chord: it can be labeled as a tonic chord in second inversion or as the dominant with a <a href="${H}apoyatura/">double appoggiatura</a>. Another one: a note that joins two chord tones by step but falls on the strong beat is an accented passing tone for some authors and an appoggiatura for others.</p>

<h2>A real example: a Bach chorale</h2>

<p>Bach's chorales are the classic material for learning to analyze non-chord tones, because the four voices move very independently. In this excerpt there are six passing tones in the alto, tenor and bass, an anticipation in the soprano and a neighbor tone in the alto. Look at the fourth beat of the first measure: over the B minor chord, three voices move at once and none of the three new notes belongs to the chord.</p>

${F('bach-103', 'J. S. Bach, closing chorale of Cantata BWV 103 (mm. 3-4), in B minor. Score from the music21 corpus. Tap each colored note to see what it is and why.', 'todos')}

<h2>Non-chord tones and ornaments</h2>

<p>Non-chord tones should not be confused with <a href="/diccionario-musical/ornamentos-musicales/">ornaments</a>. An ornament (a trill, a mordent, a turn, or an appoggiatura written as a small note) is a <strong>performance sign</strong>: it tells the player to add some notes. A non-chord tone is a <strong>category of harmonic analysis</strong>: it describes how a written note relates to the chord. They share one name, appoggiatura, because the small-note appoggiatura sounds precisely like a harmonic appoggiatura: a dissonance on the strong beat that resolves by step.</p>

<h2>What they are for</h2>
<ul>
  <li><strong>They make melodies flow</strong>: without passing tones, a melody using only chord tones would always move by leap.</li>
  <li><strong>They create tension and release</strong>: the clash with the chord and its resolution is one of the engines of tonal music, as explained in <a href="/diccionario-musical/intervalos/intervalos-consonantes-y-disonantes/">consonant and dissonant intervals</a>.</li>
  <li><strong>They keep the rhythm going</strong>: when one voice stops, another moves with a passing or neighbor tone, and the music does not stand still.</li>
  <li><strong>They are expressive</strong>: the appoggiatura and the suspension, which delay the expected note, account for much of the emotion of a cadence.</li>
</ul>

<h2>Non-chord tone exercises</h2>
<p>To practice, the <a href="/ejercicios/notas-extranas/">non-chord tone exercises</a> have one for each type and one with all of them mixed: four-part chorales with the Roman numerals of the chords, where you find the non-chord tones and check your answers instantly.</p>

<h2>Each type on its own page</h2>
<ul>
  <li><a href="${H}nota-de-paso/">Passing tone</a>: ascending, descending, chromatic, double and accented.</li>
  <li><a href="${H}floreo/">Neighbor tone</a>: upper, lower, chromatic and double neighbor.</li>
  <li><a href="${H}apoyatura/">Appoggiatura</a>: upper, lower and double appoggiatura (the cadential six-four).</li>
  <li><a href="${H}retardo/">Suspension</a>: preparation, suspension and resolution; 4-3, 7-6, 9-8, bass suspension and rising suspension.</li>
  <li><a href="${H}anticipacion/">Anticipation</a>: the note that arrives early, typical of cadences.</li>
  <li><a href="${H}escapada/">Escape tone</a>: step, then leap in the opposite direction.</li>
  <li><a href="${H}nota-pedal/">Pedal point</a>: tonic, dominant, inverted and double pedal.</li>
</ul>
<p>To practice chords before analyzing, try the <a href="/ejercicios/cifrado-romano/">Roman numeral exercise</a> and the <a href="/ejercicios/funciones-tonales/">harmonic functions exercise</a>.</p>

${faq([
  ['What are non-chord tones in music?', 'They are notes that sound in one voice without belonging to the chord of that moment. They are the opposite of chord tones and are classified by how they are approached, how they are left and where they fall in the measure.'],
  ['What are the types of non-chord tones?', 'The main ones are the passing tone, the neighbor tone, the appoggiatura, the suspension, the anticipation, the escape tone and the pedal point.'],
  ['What is the difference between a passing tone and a neighbor tone?', 'Both are approached and left by step on a weak beat, but a passing tone keeps going in the same direction to another note (C, D, E), while a neighbor tone returns to the note it left (C, D, C).'],
  ['What is the difference between an appoggiatura and a suspension?', 'Both are accented dissonances that resolve by step. A suspension is prepared: it is a note of the previous chord that is held. An appoggiatura arrives unprepared, by leap or by step from another note.'],
])}`,
});
