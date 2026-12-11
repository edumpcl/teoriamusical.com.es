const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/exercises/counterpoint/',
  esPath: '/ejercicios/contrapunto/',
  title: 'Counterpoint Exercises: Motion, Species and Imitation',
  description: 'Counterpoint exercises with instant feedback: motion between voices, consecutive and hidden fifths and octaves, species counterpoint and imitation.',
  h1: 'Counterpoint Exercises',
  crumbs: [['Music Exercises', '/ejercicios/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-11', dateModified: '2026-12-11',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'contrapunto', 'ejercicio-contrapunto-breve'],
  body: `<p>Exercises to practice two-voice <a href="/diccionario-musical/contrapunto/">counterpoint</a>, from the most basic to the most complete. This page covers motion between the voices and the rule of perfect consonances; species counterpoint and imitation have their own pages. Every example has audio.</p>

<h2>Which motion is it?</h2>
<p>Two voices move from one note to the next. Say whether the motion is <strong>contrary</strong> (one goes up and the other down), <strong>similar</strong> (both in the same direction, with a different interval), <strong>parallel</strong> (same direction and same interval) or <strong>oblique</strong> (one voice stays put). The intervals appear when you answer.</p>
<div class="tm-cpb" data-nivel="movimiento"></div>

<h2>Is this move correct?</h2>
<p>The most famous rule in counterpoint: you may not move to a perfect consonance (fifth, octave or unison) from another one of the same kind, or with both voices moving in the same direction. Look at each move from one interval to the next and say whether it is correct, has consecutive fifths or octaves, or has a direct (hidden) fifth or octave.</p>
<div class="tm-cpb" data-nivel="paso"></div>

<h2>More counterpoint exercises</h2>
<ul>
  <li><a href="/ejercicios/contrapunto/especies/"><strong>Species counterpoint</strong></a>: write first-, second-, third- or fourth-species counterpoint over Fux’s cantus firmi, and the checker tells you what is wrong and why. Then find the mistake in counterpoints that are already written.</li>
  <li><a href="/ejercicios/contrapunto/imitacion-y-canon/"><strong>Imitation and canon</strong></a>: recognize whether a voice imitates at the octave, at the fifth, by inversion, in retrograde, or with longer or shorter note values, and at what interval it enters.</li>
</ul>
${faq([
  ['What is the difference between similar and parallel motion?', 'In both, the voices move in the same direction. In parallel motion they keep the same interval, counted by its number (for example, a third and then a third, even if one is major and the other minor); in similar motion the interval changes (for example, from a third to a fifth). Many Spanish textbooks treat parallel motion as a kind of direct motion (what US textbooks call similar motion).'],
  ['Why can’t you approach a fifth in similar motion?', 'Because in two voices, reaching a perfect consonance with both voices moving the same way makes them blend, almost like parallel fifths. In strict counterpoint, fifths and octaves are approached in contrary or oblique motion. Many harmony textbooks allow a direct fifth or octave when the upper voice moves by step, but Fux’s strict style always avoids it.'],
  ['Are fifths in contrary motion also wrong?', 'In strict counterpoint, yes: two fifths in a row with both voices moving are avoided even if one goes up and the other down. Freer harmony sometimes allows them.']
])}`,
});
