const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/exercises/twelve-tone/',
  esPath: '/ejercicios/dodecafonismo/',
  title: 'Twelve-Tone Exercises: Row Forms and the Matrix',
  description: 'Twelve-tone exercises with instant feedback: tell whether a form is the prime, retrograde, inversion or retrograde inversion, name its number, and complete the matrix.',
  h1: 'Twelve-Tone Exercises',
  crumbs: [['Music Exercises', '/ejercicios/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-11', dateModified: '2026-12-11',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'dodecafonismo', 'ejercicio-dodecafonismo'],
  body: `<p>Practice the <strong>forms of a twelve-tone row</strong> and the <strong>matrix</strong>. Each question uses a different row: usually a random one and, now and then, the row of a piece by Webern or Berg. You can play the rows and show the note names if you find them hard to read. The theory is on the <a href="/diccionario-musical/dodecafonismo/">twelve-tone technique</a> page.</p>

<div class="tm-dde" data-nivel="tipo"></div>

<h2>The three exercises</h2>
<ul>
  <li><strong>Which form is it?</strong> At the top is the prime row (P<sub>0</sub>) and below it, another form of the same row. Say whether it is the prime transposed, the retrograde, the inversion or the retrograde inversion.</li>
  <li><strong>Form and number:</strong> the same, but you also choose the number of the transposition (for example, I<sub>7</sub> or RI<sub>3</sub>).</li>
  <li><strong>Complete the matrix:</strong> you have the top row (the row itself) and the first column (its inversion). Fill in, note by note, the row or column you are asked for.</li>
</ul>

<h2>How to think it through</h2>
<ol>
  <li><strong>Look at how it begins.</strong> If its first intervals are those at the start of the row, in the same or the opposite direction, it is a P or an I form. If they are those at the end of the row read backwards, it is an R or an RI form.</li>
  <li><strong>Look at the direction.</strong> With the same intervals in the same direction, it is the prime (P) or its retrograde (R); in the opposite direction (where the row goes up, this goes down), the inversion (I) or its retrograde (RI).</li>
  <li><strong>Find the number.</strong> For P and I it is the distance in half steps, upward, from the first note of the row to the first note of the form. For R and RI, look at the last note, because R<sub>n</sub> is P<sub>n</sub> backwards and RI<sub>n</sub> is I<sub>n</sub> backwards.</li>
  <li><strong>In the matrix</strong>, every row repeats the intervals of the top row and every column the intervals of the first column. Count the half steps of each step and copy them from the note you are given.</li>
</ol>
<p>The answers are worked out by the same program as the <a href="/diccionario-musical/dodecafonismo/#calculadora">twelve-tone matrix calculator</a>, checked against an independent calculation in all 48 forms. If a row is symmetrical and two forms have the same notes (in Webern’s Symphony, Op. 21, P<sub>0</sub> and R<sub>6</sub>), either one is correct, and they never appear together as options.</p>

${faq([
  ['How do I tell a retrograde from an inversion?', 'Compare the intervals with those of the prime row. The inversion has the same intervals in the opposite direction, read in the same order. The retrograde has the same intervals as the prime, but read from the end. The retrograde inversion, read from the end, has the intervals in the opposite direction.'],
  ['Which number does each form get?', 'The number counts the half steps upward from the first note of the prime row (P0). For P and I, look at the first note of the form; for R and RI, the last one, because Rn is Pn read backwards and RIn is In read backwards.'],
  ['How do I fill in a row of the matrix?', 'Each row is the prime row transposed to start on the note in the first column. Look at the intervals of the top row (for example, down a half step, up four…) and repeat them from the note on the left. Columns are filled in the same way, with the intervals of the first column.'],
])}`,
});
