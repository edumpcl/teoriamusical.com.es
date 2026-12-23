const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/musical-forms/ternary-form/',
  esPath: '/diccionario-musical/formas-musicales/forma-ternaria/',
  title: 'Ternary Form (ABA): Definition, Plan and Example',
  description: 'Ternary form A B A: statement, contrast and return. How it differs from rounded binary, its varieties (minuet and trio, da capo aria) and an example.',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'Ternary Form',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Musical Forms', '/diccionario-musical/formas-musicales/']],
  datePublished: '2026-11-30', dateModified: '2026-11-30',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'formas/jinete-salvaje', 'mapa-formal'],
  body: `<p><strong>Ternary form</strong> is the musical form in <strong>three parts</strong> in which the first one comes back at the end: <strong>A – B – A</strong>. A section A, a middle section B that contrasts with it, and the <strong>return of A</strong>, unchanged or with changes (A′). It is the form of statement, contrast and return, and you will find it in minuets with trio, <em>da capo</em> arias and a great many short Romantic pieces.</p>

<p class="tm-esq-linea"><span class="tm-esq" role="img" aria-label="Plan: A, B, A"><span class="tm-esq-a">A</span><span class="tm-esq-b">B</span><span class="tm-esq-a">A</span></span></p>

<h2>The three parts of ternary form</h2>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Section</th><th>Role</th><th>Usual features</th></tr></thead>
  <tbody>
    <tr><td><strong>A</strong></td><td>Statement</td><td>Presents the main idea in the tonic and <strong>ends closed</strong>, with a cadence in the tonic: it could stand on its own.</td></tr>
    <tr><td><strong>B</strong></td><td>Contrast</td><td>Changes something important: another <strong>key</strong> (the dominant, the relative, the parallel, the subdominant…), another character, texture or register.</td></tr>
    <tr><td><strong>A</strong> (or A′)</td><td>Return</td><td>The first section comes back in the tonic, literally (sometimes not even written out: a <em>Da capo</em> is enough) or varied, often with a final <em>coda</em>.</td></tr>
  </tbody>
</table>
</div>

<p>The strength of ternary form lies in the <strong>return</strong>: after the contrast, hearing A again gives a sense of arrival and balance. That is why the letters matter: if the third part brought new material it would not be A B A but A B C.</p>

<h2>Example: Schumann’s “The Wild Horseman”</h2>

<p>No. 8 of Robert Schumann’s <em>Album for the Young</em>, Op. 68, is a textbook ternary form in 24 measures of score. Section A (in A minor, eight measures, repeated) ends closed in the tonic; section B moves to <strong>F major</strong> and, besides, <strong>moves the melody to the other hand</strong>: now the left hand sings it, low down; and at the end A comes back unchanged. Press each block to see the whole section in the score, with both hands, and hear it:</p>

<div class="tm-mf" data-obra="jinete-salvaje"></div>

<p>Notice that the two A blocks have the same color: it is the same material. And that the contrast of B is not in the rhythm (the galloping quavers carry on) but in the key and the register.</p>

<h2>Varieties and related forms</h2>
<ul>
  <li><strong>Minuet (or scherzo) and trio</strong>: minuet – trio – minuet <em>da capo</em>. Each piece is binary, but together they make a compound ternary form: A (minuet) – B (trio) – A (minuet).</li>
  <li><strong><em>Da capo</em> aria</strong>: the main form of Baroque opera. On the return of A, the singer ornamented it freely.</li>
  <li><strong>Song form</strong> (ternary <em>lied</em>): the song or short piece in three sections (A B A), very common in nineteenth-century nocturnes, waltzes and character pieces.</li>
  <li><strong>Ternary with coda</strong>: A B A + a short coda that closes the piece.</li>
</ul>

<h2>Ternary or rounded binary?</h2>
<p>Both have a return of A at the end, which is why they are confused. The difference is in the first part:</p>
<ul>
  <li>In <strong>ternary form</strong>, A is <strong>closed</strong> (it ends in the tonic) and comes back <strong>complete</strong>.</li>
  <li>In <a href="/diccionario-musical/formas-musicales/forma-binaria/">rounded binary</a>, A is <strong>open</strong> (it ends in the dominant or the relative) and only a fragment returns at the end, inside the second part.</li>
</ul>

<h2>How to recognize ternary form</h2>
<ol>
  <li>Find the <strong>return of the opening</strong>: does the first melody reappear, in the tonic, in the last part of the piece?</li>
  <li>Check whether the first section ends with a <a href="/diccionario-musical/cadencias/">perfect cadence</a> in the tonic (closed section).</li>
  <li>Look for what changes in the middle: key, mode, texture, register, tempo or character. That contrast is B.</li>
</ol>

<h2>Next steps</h2>
<p>If, instead of returning once, the refrain A alternates with several different sections, we have a <a href="/diccionario-musical/formas-musicales/rondo/">rondo</a>. All the forms are in the <a href="/diccionario-musical/formas-musicales/">musical forms</a> index.</p>

${faq([
  ['What is ternary form?', 'It is the musical form in three parts in which the first returns at the end: A B A. Section B contrasts with A (another key, another character) and then A returns, unchanged or with changes.'],
  ['What is the difference between ternary and rounded binary form?', 'In ternary form section A is closed in the tonic and returns complete. In rounded binary the first part ends in another key and only a fragment of its opening returns at the end.'],
  ['Is minuet and trio a ternary form?', 'Yes, it is a compound ternary form: minuet (A), trio (B) and return of the minuet (A). Each of the three sections is itself a small binary form.'],
  ['What does A′ mean in ternary form?', 'It shows that section A comes back modified: ornamented, shortened or with a coda, but recognizable.'],
])}`,
});
