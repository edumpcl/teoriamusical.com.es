const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/musical-forms/sonata-form/',
  esPath: '/diccionario-musical/formas-musicales/forma-sonata/',
  title: 'Sonata Form: Exposition, Development, Recapitulation',
  description: 'Sonata form: an exposition with two themes, the development and the recapitulation in the tonic, with Clementi’s Sonatina Op. 36 No. 1 to listen to.',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'Sonata Form',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Musical Forms', '/diccionario-musical/formas-musicales/']],
  datePublished: '2026-11-30', dateModified: '2026-11-30',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'formas/sonatina-clementi', 'mapa-formal'],
  body: `<p><strong>Sonata form</strong> is the form of a movement organized in three large parts: <strong>exposition</strong>, <strong>development</strong> and <strong>recapitulation</strong>. The exposition presents <strong>two themes in two different keys</strong> (the tonic and, usually, the dominant); the development transforms them and travels through other keys; and in the recapitulation both themes come back, now <strong>in the tonic</strong>. It is the most important form of the Classical period and the form of the first movement of almost all its sonatas, quartets and symphonies.</p>

<p class="tm-esq-linea"><span class="tm-esq" role="img" aria-label="Plan: exposition with themes 1 and 2, development, recapitulation with themes 1 and 2"><span class="tm-esq-r">‖:</span><span class="tm-esq-a">T1</span><span class="tm-esq-b">T2</span><span class="tm-esq-r">:‖:</span><span class="tm-esq-d">Dev.</span><span class="tm-esq-a">T1</span><span class="tm-esq-b">T2</span><span class="tm-esq-r">:‖</span></span></p>

<h2>The parts of sonata form</h2>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Part</th><th>What it contains</th><th>Key (in a major key)</th></tr></thead>
  <tbody>
    <tr><td><strong>Exposition</strong></td><td><strong>First theme</strong>; a <strong>bridge</strong> or transition, which modulates; a <strong>second theme</strong>, often more lyrical; and a <strong>codetta</strong> that closes it. It is normally repeated.</td><td>First theme in the tonic (I); second theme in the dominant (V). In a minor key, the second theme goes to the relative major (III).</td></tr>
    <tr><td><strong>Development</strong></td><td>Fragments of the themes combined, sequences, quick modulations. It ends with a <strong>retransition</strong>, often over a dominant <a href="/diccionario-musical/notas-extranas/nota-pedal/">pedal point</a>.</td><td>Unstable: it travels through near and distant keys.</td></tr>
    <tr><td><strong>Recapitulation</strong></td><td>The first theme, the bridge (no longer modulating) and the second theme return.</td><td><strong>All in the tonic</strong>.</td></tr>
    <tr><td><strong>Coda</strong> (optional)</td><td>A final close that confirms the tonic. In Beethoven it can almost be a second development.</td><td>Tonic.</td></tr>
  </tbody>
</table>
</div>

<p>Some works add a <strong>slow introduction</strong> before the exposition. And the key idea of the whole form is tonal: what the exposition presented in <strong>two keys</strong> (a conflict) is resolved in the recapitulation in <strong>just one</strong>.</p>

<h2>Example: Clementi, Sonatina Op. 36 No. 1</h2>

<p>The first movement of Muzio Clementi’s Sonatina in C major, Op. 36 No. 1, played by piano students everywhere, is a miniature sonata form of only 38 measures (that is why it is called a <em>sonatina</em>: it has the same parts, but short). The first theme is in <strong>C major</strong> and the second in <strong>G major</strong>; the development lasts only eight measures; and in the recapitulation the second theme returns <strong>in C major</strong>. Press each block to see and hear the first part of the theme or of that variation (the same eight measures):</p>

<div class="tm-mf" data-obra="sonatina-clementi"></div>

<p>Compare the two red blocks: it is the same second theme (notice the repeated note and the rising scale), but in the exposition it is in G and in the recapitulation in C. That change is the essence of sonata form.</p>

<h2>Sonata, sonatina and sonata form</h2>
<ul>
  <li>A <strong>sonata</strong> is a <strong>genre</strong>: a work for one or two instruments in several movements (usually three or four: fast – slow – [minuet] – fast).</li>
  <li><strong>Sonata form</strong> is the <strong>form of one movement</strong>, the subject of this page. The first movement of a sonata almost always uses it (hence the name “sonata-allegro form”), but so do those of quartets, symphonies, concertos and overtures.</li>
  <li><strong>Sonatina</strong>: a small, simple sonata of intermediate difficulty, with a sonata form whose development is short. Those by Clementi, Kuhlau and Diabelli are classics of piano teaching.</li>
</ul>
<p>The other movements of a sonata usually use other forms: <a href="/diccionario-musical/formas-musicales/forma-ternaria/">ternary</a> or <a href="/diccionario-musical/formas-musicales/tema-con-variaciones/">theme and variations</a> in the slow movement, minuet and trio in the third, and <a href="/diccionario-musical/formas-musicales/rondo/">rondo</a> in the finale.</p>

<h2>Where sonata form comes from</h2>
<p>Sonata form was born in the mid-eighteenth century from rounded <a href="/diccionario-musical/formas-musicales/forma-binaria/">binary form</a>: the first part (which went from the tonic to the dominant) became the exposition, and the second (which returned to the tonic and brought back the opening) expanded into the development and recapitulation. That is why, in Classical sonatas, the exposition is repeated and sometimes also the development and recapitulation together, as in a binary form.</p>

<h2>How to analyze a sonata form</h2>
<ol>
  <li>Find the <strong>double bar</strong> of the repeat: that is where the exposition ends.</li>
  <li>Within the exposition, look for where the <strong>new key</strong> appears (the <a href="/diccionario-musical/alteraciones/">accidentals</a> give it away) along with a new theme: that is the second theme.</li>
  <li>After the double bar, the unstable, modulating section is the development.</li>
  <li>The return of the first theme in the tonic marks the start of the recapitulation. Check which key the second theme returns in.</li>
</ol>

<h2>Next steps</h2>
<p>To analyze the keys of the themes you will need <a href="/diccionario-musical/modulacion/">modulation</a> and <a href="/diccionario-musical/funciones-tonales/">tonal functions</a>. All the forms are in the <a href="/diccionario-musical/formas-musicales/">musical forms</a> index.</p>

${faq([
  ['What are the parts of sonata form?', 'Exposition (first theme, bridge, second theme and codetta), development and recapitulation. It may add a slow introduction at the beginning and a coda at the end.'],
  ['What key is the second theme in sonata form?', 'In the exposition, in the dominant if the piece is in a major key, or in the relative major if it is in a minor key. In the recapitulation it returns in the tonic.'],
  ['What is the difference between a sonata and sonata form?', 'A sonata is a genre: a complete work in several movements. Sonata form is the structure of one movement (exposition, development and recapitulation), the one the first movement of a sonata usually has.'],
  ['What is a sonatina?', 'A small, simple sonata. Its first movement is in sonata form with a very short development, like Clementi’s Sonatina Op. 36 No. 1.'],
])}`,
});
