const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { H, F, howTo, crumbs, table, scripts } = require('../ncts');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/non-chord-tones/neighbor-tone/',
  esPath: '/diccionario-musical/notas-extranas/floreo/',
  title: 'Neighbor Tone in Music: Upper, Lower and Double',
  description: 'A neighbor tone steps away from a chord tone and returns to it. Upper, lower, chromatic and double neighbor tones, with scores you can hear and analyze.',
  h1: 'Neighbor Tone',
  crumbs,
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-09', dateModified: '2026-12-09',
  scripts,
  body: `<p>A <strong>neighbor tone</strong> (also called an <strong>auxiliary tone</strong> or <strong>auxiliary note</strong>) is a <a href="${H}">non-chord tone</a> that <strong>steps away from a chord tone and returns to the same note</strong>. It decorates a repeated note as if it were circling it: E – F – E or C – B – C. It falls on a <strong>weak beat</strong>, after the chord has sounded.</p>

${F('fl-superior', 'C major: the soprano steps up from E to F and back to E. F does not belong to the I chord: it is an upper neighbor.', 'fl')}

<h2>How to recognize a neighbor tone</h2>
<ul>
  <li>It is <strong>approached by step</strong> from a chord tone.</li>
  <li>It <strong>returns by step to that same note</strong> (if it kept going in the same direction it would be a <a href="${H}nota-de-paso/">passing tone</a>).</li>
  <li>It falls on a <strong>weak beat</strong>.</li>
  <li>The note it decorates is usually the same chord tone of the same chord, although sometimes the chord changes when it returns.</li>
</ul>

<h2>Types of neighbor tone</h2>

<h3>Upper and lower neighbor</h3>
<p>Depending on whether it lies above or below the chord tone. The one above is an upper neighbor; this one is a lower neighbor: the soprano decorates the final C with a B.</p>
${F('fl-inferior', 'C major: the soprano steps down from C to B and back to C over the final chord. B is a lower neighbor.')}

<h3>Chromatic neighbor</h3>
<p>The lower neighbor is often a half step (UK: semitone) away, even when the scale does not have that note, so that it sounds like a leading tone to the note it decorates: G – F♯ – G in C major. Notice the natural on the next F: it cancels the sharp within the same measure.</p>
${F('fl-cromatico', 'C major: the alto steps down from G to F sharp and back to G. F sharp is a chromatic lower neighbor.')}

<h3>Double neighbor</h3>
<p>Both neighbors, one after the other, before returning: E – F – D – E. This is a <strong>double neighbor</strong> (also called a neighbor group or changing tones). The second note is reached by the leap of a third, but it is not a different kind of non-chord tone: both circle the same chord tone.</p>
${F('fl-doble', 'C major: the soprano circles E with F (above) and D (below) before returning to it: double neighbor.')}

<h2>A neighbor tone in a Bach chorale</h2>

<p>In this excerpt from a chorale in E minor, the alto decorates its E with a D♯ on the first beat of the measure: a lower neighbor that is also the leading tone of the key. In the next measure the same voice has a <a href="${H}retardo/">4-3 suspension</a>: it holds the E when the dominant arrives and resolves it to D♯.</p>

${F('bach-266', 'J. S. Bach, chorale “Als vierzig Tag nach Ostern war’n”, BWV 266 (mm. 12-13), in E minor. Score from the music21 corpus.', 'fl')}

${howTo}

<h2>Neighbor tone and mordent</h2>
<p>A neighbor tone written out in normal notes and a <a href="/diccionario-musical/ornamentos-musicales/">mordent</a> are very similar: a mordent is exactly a note decorated with its neighbor and back. The difference is in the notation: a mordent is a sign the player realizes, quickly and almost without duration; a neighbor tone is written with its full value and is part of the harmony of the piece.</p>

<h2>Practice: find the neighbor tones</h2>
<p>The <a href="/ejercicios/notas-extranas/floreo/">neighbor tone exercise</a> gives you four-part chorales in many keys: mark the ones you find, check, and each note explains why it is a chord tone or a non-chord tone. Once you have mastered them all, try the <a href="/ejercicios/notas-extranas/todas/">exercise with all of them mixed</a>.</p>

<h2>Compared with the other non-chord tones</h2>
${table('floreo')}

${faq([
  ['What is a neighbor tone in music?', 'It is a non-chord tone that steps away from a chord tone and returns to the same note, like the F in E, F, E over a C major chord. It falls on a weak beat.'],
  ['Is a neighbor tone the same as an auxiliary note?', 'Yes. Neighbor tone is the usual American term; auxiliary tone and auxiliary note are also used, and Spanish-language books say <em>floreo</em> or <em>bordadura</em>.'],
  ['What is a double neighbor?', 'It is the decoration of a chord tone with both of its neighbors, one after the other, before returning to it: E, F, D, E. It is also called a neighbor group or changing tones.'],
  ['What is the difference between a neighbor tone and a passing tone?', 'A neighbor tone returns to the note it left (C, D, C); a passing tone keeps going in the same direction to another note (C, D, E).'],
])}`,
});
