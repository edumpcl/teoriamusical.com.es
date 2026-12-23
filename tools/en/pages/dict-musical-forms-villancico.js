const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/musical-forms/villancico/',
  esPath: '/diccionario-musical/formas-musicales/villancico/',
  title: 'The Villancico: Musical Form, Refrain and Coplas',
  description: 'The villancico as a musical form: refrain and coplas, its secular origins with Juan del Encina, and a form map of “Los peces en el río.”',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'The Villancico: Refrain and Coplas',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Musical Forms', '/diccionario-musical/formas-musicales/']],
  datePublished: '2026-12-21', dateModified: '2026-12-21',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'formas/hoy-comamos', 'formas/peces-en-el-rio', 'mapa-formal'],
  body: `<p>In Spain today the <strong><em>villancico</em></strong> is the Christmas carol, but it did not start out that way. In the 15th and 16th centuries it was a <strong>secular song in Spanish with a refrain</strong>: it sang of love, of shepherds, of eating and drinking… Its name comes from <em>villano</em>, someone who lived in a <em>villa</em> or village: the common people. What defines it as a <strong>musical form</strong> is its structure: a <strong>refrain</strong> that returns and <strong><em>coplas</em></strong> (stanzas) that change.</p>

<p class="tm-esq-linea"><span class="tm-esq" role="img" aria-label="Plan: refrain, copla, refrain"><span class="tm-esq-a">Refrain</span><span class="tm-esq-b">Copla</span><span class="tm-esq-a">Refrain</span></span></p>

<h2>Refrain and coplas</h2>

<p>The classic villancico is built from two parts that alternate:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Part</th><th>What it is</th><th>Music</th></tr></thead>
  <tbody>
    <tr><td><strong>Refrain</strong> (<em>estribillo</em>)</td><td>Two, three or four lines that open the song and come back after each <em>copla</em>. It is the part everybody recognizes and sings together.</td><td>Always the same.</td></tr>
    <tr><td><strong><em>Copla</em></strong></td><td>The stanza that tells the story. It has two moments: the <strong><em>mudanza</em></strong>, with new lines and new rhymes, and the <strong><em>vuelta</em></strong>, whose lines rhyme with the refrain again and lead back to it.</td><td>The <em>mudanza</em> has its own music; in the <em>vuelta</em> the music of the refrain usually returns.</td></tr>
  </tbody>
</table>
</div>

<p>Each <em>copla</em> has <strong>new words to the same music</strong>. Unlike the <a href="/diccionario-musical/formas-musicales/rondo/">rondo</a>, where the refrain also returns but the episodes in between are <strong>different</strong> (A B A C A), in the villancico what changes from one <em>copla</em> to the next is the text, not the music.</p>

<h2>Origin: the song of the villanos</h2>

<p>Villancicos appear in the Spanish songbooks of the late 15th century. The most important is the <strong>Cancionero de Palacio</strong>, a manuscript copied around 1505–1520 with the repertoire of the court of the Catholic Monarchs and the years that followed, now kept in the library of the Royal Palace in Madrid. Francisco Asenjo Barbieri first published it in modern notation in 1890.</p>

<p>Its best-known composer is <strong>Juan del Encina</strong> (1468–1529/30), a poet and musician trained in Salamanca. His villancicos are polyphonic, for three or four voices, and mostly secular, although he also wrote some sacred ones. One of those most often sung by choirs today is <em>Oy comamos y bebamos</em> (Barbieri prints <em>Hoy</em>), a Carnival song whose refrain says:</p>

<blockquote><p><em>Oy comamos y bebamos,<br>y cantemos y holguemos,<br>que mañana ayunaremos.</em></p></blockquote>

<p>That is: today, the last day of Carnival, let us eat, drink and have fun, for tomorrow the Lenten fast begins. Nothing to do with Christmas.</p>

<p>It is a textbook villancico, with all three parts of the form. First the <strong>refrain</strong>. Then the <strong><em>mudanza</em></strong>, with new rhymes and new music, sung twice, each time with two different lines. Finally, the <strong><em>vuelta</em></strong>: the music of the refrain comes back with new words (the lower line in the score), and its last line is the refrain’s own. Press each block to see that section of the four-voice score and hear it, or listen to the whole piece while following the map:</p>

<div class="tm-mf" data-obra="hoy-comamos"></div>

<p>The transcription was made for this page from Barbieri’s edition (1890), with modern clefs and halved note values: each semibreve of the original is a half note here, and the ¢3 meter becomes 3/2.</p>

<h2>From secular villancico to Christmas carol</h2>

<p>Villancicos with religious texts were already being written in the 16th century: the <strong>Cancionero de Upsala</strong> (Venice, 1556) contains Christmas villancicos such as <em>Riu, riu, chiu</em>, alongside secular ones. In the 17th and 18th centuries the religious villancico became the great form of the cathedrals of Spain and Latin America: works for choir and instruments sung at Christmas Matins and at other feasts of the year.</p>

<p>Over time, the word came to keep only one meaning. Today the <a href="https://dle.rae.es/villancico" rel="noopener" target="_blank">dictionary of the Real Academia Española</a> gives both senses: first, “a popular song, mainly on a religious subject, sung at Christmas”; and then the old one: “a short popular song that often served as a refrain.”</p>

<h2>Example: “Los peces en el río”</h2>

<p><em>Los peces en el río</em> (“The Fish in the River”) is a traditional Spanish villancico; its author and date are unknown. Although it has nothing to do with Juan del Encina’s polyphony, it keeps the idea of the form: <strong><em>coplas</em> with new words each time</strong> and a <strong>refrain that comes back unchanged</strong>. The difference is that today it starts with the <em>copla</em> (“La Virgen se está peinando…”) rather than with the refrain. Press each block to see its music and hear it, or listen to two <em>coplas</em> with their refrains while following the map:</p>

<div class="tm-mf" data-obra="peces-en-el-rio"></div>

<p>Notice three things:</p>
<ul>
  <li>The two <em>coplas</em> sound <strong>exactly the same</strong>; only the words change (“se está peinando,” “está lavando”…).</li>
  <li>The refrain has a faster rhythm, with more eighth notes in a row: “pero mira cómo beben los peces en el río.” That contrast makes it stand out from the <em>copla</em> right away.</li>
  <li>It is in <strong>E minor</strong> and uses only two chords: the tonic (E minor) and the dominant (B major). The D sharp in the melody is the leading tone of the <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/">harmonic minor scale</a>.</li>
</ul>

<h2>How to recognize a villancico (as a form)</h2>
<ol>
  <li>Look for the part that <strong>comes back with the same words</strong>: that is the refrain.</li>
  <li>The parts that <strong>repeat the music with different words</strong> are the <em>coplas</em>.</li>
  <li>Write down the plan: refrain – <em>copla</em> – refrain – <em>copla</em> – refrain… If the song starts with the <em>copla</em>, like <em>Los peces en el río</em>, the plan starts with it.</li>
</ol>

<h2>Next steps</h2>
<p>The phrases that make up each <em>copla</em> and each refrain are explained in <a href="/diccionario-musical/la-frase-musical/">the musical phrase</a>, and how repeats are written in a score, in <a href="/diccionario-musical/signos-de-repeticion/">repeat signs</a>. Many carols, such as <em>Silent Night</em>, are in <a href="/diccionario-musical/compases/compas-de-6-8/">6/8 time</a>. All the forms are in the <a href="/diccionario-musical/formas-musicales/">musical forms</a> index.</p>

${faq([
  ['What is a villancico in music?', 'As a musical form, the villancico is a song with a refrain and coplas (stanzas): the refrain always comes back the same, and the coplas repeat the music with different words. Today, in Spanish, the word mainly means a Christmas carol.'],
  ['Was the villancico always a Christmas song?', 'No. In the 15th and 16th centuries it was a secular song in Spanish with a refrain, like Juan del Encina’s in the Cancionero de Palacio. The Christmas meaning took over later, through the religious villancico of the 16th to 18th centuries.'],
  ['Why is it called villancico?', 'It comes from villano, someone who lived in a villa or village: it was the song of the common people, as opposed to the learned forms of the court.'],
  ['What form is “Los peces en el río”?', 'It alternates coplas and a refrain: the copla (“La Virgen se está peinando…”) has new words each time to the same music, and the refrain (“Pero mira cómo beben los peces en el río…”) comes back unchanged.'],
  ['What is the difference between a villancico and a rondo?', 'Both have a refrain that returns. In a rondo the sections in between are different (A B A C A); in a villancico the coplas share the same music and only the words change.'],
])}`,
});
