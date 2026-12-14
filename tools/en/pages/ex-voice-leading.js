const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/exercises/voice-leading/',
  esPath: '/ejercicios/enlace-de-acordes/',
  title: 'Four-Part Voice Leading Exercises with a Checker',
  description: 'Write soprano, alto and tenor over a given bass and the checker marks the mistakes: parallels, hidden octaves, crossing, leading tone. Four levels.',
  h1: 'Voice Leading Exercises',
  crumbs: [['Music Exercises', '/ejercicios/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-12', dateModified: '2026-12-12',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'enlace-acordes'],
  body: `<p>You get the bass of a progression with its Roman numerals (and, where needed, the figures of the inversion). You write the other three voices: <strong>soprano, alto and tenor</strong>. When you press “Check,” the checker goes through every chord and every connection using the rules of four-part harmony and tells you what is wrong and where. It does not compare your work with a single answer: any correct realization is accepted. Afterwards you can see one possible answer and listen to it next to yours.</p>

<h2>Write the voices</h2>
<p>Choose the level: triads in root position; with inversions and the cadential six-four; with the dominant seventh and its inversions; or everything mixed. The progressions are in major and minor keys with up to three sharps or flats, and the first chord is already written.</p>
<div class="tm-ea" data-modo="romano"></div>

<h2>What the checker looks for</h2>
<p><strong>Errors</strong> (in red) are what a harmony exam would mark as mistakes:</p>
<ul>
  <li>Notes that are not in the chord, or a missing note (the fifth may only be left out of the dominant seventh and of the tonic that follows it, with a tripled root).</li>
  <li>Voices out of range, voice crossing, and more than an octave between soprano and alto or between alto and tenor.</li>
  <li>A doubled leading tone (UK: leading note) or seventh.</li>
  <li>Parallel fifths and octaves (and fifths or octaves by contrary motion) between any pair of voices.</li>
  <li>Hidden fifths and octaves between soprano and bass with a leap in the soprano.</li>
  <li>A leading tone that does not rise to the tonic, a seventh that does not fall by step, and a badly resolved cadential six-four.</li>
  <li>Augmented intervals (such as the augmented second in minor) and leaps of a seventh or of more than an octave.</li>
</ul>
<p><strong>Warnings</strong> (in orange) are not errors, but best avoided: a doubled third in a major root-position chord, a doubled root in a diminished triad, a six-four chord without the bass doubled, a tonic without its fifth that does not follow the dominant seventh, unequal fifths, a note one step outside its range, large leaps in the inner voices, overlapping voices, and all four voices moving in the same direction.</p>
<p>All these rules, with examples you can hear, are on the <a href="/diccionario-musical/enlace-de-acordes/">four-part voice leading</a> page. To practice without the Roman numeral, with figures only, try the <a href="/ejercicios/bajo-cifrado/">figured bass exercises</a>, and for pencil-and-paper work there are the <a href="/blog/armonia/">harmony exercises</a> on the blog.</p>
${faq([
  ['Does the checker accept more than one answer?', 'Yes. It does not compare your exercise with a stored answer: it checks the rules in every chord and every connection. Any realization without errors counts as correct, and the answer it shows is just one of the possible ones.'],
  ['What is the difference between an error and a warning?', 'An error is a mistake in harmony (parallel fifths, an unresolved leading tone, a note that is not in the chord…). A warning points out something that is not wrong but is best avoided, such as doubling the third of a major chord or moving all four voices in the same direction.'],
  ['Why is the first chord already written?', 'To set the starting spacing, as in many harmony exercises. From there, each chord is connected to the previous one by keeping common tones and moving as little as possible.'],
  ['What voice ranges does the exercise use?', 'Soprano C4 to G5, alto G3 to C5, tenor C3 to G4 and bass E2 to C4 (C4 is middle C). A note one step beyond is marked as a warning (some textbooks use slightly wider ranges); further out, as an error.']
])}`,
});
