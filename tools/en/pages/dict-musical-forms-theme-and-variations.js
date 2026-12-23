const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/musical-forms/theme-and-variations/',
  esPath: '/diccionario-musical/formas-musicales/tema-con-variaciones/',
  title: 'Theme and Variations: Form and Types of Variation',
  description: 'Theme and variations: what stays and what changes, the types of variation (melodic, rhythmic, harmonic, mode) and Mozart’s Sonata K. 331 to listen to.',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'Theme and Variations',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Musical Forms', '/diccionario-musical/formas-musicales/']],
  datePublished: '2026-11-30', dateModified: '2026-11-30',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'formas/variaciones-k331', 'mapa-formal'],
  body: `<p><strong>Theme and variations</strong> is the musical form in which a <strong>theme</strong> is presented and then repeated several times <strong>transformed</strong>: each repetition is a <strong>variation</strong> that changes the melody, rhythm, harmony, mode or character but keeps the essentials of the theme (usually its harmony and its phrase structure). Its plan is <strong>A – A1 – A2 – A3…</strong></p>

<p class="tm-esq-linea"><span class="tm-esq" role="img" aria-label="Plan: theme and variations 1, 2 and 3"><span class="tm-esq-a">A</span><span class="tm-esq-a">A1</span><span class="tm-esq-a">A2</span><span class="tm-esq-a">A3</span><span class="tm-esq-r">…</span></span></p>

<h2>What stays and what changes</h2>

<p>For a variation to be recognized as one, something of the theme must remain. In Classical variations what stays is the <strong>skeleton</strong>: the number of measures, the phrases and their <a href="/diccionario-musical/cadencias/">cadences</a>, and the harmonic course. Over that skeleton, the composer changes the surface. The most common devices are:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Type of variation</th><th>What changes</th></tr></thead>
  <tbody>
    <tr><td><strong>Melodic or ornamental</strong></td><td>The melody fills with <a href="/diccionario-musical/notas-extranas/nota-de-paso/">passing tones</a>, <a href="/diccionario-musical/notas-extranas/floreo/">neighbor tones</a> and <a href="/diccionario-musical/ornamentos-musicales/">ornaments</a>; the notes of the theme stay on the strong beats.</td></tr>
    <tr><td><strong>Rhythmic</strong></td><td>The note values get faster (quavers, triplets, semiquavers…) or change pattern.</td></tr>
    <tr><td><strong>Harmonic</strong></td><td>The melody stays, but with new chords underneath.</td></tr>
    <tr><td><strong>Of mode</strong></td><td>The theme moves from major to minor (<em>minore</em> variation) or the other way round (<em>maggiore</em>).</td></tr>
    <tr><td><strong>Of texture or register</strong></td><td>The theme moves to the other hand, to the low or high register, or the accompaniment becomes the main voice.</td></tr>
    <tr><td><strong>Of tempo, meter or character</strong></td><td>A slow variation (<em>Adagio</em>), a march, a waltz, a fast final variation in another meter…</td></tr>
  </tbody>
</table>
</div>

<h2>Example: Mozart, Sonata K. 331</h2>

<p>The first movement of Mozart’s Sonata in A major, K. 331 (the one that ends with the <em>Rondo alla turca</em>) is a theme with <strong>six variations</strong>. The theme, in 6/8, has 18 measures in two repeated parts, and each variation applies one of the devices in the table: ornaments (I), accompaniment in triplets (II), a change to <strong>A minor</strong> (III), hand crossing (IV), a slow variation (V) and an <strong>Allegro in 4/4</strong> with coda (VI). Press each block to see the theme or that variation whole in the score and hear it with its repeats:</p>

<div class="tm-mf" data-obra="variaciones-k331"></div>

<p>Compare the opening of the theme (C sharp – D – C sharp – E) with that of each variation: in I it is hidden among semiquavers, in III it appears in minor and in VI you can recognize it even though the meter has changed.</p>

<h2>Variations over a bass: continuous variation</h2>
<p>Besides sectional theme and variations there is <strong>continuous variation</strong>, in which what repeats is a bass line or a chord progression, with no breaks between one variation and the next: the <em>ground bass</em> (<em>basso ostinato</em>), the <strong>chaconne</strong> and the <strong>passacaglia</strong>, much cultivated in the Baroque.</p>

<h2>Sets of variations worth knowing</h2>
<ul>
  <li>Mozart: <em>12 Variations on “Ah, vous dirai-je, maman”</em>, K. 265, the tune of “Twinkle, Twinkle, Little Star”.</li>
  <li>J. S. Bach: <em>Goldberg Variations</em>, BWV 988 (aria and 30 variations).</li>
  <li>Beethoven: <em>33 Variations on a Waltz by Diabelli</em>, Op. 120.</li>
  <li>Brahms: <em>Variations on a Theme by Haydn</em>, Op. 56.</li>
</ul>

<h2>How to recognize theme and variations</h2>
<ol>
  <li>The theme is presented first, simple and complete, often with a title: <em>Theme</em>, <em>Aria</em>…</li>
  <li>The following sections have <strong>the same length</strong> and the same cadences as the theme.</li>
  <li>In each one, mainly one element changes: identify it and you have the type of variation.</li>
</ol>

<h2>Next steps</h2>
<p>Theme and variations appears as an independent form and also as a movement of sonatas, quartets and symphonies, alongside <a href="/diccionario-musical/formas-musicales/forma-sonata/">sonata form</a> and the <a href="/diccionario-musical/formas-musicales/rondo/">rondo</a>. All the forms are in the <a href="/diccionario-musical/formas-musicales/">musical forms</a> index.</p>

${faq([
  ['What is theme and variations?', 'It is a musical form in which a theme is presented and then repeated several times transformed. Each variation changes the melody, rhythm, harmony, mode or character, but keeps the structure of the theme.'],
  ['What types of variation are there?', 'The most common are melodic or ornamental, rhythmic, harmonic, of mode (major to minor or the reverse), of texture or register, and of tempo, meter or character.'],
  ['What is a minore variation?', 'It is a variation in which a theme in a major key moves to the minor mode, like the third variation of the first movement of Mozart’s Sonata K. 331, which goes from A major to A minor.'],
  ['What is continuous variation?', 'It is variation over a bass line or a chord progression that repeats without breaks, such as the ground bass, the chaconne or the passacaglia of the Baroque.'],
])}`,
});
