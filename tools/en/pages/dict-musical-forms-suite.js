const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/musical-forms/suite/',
  esPath: '/diccionario-musical/formas-musicales/suite/',
  title: 'The Baroque Suite: Dances, Order and Example',
  description: 'What a suite is: allemande, courante, sarabande and gigue plus the galanteries, their origin and meter, and Bach’s French Suite No. 5 to see and hear.',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'The Suite',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Musical Forms', '/diccionario-musical/formas-musicales/']],
  datePublished: '2026-11-30', dateModified: '2026-11-30',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'formas/suite-francesa-5', 'mapa-formal'],
  body: `<p>A <strong>suite</strong> is an instrumental work made of a <strong>sequence of dances</strong> in the <strong>same key</strong>. In the Baroque it has a fixed core of four dances, <strong>allemande, courante, sarabande and gigue</strong>, in that order, and other optional dances (minuets, gavottes, bourrées…) can be added between the sarabande and the gigue. Each dance is almost always a small <a href="/diccionario-musical/formas-musicales/forma-binaria/">binary form</a>.</p>

<p class="tm-esq-linea"><span class="tm-esq" role="img" aria-label="Plan: allemande, courante, sarabande, optional dances and gigue"><span class="tm-esq-a">Allemande</span><span class="tm-esq-b">Courante</span><span class="tm-esq-d">Sarabande</span><span class="tm-esq-x">(galanteries)</span><span class="tm-esq-c">Gigue</span></span></p>

<h2>The dances of the Baroque suite</h2>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Dance</th><th>Origin</th><th>Meter and character</th></tr></thead>
  <tbody>
    <tr><td><strong>Allemande</strong></td><td>Germany</td><td>4/4, moderate; begins with a short upbeat and flows in semiquavers.</td></tr>
    <tr><td><strong>Courante</strong> (or <em>corrente</em>)</td><td>France / Italy</td><td>Triple time. The French one, in 3/2, statelier and rhythmically ambiguous; the Italian one, in 3/4 or 3/8, fast.</td></tr>
    <tr><td><strong>Sarabande</strong></td><td>Spain (the <em>zarabanda</em>, which came from the Americas)</td><td>3/4, slow and solemn, with a stress on the second beat.</td></tr>
    <tr><td><strong>Galanteries</strong></td><td>Mainly France</td><td>Optional dances: minuet (3/4), gavotte (2/2, with a half-measure upbeat), bourrée (2/2, with a one-beat upbeat), loure, passepied, polonaise, air…</td></tr>
    <tr><td><strong>Gigue</strong></td><td>England and Ireland (the <em>jig</em>)</td><td>Compound time (6/8, 12/16…), fast; it often begins in imitation, like a fugue.</td></tr>
  </tbody>
</table>
</div>

<p>Some suites also begin with a <strong>prelude</strong> that is not a dance (Bach’s <em>English Suites</em> and his cello suites, for example). What gives the set its unity is the <strong>common key</strong> and the contrast of tempo and meter from one dance to the next: moderate, fast, slow, light, fast.</p>

<h2>Example: Bach, French Suite No. 5</h2>

<p>Johann Sebastian Bach’s <em>French Suite</em> No. 5 in G major, BWV 816, has seven dances: allemande, courante, sarabande, gavotte, bourrée, loure and gigue. The three galanteries (gavotte, bourrée and loure) come between the sarabande and the gigue, as tradition requires. Press each block to see each dance whole in the score and hear it with its repeats: compare the meters, the tempos and how each one begins.</p>

<div class="tm-mf" data-obra="suite-francesa-5"></div>

<p>They are all in G major and all binary (‖: A :‖: B :‖), but none is like the one before: each dance has its own meter, upbeat and character. That is the charm of the suite.</p>

<h2>Bach’s suites</h2>
<ul>
  <li><strong>French Suites</strong>, BWV 812–817 (six, for harpsichord).</li>
  <li><strong>English Suites</strong>, BWV 806–811 (six, for harpsichord, with prelude).</li>
  <li><strong>Partitas</strong>, BWV 825–830 (six, for harpsichord).</li>
  <li><strong>Suites for solo cello</strong>, BWV 1007–1012.</li>
  <li><strong>Orchestral suites</strong> (overtures), BWV 1066–1069, which open with a French overture.</li>
</ul>

<h2>The suite after the Baroque</h2>
<p>From the nineteenth century on, the word <em>suite</em> came to mean any collection of pieces to be played in a row, no longer necessarily dances or in the same key: ballet or opera suites (Tchaikovsky’s <em>The Nutcracker</em>), suites of character pieces (Albéniz’s <em>Suite española</em>) or neoclassical suites that revive the old dances (Grieg’s <em>Holberg Suite</em>).</p>

<h2>How to recognize a Baroque suite</h2>
<ol>
  <li>Several movements with <strong>dance names</strong> and in the <strong>same key</strong>.</li>
  <li>The core <strong>allemande – courante – sarabande – gigue</strong> in that order.</li>
  <li>Each dance in two repeated parts: check the <a href="/diccionario-musical/signos-de-repeticion/">repeat signs</a>.</li>
</ol>

<h2>Next steps</h2>
<p>Since each dance has its own meter, the suite is a good review of simple and compound <a href="/diccionario-musical/compases/">time signatures</a> and of <a href="/diccionario-musical/la-frase-musical/comienzo-tetico-anacrusico-acefalo/">upbeats</a>. All the forms are in the <a href="/diccionario-musical/formas-musicales/">musical forms</a> index.</p>

${faq([
  ['What is a suite in music?', 'It is an instrumental work made of a sequence of dances in the same key. In the Baroque the core is allemande, courante, sarabande and gigue, with other optional dances between the sarabande and the gigue.'],
  ['What is the order of the dances in a Baroque suite?', 'Allemande, courante, sarabande and gigue. Galanteries (minuet, gavotte, bourrée, loure…) can be added between the sarabande and the gigue, and there may be a prelude at the beginning.'],
  ['What form do the dances of a suite have?', 'Almost all are binary forms: two parts, each repeated, the first moving to the dominant (or the relative) and the second returning to the tonic.'],
  ['What are galanteries?', 'They are the optional dances added to the four fixed dances of the suite, such as the minuet, gavotte, bourrée, loure or passepied.'],
])}`,
});
