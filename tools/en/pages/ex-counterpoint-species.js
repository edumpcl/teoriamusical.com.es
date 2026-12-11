const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/exercises/counterpoint/species/',
  esPath: '/ejercicios/contrapunto/especies/',
  title: 'Species Counterpoint Exercises with a Checker',
  description: 'Write first-, second-, third- or fourth-species counterpoint over Fux’s cantus firmi; the checker shows what is wrong and why. Then find the mistake.',
  h1: 'Species Counterpoint Exercises',
  crumbs: [['Music Exercises', '/ejercicios/'], ['Counterpoint', '/ejercicios/contrapunto/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-11', dateModified: '2026-12-11',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'contrapunto', 'contrapunto-especies', 'ejercicio-contrapunto'],
  body: `<p>Two exercises to practice two-voice <a href="/diccionario-musical/contrapunto/especies/">species counterpoint</a>, from first to fourth species, with the six cantus firmi from Fux’s <em>Gradus ad Parnassum</em>. Everything has audio: you can listen to your counterpoint together with the cantus firmus.</p>

<h2>Write the counterpoint</h2>
<p>Choose the species, the cantus firmus and whether you want to write the counterpoint above or below it. The rhythm is already set, as in Fux: whole notes in first species, half notes in second, quarter notes in third and tied half notes in fourth. Tap the staff (UK: stave) where each note goes; the numbers underneath are the intervals you are forming. When you finish, press <strong>Check</strong>: the checker marks the notes with mistakes in red and explains each one.</p>
<div class="tm-cpe" data-nivel="escribir" data-esp="1"></div>

<h2>Find the mistake</h2>
<p>These counterpoints are correct except for one thing: a single changed note that breaks a rule. Choose the species, look at them, listen to them and say which rule they break.</p>
<div class="tm-cpe" data-nivel="fallo" data-esp="1"></div>

<h2>What the checker looks for</h2>
<p><strong>In every species</strong>, these are errors:</p>
<ul>
  <li>Beginning without a perfect consonance (with the counterpoint below, without a unison or an octave) or ending without a unison or an octave.</li>
  <li>A unison on a strong beat in the middle of the exercise.</li>
  <li>Consecutive fifths or octaves, parallel or in contrary motion, and direct fifths or octaves on a strong beat.</li>
  <li>Crossed voices.</li>
  <li>Augmented, diminished or seventh leaps, or leaps of more than an octave.</li>
  <li>A cadence that does not reach the final by step in contrary motion, from a major sixth (above) or a minor third (below).</li>
</ul>
<p><strong>And in each species:</strong></p>
<ul>
  <li><strong>First:</strong> every interval consonant.</li>
  <li><strong>Second:</strong> the first half note consonant; the second consonant or a <a href="/diccionario-musical/notas-extranas/nota-de-paso/">passing tone</a>. No fifths or octaves from strong beat to strong beat.</li>
  <li><strong>Third:</strong> the first quarter note consonant; the others consonant or passing tones, <a href="/diccionario-musical/notas-extranas/floreo/">neighbor tones</a> or the cambiata. No fifths or octaves from strong beat to strong beat either.</li>
  <li><strong>Fourth:</strong> the half note on the weak beat (the preparation) consonant. If the tied note becomes dissonant on the strong beat, it must resolve down by step to a consonance: <a href="/diccionario-musical/notas-extranas/retardo/">suspensions</a> 7-6, 4-3 and 9-8 with the counterpoint above; 2-3, 4-5 and 9-10 with the counterpoint below. No fifths or octaves from strong beat to strong beat or from weak beat to weak beat, even when the syncopation separates them.</li>
</ul>
<p><strong>Style tips</strong> (what the style avoids, without being a serious fault): repeated notes, large leaps without a change of direction, two leaps in a row in the same direction, leaps of a major sixth or a downward sixth (Fux only allows the ascending minor sixth), voices more than a twelfth apart, a range of more than a tenth, and accidentals other than the leading tone (UK: leading note) at the cadence or B♭. In first species, also more than three parallel thirds or sixths and too much similar motion.</p>
<p>Two special cases among Fux’s cantus firmi: in second species, with the counterpoint above the A Aeolian cantus firmus, the next-to-last measure (UK: bar) is a whole note, because two half notes leave no possible cadence (Fux allows this); and fourth species leaves out G Mixolydian with the counterpoint below, because with every syncopation tied it has no solution (Fux would break one syncopation). For the same reason, some fourth-species example solutions break a style tip (mostly voices far apart, as in E Phrygian with the counterpoint below): with every syncopation tied there is no other way.</p>
<p>The example solutions and the “Find the mistake” questions are checked by the same checker and by a second, independent check.</p>

<h2>How to start</h2>
<ol>
  <li><strong>Write the beginning and the end first:</strong> the first note (unison, fifth or octave; with the counterpoint below, only unison or octave) and the cadence. In Dorian, Mixolydian and Aeolian the note before the final is the raised leading tone: in D Dorian, C♯ (place the note and press ♯ right after).</li>
  <li><strong>Think in thirds and sixths</strong> on the strong beats: they are the consonances you can chain together. Save octaves and fifths for particular moments, and approach them in contrary motion.</li>
  <li><strong>In second and third species, connect the strong-beat notes by step:</strong> passing tones fill the gaps of a third between one consonance and the next.</li>
  <li><strong>In fourth species, look for a chain of suspensions:</strong> with the counterpoint above, a series of 7-6s stepping down works over almost any descending cantus firmus.</li>
</ol>
${faq([
  ['How do you write second-species counterpoint?', 'Against each whole note of the cantus firmus you write two half notes. The first in each measure is consonant; the second can be consonant or a dissonant passing tone, approached and left by step in the same direction. You begin with a half rest and end with a whole note.'],
  ['Which dissonances are allowed in third species?', 'Only on the quarter notes that are not the first in the measure, and only when handled properly: passing tones, neighbor tones (the note moves a step up or down and comes back) and Fux’s cambiata, a dissonance on the second quarter note approached by step down and left by a leap of a third down.'],
  ['Which suspensions are used in fourth species?', 'With the counterpoint above, 7-6, 4-3 and 9-8; with the counterpoint below, 2-3, 4-5 and 9-10. The note is prepared as a consonance on the weak beat, becomes dissonant when the cantus firmus changes, and resolves down by step. The 2-1 (above) and the 7-8 (below) are not allowed.'],
  ['Is there only one correct answer?', 'No. Each cantus firmus allows many correct counterpoints (far fewer in fourth species, with every syncopation tied). The “Show a solution” button shows one of them, and “Another solution” switches to a different one.']
])}`,
});
