const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/musical-forms/rondo/',
  esPath: '/diccionario-musical/formas-musicales/rondo/',
  title: 'Rondo Form (ABACA): Definition and Example',
  description: 'Rondo form: a refrain that returns between different episodes (A B A C A). Types of rondo, sonata-rondo and Beethoven’s Für Elise to listen to.',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'Rondo Form',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Musical Forms', '/diccionario-musical/formas-musicales/']],
  datePublished: '2026-11-30', dateModified: '2026-11-30',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'formas/para-elisa', 'mapa-formal'],
  body: `<p>The <strong>rondo</strong> is the musical form in which a main section, the <strong>refrain</strong> (A), comes back <strong>several times</strong>, alternating with different sections called <strong>episodes</strong> or <strong>couplets</strong> (B, C…). Its most typical plan is <strong>A – B – A – C – A</strong>: the refrain always in the tonic and each episode with a different contrast.</p>

<p class="tm-esq-linea"><span class="tm-esq" role="img" aria-label="Plan: A, B, A, C, A"><span class="tm-esq-a">A</span><span class="tm-esq-b">B</span><span class="tm-esq-a">A</span><span class="tm-esq-c">C</span><span class="tm-esq-a">A</span></span></p>

<h2>Refrain and episodes</h2>

<p>The idea of the rondo is the same as that of a song with a chorus: there is a part we <strong>recognize every time it returns</strong> and, in between, new parts. That alternation between the familiar and the new gives it its character, usually lively and cheerful (which is why so many rondos are final movements).</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Section</th><th>What it is</th><th>Key</th></tr></thead>
  <tbody>
    <tr><td><strong>A</strong> (refrain)</td><td>The main theme, short and easy to remember. It returns after each episode, sometimes shortened or ornamented.</td><td>Always in the <strong>tonic</strong>.</td></tr>
    <tr><td><strong>B, C…</strong> (episodes)</td><td>Contrasting sections with their own material. They usually end with a <strong>retransition</strong> passage that prepares the return of the refrain.</td><td>Related keys: dominant, relative, parallel, subdominant…</td></tr>
  </tbody>
</table>
</div>

<h2>Types of rondo</h2>
<ul>
  <li><strong>Five-part rondo</strong>: A B A C A. The most common in short pieces.</li>
  <li><strong>Seven-part rondo</strong>: A B A C A B A. The first episode (B) reappears near the end, now in the tonic.</li>
  <li><strong>Sonata-rondo</strong>: a seven-part rondo in which C works like a development and the return of B in the tonic behaves like the recapitulation of <a href="/diccionario-musical/formas-musicales/forma-sonata/">sonata form</a>. It is common in the finales of Mozart’s and Beethoven’s sonatas, quartets and concertos. There is an analyzed example on the <a href="/diccionario-musical/formas-musicales/rondo-sonata/">sonata-rondo</a> page.</li>
  <li><strong>Baroque rondeau</strong>: in French harpsichord music (Couperin, Rameau), a refrain (<em>rondeau</em>) that alternates with several couplets, all different.</li>
</ul>

<h2>Example: Beethoven’s Für Elise</h2>

<p>The bagatelle <em>Für Elise</em> (WoO 59) is a five-part rondo. The refrain everybody knows, in A minor, appears <strong>three times</strong>; in between there are two very different episodes: the first in <strong>F major</strong>, singing and ornamented, and the second with chords over a <strong><a href="/diccionario-musical/notas-extranas/nota-pedal/">pedal point</a></strong> on A that the bass repeats without a break. Press each block to see the whole section in the score and hear it, or listen to the whole piece following the map:</p>

<div class="tm-mf" data-obra="para-elisa"></div>

<p>The three blue blocks are the same refrain: the first time it is heard with its repeats, the other two without them. Notice how each episode ends: the E–D sharp of the refrain starts to sound before it returns, like a warning.</p>

<h2>Rondo and other forms with a return</h2>
<ul>
  <li>In <a href="/diccionario-musical/formas-musicales/forma-ternaria/">ternary form</a> (A B A), A returns <strong>only once</strong>. In the rondo it returns <strong>two or more times</strong>, alternating with different episodes.</li>
  <li>In <a href="/diccionario-musical/formas-musicales/tema-con-variaciones/">theme and variations</a> the theme does not come back the same: each section transforms it. In the rondo the refrain comes back recognizable and what changes are the sections in between.</li>
</ul>

<h2>How to recognize a rondo</h2>
<ol>
  <li>Look for a <strong>theme that returns at least three times</strong> in the tonic.</li>
  <li>Check that between its appearances there are <strong>different sections</strong> (if they were all the same, it would be something else).</li>
  <li>Add letters: each new idea gets the next letter (B, C…) and each return of the refrain, A.</li>
</ol>

<h2>Next steps</h2>
<p>Another very well-known rondo is the third movement of Mozart’s Sonata K. 331, the <em>Rondo alla turca</em>; the first movement of that same sonata is a <a href="/diccionario-musical/formas-musicales/tema-con-variaciones/">theme and variations</a>. All the forms are in the <a href="/diccionario-musical/formas-musicales/">musical forms</a> index.</p>

${faq([
  ['What is a rondo in music?', 'It is a musical form in which a main section, the refrain (A), returns several times, alternating with different sections called episodes or couplets: A B A C A.'],
  ['What form is Für Elise?', 'Beethoven’s Für Elise is a five-part rondo: A B A C A. The refrain in A minor appears three times, and in between there is an episode in F major and another over a pedal point on A.'],
  ['What is a sonata-rondo?', 'It is a seven-part rondo (A B A C A B A) in which C works like a development and the return of B in the tonic acts as a recapitulation, combining rondo and sonata form.'],
  ['What is the difference between rondo and ternary form?', 'In ternary form (A B A) the main section returns only once; in a rondo it returns two or more times, alternating with different episodes.'],
])}`,
});
