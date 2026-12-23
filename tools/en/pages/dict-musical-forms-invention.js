const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/musical-forms/invention/',
  esPath: '/diccionario-musical/formas-musicales/invencion/',
  title: 'The Invention: Meaning and Example (Bach Invention No. 1)',
  description: 'The two-part invention: subject, imitation, episodes and inversion explained with Bach’s Invention No. 1, BWV 772, to see and listen to.',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'The Invention',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Musical Forms', '/diccionario-musical/formas-musicales/']],
  datePublished: '2026-12-01', dateModified: '2026-12-01',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'formas/invencion-1', 'mapa-formal'],
  body: `<p>The <strong>invention</strong> is a short piece for <strong>two voices</strong> built from a small musical idea, the <strong>subject</strong>, which is <strong>imitated</strong> between the two hands and transformed throughout the piece. The name comes from the Latin <em>inventio</em>, “idea”: Johann Sebastian Bach’s inventions were written around 1723 as study material, so that whoever played them would learn to keep two independent voices clean and to “develop good ideas well”. Today they are a cornerstone of conservatory training.</p>

<h2>What an invention is like</h2>

<p>It has no fixed mold of sections like <a href="/diccionario-musical/formas-musicales/forma-binaria/">binary form</a>, but it does have a few constant ingredients:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Ingredient</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><strong>Subject</strong></td><td>The starting musical idea, short and very recognizable. It appears in both voices, beginning in the tonic.</td></tr>
    <tr><td><strong>Imitation</strong></td><td>One voice repeats what the other has just said. If the entry is exact it sounds like a little <em>canon</em>.</td></tr>
    <tr><td><strong>Exposition</strong></td><td>The beginning, where the two voices present the subject, normally on the tonic and the dominant.</td></tr>
    <tr><td><strong>Episode</strong></td><td>A passage without the whole subject, made of fragments of it repeated in <strong>sequence</strong> (the same pattern at different pitches). It serves to modulate.</td></tr>
    <tr><td><strong>Inversion</strong></td><td>The subject “upside down”: each interval is played in the opposite direction (what rose, falls).</td></tr>
    <tr><td><strong>Entries in other keys</strong></td><td>The subject returns on the dominant, the relative, the subdominant… and marks the harmonic route of the piece.</td></tr>
    <tr><td><strong>Ending</strong></td><td>A return to the tonic with a cadence that closes the piece.</td></tr>
  </tbody>
</table>
</div>

<h2>Invention and fugue</h2>

<p>The invention shares with the <a href="/diccionario-musical/formas-musicales/fuga/">fugue</a> the idea of a theme passing from voice to voice, but it is <strong>freer and shorter</strong>: it has two voices (the fugue usually has three or more), it does not demand an exposition in a fixed order of subject and answer, and it does not always have to answer on the dominant. That is why it is the usual first step before studying the fugue.</p>

<h2>Example: Invention No. 1 in C major, BWV 772</h2>

<p>The first of Bach’s fifteen two-part inventions has only <strong>22 bars</strong> and is a perfect example of all the above. Its subject fits in one bar: seven sixteenth notes that rise and fall by step (C–D–E–F–D–E–C) and four eighth notes (G–C–B–C), reached with a leap of a fifth. Press each block to see the whole section in the score and listen to it, and follow the cursor:</p>

<div class="tm-mf" data-obra="invencion-1"></div>

<p>Notice three things as you listen:</p>
<ul>
  <li><strong>The two hands do the same thing half a bar apart</strong> at the start: the right hand states the subject and the left hand imitates it an octave lower, on the third beat.</li>
  <li><strong>The harmony makes a round trip</strong>: C major, G major (bars 5-8), A minor (bars 13-14) and C major again at the end, as in so many Baroque pieces.</li>
  <li><strong>The subject turns upside down</strong>: in the episodes and in the descending sequence (bars 15-18) it appears alternately direct and inverted.</li>
</ul>

<h2>How to analyze an invention</h2>
<ol>
  <li><strong>Find the subject</strong>: it is the first thing you hear, in a single voice.</li>
  <li><strong>Mark each entry</strong> of the subject (bar, hand and key), including the inverted ones.</li>
  <li><strong>Separate the episodes</strong>: the passages without the whole subject, with sequences.</li>
  <li><strong>Follow the harmony</strong> with the <a href="/diccionario-musical/cadencias/">cadences</a> and the <a href="/diccionario-musical/modulacion/">modulations</a>: from the tonic to the dominant (or the relative) and back.</li>
  <li><strong>Describe the ending</strong>: how the piece closes on the tonic.</li>
</ol>

<h2>Next steps</h2>
<p>Imitating a motive between two voices, the heart of the invention, is explained in <a href="/diccionario-musical/contrapunto/imitacion-y-canon/">imitation and canon</a>, and the rules for writing two independent voices in <a href="/diccionario-musical/contrapunto/">counterpoint</a>.</p>
<p>After the invention comes the <a href="/diccionario-musical/formas-musicales/fuga/">fugue</a>, with the same idea but with more voices and a stricter exposition. All the forms are in the <a href="/diccionario-musical/formas-musicales/">musical forms</a> index.</p>

${faq([
  ['What is an invention in music?', 'A short piece for two voices built with a subject that is imitated between the two hands and transformed throughout the piece. The best known are Bach’s fifteen two-part inventions.'],
  ['How many inventions did Bach write?', 'Fifteen two-part inventions (BWV 772 to 786). For three voices he wrote another fifteen, called sinfonias (BWV 787 to 801).'],
  ['What form does Bach’s Invention No. 1 have?', 'It does not follow a fixed plan of sections: it has an exposition (bars 1-2), episodes with sequences and inversion, entries of the subject in other keys (G, A minor) and a return to C major that closes it, in 22 bars.'],
  ['What is the difference between an invention and a fugue?', 'The invention is shorter and freer and has two voices; the fugue usually has three or more voices and an exposition in a fixed order of subject and answer.'],
])}`,
});
