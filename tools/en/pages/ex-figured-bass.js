const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/exercises/figured-bass/',
  esPath: '/ejercicios/bajo-cifrado/',
  title: 'Figured Bass Exercises: Read and Realize in Four Parts',
  description: 'Figured bass exercises with feedback: name the chord each figure stands for and realize figured basses in four parts with a harmony checker.',
  h1: 'Figured Bass Exercises',
  crumbs: [['Music Exercises', '/ejercicios/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-12', dateModified: '2026-12-12',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'enlace-acordes'],
  body: `<p>Two exercises to learn to read and <strong>realize a figured bass</strong>: first, work out which chord each figure stands for; then write the three upper voices over a complete figured bass, with a harmony checker. The figures follow Baroque practice: in minor, a ♯ or ♮ marks the raised leading tone (UK: leading note). They are explained on the <a href="/diccionario-musical/bajo-cifrado/">figured bass</a> page.</p>

<h2>Which chord is it?</h2>
<p>You see one bass note with its figures and the key. Choose the chord: its Roman numeral and its inversion. The chords are the triads of the key (root position and two inversions) and the dominant seventh (root position and three inversions).</p>
<div class="tm-ea-leer"></div>

<h2>Realize the figured bass</h2>
<p>Now the whole bass, with its figures and without the Roman numerals: write the soprano, alto and tenor. The checker goes through the notes of each chord, the doublings, parallel fifths and octaves, hidden octaves, the leading tone and the seventh. When you finish it tells you which chords they were and shows one possible answer (there are other correct ones).</p>
<div class="tm-ea" data-modo="bajo"></div>
<p>If you would rather see the Roman numerals with the figures, practice with the <a href="/ejercicios/enlace-de-acordes/">voice-leading exercises</a>; the rules, with examples, are on <a href="/diccionario-musical/enlace-de-acordes/">four-part voice leading</a>.</p>
${faq([
  ['How do you tell which chord a figure stands for?', 'Find the root starting from the bass: with no figure, the root is the bass; with 6, it is a sixth above; with 6/4, a fourth above. In seventh chords: with 6/5 the bass is the third, with 4/3 it is the fifth and with 4/2 it is the seventh. Once you know the root, you know the degree.'],
  ['What does it mean to realize a figured bass?', 'To write the missing voices over a bass with figures so that the chords the figures show are heard and the voices connect well: no parallel fifths or octaves, with the leading tone and the seventh resolved.'],
  ['Why is there a sharp under the dominant in minor?', 'Because in a minor key the leading tone is not in the key signature and has to be raised (G♯ in A minor). A lone accidental in figured bass refers to the third above the bass, which in the dominant chord is the leading tone. In flat keys it is a natural (B♮ in C minor).']
])}`,
});
