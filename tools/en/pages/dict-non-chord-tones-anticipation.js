const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { H, F, howTo, crumbs, table, scripts } = require('../ncts');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/non-chord-tones/anticipation/',
  esPath: '/diccionario-musical/notas-extranas/anticipacion/',
  title: 'Anticipation in Music: the Note That Arrives Early',
  description: 'An anticipation sounds a note of the next chord early: on a weak beat over the previous chord, then repeated when the new chord arrives. With scores and audio.',
  h1: 'Anticipation',
  crumbs,
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-09', dateModified: '2026-12-09',
  scripts,
  body: `<p>An <strong>anticipation</strong> is a <a href="${H}">non-chord tone</a> that <strong>sounds a note of the next chord early</strong>: it falls on a weak beat, still over the previous chord (to which it does not belong), and <strong>is repeated</strong> when the new chord arrives, where it is a chord tone. It is like arriving a little ahead of time.</p>

${F('ant-cadencia', 'C major: over the V7 chord, the soprano sounds early the C that belongs to the final chord and repeats it when that chord arrives. It is an anticipation.', 'ant')}

<h2>How to recognize an anticipation</h2>
<ul>
  <li>It falls on a <strong>weak beat</strong>, just before the chord changes.</li>
  <li>It <strong>does not belong to the chord</strong> that is sounding, but it <strong>does belong to the next one</strong>.</li>
  <li>It <strong>is repeated</strong>: the next note in that voice is the same (sometimes tied).</li>
  <li>It is usually approached by step, although it can be approached by leap.</li>
</ul>

<h2>The anticipation at the cadence</h2>
<p>Its most typical place is the end of a phrase: the upper voice anticipates the tonic over the dominant chord, as in the example above. In Bach's chorales it appears in cadences of every kind.</p>
<p>It can also be in an inner voice. Here it is the alto that anticipates the E of the final chord:</p>
${F('ant-contralto', 'C major: the alto sounds early, over the V7 chord, the E of the final chord and repeats it when that chord arrives. Anticipation in an inner voice.')}

<h2>An anticipation in a Bach chorale</h2>
<p>In the first measure of this excerpt, in B minor, the soprano moves down from D to C♯ on the last eighth note while the chord is still B minor (B, D, F♯). That C♯ belongs to the next chord, the dominant, and the soprano repeats it when it arrives. At that same moment the alto and tenor have passing tones.</p>
${F('bach-103', 'J. S. Bach, closing chorale of Cantata BWV 103 (mm. 3-4), in B minor. Score from the music21 corpus. Tap each colored note to see what it is and why.', 'ant')}

${howTo}

<h2>Anticipation, suspension and syncopation</h2>
<p>The anticipation is the opposite of the <a href="${H}retardo/">suspension</a>: in a suspension a note of the previous chord stays when it should have gone; in an anticipation a note of the next chord arrives before it should. When the anticipation is tied to its repetition, the rhythmic result is a <a href="/diccionario-musical/compases/sincopa/">syncopation</a>, which is why it is so common in popular music: in jazz and pop the melody constantly arrives ahead of the chord.</p>

<h2>Practice: find the anticipations</h2>
<p>The <a href="/ejercicios/notas-extranas/anticipacion/">anticipation exercise</a> gives you four-part chorales in many keys: mark the ones you find, check, and each note explains why it is a chord tone or a non-chord tone. Once you have mastered them all, try the <a href="/ejercicios/notas-extranas/todas/">exercise with all of them mixed</a>.</p>

<h2>Compared with the other non-chord tones</h2>
${table('anticipacion')}

${faq([
  ['What is an anticipation in music?', 'It is a non-chord tone that sounds a note of the next chord early: it falls on a weak beat over the previous chord, to which it does not belong, and is repeated when the new chord arrives.'],
  ['Where is the anticipation used?', 'Above all at cadences: the upper voice anticipates the tonic over the dominant chord. It is very common in Bach’s chorales.'],
  ['What is the difference between an anticipation and a suspension?', 'They are opposites: an anticipation sounds a note of the next chord early; a suspension holds a note of the previous chord after the harmony has changed.'],
])}`,
});
