const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { D, F, C, EXPL, NOTE, crumbs, scripts } = require('../chromatic');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/advanced-harmony/modal-mixture/',
  esPath: '/diccionario-musical/armonia-avanzada/intercambio-modal/',
  title: 'Borrowed Chords and Modal Mixture Explained',
  description: 'What a borrowed chord is: a chord taken from the parallel key (minor iv, ♭VI, ♭VII…). Modal mixture and the Picardy third, with scores and audio.',
  h1: 'Borrowed Chords (Modal Mixture)',
  crumbs,
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-10', dateModified: '2026-12-10',
  scripts,
  body: `<p>A <strong>borrowed chord</strong> is a chord taken from the <strong>parallel key</strong>, the one with the same tonic but the opposite mode: in C major, from C minor; in A minor, from A major. The technique is called <strong>modal mixture</strong> (also <strong>modal borrowing</strong> or <strong>mode mixture</strong>). Most often a major key borrows from its parallel minor: the music is still in C major, but it darkens for a moment.</p>

${F('iv', 'C', 'C major: I – IV – iv – I. The A♭, borrowed from C minor, darkens the F chord and falls to G.')}

${NOTE}

<h2>Which chords are borrowed</h2>
<p>C major and C minor share the tonic and the dominant; they differ in the third, sixth and seventh degrees of the scale (E, A and B in major; E♭, A♭ and B♭ in natural minor). The chords that contain one of those notes are the ones that can be borrowed. The most common in major:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Borrowed chord (in C major)</th><th>Notes</th><th>Replaces</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>${C('iv', 'C')} minor iv</td><td>F – A♭ – C</td><td>IV</td><td>The most common: minor plagal cadence (iv – I) or on the way to the dominant</td></tr>
    <tr><td>${C('iio6', 'C')} diminished ii (first inversion)</td><td>D – F – A♭</td><td>ii6</td><td>Predominant; also with a seventh (D – F – A♭ – C, iiø7)</td></tr>
    <tr><td>${C('bVI', 'C')}</td><td>A♭ – C – E♭</td><td>vi</td><td>Before the dominant, or in the deceptive cadence (V – ♭VI)</td></tr>
    <tr><td>${C('bVII', 'C')}</td><td>B♭ – D – F</td><td>—</td><td>Usually goes to IV or straight to I; more typical of Romantic and popular music</td></tr>
    <tr><td>♭III</td><td>E♭ – G – B♭</td><td>iii</td><td>Less common; a matter of color</td></tr>
    <tr><td>${C('viio7', 'C')} diminished seventh</td><td>B – D – F – A♭</td><td>viiø7</td><td>The leading-tone seventh of the major mode with its seventh lowered; it comes from the harmonic minor</td></tr>
  </tbody>
</table>
</div>

<p>The note that colors almost all of them is the <strong>lowered sixth degree</strong> (A♭ in C major). As in the minor mode, it tends to <strong>fall a half step</strong> to the fifth degree (A♭ → G).</p>

${F('bVI', 'C', 'C major: I – ♭VI – V – I. The A♭ major chord, borrowed from C minor, leads to the dominant; A♭ falls to G.')}

${F('iio6', 'C', 'C major: I – ii°6 – V – I. Just like the diatonic ii6, but with A♭.')}

${F('viio7', 'C', 'C major: I – ii6 – vii°7 – I. With A♭, the leading-tone seventh chord of the major mode becomes fully diminished.')}

${F('bVII', 'C', 'C major: I – ♭VII – IV – I. The B♭ major chord, borrowed from natural minor.')}

<h2>The other direction: the Picardy third</h2>
<p>Borrowing also goes from major to minor. The classic case is ending a piece in minor on a <strong>major tonic chord</strong>: the <strong>Picardy third</strong>. It is very common in the Baroque, for example in Bach’s chorales in minor keys.</p>
${F('picardia', 'am', 'A minor: i – iv – V – I with a Picardy third. The final C♯ turns the A minor chord into A major.')}

<h2>Explorer: compare with the diatonic chord</h2>
${EXPL('prestados', 'iv')}
<p>Press <strong>Compare with the diatonic chord</strong>: the progression plays with the key’s own chord (for example, major IV instead of minor iv). That way you hear what the borrowing adds.</p>

<h2>Which note to double</h2>
<p>The notes borrowed from the minor mode (A♭, E♭ and B♭ in C major) tend to fall, like the altered notes of any chromatic chord. That is why they are <strong>not doubled</strong>: if two voices had the same borrowed note, both would fall to the same note and produce parallel octaves.</p>
<ul>
  <li>In <strong>iv</strong> and <strong>ii°</strong> this is no problem: the borrowed note is the third or the fifth, and the bass is doubled (F in C major).</li>
  <li>In <strong>♭VI</strong> and <strong>♭VII</strong> the borrowed note is the root itself, and in ♭VI the fifth as well. So the examples on this page double the <strong>third</strong>: C in ♭VI in C major (A♭ – C – E♭) and D in ♭VII (B♭ – D – F). The explorer’s harmonizer does the same in every key.</li>
</ul>
<p>Some textbooks double the root of ♭VI and ♭VII, as in any root-position chord. That is also correct, as long as the two voices that have it do not resolve to the same note.</p>

<h2>How to label them</h2>
<p>With American Roman numerals, the quality is in the numeral itself: <strong>iv</strong> (lowercase, minor), <strong>ii°6</strong>, <strong>vii°7</strong>. When the <strong>root is lowered</strong>, a <strong>♭</strong> goes before the numeral: ♭VI, ♭VII, ♭III (even in keys where the actual note is a natural, the ♭ in the label means the degree is lowered). The Spanish edition writes all numerals in uppercase and shows the altered third as a figured-bass accidental.</p>

<h2>Borrowed chord or secondary dominant</h2>
<p>Both families bring accidentals, but they differ in the <strong>direction of the altered note</strong>: in a <a href="${D}dominantes-secundarias/">secondary dominant</a> it is a leading tone that <strong>rises</strong> toward another degree; in a borrowed chord it is almost always a <strong>lowered</strong> note that <strong>falls</strong>, and the chord takes the place of the diatonic one without tonicizing anything.</p>

<h2>Common mistakes</h2>
<ul>
  <li><strong>Writing G♯ instead of A♭.</strong> The borrowed note is the sixth degree of the minor scale, so it is spelled as a sixth degree: A♭ in C.</li>
  <li><strong>Mistaking it for a modulation to the parallel key.</strong> If it is a single chord and the music stays in major, it is borrowing.</li>
  <li><strong>Confusing parallel with relative.</strong> The parallel key of C major is C minor (same tonic); the <a href="/diccionario-musical/tonalidades/tonalidades-vecinas/">relative key</a> is A minor (same key signature). Borrowed chords come from the parallel key.</li>
</ul>

<h2>Practice</h2>
<p>The “Borrowed chords” level of the <a href="/ejercicios/armonia-cromatica/">chromatic chords exercise</a> mixes these chords in every major key, and the Picardy third in the minor keys.</p>

${faq([
  ['What is a borrowed chord?', 'A chord taken from the parallel key, the one with the same tonic and the opposite mode. In C major, for example, minor iv (F – A♭ – C) or ♭VI (A♭ – C – E♭), which belong to C minor.'],
  ['What is modal mixture?', 'Using chords from the parallel key of the opposite mode without modulating. It is also called modal borrowing. Most often the major mode borrows chords from the minor.'],
  ['Which chords are borrowed in a major key?', 'Mainly minor iv, diminished ii (or half-diminished ii with a seventh), ♭VI, ♭VII, ♭III and the fully diminished seventh chord on the leading tone. All of them contain one of the notes typical of the minor mode: the lowered third, sixth or seventh degree.'],
  ['What is a Picardy third?', 'Ending a piece in a minor key on a major tonic chord: for example, ending on A major a piece in A minor. It is borrowing in the other direction, from major to minor, and is very common in the Baroque.'],
])}`,
});
