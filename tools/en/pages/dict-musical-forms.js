const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/musical-forms/',
  esPath: '/diccionario-musical/formas-musicales/',
  title: 'Musical Forms: Types, Diagrams and Examples',
  description: 'What musical form is and its main types: binary, ternary, rondo, theme and variations, sonata form and suite, with diagrams and maps to listen to.',
  h1: 'Musical Forms',
  crumbs: [['Music Dictionary', '/diccionario-musical/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-11-30', dateModified: '2026-11-30',
  body: `<p><strong>Musical form</strong> is the <strong>structure of a piece</strong>: how it is divided into sections and how those sections are repeated, contrasted or transformed over time. It is described with <strong>letters</strong>: each new idea gets a letter (A, B, C…) and when an idea comes back, its letter is repeated. So a piece in which the opening returns after a different section has the form <strong>A B A</strong>.</p>

<h2>The main musical forms</h2>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Form</th><th>Plan</th><th>Key idea</th><th>Example you can hear</th></tr></thead>
  <tbody>
    <tr><td><strong><a href="/diccionario-musical/formas-musicales/forma-binaria/">Binary</a></strong></td><td><span class="tm-esq"><span class="tm-esq-a">A</span><span class="tm-esq-b">B</span></span></td><td>Two repeated parts: away to the dominant and back.</td><td>Minuet in G (Notebook for Anna Magdalena Bach)</td></tr>
    <tr><td><strong><a href="/diccionario-musical/formas-musicales/forma-ternaria/">Ternary</a></strong></td><td><span class="tm-esq"><span class="tm-esq-a">A</span><span class="tm-esq-b">B</span><span class="tm-esq-a">A</span></span></td><td>Statement, contrast and return.</td><td>Schumann: “The Wild Horseman”</td></tr>
    <tr><td><strong><a href="/diccionario-musical/formas-musicales/rondo/">Rondo</a></strong></td><td><span class="tm-esq"><span class="tm-esq-a">A</span><span class="tm-esq-b">B</span><span class="tm-esq-a">A</span><span class="tm-esq-c">C</span><span class="tm-esq-a">A</span></span></td><td>A refrain that returns between different episodes.</td><td>Beethoven: <em>Für Elise</em></td></tr>
    <tr><td><strong><a href="/diccionario-musical/formas-musicales/rondo-sonata/">Sonata-rondo</a></strong></td><td><span class="tm-esq"><span class="tm-esq-a">A</span><span class="tm-esq-b">B</span><span class="tm-esq-a">A</span><span class="tm-esq-c">C</span><span class="tm-esq-a">A</span><span class="tm-esq-b">B</span><span class="tm-esq-a">A</span></span></td><td>A seven-part rondo that is also sonata form: B returns in the tonic.</td><td>Beethoven: “Pathétique” Sonata, III</td></tr>
    <tr><td><strong><a href="/diccionario-musical/formas-musicales/villancico/">Villancico</a></strong></td><td><span class="tm-esq"><span class="tm-esq-a">R</span><span class="tm-esq-b">C</span><span class="tm-esq-a">R</span></span></td><td>A refrain that returns and <em>coplas</em> (stanzas) with the same music and new words.</td><td>“Los peces en el río” (starts with the <em>copla</em>)</td></tr>
    <tr><td><strong><a href="/diccionario-musical/formas-musicales/tema-con-variaciones/">Theme and variations</a></strong></td><td><span class="tm-esq"><span class="tm-esq-a">A</span><span class="tm-esq-a">A1</span><span class="tm-esq-a">A2</span></span></td><td>A theme repeated in transformed versions.</td><td>Mozart: Sonata K. 331, I</td></tr>
    <tr><td><strong><a href="/diccionario-musical/formas-musicales/forma-sonata/">Sonata form</a></strong></td><td><span class="tm-esq"><span class="tm-esq-a">E</span><span class="tm-esq-d">D</span><span class="tm-esq-a">R</span></span></td><td>Exposition, development and recapitulation; two themes that end in the tonic.</td><td>Clementi: Sonatina Op. 36 No. 1</td></tr>
    <tr><td><strong><a href="/diccionario-musical/formas-musicales/suite/">Suite</a></strong></td><td><span class="tm-esq"><span class="tm-esq-x">dances</span></span></td><td>A sequence of dances in the same key.</td><td>Bach: French Suite No. 5</td></tr>
    <tr><td><strong><a href="/diccionario-musical/formas-musicales/invencion/">Invention</a></strong></td><td><span class="tm-esq"><span class="tm-esq-x">2 voices</span></span></td><td>A subject imitated between two voices.</td><td>Bach: Invention No. 1</td></tr>
    <tr><td><strong><a href="/diccionario-musical/formas-musicales/fuga/">Fugue</a></strong></td><td><span class="tm-esq"><span class="tm-esq-x">subject and answer</span></span></td><td>A subject that enters in turn in every voice.</td><td>Bach: Fugue in C minor, BWV 847</td></tr>
  </tbody>
</table>
</div>

<p>Each page has an <strong>interactive form map</strong> of its piece: the score divided into colored sections, sized by how long they last, with each section in the original score, in both hands, and its audio, so you can <strong>see and hear the form at the same time</strong>.</p>

<h2>The three principles of form: repetition, contrast and variation</h2>
<p>Every form is built by combining three devices:</p>
<ul>
  <li><strong>Repetition</strong>: hearing an idea again gives unity and makes it recognizable (A A).</li>
  <li><strong>Contrast</strong>: a new idea, in another key or with another character, gives variety (A B).</li>
  <li><strong>Variation</strong>: repeating an idea with changes; neither the same nor completely new (A A′).</li>
</ul>
<p><a href="/diccionario-musical/formas-musicales/forma-ternaria/">Ternary form</a> is repetition + contrast; <a href="/diccionario-musical/formas-musicales/tema-con-variaciones/">theme and variations</a> is pure variation; <a href="/diccionario-musical/formas-musicales/forma-sonata/">sonata form</a> uses all three.</p>

<h2>From phrase to form</h2>
<p>The sections of a form are made of smaller units: <strong>motives, sub-phrases, phrases and periods</strong>, explained in <a href="/diccionario-musical/la-frase-musical/">the musical phrase</a>. Phrases end with <a href="/diccionario-musical/cadencias/">cadences</a>, and it is the cadences (above all those that close in the tonic or the dominant) that mark where each section ends. That is why analyzing a form usually starts by finding the cadences and the <a href="/diccionario-musical/modulacion/">modulations</a>.</p>

<h2>Binary form</h2>
<p><a href="/diccionario-musical/formas-musicales/forma-binaria/">Binary form</a> has two parts, A and B, each repeated (‖: A :‖: B :‖). The first moves away from the tonic, usually to the dominant, and the second returns to it. It is the form of almost every Baroque dance.</p>

<h2>Ternary form</h2>
<p><a href="/diccionario-musical/formas-musicales/forma-ternaria/">Ternary form</a> (A B A) presents a section, contrasts it with another and brings it back. It is the form of the minuet and trio, the <em>da capo</em> aria and many short Romantic pieces.</p>

<h2>Rondo</h2>
<p>In a <a href="/diccionario-musical/formas-musicales/rondo/">rondo</a> a refrain in the tonic comes back several times between different episodes: A B A C A, or A B A C A B A. It was the favorite form for Classical finales. When the seven-part rondo lays out its keys like a sonata, it is called a <a href="/diccionario-musical/formas-musicales/rondo-sonata/">sonata-rondo</a>.</p>

<h2>Villancico</h2>
<p>The <a href="/diccionario-musical/formas-musicales/villancico/">villancico</a> was born in 15th-century Spain as a secular song: a refrain that returns and <em>coplas</em> (stanzas) that change their words over the same music. Juan del Encina is its best-known composer, with works in the Cancionero de Palacio; over the centuries, the word came to mean a Christmas carol.</p>

<h2>Theme and variations</h2>
<p>In <a href="/diccionario-musical/formas-musicales/tema-con-variaciones/">theme and variations</a> a theme is presented and then repeated several times with its melody, rhythm, harmony, mode or character transformed, while keeping its structure.</p>

<h2>Sonata form</h2>
<p><a href="/diccionario-musical/formas-musicales/forma-sonata/">Sonata form</a> organizes a movement into an exposition (two themes in two keys), a development and a recapitulation (both themes in the tonic). It is the form of the first movement of Classical sonatas, symphonies and quartets. Do not confuse it with the sonata as a genre, which is the whole work in several movements.</p>

<h2>Suite</h2>
<p>The Baroque <a href="/diccionario-musical/formas-musicales/suite/">suite</a> gathers several dances in the same key: allemande, courante, sarabande and gigue, with optional dances between the last two. It is a “form of forms”: each dance is binary in its turn.</p>

<h2>Invention and fugue</h2>
<p>The <a href="/diccionario-musical/formas-musicales/invencion/">invention</a> and the <a href="/diccionario-musical/formas-musicales/fuga/">fugue</a> are not organized in lettered sections but around a <strong>subject</strong> that is imitated from voice to voice and transformed. The invention is a short piece for two voices; the fugue, stricter, usually has three or more and an exposition in a fixed order of subject and answer. They are the forms of Baroque <a href="/diccionario-musical/contrapunto/">counterpoint</a>, above all Bach’s.</p>

<h2>Simple and compound forms</h2>
<p>A form is <strong>simple</strong> when its sections are phrases or periods (a 16-measure binary minuet) and <strong>compound</strong> when each section is a complete form in itself. The classic example is the <strong>minuet and trio</strong>: the minuet is binary, the trio too, and together they make a ternary form (minuet – trio – minuet). Multi-movement works, such as the sonata, the symphony or the suite itself, combine different forms in each movement.</p>

${faq([
  ['What is musical form?', 'It is the structure of a piece: how it is divided into sections and how those sections are repeated, contrasted or transformed. It is described with letters: each new idea gets a letter (A, B, C…) and when an idea returns, its letter is repeated.'],
  ['What are the most important musical forms?', 'The basic forms studied in music theory are binary (AB), ternary (ABA), rondo (ABACA), theme and variations, sonata form (exposition, development and recapitulation) and the dance suite.'],
  ['What is the difference between binary and ternary form?', 'Binary form has two parts (A and B) and the second does not bring back the whole first part. Ternary form has three parts and the last one is the return of the first: A B A.'],
  ['What do the letters A, B and C mean in music?', 'They are labels for sections: A is the first idea; B, a different one; C, another different from both. A letter with a prime (A′) means the idea comes back with changes.'],
])}`,
});
