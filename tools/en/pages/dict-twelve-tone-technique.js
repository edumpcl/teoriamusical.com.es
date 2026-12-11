const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const D = require('../../../assets/js/dodecafonismo.js');
// English names and labels (the core, loaded in Node, has no <html lang>: it speaks Spanish)
const N = { c: 'C', d: 'D', e: 'E', f: 'F', g: 'G', a: 'A', b: 'B' };
const name = (k) => N[k[0]] + (k[1] === '#' ? '♯' : k[1] === 'b' ? '♭' : '');
const row = (id) => D.SERIES[id].notas;
const pcs = (id) => row(id).map(D.pcDe);
const form = (t, n) => { const m = D.mapaOrto(row('op24')); return D.forma(pcs('op24'), t, n).map((p) => name(m[p])).join(' – '); };
const SIG = { O: 'P', R: 'R', I: 'I', RI: 'RI' };
function matrixTable() {
  const s = pcs('op24'), M = D.matriz(s), m = D.mapaOrto(row('op24')), ix = (p) => D.indice(s, p);
  let h = '<div class="tm-table-wrap"><table class="tm-table tm-dd-estatica"><caption>Matrix of the row of Webern’s Concerto, Op. 24</caption><thead><tr><th></th>'
    + M[0].map((p) => `<th scope="col">I<sub>${ix(p)}</sub></th>`).join('') + '<th></th></tr></thead><tbody>';
  M.forEach((f) => { h += `<tr><th scope="row">P<sub>${ix(f[0])}</sub></th>` + f.map((p) => `<td>${name(m[p])}</td>`).join('') + `<th scope="row">R<sub>${ix(f[0])}</sub></th></tr>`; });
  return h + '</tbody><tfoot><tr><th></th>' + M[0].map((p) => `<th>RI<sub>${ix(p)}</sub></th>`).join('') + '<th></th></tr></tfoot></table></div>';
}
const op24 = row('op24').map(name).join(' – ');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/twelve-tone-technique/',
  esPath: '/diccionario-musical/dodecafonismo/',
  title: 'Twelve-Tone Technique: The Row, Its 48 Forms and the Matrix',
  description: 'What twelve-tone music is: the tone row, its forms (prime, retrograde, inversion and retrograde inversion) and the twelve-tone matrix. With a calculator and audio.',
  h1: 'Twelve-Tone Technique',
  crumbs: [['Music Dictionary', '/diccionario-musical/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-11', dateModified: '2026-12-11',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'dodecafonismo'],
  body: `<p>The <strong>twelve-tone technique</strong> (also called <strong>dodecaphony</strong> or <strong>twelve-tone composition</strong>) is a way of composing in which a whole piece grows out of a <strong>tone row</strong>: an ordering of the <strong>12 notes of the chromatic scale</strong>, each used once, chosen by the composer before starting. There is no tonic and no chord that rules the others: what holds the piece together is the row, which keeps coming back, transposed, backwards or upside down. <strong>Arnold Schoenberg</strong> formulated it around 1921–1923, and his students <strong>Alban Berg</strong> and <strong>Anton Webern</strong> developed it: together they are known as the <strong>Second Viennese School</strong>.</p>

<p>On this page you will find the rules of the row, its four forms, how to build the <strong>twelve-tone matrix</strong> with all 48 forms, and a <a href="#calculadora">calculator</a> that makes the matrix of any row, draws it on the staff and plays it.</p>

<h2>The twelve-tone row</h2>
<p>The row is the raw material of the piece. It follows three conditions:</p>
<ul>
  <li>It contains all <strong>12 notes</strong> of the chromatic scale, each <strong>only once</strong>.</li>
  <li>The composer chooses the <strong>order</strong>, and it is kept throughout the piece: you do not go back to a note until the other eleven have sounded.</li>
  <li>What counts is the <strong>pitch class</strong>, not the octave: C can sound low or high, and C♯ and D♭ are the same note. That is why the row is written without rhythm and with whatever spelling is most convenient.</li>
</ul>
<p>This is the row of <strong>Webern’s Concerto, Op. 24</strong>:</p>
<p class="tm-dd-serie"><strong>${op24}</strong></p>
<div class="tm-dd-fija" data-serie="op24"></div>
<p>The row is not a melody: it is an ordering. The composer decides the rhythm, the octave of each note and the texture. The row can be shared among several voices, several of its notes can sound at once to make chords, and a note can be repeated straight away (a repeated note, a tremolo) without that counting as going back to it.</p>

<h2>The four forms of the row</h2>
<p>From the original row come three more forms. They are the same imitation devices used in <a href="/diccionario-musical/contrapunto/imitacion-y-canon/">counterpoint</a> (imitation in contrary motion, that is, by inversion, and retrograde imitation):</p>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Form</th><th>Label</th><th>What you do</th><th>Webern, Op. 24</th></tr></thead>
  <tbody>
    <tr><td>Prime</td><td>P</td><td>The row as the composer wrote it.</td><td>${form('O', 0)}</td></tr>
    <tr><td>Retrograde</td><td>R</td><td>The row read backwards, from the last note to the first.</td><td>${form('R', 0)}</td></tr>
    <tr><td>Inversion</td><td>I</td><td>Every interval in the opposite direction: where the prime goes up a half step, the inversion goes down a half step.</td><td>${form('I', 0)}</td></tr>
    <tr><td>Retrograde inversion</td><td>RI</td><td>The inversion read backwards.</td><td>${form('RI', 0)}</td></tr>
  </tbody>
</table>
</div>
<p>In the inversion, the first note stays the same and the rest is mirrored: the prime goes from B to B♭ (down a half step), so the inversion goes from B to C (up a half step). This <em>inversion</em> of a row has nothing to do with the <a href="/diccionario-musical/intervalos/inversion/">inversion of intervals</a>, which swaps an interval for its complement.</p>
<p>Some books, including many Spanish ones, call the prime form the <strong>original</strong> and label it <strong>O</strong>. In English it is the <strong>prime</strong> form, labeled <strong>P</strong>, and that is what we use here.</p>

<h2>Pitch-class numbers</h2>
<p>In analysis, each pitch class is written as a number, starting from <strong>C = 0</strong>: C♯/D♭ = 1, D = 2, E♭ = 3, E = 4, F = 5, F♯ = 6, G = 7, G♯/A♭ = 8, A = 9, B♭ = 10 and B = 11. With numbers, the forms are worked out by adding and subtracting, without thinking about sharps or flats:</p>
<ul>
  <li><strong>Transpose</strong> by n half steps: add n to each number.</li>
  <li><strong>Invert</strong> around the first note: replace each number with the one the same distance away on the other side of the first note.</li>
  <li>If a result goes above 11, subtract 12 (13 becomes 1, C♯). If it goes below 0, add 12.</li>
</ul>
<p>The row of Op. 24 in numbers is ${pcs('op24').join(' – ')}. Some books write 10 and 11 as letters (A and B, or t and e) so that each number is a single character.</p>

<h2>The 48 forms and the twelve-tone matrix</h2>
<p>Each of the four forms can be <strong>transposed</strong> to all 12 notes: 4 × 12 = <strong>48 forms</strong>. Each transposition is named with a number that counts the half steps up from the original row: P<sub>0</sub> is the row as the composer wrote it, P<sub>1</sub> the same row a half step higher, P<sub>2</sub> a whole step higher, and so on. R<sub>5</sub> is P<sub>5</sub> read backwards, and RI<sub>5</sub> is I<sub>5</sub> read backwards. I<sub>0</sub> starts on the same note as P<sub>0</sub>. Some authors number the forms from C (C = 0) instead of from the row; here P<sub>0</sub> is always the row as written.</p>
<p>To see them all at once, you build the <strong>twelve-tone matrix</strong> (sometimes called a <strong>magic square</strong>), a 12 × 12 table:</p>
<ol>
  <li>Write the prime row, P<sub>0</sub>, in the <strong>first row</strong>.</li>
  <li>Write its inversion, I<sub>0</sub>, down the <strong>first column</strong>: it starts on the same note.</li>
  <li>Fill in each row with the prime <strong>transposed</strong> so that it starts on the note at its left.</li>
</ol>
<p>When you finish, the <strong>rows</strong> are the prime forms (left to right) and the retrogrades (right to left), and the <strong>columns</strong> are the inversions (top to bottom) and the retrograde inversions (bottom to top). The diagonal from the top-left corner to the bottom-right corner always repeats the first note of the row: a good way to check that the matrix is right.</p>
${matrixTable()}

<h2 id="calculadora">Twelve-tone matrix calculator</h2>
<div class="tm-dd" data-serie="op24"></div>

<h2>Three example rows</h2>
<ul>
  <li><strong>Webern, Concerto, Op. 24</strong> (${op24}). It splits into four groups of three notes, and each one is a form of the first group (B – B♭ – D): its retrograde, inversion or retrograde inversion, transposed. With very little material, everything is related.</li>
  <li><strong>Webern, Symphony, Op. 21</strong> (${row('op21').map(name).join(' – ')}). The second half is the first half backwards, transposed by a tritone. So the row coincides with its own retrograde, R<sub>6</sub>, and of the 48 forms only <strong>24 are different</strong>. Check it in the calculator: P<sub>0</sub> and R<sub>6</sub> give the same notes.</li>
  <li><strong>Berg, Violin Concerto</strong> (${row('berg').map(name).join(' – ')}). The first nine notes form a chain of triads (G minor, D major, A minor, E major; each one shares a note with the next), and the last four (B – C♯ – E♭ – F) a whole-tone scale: the B closes the last triad and begins the whole-tone segment. Berg uses the row to bring tonal harmony into a twelve-tone piece.</li>
</ul>

<h2>Origins and composers</h2>
<p><strong>Schoenberg</strong> arrived at the method after years of <strong>free atonality</strong>, music with no tonic but also no rules to organize it. The first fully twelve-tone piece is usually considered to be the <strong>Waltz</strong>, the fifth of the <em>Five Piano Pieces, Op. 23</em> (1923), and the first longer work is the <em>Suite for Piano, Op. 25</em>. At the same time, the Austrian composer <strong>Josef Matthias Hauer</strong> published his own “law of the twelve tones” in 1919, built on groups of six notes in no fixed order. Who got there first is still debated.</p>
<p><strong>Berg</strong> used the row freely, keeping an expressive and sometimes tonal language (<em>Violin Concerto</em>, the opera <em>Lulu</em>). <strong>Webern</strong> took it into very short, concentrated works, with symmetrical rows and a lot of canon. After World War II, composers such as Boulez and Stockhausen extended the idea of the row to duration, dynamics and timbre: this is <strong>total (or integral) serialism</strong>.</p>
<p>In Spain, the Catalan composer <strong>Roberto Gerhard</strong> studied with Schoenberg in Vienna and Berlin and used serial technique in his music, and several composers of the <strong>Generation of ’51</strong>, among them Luis de Pablo and Cristóbal Halffter, used serial techniques from the 1950s on.</p>

<h2>Twelve-tone, atonal and serial music</h2>
<ul>
  <li><strong>Atonality</strong>: music without a tonic. It can be free, with no rules for pitch at all.</li>
  <li><strong>Twelve-tone technique</strong>: a way of organizing atonal music with a row of 12 notes.</li>
  <li><strong>Serialism</strong>: any music organized with series. Twelve-tone technique is serialism of pitch; total serialism also orders durations, dynamics and timbres.</li>
</ul>
<p>To practice what is on this page, try the <a href="/ejercicios/dodecafonismo/">twelve-tone exercises</a>: identify which form of the row you see and complete the matrix.</p>

${faq([
  ['What is the twelve-tone technique?', 'A twentieth-century way of composing in which the whole piece comes from a tone row: an ordering of the 12 notes of the chromatic scale, each used once. There is no tonic: the row provides the unity, used as it is, backwards (retrograde), upside down (inversion) or both, and transposed to any pitch.'],
  ['Who invented the twelve-tone technique?', 'Arnold Schoenberg formulated it around 1921–1923; his first fully twelve-tone piece is usually considered to be the Waltz from the Five Piano Pieces, Op. 23 (1923). Josef Matthias Hauer published a different “law of the twelve tones” in 1919, and who came first is still debated. Schoenberg’s students Berg and Webern complete the Second Viennese School.'],
  ['How many forms does a tone row have?', '48: four forms (prime, retrograde, inversion and retrograde inversion) transposed to all 12 notes. In some symmetrical rows, such as the row of Webern’s Symphony, Op. 21, several forms are the same, so there are fewer different forms (24 in that case).'],
  ['How do you make a twelve-tone matrix?', 'Write the prime row across the top row and its inversion down the first column. Then fill in each row with the row transposed so that it starts on the note in the first column. The rows are the prime forms (and, read backwards, the retrogrades), and the columns are the inversions (and, read from the bottom up, the retrograde inversions).'],
  ['What is the difference between twelve-tone and atonal music?', 'Atonal music has no tonic and may follow no rules for pitch at all (free atonality). The twelve-tone technique is one particular way of organizing atonal music: every pitch comes from a row of 12 notes.'],
])}`,
});
