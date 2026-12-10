const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { H, F, howTo, crumbs, table, scripts } = require('../ncts');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/non-chord-tones/escape-tone/',
  esPath: '/diccionario-musical/notas-extranas/escapada/',
  title: 'Escape Tone (Échappée): Step, Then Leap Away',
  description: 'An escape tone is approached by step and left by leap in the opposite direction. Upper and lower escape tones, the D-E-C cadence and how it differs from others.',
  h1: 'Escape Tone',
  crumbs,
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-09', dateModified: '2026-12-09',
  scripts,
  body: `<p>An <strong>escape tone</strong> (French <em>échappée</em>) is a <a href="${H}">non-chord tone</a> that is <strong>approached by step</strong> from a chord tone and <strong>left by leap in the opposite direction</strong>, usually a third, to another chord tone. It falls on a <strong>weak beat</strong>. The melody seems about to continue in one direction and suddenly “escapes” the other way.</p>

${F('esc-superior', 'C major: over the V chord, the soprano moves up from D to E, which does not belong to the chord, and leaps down a third to the C of the final chord. E is an escape tone.', 'esc')}

<h2>How to recognize an escape tone</h2>
<ul>
  <li>It is <strong>approached by step</strong> from a chord tone.</li>
  <li>It is <strong>left by leap</strong>, almost always a third, <strong>in the opposite direction</strong> to the approach.</li>
  <li>It falls on a <strong>weak beat</strong>.</li>
</ul>
<p>It is the opposite of a passing or neighbor tone, which are always left by step. And it should not be confused with the <a href="${H}anticipacion/">anticipation</a>, which stays on the same note.</p>

<h2>Upper and lower escape tones</h2>
<p>The one above is an upper escape tone: it moves up a step and leaps down. It is the cadential formula <strong>D – E – C</strong> over V – I, very common in Classical-period music. The lower escape tone does the opposite: it moves down a step and leaps up.</p>
${F('esc-inferior', 'C major: over the V chord, the soprano moves down from D to C, which does not belong to the chord, and leaps up a third to the E of the final chord. Lower escape tone.')}

${howTo}

<h2>Not every textbook defines it the same way</h2>
<p>The definition on this page (step to approach, leap in the opposite direction to leave) is the most widespread one. The reverse figure, a weak-beat non-chord tone approached <strong>by leap</strong> and resolved <strong>by step</strong> in the opposite direction, is also called an <em>escape tone</em> by some books. Other authors call that figure an <em>unaccented appoggiatura</em> or an <em>incomplete neighbor</em>, or relate it to the <em>cambiata</em> (nota cambiata) of counterpoint. If your teacher or exam uses one of the two definitions, follow it; what matters is to describe clearly how the note is approached and left.</p>

<h2>The escape tone in the repertoire</h2>
<p>In Bach's chorales the escape tone is much rarer than the passing or neighbor tone, because the voices move almost always by step. It is more typical of Classical and Romantic melodies, where it appears above all at cadences, decorating the move from dominant to tonic.</p>

<h2>Practice: find the escape tones</h2>
<p>The <a href="/ejercicios/notas-extranas/escapada/">escape tone exercise</a> gives you four-part chorales in many keys: mark the ones you find, check, and each note explains why it is a chord tone or a non-chord tone. Once you have mastered them all, try the <a href="/ejercicios/notas-extranas/todas/">exercise with all of them mixed</a>.</p>

<h2>Compared with the other non-chord tones</h2>
${table('escapada')}

${faq([
  ['What is an escape tone in music?', 'It is a weak-beat non-chord tone approached by step from a chord tone and left by leap, usually a third, in the opposite direction.'],
  ['What is the difference between an escape tone and a neighbor tone?', 'A neighbor tone returns by step to the note it left; an escape tone leaves by leap in the opposite direction to another note.'],
  ['What is the difference between an escape tone and an appoggiatura?', 'They are mirror images: the escape tone is approached by step and left by leap, while the appoggiatura is often approached by leap and resolved by step. The escape tone is unaccented; the appoggiatura falls on the strong beat.'],
])}`,
});
