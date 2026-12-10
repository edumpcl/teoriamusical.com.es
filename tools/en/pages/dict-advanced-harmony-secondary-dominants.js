const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { D, F, C, EXPL, NOTE, crumbs, scripts } = require('../chromatic');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/advanced-harmony/secondary-dominants/',
  esPath: '/diccionario-musical/armonia-avanzada/dominantes-secundarias/',
  title: 'Secondary Dominants: What They Are and How to Use Them',
  description: 'What a secondary dominant is: the dominant of another degree (V7/V, V7/ii, V7/vi…). How to build it, how it resolves and how to label it, with audio.',
  h1: 'Secondary Dominants',
  crumbs,
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-10', dateModified: '2026-12-10',
  scripts,
  body: `<p>A <strong>secondary dominant</strong> is the <strong>dominant chord of a degree other than the tonic</strong>. In C major the “main” dominant is G – B – D – F (V7), which resolves to C. But any other major or minor chord in the key can have its own dominant too: D – F♯ – A – C is the dominant of G, so it is called the <strong>dominant of the dominant</strong> and labeled <strong>V7/V</strong>.</p>

${F('V7-V', 'C', 'C major: I – V7/V – V – I. F♯ is the leading tone of G: it rises a half step; the seventh (C) falls to B.')}

${NOTE}

<p>A secondary dominant brings in a note from outside the key: the <strong>leading tone</strong> of the degree it goes to. When we hear it, that degree sounds for a moment as if it were the tonic. This is called <strong>tonicizing</strong> a degree, and it is the most common chromatic device in tonal music.</p>

<h2>How to build a secondary dominant</h2>
<ol>
  <li>Choose the <strong>target degree</strong>: the chord you want to strengthen.</li>
  <li>Find the note a <strong>perfect fifth above</strong> its root: it will be the root of the secondary dominant.</li>
  <li>Build a <strong>major triad</strong> on it (or a <a href="/diccionario-musical/acordes/acorde-de-septima-de-dominante/">dominant seventh chord</a>: major with a minor seventh), altering whatever notes you need.</li>
</ol>

<p>In C major there are five secondary dominants, one for each major or minor chord of the key other than the tonic:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Target</th><th>Secondary dominant</th><th>Notes</th><th>Altered note</th></tr></thead>
  <tbody>
    <tr><td>ii (D – F – A)</td><td>${C('V7-II', 'C')}</td><td>A – C♯ – E – G</td><td>C♯ (leading tone of D)</td></tr>
    <tr><td>iii (E – G – B)</td><td>${C('V7-II', 'C').replace('/ii<', '/iii<')}</td><td>B – D♯ – F♯ – A</td><td>D♯ (leading tone of E) and F♯</td></tr>
    <tr><td>IV (F – A – C)</td><td>${C('V7-IV', 'C')}</td><td>C – E – G – B♭</td><td>B♭ (the seventh)</td></tr>
    <tr><td>V (G – B – D)</td><td>${C('V7-V', 'C')}</td><td>D – F♯ – A – C</td><td>F♯ (leading tone of G)</td></tr>
    <tr><td>vi (A – C – E)</td><td>${C('V7-VI', 'C')}</td><td>E – G♯ – B – D</td><td>G♯ (leading tone of A)</td></tr>
  </tbody>
</table>
</div>

<p>The <strong>vii°</strong> chord has no secondary dominant: it is diminished and cannot sound like a tonic. Nor does the tonic, of course: its dominant is the main dominant.</p>

<h2>How it resolves</h2>
<p>A secondary dominant moves to its target <strong>just as V7 moves to I</strong>, as if we were in that degree’s key for a moment:</p>
<ul>
  <li>the <strong>third of the chord</strong> is the leading tone of the target degree: it <strong>rises a half step</strong> (it is not doubled);</li>
  <li>the <strong>seventh falls</strong> by step;</li>
  <li>the <strong>bass</strong> rises a fourth or falls a fifth (root to root).</li>
</ul>

${F('V7-II', 'C', 'C major: I – V7/ii – ii – V – I. The soprano C♯ rises to D, the root of ii; the seventh (G) falls to F.')}

${F('V7-VI', 'C', 'C major: I – V7/vi – vi – ii6 – V. G♯ rises to A; the phrase ends on a half cadence.')}

<h3>The dominant of IV: add the seventh</h3>
<p>In a major key, the dominant of IV has the same notes as the tonic (C – E – G is the dominant of F). To make it sound like a secondary dominant it needs its <strong>minor seventh</strong>: adding B♭ turns the tonic chord into V7/IV, which wants to go to IV.</p>
${F('V7-IV', 'C', 'C major: I – V7/IV – IV – V – I. B♭ turns the tonic into the dominant of F; it falls to A.')}

<h3>Inverted, and as a diminished seventh</h3>
<p>Like any dominant, a secondary dominant can be <strong>inverted</strong>. In first inversion the secondary leading tone is in the bass and rises a half step to the root of the target:</p>
${F('V65-V', 'C', 'C major: I – IV – V6/5/V – V – I. The bass F♯ rises to G.')}
<p>The <a href="/diccionario-musical/acordes/acorde-de-septima-disminuida/">diminished seventh chord</a> built on the leading tone of the target is also used as a secondary dominant: <strong>vii°7/V</strong> (F♯ – A – C – E♭) leads to G with even more tension.</p>
${F('VII7-V', 'C', 'C major: I6 – vii°7/V – V – I. F♯ rises to G and E♭ (the diminished seventh) falls to D.')}

<h2>In minor keys</h2>
<p>In minor, the degrees that can be tonicized are III, iv, V, VI and VII (the natural VII, a whole step below the tonic). The most common are the dominant of iv and the dominant of the dominant:</p>
${F('m-V7-IV', 'am', 'A minor: i – V7/iv – iv – V – i. C♯ (the third of the A major chord) rises to D.')}
<p>The dominant of III in minor has no altered note at all: it is the natural seventh-degree chord with its seventh (in A minor, G – B – D – F), and it resolves to III (C major), the relative major. It shows that what makes a dominant secondary is its <strong>function</strong>, not the accidental.</p>

<h2>How to label it</h2>
<p>Write the dominant symbol, a slash and the degree it goes to: <strong>V7/V</strong>, <strong>V7/ii</strong>, <strong>vii°7/V</strong>. It is read “five-seven of five”, “five-seven of two”, and so on. The target is uppercase or lowercase according to its quality (V7/vi goes to a minor chord). In the Spanish edition of this site the numerals are always uppercase, with stacked figured-bass numbers below the V.</p>

<h2>Secondary dominant explorer</h2>
${EXPL('secundarias', 'V7-V')}
<p><strong>Compare with the diatonic chord</strong> plays the same progression with the chord of the key instead of the secondary dominant (for example, ii instead of V7/V). The difference is exactly the altered note.</p>

<h2>Common mistakes</h2>
<ul>
  <li><strong>Confusing V7/V with ii7.</strong> D – F – A – C is the diatonic ii7; with F♯ it is the dominant of G. Look at the accidental.</li>
  <li><strong>Doubling the secondary leading tone</strong> or leaving it unresolved: the F♯ of V7/V has to rise to G, just like the leading tone of the key.</li>
  <li><strong>Calling a tonicization a modulation.</strong> If the tonicized degree is not confirmed by a cadence and the music goes straight back to the key, there is no modulation. If it settles, there is: see <a href="/diccionario-musical/modulacion/">chromatic modulation</a>.</li>
  <li><strong>Misspelling the altered note.</strong> The leading tone of G is F♯, not G♭: its letter name has to be one step below the target’s.</li>
</ul>

<h2>Practice</h2>
<p>The “Secondary dominants” level of the <a href="/ejercicios/armonia-cromatica/">chromatic chords exercise</a> gives you progressions in every key. To review the main dominant, see the <a href="/diccionario-musical/acordes/acorde-de-septima-de-dominante/">dominant seventh chord</a> and <a href="/diccionario-musical/funciones-tonales/">harmonic functions</a>.</p>

${faq([
  ['What is a secondary dominant?', 'The dominant chord (V or V7) of a degree of the key other than the tonic. For example, in C major, D – F♯ – A – C is the dominant of G (V7/V). It has an altered note, the leading tone of the degree it goes to, which rises a half step when it resolves.'],
  ['What does V7/V mean?', 'Dominant of the dominant: the dominant seventh chord that resolves to the fifth degree. In C major it is D – F♯ – A – C, which goes to G – B – D. It is read “five-seven of five”.'],
  ['How many secondary dominants are there?', 'In a major key, five: those of ii, iii, IV, V and vi. The vii° chord has none because it is diminished. In a minor key, III, iv, V, VI and the natural VII can be tonicized.'],
  ['Is a secondary dominant a modulation?', 'Not necessarily. If it only makes a degree sound like a tonic for a moment and the music stays in the key, it is a tonicization. There is a modulation when the new key settles in, usually with a cadence.'],
])}`,
});
