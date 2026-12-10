const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { D, F, C, EXPL, NOTE, crumbs, scripts } = require('../chromatic');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/advanced-harmony/augmented-sixth-chords/',
  esPath: '/diccionario-musical/armonia-avanzada/sextas-aumentadas/',
  title: 'Augmented Sixth Chords: Italian, French and German',
  description: 'Augmented sixth chords (Italian, French and German): how they are built on the lowered sixth degree, how they resolve to the dominant and how they sound.',
  h1: 'Augmented Sixth Chords: Italian, French and German',
  crumbs,
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-10', dateModified: '2026-12-10',
  scripts,
  body: `<p><strong>Augmented sixth chords</strong> are chromatic predominant chords with an interval of an <strong>augmented sixth</strong> between the bass and another voice. The bass is the <strong>lowered sixth degree</strong> and the other note is the <strong>raised fourth degree</strong>. In A minor: F in the bass and D♯ above. Both notes are a half step from the dominant, one below and one above, so they <strong>resolve outward by half step</strong> to an octave on it (E – E).</p>

${F('It6', 'am', 'A minor: i – iv6 – Italian sixth – V – i. The bass F falls to E and D♯ rises to E: the augmented sixth expands outward to the octave.')}

${NOTE}

<h2>The three types</h2>
<p>All three share the lowered sixth degree (in the bass), the tonic and the raised fourth degree. What tells them apart is the <strong>fourth note</strong>:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Type</th><th>Notes (from the bass)</th><th>In A minor</th><th>Fourth note</th></tr></thead>
  <tbody>
    <tr><td>${C('It6', 'am')} <strong>Italian</strong></td><td>♭6̂ – 1̂ – ♯4̂ (tonic doubled)</td><td>F – A – D♯</td><td>none: it is a three-note chord</td></tr>
    <tr><td>${C('Fr6', 'am')} <strong>French</strong></td><td>♭6̂ – 1̂ – 2̂ – ♯4̂</td><td>F – A – B – D♯</td><td>the second degree</td></tr>
    <tr><td>${C('Al6', 'am')} <strong>German</strong></td><td>♭6̂ – 1̂ – ♭3̂ – ♯4̂</td><td>F – A – C – D♯</td><td>the third degree (of the minor mode)</td></tr>
  </tbody>
</table>
</div>

<p>The names are conventional: theorists gave them, and they have nothing to do with where each one was used.</p>

${F('Fr6', 'am', 'A minor: French sixth. With the added B there are two tritones (F – B and A – D♯): it is the harshest of the three.')}

<h2>The German sixth and parallel fifths</h2>
<p>The German sixth sounds exactly like a <a href="/diccionario-musical/acordes/acorde-de-septima-de-dominante/">dominant seventh chord</a>: F – A – C – D♯ is, to the ear, F – A – C – E♭. That is why it is used to <a href="/diccionario-musical/modulacion/">modulate enharmonically</a>. But that same fifth (F – C) causes a problem when it resolves: going straight to V, F – C moves to E – B and produces <strong>parallel fifths</strong>, the so-called <strong>Mozart fifths</strong>, which Classical composers sometimes allowed. In harmony exercises they are avoided: the German sixth usually goes first to the <strong>cadential six-four</strong> (C is held) and then to V.</p>
${F('Al6', 'am', 'A minor: i – iv6 – German sixth – i6/4 – V. The German sixth goes to the cadential six-four to avoid parallel fifths.')}
<p class="tm-nota">On this site the cadential six-four is labeled as a tonic chord (i6/4 – V). Many American textbooks analyze the same sonority as a dominant with suspensions, V6/4–5/3.</p>

<h2>How they resolve</h2>
<ul>
  <li>The <strong>bass</strong> (lowered sixth degree) <strong>falls a half step</strong> to the dominant.</li>
  <li>The <strong>raised fourth degree rises a half step</strong> to the dominant: it is its leading tone. Neither of them is doubled.</li>
  <li>The tonic is held (if the cadential six-four follows) or falls to the leading tone. In the Italian sixth, where it is doubled, one tonic falls to the leading tone and the other rises to the fifth of V (A → B in A minor).</li>
  <li>In the Italian sixth, with only three notes, the tonic is the note that is doubled.</li>
</ul>

<h2>In a major key</h2>
<p>In major they are built the same way, borrowing the lowered sixth degree (and, in the German sixth, the lowered third as well) from the minor mode: in C major, the Italian sixth is A♭ – C – F♯. The German sixth in major is sometimes spelled with a raised second degree instead of the lowered third (D♯ instead of E♭) when it goes to the cadential six-four, so that D♯ rises to E by step.</p>

<h2>Augmented sixth explorer</h2>
${EXPL('sextas', 'It6')}

<h2>How to label them</h2>
<p>By name, with the augmented sixth figure: <strong>It+6</strong>, <strong>Fr+6</strong> and <strong>Ger+6</strong>. Many textbooks write It6, Fr4/3 and Ger6/5 instead, with the figures of the intervals above the bass. In the Spanish edition of this site they are labeled It+6, Fr+6 and Al+6 (<em>alemana</em> is Spanish for “German”).</p>

<h2>Common mistakes</h2>
<ul>
  <li><strong>Writing a minor seventh instead of the augmented sixth</strong> (E♭ instead of D♯): it sounds the same, but the function is different. The augmented sixth expands outward to the octave; a seventh would fall.</li>
  <li><strong>Doubling the bass or the raised fourth.</strong> They are the two tendency tones.</li>
  <li><strong>Taking the German sixth straight to V</strong> without watching the fifths.</li>
  <li><strong>Inverting the interval.</strong> If the raised fourth is in the bass and the lowered sixth above, the interval becomes a diminished third: it exists, but it is less common.</li>
</ul>

<h2>Practice</h2>
<p>The “Neapolitan and augmented sixths” level of the <a href="/ejercicios/armonia-cromatica/">chromatic chords exercise</a> mixes the three types with the <a href="${D}sexta-napolitana/">Neapolitan sixth</a>. To review augmented intervals, see the <a href="/diccionario-musical/intervalos/intervalos-musicales/">types of intervals</a>.</p>

${faq([
  ['What is an augmented sixth chord?', 'A chromatic predominant chord with an augmented sixth between the bass (lowered sixth degree) and another voice (raised fourth degree). In A minor: F in the bass and D♯. Both notes resolve outward by half step to the octave on the dominant (E – E).'],
  ['What is the difference between the Italian, French and German sixth?', 'The fourth note. All three have the lowered sixth degree, the tonic and the raised fourth; the Italian doubles the tonic, the French adds the second degree and the German the third degree of the minor mode. In A minor: F – A – D♯, F – A – B – D♯ and F – A – C – D♯.'],
  ['Why does the German sixth not go straight to the dominant?', 'Because between the bass and the added note there is a perfect fifth (F – C in A minor) that, moving to V, produces parallel fifths (E – B). So it usually goes through the cadential six-four first.'],
  ['Are augmented sixth chords used in major keys?', 'Yes. The lowered sixth degree (and in the German sixth also the lowered third) is borrowed from the minor mode: in C major, the Italian sixth is A♭ – C – F♯.'],
])}`,
});
