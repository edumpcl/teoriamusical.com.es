const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/musical-forms/sonata-rondo/',
  esPath: '/diccionario-musical/formas-musicales/rondo-sonata/',
  title: 'Sonata-Rondo Form: Definition and Example (Beethoven)',
  description: 'Sonata-rondo (A B A C A B A) combines rondo and sonata form. Discover its parts with the finale of Beethoven’s “Pathétique” Sonata, to see and listen to.',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'Sonata-Rondo Form',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Musical Forms', '/diccionario-musical/formas-musicales/']],
  datePublished: '2026-12-01', dateModified: '2026-12-01',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'formas/sonata-patetica-rondo', 'mapa-formal'],
  body: `<p>The <strong>sonata-rondo</strong> is a seven-part <a href="/diccionario-musical/formas-musicales/rondo/">rondo</a>, <strong>A B A C A B A</strong>, which also behaves like a <a href="/diccionario-musical/formas-musicales/forma-sonata/">sonata form</a>: the first episode (B) returns at the end in the tonic, just like the second theme of the sonata, and the second episode (C) acts as a development. It is a typical form for the <strong>final movements</strong> of the Classical period, in sonatas, quartets and concertos by Haydn, Mozart and Beethoven.</p>

<p class="tm-esq-linea"><span class="tm-esq" role="img" aria-label="Plan: A, B, A, C, A, B, A"><span class="tm-esq-a">A</span><span class="tm-esq-b">B</span><span class="tm-esq-a">A</span><span class="tm-esq-c">C</span><span class="tm-esq-a">A</span><span class="tm-esq-b">B</span><span class="tm-esq-a">A</span></span></p>

<h2>A rondo that is also a sonata</h2>

<p>The idea of the rondo is a refrain that returns between different episodes. The idea of sonata form is two themes presented in different keys, worked out in a development, and returning both in the tonic. The sonata-rondo joins the two: it has the refrain and the episodes of the rondo, but it lays out the keys like a sonata.</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Part</th><th>Role as a rondo</th><th>Role as a sonata</th><th>Key</th></tr></thead>
  <tbody>
    <tr><td><strong>A</strong></td><td>Refrain</td><td>First theme</td><td>Tonic</td></tr>
    <tr><td><strong>B</strong></td><td>First episode</td><td>Second theme</td><td>Dominant (or the relative major, if the piece is in a minor key)</td></tr>
    <tr><td><strong>A</strong></td><td>Return of the refrain</td><td>Close of the exposition</td><td>Tonic</td></tr>
    <tr><td><strong>C</strong></td><td>Second episode</td><td>Development (or, sometimes, a new theme)</td><td>Distant keys</td></tr>
    <tr><td><strong>A</strong></td><td>Refrain</td><td>Recapitulation: first theme</td><td>Tonic</td></tr>
    <tr><td><strong>B</strong></td><td>First episode</td><td>Recapitulation: second theme</td><td><strong>Tonic</strong></td></tr>
    <tr><td><strong>A</strong> + coda</td><td>Last refrain and ending</td><td>Coda</td><td>Tonic</td></tr>
  </tbody>
</table>
</div>

<h2>How to tell it from the seven-part rondo</h2>

<p>On paper, a seven-part rondo and a sonata-rondo have the same letters. What separates them is the <strong>key</strong>: in the ordinary seven-part rondo, B returns just as it sounded, and in the sonata-rondo B <strong>returns in the tonic</strong>, as in the recapitulation of a sonata. In addition, in the sonata-rondo the second episode (C) usually behaves like a development: it modulates, works the material with sequences and ends with a retransition. That is why some works are called a seven-part rondo by some analysts and a sonata-rondo by others: it depends on how much weight is given to these features.</p>

<h2>Example: Beethoven, “Pathétique” Sonata, III</h2>

<p>The finale of the <em>Sonata Op. 13</em> “Pathétique”, in C minor, is one of the best-known examples. The refrain is a singing melody of seventeen bars; the first episode is in <strong>E♭ major</strong> (the relative major); the second, in <strong>A♭ major</strong>; and when B comes back it does so in <strong>C</strong>, the tonic. Press each block to see the whole section in the score and listen to it, or listen to the complete piece following the cursor. The braces above mark the sonata functions:</p>

<div class="tm-mf" data-obra="sonata-patetica-rondo"></div>

<p>Notice three things:</p>
<ul>
  <li><strong>The refrain does not always return whole</strong>: the second time (bar 62) it is heard complete, but in the last two appearances it is shortened, so the piece gains momentum towards the end.</li>
  <li><strong>B changes key when it returns</strong>: from E♭ major (bars 18-50) to C major (bars 135-152). It is the feature that makes this piece a sonata-rondo.</li>
  <li><strong>Before each return of the refrain there is a retransition</strong>: a passage that prepares the key, almost always over the dominant (G) and sometimes with a fermata, so that the return of A both surprises and feels inevitable.</li>
</ul>

<h2>How to recognize a sonata-rondo</h2>
<ol>
  <li><strong>Look for a theme that returns several times in the tonic</strong> (the refrain, A), separated by episodes.</li>
  <li><strong>See whether the first episode (B) comes back</strong>: if it does so only once, towards the end, and in the tonic, you have a sonata-rondo or a seven-part rondo.</li>
  <li><strong>Examine the second episode (C)</strong>: if it modulates a lot, works the material and leads into a retransition, it works as a development.</li>
  <li><strong>Check the coda</strong>: there is almost always an added conclusion after the last refrain.</li>
  <li>Label each part with its letter and its key, as in a sonata-form analysis.</li>
</ol>

<h2>Next steps</h2>
<p>If you want to compare with a simpler form, look at the <a href="/diccionario-musical/formas-musicales/rondo/">five-part rondo</a> (A B A C A) with <em>Für Elise</em>, or the full <a href="/diccionario-musical/formas-musicales/forma-sonata/">sonata form</a> with Clementi’s sonatina. All the forms are in the <a href="/diccionario-musical/formas-musicales/">musical forms</a> index.</p>

${faq([
  ['What is a sonata-rondo?', 'It is a seven-part rondo (A B A C A B A) that also behaves like a sonata form: the first episode returns at the end in the tonic and the second episode acts as a development.'],
  ['What is the difference between a rondo and a sonata-rondo?', 'In the five-part rondo (A B A C A) the first episode does not return and there is no development; in the sonata-rondo B reappears in the tonic, like the second theme of a recapitulation, and C works as a development.'],
  ['What form does the last movement of Beethoven’s Pathétique Sonata have?', 'It is a seven-part sonata-rondo with a coda: the refrain in C minor, the first episode in E♭ major, the second in A♭ major, and the return of the first episode in C major.'],
  ['In which works is the sonata-rondo used?', 'Mostly in the final movements of sonatas, quartets and concertos of the Classical period, by Haydn, Mozart and Beethoven.'],
])}`,
});
