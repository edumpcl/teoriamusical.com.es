const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/musical-forms/fugue/',
  esPath: '/diccionario-musical/formas-musicales/fuga/',
  title: 'The Fugue: Meaning, Parts and Analyzed Example (Bach)',
  description: 'The fugue: subject, answer, exposition, episodes and stretto explained with Bach’s Fugue in C minor BWV 847, to see in the score and listen to.',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'The Fugue',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Musical Forms', '/diccionario-musical/formas-musicales/']],
  datePublished: '2026-12-01', dateModified: '2026-12-01',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'formas/fuga-do-menor', 'mapa-formal'],
  body: `<p>The <strong>fugue</strong> is the most developed contrapuntal form: a piece for several voices (almost always between two and five) built from <strong>a single theme</strong>, the <strong>subject</strong>, which enters in turn in every voice and comes back again and again, in different keys, throughout the piece. Its name comes from the Latin <em>fuga</em>, “flight”: the voices seem to chase one another. It is Johann Sebastian Bach’s form par excellence, which he brought to its highest perfection in <em>The Well-Tempered Clavier</em>.</p>

<h2>The parts of a fugue</h2>

<p>Unlike <a href="/diccionario-musical/formas-musicales/forma-binaria/">binary form</a> or <a href="/diccionario-musical/formas-musicales/forma-sonata/">sonata form</a>, the fugue is not a plan of lettered sections but a <strong>process</strong>: you start from a subject and play with it. Even so, almost every fugue goes through the same stages:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Element</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><strong>Subject</strong></td><td>The main theme, heard alone at the start, in the tonic. It must be easy to recognize when it returns.</td></tr>
    <tr><td><strong>Answer</strong></td><td>The subject repeated by the second voice a fifth higher (or a fourth lower), on the dominant.</td></tr>
    <tr><td><strong>Countersubject</strong></td><td>A melody that accompanies the subject or the answer while they sound. When it is fixed, it comes back unchanged each time they enter.</td></tr>
    <tr><td><strong>Exposition</strong></td><td>The first part: each voice enters in turn with the subject or the answer, until all have entered.</td></tr>
    <tr><td><strong>Episode</strong></td><td>A passage in which the subject does not appear whole. It is built from fragments of the subject or countersubject, repeated in sequence, and serves to modulate.</td></tr>
    <tr><td><strong>Middle entries</strong></td><td>The subject returns, complete, in other keys (the relative, the dominant…), separated by episodes.</td></tr>
    <tr><td><strong>Stretto</strong></td><td>Overlapping entries of the subject: one voice starts before the previous one has finished. It raises the tension and usually appears towards the end.</td></tr>
    <tr><td><strong>Pedal</strong></td><td>A long note in the bass, usually on the dominant or the tonic, over which the other voices make their last entry.</td></tr>
  </tbody>
</table>
</div>

<h2>The exposition: subject and answer</h2>

<p>The first voice presents the subject <strong>alone</strong>, in the tonic. When it ends, the second voice enters with the <strong>answer</strong>, which is the same subject but starting on the dominant, while the first voice carries on with a new melody (the countersubject). Then the third voice enters with the subject, again in the tonic, and so on until all have entered: in a four-voice fugue you hear subject, answer, subject, answer; in a three-voice one, subject, answer, subject.</p>

<p>The answer can be of two kinds:</p>
<ul>
  <li><strong>Real answer</strong>: the subject is transposed exactly to the dominant, without changing any interval.</li>
  <li><strong>Tonal answer</strong>: an interval is changed (almost always a leap from tonic to dominant, which becomes dominant to tonic) so the music does not drift away from the key. It is the most frequent when the subject stresses the dominant.</li>
</ul>

<p>Between the entries there may be a short free passage, the <strong>codetta</strong>, which links one entry to the next without the subject sounding.</p>

<h2>Episodes and middle entries</h2>

<p>Once the exposition is over, the fugue alternates <strong>episodes</strong> (without the whole subject, modulating and built from sequences) and <strong>middle entries</strong> of the subject in neighboring keys. Episodes give relief and move the harmony; entries bring firmness and remind us of the theme. In the last part the music returns to the tonic, sometimes with stretto or over a pedal, and the fugue closes with a final cadence.</p>

<h2>Example: Fugue in C minor, BWV 847</h2>

<p>The second fugue of Book I of <em>The Well-Tempered Clavier</em> (1722) is a <strong>three-voice</strong> fugue of only 31 bars. Its subject begins with a sixteenth-note turn (C–B–C) and a descending leap of a fourth (C–G), and runs on into the next bar. Press each block to see the whole section in the score and listen to it, and follow the cursor to find each entry:</p>

<div class="tm-mf" data-obra="fuga-do-menor"></div>

<p>These are the complete entries of the subject or the answer:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Bar</th><th>Voice</th><th>What enters</th><th>Key</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Alto</td><td>Subject</td><td>C minor</td></tr>
    <tr><td>3</td><td>Soprano</td><td>Answer (tonal)</td><td>Starts on G</td></tr>
    <tr><td>7</td><td>Bass</td><td>Subject</td><td>C minor</td></tr>
    <tr><td>11</td><td>Soprano</td><td>Subject (variant)</td><td>E♭ major</td></tr>
    <tr><td>15</td><td>Alto</td><td>Answer</td><td>Starts on G</td></tr>
    <tr><td>20</td><td>Soprano</td><td>Subject</td><td>C minor</td></tr>
    <tr><td>26</td><td>Bass</td><td>Subject</td><td>C minor</td></tr>
    <tr><td>29</td><td>Soprano</td><td>Subject</td><td>C minor</td></tr>
  </tbody>
</table>
</div>

<p>Notice that the fugue ends as it began, on C, but with a C <strong>major</strong> chord: it is the <strong>Picardy third</strong>, a device often used to close a minor-key piece with light.</p>

<h2>How to analyze a fugue</h2>
<ol>
  <li><strong>Find the subject</strong>: it is what the first voice plays alone at the start. Note where it ends, because as soon as another voice enters, the answer is sounding.</li>
  <li><strong>Mark each entry</strong>: write in the score the bar, the voice and the key every time the subject or the answer sounds.</li>
  <li><strong>Decide the type of answer</strong>: compare the subject with the answer and see whether any interval changes (tonal) or not (real).</li>
  <li><strong>Separate the episodes</strong>: they are the bars between entries; look for the sequences and the fragments of the subject that repeat.</li>
  <li><strong>Follow the keys</strong> with the <a href="/diccionario-musical/cadencias/">cadences</a> and the <a href="/diccionario-musical/modulacion/">modulations</a>: where each key is established and how the tonic is regained.</li>
  <li><strong>Find the ending</strong>: stretto, pedal and cadence.</li>
</ol>

<h2>Fugue and invention</h2>
<p>The <a href="/diccionario-musical/formas-musicales/invencion/">invention</a> is a shorter, freer contrapuntal piece for two voices. The fugue is stricter: it has an exposition in a fixed order (subject, answer…) and usually three or more voices.</p>

<h2>Next steps</h2>
<p>The techniques the fugue relies on, such as the rules between voices and imitation, are explained in <a href="/diccionario-musical/contrapunto/">counterpoint</a> and <a href="/diccionario-musical/contrapunto/imitacion-y-canon/">imitation and canon</a>.</p>
<p>The fugue is the culmination of contrapuntal music; if you want to see other forms with a plan of sections, they are all in the <a href="/diccionario-musical/formas-musicales/">musical forms</a> index.</p>

${faq([
  ['What is a fugue in music?', 'It is a contrapuntal piece for several voices built from a single theme, the subject, which enters in turn in every voice and comes back in different keys throughout the piece.'],
  ['What are the parts of a fugue?', 'The exposition (each voice enters with the subject or the answer), the episodes (modulating passages without the whole subject), the middle entries in other keys, and an ending that usually includes stretto or pedal and returns to the tonic.'],
  ['What is the difference between subject and answer?', 'The subject is the theme on the tonic; the answer is that same theme on the dominant. It can be real (identical, just transposed) or tonal (with an interval changed so the music does not drift away from the key).'],
  ['What is the difference between a fugue and an invention?', 'The invention is shorter and freer and has two voices; the fugue usually has three or more voices and an exposition in a fixed order of subject and answer.'],
])}`,
});
