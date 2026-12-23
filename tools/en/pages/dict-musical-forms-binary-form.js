const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/musical-forms/binary-form/',
  esPath: '/diccionario-musical/formas-musicales/forma-binaria/',
  title: 'Binary Form (AB): Definition, Types and Example',
  description: 'Binary form explained: two repeated parts A and B, the key plan (tonic to dominant and back), rounded and balanced binary, and a minuet to listen to.',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'Binary Form',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Musical Forms', '/diccionario-musical/formas-musicales/']],
  datePublished: '2026-11-30', dateModified: '2026-11-30',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'formas/minueto-sol', 'mapa-formal'],
  body: `<p><strong>Binary form</strong> is the musical form in <strong>two parts</strong>: a first section <strong>A</strong> and a second section <strong>B</strong>, almost always with <strong>both repeated</strong> (‖: A :‖: B :‖). It is the form of most Baroque dances and of many minuets: the first part moves away from the tonic and the second comes back to it.</p>

<p class="tm-esq-linea"><span class="tm-esq" role="img" aria-label="Plan: A repeated and B repeated"><span class="tm-esq-r">‖:</span><span class="tm-esq-a">A</span><span class="tm-esq-r">:‖:</span><span class="tm-esq-b">B</span><span class="tm-esq-r">:‖</span></span></p>

<h2>The two parts of binary form</h2>

<p>What defines binary form is not having two different themes, but the piece being split into <strong>two halves separated by a double bar</strong>, each with its repeat. Often part B starts with the same motive as A (transposed), so the difference between the two parts is mainly one of <strong>key</strong>:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Part</th><th>What it does</th><th>Usual key plan</th></tr></thead>
  <tbody>
    <tr><td><strong>A</strong></td><td>Presents the material and moves away from the tonic.</td><td>In major, from the tonic to the <strong>dominant</strong> (I → V); in minor, from the tonic to the <strong>relative major</strong> (i → III).</td></tr>
    <tr><td><strong>B</strong></td><td>Starts in the new key, sometimes passes through others, and returns.</td><td>From the dominant (or relative) back to the <strong>tonic</strong>, where it closes with a <a href="/diccionario-musical/cadencias/">perfect cadence</a>.</td></tr>
  </tbody>
</table>
</div>

<p>It is a <em>there and back</em> plan: the first part creates tension (being away from home) and the second resolves it. That is why part B is usually as long as A, or a little longer: it has more ground to cover.</p>

<h2>Types of binary form</h2>
<p>Depending on how part B ends, there are three varieties:</p>
<ul>
  <li><strong>Simple binary</strong>: B is new material or a continuation of A, without returning to its opening. This is the case of the minuet analyzed below.</li>
  <li><strong>Rounded binary</strong>: near the end of B the opening of A comes back, now in the tonic (A ‖ B + A′). It looks like <a href="/diccionario-musical/formas-musicales/forma-ternaria/">ternary form</a>, but the first part is not closed: it ends in the dominant and only a fragment of it returns. <a href="/diccionario-musical/formas-musicales/forma-sonata/">Sonata form</a> grew out of rounded binary.</li>
  <li><strong>Balanced binary</strong>: the closing measures of A (those in the dominant) reappear at the end of B transposed to the tonic. It is common in Bach’s dances and in Domenico Scarlatti’s sonatas.</li>
</ul>

<h2>Example: the Minuet in G major</h2>

<p>The famous Minuet in G major from the <em>Notebook for Anna Magdalena Bach</em> (now attributed to Christian Petzold) is a simple binary form of 32 measures: two parts of 16 measures, each repeated. Note one detail: here part A does <strong>not</strong> end in the dominant but closes in G major; it is part B that starts straight away in D major (the C sharp gives it away) before coming home. Press each block to see each part in full in the score and hear it, or listen to the whole piece with its repeats.</p>

<div class="tm-mf" data-obra="minueto-sol"></div>

<p>While it plays, notice that the width of each block is proportional to how long it lasts: both parts are the same length (16 measures) and both are repeated, so the whole piece is A A B B.</p>

<h2>Where to find binary form</h2>
<ul>
  <li>In almost all <strong>Baroque dances</strong>: allemande, courante, sarabande, gigue, gavotte, bourrée… A Bach <a href="/diccionario-musical/formas-musicales/suite/">suite</a> is, at heart, a collection of binary forms.</li>
  <li>In <strong>minuets</strong> and in the trios of Classical minuets (each is binary, and together they make a ternary form).</li>
  <li>In the 555 <strong>keyboard sonatas of Domenico Scarlatti</strong>, nearly all binary.</li>
  <li>In many <strong>short pieces from piano method books</strong>.</li>
</ul>

<h2>How to recognize binary form</h2>
<ol>
  <li>Look for the <strong>double bar with repeat signs</strong> around the middle of the piece (see <a href="/diccionario-musical/signos-de-repeticion/">repeat signs</a>).</li>
  <li>Check <strong>which key the first part ends in</strong>: if it ends in the dominant (or the relative major), it is almost certainly binary.</li>
  <li>See whether <strong>the opening returns</strong> at the end of the second part: if only a fragment returns, it is rounded binary; if the whole first part returns, closed in the tonic, think of ternary form.</li>
</ol>

<h2>Next steps</h2>
<p>Binary form is built from <a href="/diccionario-musical/la-frase-musical/">phrases and periods</a> closed by <a href="/diccionario-musical/cadencias/">cadences</a>. Add a complete return of A and you get <a href="/diccionario-musical/formas-musicales/forma-ternaria/">ternary form</a>; all the forms are in the <a href="/diccionario-musical/formas-musicales/">musical forms</a> index.</p>

${faq([
  ['What is binary form?', 'It is the musical form in two parts, A and B, normally each repeated (‖: A :‖: B :‖). Part A moves away from the tonic and part B returns to it.'],
  ['What is rounded binary form?', 'It is a binary form in which, near the end of part B, the opening of A returns in the tonic. It differs from ternary form because the first part is not closed and only a fragment returns.'],
  ['Which pieces are in binary form?', 'Almost all Baroque dances (allemande, courante, sarabande, gigue, gavotte…), many minuets, Domenico Scarlatti’s sonatas and many short piano pieces.'],
  ['Why are both parts repeated in binary form?', 'It is a convention that comes from dance: repeating each part helped the dancers and balanced the piece. In the score it is shown with repeat signs at the central double bar and at the end.'],
])}`,
});
