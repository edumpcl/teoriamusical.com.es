const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { F, C, EXPL } = require('../chromatic');
const A = '/diccionario-musical/acordes/';
const NOTE = '<p class="tm-nota">In the scores, the <strong>ninth</strong> (or the thirteenth) is shown in red, like any note outside the key, and the chord has its Roman numeral highlighted. Press ▶ to hear the progression.</p>';
const XS = (lista, ini) => `<div class="tm-xs" data-familia="extendido" data-lista="${lista}" data-tipo="${ini}"></div>`;
module.exports = dictionaryPage({
  path: '/en/music-dictionary/chords/dominant-ninth-chord/',
  esPath: '/diccionario-musical/acordes/acorde-de-novena-de-dominante/',
  title: 'Dominant Ninth Chord: V9, Voicing and Resolution',
  description: 'The dominant ninth chord (V9): major and minor ninth, Roman numerals, four-part voicing and resolution. With scores, audio and an interactive explorer.',
  h1: 'Dominant Ninth Chord',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Chords', A]],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-11', dateModified: '2026-12-11',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'armonia-cromatica-datos', 'armonia-cromatica', 'explorador-septimas-engine'],
  body: `<p>The <strong>dominant ninth chord</strong> is the <a href="${A}acorde-de-septima-de-dominante/">dominant seventh chord</a> with one more third on top: five notes stacked in thirds on the fifth degree. In C major it is <strong>G – B – D – F – A</strong>: A is a <strong>ninth</strong> above the root, hence the name. It is labeled <strong>V9</strong> and, like the dominant seventh, it wants to resolve to the tonic.</p>

${F('V9-M', 'C', 'C major: I – IV – V9 – I. The ninth (A, in red) is in the soprano, above the leading tone, and falls to G; the leading tone rises to C and the seventh (F) falls to E.')}

${NOTE}

<h2>Major ninth and minor ninth</h2>
<p>The ninth of V is the <strong>sixth degree</strong> of the key, so its quality depends on the mode:</p>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Mode</th><th>Notes (in C)</th><th>Ninth</th><th>Interval from leading tone to ninth</th></tr></thead>
  <tbody>
    <tr><td>Major</td><td>G – B – D – F – <strong>A</strong></td><td>major ninth</td><td>minor seventh (B – A)</td></tr>
    <tr><td>Minor</td><td>G – B – D – F – <strong>A♭</strong></td><td>minor ninth</td><td>diminished seventh (B – A♭)</td></tr>
  </tbody>
</table>
</div>
<p>In a minor key the ninth is minor because the sixth degree of the harmonic minor scale is a half step above the dominant. A major key can also use the <strong>minor ninth</strong>, borrowing it from the parallel minor (it is a <a href="/diccionario-musical/armonia-avanzada/intercambio-modal/">borrowed chord</a>): A♭ darkens the dominant without leaving C major.</p>

${F('V9-m', 'cm', 'C minor: i – iv – V9 – i. The minor ninth (A♭) is the sixth degree of C minor; it falls to G.')}

${F('V9b-M', 'C', 'C major: I – ii6 – V♭9 – I. A♭ is borrowed from the minor mode, so the label shows the flat.')}

<h2>How to label it</h2>
<p>In Roman numeral analysis the dominant ninth in root position is labeled ${C('V9-M', 'C')}. In a minor key the label is the same, because the ninth (A♭ in C minor) is already in the key signature. When the ninth carries an accidental that is not in the key signature, the label shows it: the minor ninth in a major key is ${C('V9b-M', 'C')}.</p>
<p>In <strong>lead-sheet chord symbols</strong>, the number 9 includes the seventh: <strong>G9</strong> is G – B – D – F – A, and with a minor ninth it is written <strong>G7♭9</strong>. There is more on this at the end of the page.</p>
<p class="tm-nota">Spanish harmony textbooks label it with stacked figures, V with 9, 7 and + (the + marks the leading tone); that is the label used in the Spanish version of this page and in the Roman numeral exercise.</p>

<h2>Four-part voicing</h2>
<p>The chord has five notes, but textbook harmony is written in four parts, so one has to go. The <strong>fifth</strong> is omitted, since it adds the least: the chord keeps its root, leading tone, seventh and ninth, and no note is doubled. Also:</p>
<ul>
  <li>The <strong>root is in the bass</strong>. The chord can be inverted, but the ninth never goes in the bass.</li>
  <li>The <strong>ninth goes above the leading tone</strong>: it lies a ninth above the root, not a second, and is usually in the soprano.</li>
  <li>The leading tone, the seventh and the ninth are tendency tones: they are not doubled.</li>
</ul>

<h2>How it resolves</h2>
<p>In the V9 – I cadence every note has its own path, the same as in the dominant seventh plus the ninth:</p>
<ul>
  <li>the <strong>leading tone rises</strong> to the tonic (B → C);</li>
  <li>the <strong>seventh falls</strong> by step (F → E);</li>
  <li>the <strong>ninth falls</strong> by step (A → G, or A♭ → G);</li>
  <li>the root moves to the tonic in the bass (G → C).</li>
</ul>
<p>The ninth can also resolve <strong>before</strong> the chord does: it falls to the root (A → G) over the same bass and the V9 becomes a V7, which then resolves to I. This shows that the ninth is a dissonance added to the dominant seventh.</p>

${F('V9-V7', 'C', 'C major: I – IV – V9 – V7 – I. The ninth (A) falls to the root (G) before the bass moves; then the V7 resolves to I.')}

<h2>Explorer: hear the ninth in its progression</h2>
<p>Choose the chord and the key. With <strong>Compare with V7 (no ninth)</strong> the progression plays with the dominant seventh in the same spot, so you can hear what the ninth adds.</p>
${EXPL('novena', 'V9-M')}

<h2>The ninth without its root: the leading-tone seventh chord</h2>
<p>Take the root away from a dominant ninth chord and four notes stacked in thirds on the leading tone remain. In C major, B – D – F – A is the <a href="${A}acorde-de-septima-de-sensible/">leading-tone seventh chord</a> (half-diminished); with the minor ninth, B – D – F – A♭ is the <a href="${A}acorde-de-septima-disminuida/">diminished seventh chord</a>. That is why some textbooks explain these two chords as a <strong>rootless dominant ninth</strong>: they have the same dominant function and resolve to the tonic in the same way.</p>

<h2>Ninth chord or suspension</h2>
<p>Not every ninth above the bass is a ninth chord. If the ninth is prepared in the previous chord and soon falls to the octave, it is a <a href="/diccionario-musical/notas-extranas/retardo/">9-8 suspension</a>: a non-chord tone that resolves within the same chord. We speak of a ninth chord when the ninth belongs to the chord and resolves with it, as in the examples on this page. As an interval, the ninth is a <a href="/diccionario-musical/intervalos/intervalos-simples-y-compuestos/">compound second</a> (a second plus an octave).</p>

<h2>The ninth in lead-sheet chord symbols</h2>
<p>In jazz and popular music the ninth is added to many chords, not just the dominant. The symbol tells you which seventh the chord has and which ninth:</p>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Symbol</th><th>Notes (on C)</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><strong>C9</strong></td><td>C – E – G – B♭ – D</td><td>dominant ninth: minor seventh and major ninth</td></tr>
    <tr><td><strong>C7♭9</strong></td><td>C – E – G – B♭ – D♭</td><td>dominant with a minor ninth</td></tr>
    <tr><td><strong>C7♯9</strong></td><td>C – E – G – B♭ – D♯</td><td>dominant with an augmented ninth</td></tr>
    <tr><td><strong>Cmaj9</strong></td><td>C – E – G – B – D</td><td>major chord with a <a href="${A}acorde-de-septima-mayor/">major seventh</a> and a ninth</td></tr>
    <tr><td><strong>Cm9</strong></td><td>C – E♭ – G – B♭ – D</td><td>minor chord with a <a href="${A}acorde-de-septima-menor/">minor seventh</a> and a ninth</td></tr>
    <tr><td><strong>Cadd9</strong></td><td>C – E – G – D</td><td>triad with an added ninth, no seventh</td></tr>
  </tbody>
</table>
</div>
<p>Choose the type and the root; each note is colored by its function:</p>
${XS('9,7b9,7#9,maj9,m9,add9', '9')}
<p>Keep stacking thirds above the ninth and you get the eleventh and the thirteenth: the <a href="${A}acordes-extendidos/">extended chords</a>.</p>

<h2>Common mistakes</h2>
<ul>
  <li><strong>Placing the ninth below the leading tone</strong>, or a second above the root: it sounds like a clashing second, not a ninth.</li>
  <li><strong>Omitting the leading tone or the seventh</strong> instead of the fifth: without them the chord loses its dominant function.</li>
  <li><strong>Moving the ninth up.</strong> The ninth falls by step; if it rises, it sounds unresolved.</li>
  <li><strong>Mixing up C9 and Cadd9</strong>: a plain 9 in a chord symbol includes the seventh; add9 does not.</li>
</ul>

<h2>Practice</h2>
<p>In the <a href="/ejercicios/cifrado-romano/">Roman numeral exercise</a>, the <strong>Dominant ninth</strong> level mixes V9 with V7 and VII7: you recognize it on the staff or write it from its label.</p>

${faq([
  ['What is a dominant ninth chord?', 'It is the dominant seventh chord with a ninth on top: five notes stacked in thirds on the fifth degree. In C major it is G – B – D – F – A. It is labeled V9 and resolves to the tonic.'],
  ['What is the difference between a major and a minor ninth?', 'The ninth is the sixth degree of the key. In a major key it is a major ninth above the dominant (A over G in C major); in a minor key, a minor ninth (A♭ over G in C minor). A major key can also use the minor ninth, borrowed from the parallel minor.'],
  ['Which note is omitted in a four-part ninth chord?', 'The fifth. That leaves the root in the bass, the leading tone, the seventh and the ninth, with no doubled note. The ninth goes above the leading tone, a ninth above the root.'],
  ['How does the ninth resolve?', 'It falls by step: to the fifth of the tonic chord (A → G in C major), while the leading tone rises and the seventh falls. It can also fall to the root first, turning the V9 into a V7.'],
  ['How is it related to the leading-tone seventh chord?', 'The leading-tone seventh chord is a dominant ninth without its root: in C major, B – D – F – A. With the minor ninth (A♭) you get the diminished seventh chord.'],
])}`,
});
