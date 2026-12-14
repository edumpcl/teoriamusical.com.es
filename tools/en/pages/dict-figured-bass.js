const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const fig = (id, txt) => `<figure class="tm-ea-ej" data-ej="${id}" data-modo="bajo"><figcaption>${txt}</figcaption></figure>`;
module.exports = dictionaryPage({
  path: '/en/music-dictionary/figured-bass/',
  esPath: '/diccionario-musical/bajo-cifrado/',
  title: 'Figured Bass: What It Is, How to Read and Realize It',
  description: 'What figured bass is, what 6, 6/4, 7, 6/5, 4/3 and 4/2 mean, how accidentals work in the figures, and how to realize a figured bass in four parts.',
  h1: 'Figured Bass',
  crumbs: [['Music Dictionary', '/diccionario-musical/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-12', dateModified: '2026-12-12',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'enlace-acordes'],
  body: `<p>A <strong>figured bass</strong> is a bass line with numbers (the <strong>figures</strong>) that show the chords sounding above it. It was born in the Baroque with the <strong>basso continuo</strong>: the harpsichord or organ player read only the bass and its figures and improvised the harmony. Today it is still one of the usual ways to set harmony exercises (the other is to give the soprano): you are given a figured bass and you have to <strong>realize</strong> it, that is, write the missing voices.</p>

<h2>What the figures mean</h2>
<p>Each figure is an <strong>interval counted up from the bass</strong>, normally reduced to within the octave (9 and 10 appear only when the octave matters): a 6 means there is a sixth above the bass. The notes come from the key (the key signature says whether they are altered). Since writing every interval would be long, figures are abbreviated: only what tells one chord from another is written.</p>

<h2>Figures for triads</h2>
<ul>
  <li><strong>No figure</strong> (5/3 in full): a third and a fifth above the bass. The bass is the root: <strong>root position</strong>.</li>
  <li><strong>6</strong> (6/3): a sixth and a third. The bass is the third of the chord: <strong>first inversion</strong>. The root is a sixth above the bass.</li>
  <li><strong>6/4</strong>: a sixth and a fourth. The bass is the fifth of the chord: <strong>second inversion</strong>. The root is the fourth.</li>
</ul>
${fig('triadas-cifras', 'The C major chord in root position (no figure), in first inversion (6) and in second inversion (6/4).')}

<h2>Figures for the dominant seventh</h2>
<p>A seventh chord has four notes, so it has root position and three inversions. The full and abbreviated figures are:</p>
<ul>
  <li><strong>7</strong> (7/5/3): root position.</li>
  <li><strong>6/5</strong> (6/5/3): first inversion; the bass is the leading tone (UK: leading note).</li>
  <li><strong>4/3</strong> (6/4/3): second inversion.</li>
  <li><strong>4/2</strong> or <strong>2</strong> (6/4/2): third inversion; the bass is the seventh, which will fall by step.</li>
</ul>
${fig('septima-cifras', 'The dominant seventh of C major in root position and its three inversions: 7, 6/5, 4/3 and 4/2.')}

<h2>Accidentals in the figures</h2>
<p>An accidental next to a figure alters that note (♯6: the sixth, raised), and an <strong>accidental on its own</strong> refers to the third: a ♯ under E in A minor asks for G♯. A slash through a figure, or a + next to it, also means the note is raised. In minor keys this is how the leading tone is shown: V is figured ♯ (or ♮ in flat keys), V7 is 7/♯, V4/3 is ♯6/4/3 and V4/2 is ♯4/2.</p>
<p>Many Spanish conservatories (and the Spanish version of this site) use a variant: a <strong>+</strong> always marks the leading tone, even in major keys (V +, 7/+, +6, +4), and a slashed number marks a diminished interval, not a raised one (the slashed 5 of the 6/5 chord).</p>
<table class="tm-table">
  <thead><tr><th scope="col">Chord</th><th scope="col">Full figures</th><th scope="col">Abbreviated</th><th scope="col">Roman numeral (C major)</th></tr></thead>
  <tbody>
    <tr><td>Triad, root position</td><td>5/3</td><td>no figure</td><td>V</td></tr>
    <tr><td>Triad, first inversion</td><td>6/3</td><td>6</td><td>V6</td></tr>
    <tr><td>Triad, second inversion</td><td>6/4</td><td>6/4</td><td>V6/4</td></tr>
    <tr><td>Dominant seventh</td><td>7/5/3</td><td>7</td><td>V7</td></tr>
    <tr><td>First inversion</td><td>6/5/3</td><td>6/5</td><td>V6/5</td></tr>
    <tr><td>Second inversion</td><td>6/4/3</td><td>4/3</td><td>V4/3</td></tr>
    <tr><td>Third inversion</td><td>6/4/2</td><td>4/2 or 2</td><td>V4/2</td></tr>
  </tbody>
</table>
<p><a href="/ejercicios/cifrado-romano/">Roman numeral analysis</a> combines both: the numeral gives the degree and the figures next to it give the inversion (V6/5, ii6, I6/4).</p>

<h2>How to realize a figured bass</h2>
<ol>
  <li><strong>Find the chord over each note.</strong> Read the interval the figure shows above the bass and find the root: with no figure, the root is the bass; with a 6, the root is a sixth above the bass; with 6/4, a fourth above. That gives you the degree.</li>
  <li><strong>Write the three upper voices</strong> following the rules of <a href="/diccionario-musical/enlace-de-acordes/">voice leading</a>: common tones, minimal motion, no parallel fifths or octaves, a rising leading tone and a falling seventh.</li>
  <li><strong>Check the accidentals:</strong> the raised leading tone in minor and any naturals the figures ask for.</li>
</ol>
${fig('realizacion', 'A figured bass realized in C major: I – vi – ii6 – I6/4 – V7 – I.')}
${fig('realizacion-menor', 'A figured bass in A minor: the ♯ under E asks for the leading tone, G♯.')}
<p>To practice reading the figures and full realizations with automatic feedback, go to the <a href="/ejercicios/bajo-cifrado/">figured bass exercises</a>.</p>
${faq([
  ['What does 6 mean in figured bass?', 'That there is a sixth above the bass (and a third, which is not written). The bass is the third of the chord: the chord is in first inversion and its root is the note a sixth above the bass.'],
  ['What does 6/4 mean?', 'A sixth and a fourth above the bass: the chord is in second inversion and the bass is its fifth. The most common case is the cadential six-four, the I6/4 that comes before the dominant in cadences.'],
  ['What does a sharp on its own mean in figured bass?', 'It raises the third above the bass. In minor keys it marks the leading tone of the dominant chord: under E in A minor, a lone ♯ means G♯. In flat keys the same thing is written with a natural (♮ under G in C minor means B♮).'],
  ['What is the difference between figured bass and basso continuo?', 'Basso continuo is the Baroque practice of accompanying by improvising over a bass; figured bass is the notation that makes it possible, a bass with numbers showing the chords. In harmony, “realizing a figured bass” means writing the missing voices over it.']
])}`,
});
