const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { H, F, howTo, crumbs, table, scripts } = require('../ncts');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/non-chord-tones/suspension/',
  esPath: '/diccionario-musical/notas-extranas/retardo/',
  title: 'Suspension in Music: 4-3, 7-6 and 9-8, with Examples',
  description: 'A suspension holds a note from the previous chord and resolves it by step. Preparation, suspension and resolution; 4-3, 7-6, 9-8 and bass suspensions.',
  h1: 'Suspension',
  crumbs,
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-09', dateModified: '2026-12-09',
  scripts,
  body: `<p>A <strong>suspension</strong> is a <a href="${H}">non-chord tone</a> created when a voice <strong>holds a note from the previous chord</strong> while the next chord arrives, to which it no longer belongs, and only afterwards <strong>resolves by step</strong> (almost always down) to the chord tone. The expected note arrives late.</p>

${F('ret-4-3', 'C major: the soprano C, a chord tone of IV, is tied over when V arrives and resolves down to B. This is a 4-3 suspension.', 'ret')}

<h2>The three stages of a suspension</h2>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Stage</th><th>What happens</th><th>In the example</th></tr></thead>
  <tbody>
    <tr><td><strong>Preparation</strong></td><td>The note sounds as a chord tone of the first chord.</td><td>C in the IV chord (F, A, C).</td></tr>
    <tr><td><strong>Suspension</strong></td><td>The new chord arrives on a strong beat and the note is held (tied or repeated): now it is dissonant.</td><td>C over the V chord (G, B, D).</td></tr>
    <tr><td><strong>Resolution</strong></td><td>The note moves down (or up) by step to the chord tone.</td><td>C moves down to B.</td></tr>
  </tbody>
</table>
</div>
<p>The preparation usually lasts at least as long as the suspension, and the suspension falls on a strong or semi-strong beat (beat 1 or 3 in 4/4), with the resolution on the weak part that follows. If the dissonant note arrives without having sounded before, it is not a suspension but an <a href="${H}apoyatura/">appoggiatura</a>.</p>

<h2>Suspension figures: 4-3, 7-6, 9-8</h2>
<p>Suspensions are named with two numbers: the <strong>interval between the suspended note and the bass</strong>, and the interval <strong>after it resolves</strong>. In the example above, C is a fourth above the bass (G) and resolves to B, a third: a <strong>4-3</strong> suspension, the most common of all. The other usual ones are these:</p>

<h3>9-8 suspension</h3>
<p>A ninth above the bass that resolves to the octave. Here the soprano D is held when the final C chord arrives and moves down to C. This is not a ninth chord: the ninth is a non-chord tone that resolves within the same chord, whereas in a <a href="/diccionario-musical/acordes/acorde-de-novena-de-dominante/">dominant ninth chord</a> the ninth belongs to the chord and resolves with it.</p>
${F('ret-9-8', 'C major: the soprano D, a chord tone of V, is held over the final chord (a ninth above the bass C) and resolves to C (the octave). 9-8 suspension.')}

<h3>7-6 suspension</h3>
<p>A seventh above the bass that resolves to the sixth. It appears over first-inversion chords and, in chains, in long progressions of sixth chords typical of the Baroque.</p>
${F('ret-7-6', 'C major: the soprano C is held when the bass moves up to D (vii° in first inversion) and resolves to B. 7-6 suspension.')}

<h3>Bass suspension (2-3)</h3>
<p>The bass can delay its note too. Then the dissonance is measured from the upper voice that clashes with it: here the bass holds C when the tenor has already moved to D (a second, or ninth), and when the bass moves down to B the distance becomes a third.</p>
${F('ret-2-3', 'C major: the bass holds C when the V chord arrives and resolves down to B. 2-3 suspension in the bass.')}

<h2>Rising suspension</h2>
<p>Most suspensions resolve downward. When the suspended note is the leading tone, it naturally moves up to the tonic: this is a <strong>rising suspension</strong> (also called a retardation), here a 7-8.</p>
${F('ret-ascendente', 'C major: the soprano B, the leading tone, is held over the final chord and resolves up to C. Rising 7-8 suspension.')}

<h2>A 4-3 suspension in a Bach chorale</h2>
<p>Bach ends a great many phrases of his chorales with a 4-3 suspension. In this one, in E minor, the alto holds its E when the bass reaches B (the dominant) and resolves it to D♯, the leading tone. Before that, the same voice has decorated the E with a neighbor tone.</p>
${F('bach-266', 'J. S. Bach, chorale “Als vierzig Tag nach Ostern war’n”, BWV 266 (mm. 12-13), in E minor. Score from the music21 corpus.', 'ret')}

${howTo}

<h2>Suspension and the sus4 chord</h2>
<p>The chord written <strong>sus4</strong> in chord symbols (for example Csus4: C, F, G) is, in origin, a 4-3 suspension without its resolution. In classical music the F has to move down to E; in pop and jazz the suspended chord can stay as it is, as a color of its own. We explain it in <a href="/blog/como-leer-cifrado-de-acordes/">how to read chord symbols</a>.</p>

<h2>Practice: find the suspensions</h2>
<p>The <a href="/ejercicios/notas-extranas/retardo/">suspension exercise</a> gives you four-part chorales in many keys: mark the ones you find, check, and each note explains why it is a chord tone or a non-chord tone. Once you have mastered them all, try the <a href="/ejercicios/notas-extranas/todas/">exercise with all of them mixed</a>.</p>

<h2>Compared with the other non-chord tones</h2>
${table('retardo')}

${faq([
  ['What is a suspension in music?', 'It is a non-chord tone created when a voice holds a note from the previous chord while the next chord arrives, to which it does not belong, and then resolves by step to the chord tone.'],
  ['What does 4-3 suspension mean?', 'That the suspended note is a fourth above the bass and, when it resolves, a third. It is the most common suspension, very typical of cadences over the dominant chord.'],
  ['What are the parts of a suspension?', 'Preparation (the note sounds as a chord tone of the first chord), suspension (it is held when the new chord arrives and becomes dissonant) and resolution (it moves by step to the chord tone).'],
  ['What is the difference between a suspension and an appoggiatura?', 'A suspension is prepared: the note was already sounding in the previous chord. An appoggiatura arrives unprepared. Both fall on the strong beat and resolve by step.'],
])}`,
});
