const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { D, F, C, EXPL, NOTE, scripts } = require('../chromatic');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/advanced-harmony/',
  esPath: '/diccionario-musical/armonia-avanzada/',
  title: 'Chromatic Harmony: Chromatic Chords Explained',
  description: 'The chromatic chords of tonal harmony: secondary dominants, borrowed chords, the Neapolitan sixth and augmented sixth chords, with scores and audio.',
  h1: 'Chromatic Harmony: Chromatic Chords',
  crumbs: [['Music Dictionary', '/diccionario-musical/']],
  crumbLabel: 'Chromatic Harmony',
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-10', dateModified: '2026-12-10',
  scripts,
  body: `<p>In tonal harmony, most chords are built from the notes of the scale: they are the <strong>diatonic chords</strong> (the chords on the seven <a href="/diccionario-musical/nombres-de-los-grados-de-la-escala/">scale degrees</a>). But music from Bach to Brahms is full of chords with an <strong>altered note</strong> that does not belong to the key, even though the key does not change. These are <strong>chromatic chords</strong> (or <strong>altered chords</strong>), and their study is called <strong>chromatic harmony</strong>.</p>

<p>They are not random. Almost all of them belong to <strong>four families</strong>, and each family has a set way of arriving and resolving. Here is the most common example, the <a href="${D}dominantes-secundarias/">dominant of the dominant</a>: F♯ is not in C major, but it does not change the key; it pushes toward the G chord, the dominant of C.</p>

${F('V7-V', 'C', 'C major: I – V7/V – V – I. The F♯ (in red) turns the D chord into the dominant of G; it rises to G and the progression ends on C.')}

${NOTE}

<h2>The four families of chromatic chords</h2>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Family</th><th>What it is</th><th>Example</th><th>Where it goes</th></tr></thead>
  <tbody>
    <tr><td><strong><a href="${D}dominantes-secundarias/">Secondary dominants</a></strong></td><td>The dominant (V or V7) of a degree other than the tonic</td><td>${C('V7-V', 'C')}: D – F♯ – A – C, in C major</td><td>To the degree it is the dominant of (here, V)</td></tr>
    <tr><td><strong><a href="${D}intercambio-modal/">Borrowed chords</a></strong> (modal mixture)</td><td>Chords taken from the parallel key: in C major, from C minor</td><td>${C('iv', 'C')}: F – A♭ – C, in C major</td><td>Wherever the diatonic chord they replace would go</td></tr>
    <tr><td><strong><a href="${D}sexta-napolitana/">Neapolitan sixth</a></strong></td><td>A major chord on the lowered second degree, in first inversion</td><td>${C('N6-m', 'am')}: D – F – B♭, in A minor</td><td>To the dominant (sometimes through the cadential six-four)</td></tr>
    <tr><td><strong><a href="${D}sextas-aumentadas/">Augmented sixth chords</a></strong></td><td>Chords with an augmented sixth between the lowered sixth degree (in the bass) and the raised fourth degree</td><td>${C('It6', 'am')}: F – A – D♯, in A minor</td><td>To the dominant: the augmented sixth expands to an octave</td></tr>
  </tbody>
</table>
</div>

<p>The first two families can appear anywhere in a phrase. The Neapolitan and the augmented sixth chords are, above all, <strong>predominant chords</strong>: they take the place of ii or IV before a <a href="/diccionario-musical/cadencias/">cadence</a>, which is why they are studied together.</p>

<h2>Chromatic chord or modulation</h2>

<p>A chromatic chord <strong>does not change the key</strong>: it lasts one or two chords and the music stays on the same tonic. If the new accidental stays, and cadences appear in another key where the music settles, it is no longer a chromatic chord but a <a href="/diccionario-musical/modulacion/">modulation</a>. Between the two lies <strong>tonicization</strong>: a secondary dominant makes a degree sound like a tonic for a moment, with no cadence to confirm it. The modulation page explains how to tell a <a href="/diccionario-musical/modulacion/">modulation from a passing alteration</a>.</p>

<p>Taken to the extreme, chromaticism ends up dissolving tonality. In the early twentieth century Schoenberg gave up the tonic, and later he organized the twelve notes with the <a href="/diccionario-musical/dodecafonismo/">twelve-tone technique</a>.</p>

<h2>Explorer: every chromatic chord</h2>

<p>Choose a chord and a key. Each progression is written in four parts (soprano, alto, tenor and bass) following the rules of common-practice harmony, and an automatic checker has tested it in all eighteen keys: the chord is the one the Roman numeral says, and every voice resolves as it should.</p>

${EXPL('todos', 'V7-V')}

<h2>How to spot a chromatic chord in an analysis</h2>
<ol>
  <li><strong>Look for accidentals</strong> that are not in the key signature. In minor keys, leave out the leading tone (the raised seventh degree of the harmonic minor scale): it is diatonic.</li>
  <li><strong>Check whether the accidental lasts.</strong> If it keeps coming back for several measures (UK: bars) and there is a cadence in another key, think of a modulation.</li>
  <li><strong>See where the altered note goes:</strong>
    <ul>
      <li>if it <strong>rises a half step</strong> (UK: semitone) and the next chord is a fifth lower, it is a <a href="${D}dominantes-secundarias/">secondary dominant</a> (the altered note is its leading tone);</li>
      <li>if it is a <strong>flat</strong> (or a natural that lowers a note) that <strong>falls</strong>, and the chord looks like one from the minor mode, it is a <a href="${D}intercambio-modal/">borrowed chord</a>;</li>
      <li>if the <strong>second degree is lowered</strong>, the bass is the fourth degree and the dominant comes next, it is the <a href="${D}sexta-napolitana/">Neapolitan sixth</a>;</li>
      <li>if there is an <strong>augmented sixth</strong> between the bass (lowered sixth degree) and another voice (raised fourth degree), and both resolve outward to the dominant, it is an <a href="${D}sextas-aumentadas/">augmented sixth chord</a>.</li>
    </ul>
  </li>
</ol>

<h2>How we label them</h2>
<p>On these English pages we use American Roman numerals: uppercase for major chords, lowercase for minor chords, ° for diminished and ø for half-diminished, with inversion figures after the numeral. For chromatic chords:</p>
<ul>
  <li><strong>Secondary dominants:</strong> the target degree after a slash: <strong>V7/V</strong> is read “five-seven of five” or “dominant of the dominant”.</li>
  <li><strong>Borrowed chords:</strong> their quality shows in the numeral (iv, ii°6), and a <strong>♭</strong> before the numeral marks a lowered root (♭VI, ♭VII).</li>
  <li><strong>Neapolitan:</strong> <strong>N6</strong> (also written ♭II6).</li>
  <li><strong>Augmented sixths:</strong> <strong>It+6</strong>, <strong>Fr+6</strong> and <strong>Ger+6</strong> (Italian, French and German).</li>
</ul>
<p>The Spanish edition of this site uses the Spanish conservatory system instead (uppercase numerals with stacked figured-bass numbers), so its labels look different but name the same chords.</p>

<h2>Practice</h2>
<p>In the <a href="/ejercicios/armonia-cromatica/">chromatic chords exercise</a> you get a progression in a random key with one chord marked, and you name it. There is one level per family and one with all of them mixed. It helps to be comfortable first with <a href="/ejercicios/cifrado-romano/">Roman numerals for diatonic chords</a> and with <a href="/diccionario-musical/funciones-tonales/">harmonic functions</a>.</p>

${faq([
  ['What is a chromatic chord?', 'A chord with a note that does not belong to the key (an accidental) while the key stays the same. The most common ones are secondary dominants, chords borrowed from the parallel key, the Neapolitan sixth and the augmented sixth chords.'],
  ['Is a chromatic chord a modulation?', 'No. A chromatic chord lasts one or two chords and the music stays on the same tonic. In a modulation the new key settles in, usually with a cadence. A secondary dominant produces at most a tonicization: a degree sounds like a tonic for a moment.'],
  ['What is the difference between a secondary dominant and a borrowed chord?', 'A secondary dominant has a raised note that works as the leading tone of another degree and rises a half step toward it (the F♯ of V7/V rises to G). A borrowed chord takes notes from the parallel key, almost always lowered ones (A♭ in C major), which tend to fall.'],
  ['When are chromatic chords usually studied?', 'After diatonic chords, their inversions and seventh chords. In Spanish conservatories they are taught in the Harmony course of the Professional Studies (Enseñanzas Profesionales), and they are usually part of the preparation for the entrance exams for Higher Studies (Enseñanzas Superiores).'],
])}`,
});
