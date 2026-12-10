const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { H, F, howTo, crumbs, table, scripts } = require('../ncts');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/non-chord-tones/passing-tone/',
  esPath: '/diccionario-musical/notas-extranas/nota-de-paso/',
  title: 'Passing Tone in Music: Definition, Types and Examples',
  description: 'A passing tone joins two chord tones by step in the same direction. Ascending, descending, chromatic, double and accented passing tones, with scores and audio.',
  h1: 'Passing Tone',
  crumbs,
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-09', dateModified: '2026-12-09',
  scripts,
  body: `<p>A <strong>passing tone</strong> is a <a href="${H}">non-chord tone</a> that <strong>joins two different chord tones by step</strong>, always moving in the <strong>same direction</strong>. It usually falls on a <strong>weak beat</strong> (or the weak part of a beat): the chord has already sounded and the passing tone fills the gap to the next note. It is the most common non-chord tone.</p>

${F('np-descendente', 'C major: the soprano moves down from E to C through D. D does not belong to the I chord (C, E, G): it is a descending passing tone.', 'np')}

<h2>How to recognize a passing tone</h2>
<ul>
  <li>It is <strong>approached by step</strong> from a chord tone.</li>
  <li>It is <strong>left by step in the same direction</strong>, to another chord tone (if it went back to the starting note it would be a <a href="${H}floreo/">neighbor tone</a>).</li>
  <li>It usually falls on a <strong>weak beat</strong>, after the chord has arrived.</li>
  <li>It fills a <strong>third</strong> between two chord tones (C – D – E). If the gap is a fourth, two passing tones in a row are needed.</li>
</ul>

<h2>Types of passing tone</h2>

<h3>Ascending and descending</h3>
<p>Named after the direction. In the example above the passing tone goes down; in this one it goes up in the bass, from C to E, turning the root-position I chord into the same chord in first inversion:</p>
${F('np-ascendente', 'C major: the bass rises from C to E through D, an ascending passing tone.')}

<h3>Chromatic</h3>
<p>When the two chord tones are a whole step (UK: tone) apart, the gap can be filled with the chromatic note in between: C – C♯ – D. A chromatic passing tone adds a lot of color and points to the note it leads to, like a passing leading tone.</p>
${F('np-cromatica', 'C major: the soprano rises from C to D through C sharp, a chromatic passing tone.')}

<h3>Two passing tones in a row</h3>
<p>To join two chord tones a fourth apart you need two passing tones. Here the soprano goes from G to C (from the I chord to the vi chord) through A and B:</p>
${F('np-doble', 'C major: two passing tones in a row, A and B, join the G of the I chord to the C of the vi chord.')}

<h3>Accented passing tone</h3>
<p>If the passing tone falls <strong>together with the chord</strong>, on the strong beat, it is called an accented passing tone. It takes the place of the chord tone, which arrives afterwards, and its dissonance is much more audible. Some textbooks treat it as an <a href="${H}apoyatura/">appoggiatura</a> approached by step.</p>
${F('np-acentuada', 'C major: the soprano moves down from D to B through C just as the V chord arrives. C is an accented passing tone.', 'np')}

<h2>Passing tones in a Bach chorale</h2>

<p>Bach fills the voices of his chorales with passing tones so that they never stand still. In this excerpt there are two pairs of passing tones sounding <strong>together in the soprano and alto, in parallel thirds</strong> (beats 2 and 3 of the first measure), one in the bass at the beginning and another at the end of the measure. At the cadence there is also a <a href="${H}retardo/">4-3 suspension</a> in the alto and a neighbor tone in the tenor.</p>

${F('bach-180', 'J. S. Bach, closing chorale of Cantata BWV 180 (mm. 4-5), in F major. Score from the music21 corpus. Tap each colored note to see what it is and why.', 'np')}

${howTo}

<h2>Common analysis mistakes</h2>
<ul>
  <li><strong>Labeling the passing tone as part of the chord.</strong> In the Bach measure, the eighth-note G in the soprano does not change the chord: the chord stays the same for the whole beat.</li>
  <li><strong>Confusing it with a neighbor tone.</strong> The only difference is where the next note goes: same direction, passing tone; back again, neighbor tone.</li>
  <li><strong>Forgetting passing tones in the bass.</strong> A bass that moves through a non-chord tone does not change the inversion of the chord; the chord is labeled with the bass note on the strong beat.</li>
</ul>

<h2>Practice: find the passing tones</h2>
<p>The <a href="/ejercicios/notas-extranas/nota-de-paso/">passing tone exercise</a> gives you four-part chorales in many keys: mark the ones you find, check, and each note explains why it is a chord tone or a non-chord tone. Once you have mastered them all, try the <a href="/ejercicios/notas-extranas/todas/">exercise with all of them mixed</a>.</p>

<h2>Compared with the other non-chord tones</h2>
${table('nota-de-paso')}

${faq([
  ['What is a passing tone in music?', 'It is a non-chord tone that joins two different chord tones by step and in the same direction, for example the D between C and E over a C major chord. It usually falls on a weak beat.'],
  ['What is an accented passing tone?', 'A passing tone that falls together with the chord, on the strong beat, instead of after it. Its dissonance is more audible and some authors call it an appoggiatura.'],
  ['What is a chromatic passing tone?', 'One that fills a whole step between two chord tones with the chromatic note in between, such as C sharp between C and D.'],
  ['What is the difference between a passing tone and a neighbor tone?', 'A passing tone keeps going in the same direction to another note (C, D, E); a neighbor tone returns to the note it left (C, D, C).'],
])}`,
});
