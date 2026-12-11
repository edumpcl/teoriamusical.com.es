const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/exercises/counterpoint/imitation-and-canon/',
  esPath: '/ejercicios/contrapunto/imitacion-y-canon/',
  title: 'Imitation and Canon Exercises: Type and Interval',
  description: 'Imitation exercises: does the second voice imitate at the octave or fifth, by inversion, retrograde, augmentation or diminution? At what interval?',
  h1: 'Imitation and Canon Exercises',
  crumbs: [['Music Exercises', '/ejercicios/'], ['Counterpoint', '/ejercicios/contrapunto/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-11', dateModified: '2026-12-11',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'contrapunto', 'ejercicio-contrapunto-breve'],
  body: `<p>Two exercises to recognize <a href="/diccionario-musical/contrapunto/imitacion-y-canon/">imitation</a>, the basis of the canon, the invention and the fugue. In each one, a voice (the leader, or antecedent) sings a motive and the other (the follower, or consequent) imitates it. Look, listen and answer.</p>

<h2>How does it imitate?</h2>
<p>The lower voice can repeat the motive exactly as it is, an octave or a fifth lower, invert it (where the leader goes up, it goes down), sing it backwards (retrograde, or <em>cancrizans</em>), or sing it with note values twice as long (augmentation) or half as long (diminution).</p>
<div class="tm-cpb" data-nivel="imitacion"></div>

<h2>At what interval does it imitate?</h2>
<p>Now the imitation is exact (the same scale degrees and the same rhythm), as in a canon, but it can be at any distance: at the unison, the second, the third… up to the octave, above or below. Count from the leader’s first note to the follower’s first note, as in the canons of Bach’s <em>Goldberg Variations</em>, each at a different interval.</p>
<div class="tm-cpb" data-nivel="intervalo"></div>
${faq([
  ['How do you recognize imitation by inversion?', 'The imitating voice makes the same intervals as the leader, counted in scale degrees, but in the opposite direction: if the leader goes up a third, it goes down a third; if the leader goes down a step, it goes up a step. The rhythm stays the same.'],
  ['What is imitation by augmentation?', 'The imitating voice sings the same notes as the leader with longer note values, usually twice as long: quarter notes become half notes and half notes become whole notes. Diminution is the opposite.'],
  ['How do you tell the interval of a canon?', 'Measure the distance between the leader’s first note and the follower’s first note. If the follower starts a fifth higher or lower, it is a canon at the fifth; if it starts on the same note, it is at the unison.']
])}`,
});
