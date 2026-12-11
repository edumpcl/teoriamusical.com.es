const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const fig = (id, cap) => `<figure class="tm-cp-ej" data-ej="${id}"><figcaption>${cap}</figcaption></figure>`;
module.exports = dictionaryPage({
  path: '/en/music-dictionary/counterpoint/imitation-and-canon/',
  esPath: '/diccionario-musical/contrapunto/imitacion-y-canon/',
  title: 'Imitation and Canon in Music: Types of Canon',
  description: 'Imitation and canon in music: canons at the unison, octave and fifth, by inversion, retrograde, by augmentation and perpetual. With a canon to hear.',
  h1: 'Imitation and Canon',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Counterpoint', '/diccionario-musical/contrapunto/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-11', dateModified: '2026-12-11',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'contrapunto'],
  body: `<p>There is <strong>imitation</strong> when one voice repeats, shortly afterwards, a fragment another voice has just sung. It is one of the oldest devices of <a href="/diccionario-musical/contrapunto/">counterpoint</a>: it unifies the music, because all the voices sing the same material, and at the same time it keeps them independent, because each one says it at a different moment.</p>

<h2>Imitation</h2>
<p>The voice that begins is called the <strong>leader</strong> (in Latin, <em>dux</em>, “the one who leads”) and the one that imitates it, the <strong>follower</strong> (<em>comes</em>, “the companion”). Imitation is described by two things:</p>
<ul>
  <li><strong>The interval:</strong> imitation can be at the unison, the octave, the fifth, the fourth… depending on the distance between the first note of the leader and that of the follower.</li>
  <li><strong>The time interval:</strong> how many beats or measures (UK: bars) later the follower comes in.</li>
</ul>
<p>If the follower copies every interval exactly (major and minor included), the imitation is <strong>strict</strong>; if it keeps the shape but adjusts some intervals to the key or changes the ending, it is <strong>free</strong>. In Renaissance polyphony, each phrase of the text very often begins with imitative entries in all the voices.</p>

<h2>The canon</h2>
<p>A <strong>canon</strong> is strict imitation that lasts the whole piece: the follower repeats everything the leader sings, note for note. The word means “rule” in Greek: in the past only one voice was written down, with an instruction (the rule) saying when and at what interval the second voice should come in.</p>
<p>The simplest canon is one almost everybody sang as a child: the folk song <strong>Frère Jacques</strong> (<em>Are You Sleeping?</em>), a canon at the unison in which each voice enters two measures after the previous one.</p>
${fig('martinillo', '<strong>Frère Jacques</strong> as a two-voice canon: the second voice sings the same as the first, two measures later. The four two-measure phrases sound good together, which is why the canon also works in three and four voices, each entering two measures apart, and can go on forever.')}

<h2>Types of canon</h2>
<h3>By interval</h3>
<p>Canon <strong>at the unison</strong> (like Frère Jacques), <strong>at the octave</strong>, <strong>at the fifth</strong>, <strong>at the fourth</strong>… depending on how far away the follower enters. In the <strong>Goldberg Variations</strong>, Bach wrote a series of canons in which each one is at an interval one step wider than the last: every third variation is a canon, from the unison to the ninth.</p>
<h3>By how the melody is transformed</h3>
<ul>
  <li><strong>By inversion</strong> (or in contrary motion): the follower inverts the intervals; where the leader goes up, it goes down.</li>
  <li><strong>Retrograde</strong> or <em>cancrizans</em> (“crab canon”): the follower reads the melody backwards. Bach’s <em>Musical Offering</em> includes a crab canon.</li>
  <li><strong>By augmentation</strong> or <strong>by diminution:</strong> the follower sings the same melody with longer note values (for example, twice as long) or shorter ones.</li>
</ul>
<p>Inversion and retrograde are also transformations of the row in <a href="/diccionario-musical/dodecafonismo/">twelve-tone music</a>, which took them from early counterpoint.</p>
<h3>By how it ends and how many voices it has</h3>
<ul>
  <li><strong>Perpetual</strong> (or infinite) <strong>canon:</strong> the end leads back to the beginning and it can be repeated forever, like Frère Jacques. If the voices stop imitating at the end so that they can finish together, the canon ends with a free <strong>coda</strong>.</li>
  <li><strong>In two, three, four voices…</strong> depending on how many entries it has. The English canon <em>Sumer is icumen in</em>, from the 13th century, is in four voices over two lower voices that repeat a single pattern (the <em>pes</em>).</li>
  <li><strong>Accompanied canon:</strong> the canon sounds over other free voices. Pachelbel’s famous <strong>Canon in D</strong> is a canon for three violins over a bass that always repeats the same eight notes.</li>
  <li><strong>Double canon:</strong> two different canons at once, each with its own leader and follower.</li>
</ul>

<p>For practice, the <a href="/ejercicios/contrapunto/imitacion-y-canon/">imitation and canon exercises</a> ask you to recognize how one voice imitates another and at what interval.</p>

<h2>Imitation in the invention and the fugue</h2>
<p>Imitation is the basis of the contrapuntal forms. In the two-voice <a href="/diccionario-musical/formas-musicales/invencion/">invention</a>, the motive passes from one hand to the other; in the <a href="/diccionario-musical/formas-musicales/fuga/">fugue</a>, the subject enters in every voice in turn, the second time at the fifth (the answer). But neither the invention nor the fugue is a canon: after each entry the voices continue freely.</p>
${faq([
  ['What is a canon in music?', 'It is a piece in which one voice imitates another exactly throughout, entering a little later. The voice that begins is the leader and the one that imitates is the follower. A well-known example is Frère Jacques, a canon at the unison.'],
  ['What is the difference between imitation and canon?', 'Imitation can be short and free: one voice repeats a fragment of another and then goes its own way. In a canon the imitation is strict and continuous: the follower copies everything the leader sings.'],
  ['What is a crab canon?', 'It is a retrograde canon, also called a canon cancrizans: the follower sings the leader’s melody backwards, from the last note to the first. The name comes from the Latin cancer, “crab.” Bach wrote one in the Musical Offering.'],
  ['Is Pachelbel’s Canon really a canon?', 'Yes: the three violins play the same melody, entering one after another two measures apart, over a bass that always repeats the same notes. It is a three-voice canon accompanied by a ground bass (an ostinato).']
])}`,
});
