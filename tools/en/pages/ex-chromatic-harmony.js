const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { scripts } = require('../chromatic');
const D = '/diccionario-musical/armonia-avanzada/';
module.exports = dictionaryPage({
  path: '/en/exercises/chromatic-harmony/',
  esPath: '/ejercicios/armonia-cromatica/',
  title: 'Chromatic Chords Exercise: Secondary Dominants and More',
  description: 'Identify chromatic chords in four-part progressions: secondary dominants, borrowed chords, the Neapolitan sixth and augmented sixths, with audio.',
  h1: 'Exercise: Identify the Chromatic Chords',
  crumbs: [['Music Exercises', '/ejercicios/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-10', dateModified: '2026-12-10',
  scripts: scripts.concat(['ejercicio-armonia-cromatica']),
  body: `<p>Each question shows a <strong>four-part progression</strong> in a random key. One chord is <strong>marked in blue</strong> with a “?” below it: choose which chord it is from the four options. When you answer you see the solution, with the notes outside the key in red and what each voice does as it leaves the chord. You can play the progression before and after answering.</p>

<div class="tm-eac" data-nivel="secundarias"></div>

<h2>The levels</h2>
<ul>
  <li><strong>Secondary dominants:</strong> V7/V, V7/ii, V7/IV, V7/vi, the dominant of the dominant in first inversion and the diminished seventh vii°7/V, in major and minor keys. Theory: <a href="${D}dominantes-secundarias/">secondary dominants</a>.</li>
  <li><strong>Borrowed chords:</strong> minor iv, ♭VI, ♭VII, ii°6, the diminished seventh in major and the Picardy third. Theory: <a href="${D}intercambio-modal/">borrowed chords</a>.</li>
  <li><strong>Neapolitan and augmented sixths:</strong> N6 and the Italian, French and German sixths. Theory: <a href="${D}sexta-napolitana/">Neapolitan sixth</a> and <a href="${D}sextas-aumentadas/">augmented sixth chords</a>.</li>
  <li><strong>All:</strong> the four families mixed.</li>
</ul>

<h2>How to think it through</h2>
<ol>
  <li><strong>Read the key signature and the key</strong> (the question tells you).</li>
  <li><strong>Find the accidentals</strong> in the marked chord and work out which degree each note is.</li>
  <li><strong>Look at the next chord.</strong> If it is a fifth lower and the altered note rises to its root, it is a secondary dominant of that degree. If the bass is the lowered sixth degree and it goes to the dominant, it is an augmented sixth; if the bass is the fourth degree and the second degree is lowered, the Neapolitan.</li>
  <li>If nothing rises like a leading tone and the accidentals are those of the parallel minor, it is a <strong>borrowed chord</strong>.</li>
</ol>

<p>Every progression is written with the rules of four-part harmony and checked in all eighteen keys by an automatic checker: the chord is the one the Roman numeral says, and every voice resolves as it should. The Roman numerals are American style: uppercase for major, lowercase for minor (we explain it on the <a href="${D}">chromatic harmony page</a>).</p>

${faq([
  ['What should I know before doing this exercise?', 'Diatonic chords and their Roman numerals in major and minor, inversions and the dominant seventh chord. If that is still hard, start with the Roman numerals exercise.'],
  ['Are the progressions correct in every key?', 'Yes. Each progression is written in four parts following the rules of harmony (no parallel fifths or octaves, leading tones and sevenths properly resolved), and an automatic checker tests it in every key.'],
  ['Why does V7/III in minor have no accidental?', 'Because it is the natural seventh-degree chord of the minor mode with its seventh (in A minor, G – B – D – F): it already belongs to the natural minor scale. It is a secondary dominant because of its function, since it resolves to III.'],
])}`,
});
