const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/exercises/ear-training/rhythmic-melodic-dictation/',
  esPath: '/ejercicios/auditivos/dictado-ritmicomelodico/',
  title: 'Melodic Dictation with Rhythm: Free Online Exercise',
  description: 'Free melodic dictation practice with rhythm: write the melody on the staff. Five levels, 4 or 8 measures, with rests, syncopation and triplets.',
  h1: 'Melodic Dictation with Rhythm',
  crumbs: [['Music Exercises', '/ejercicios/'], ['Ear Training Exercises', '/ejercicios/auditivos/']],
  datePublished: '2026-12-23',
  dateModified: '2026-12-23',
  scripts: ['tm-mei', 'tm-notacion', 'tm-piano-audio', 'dictado-ritmicomelodico-engine'],
  body: `<p>You hear a melody of four or eight measures (UK: bars) and write down <strong>both its notes and its rhythm</strong>, rests included. You hear it as you would in class: the whole melody twice, each section four times, then the whole melody twice more, always with a one-measure count-in. When you check your answer, you see how you did on rhythm and on pitch separately.</p>

<style>#tmrm:empty{min-height:640px}</style>
<div id="tmrm"></div>
<script>document.addEventListener("DOMContentLoaded", function () { tmDictadoRitmicomelodico("tmrm"); });</script>

<p><strong>How to write the melody:</strong> choose a note value and tap the staff at the pitch you want. If you tap a note that is already there, you can drag it, change its value or erase it. Accidentals in the key signature are added for you; add any others, such as the raised leading tone (UK: leading note) in minor keys, with ♯, ♭ and ♮. Triplets are written one note at a time, with the note value marked with a 3. Notes go into each measure in order: if you skip one, erase the ones after it.</p>

<h2>How to take melodic dictation with rhythm</h2>

<ol>
  <li><strong>Before you start, look at the key signature and the time signature.</strong> Starting from the A, sing the scale and the tonic chord in your head.</li>
  <li><strong>Listen to the whole melody without writing.</strong> Conduct or tap the beat and notice the form: where it breathes, what repeats and which note it ends on.</li>
  <li><strong>In each section, get the rhythm down first.</strong> Count how many notes there are in each beat, and find the rests, the dotted notes and the syncopations.</li>
  <li><strong>Start with the first note of each measure.</strong> It is usually a <a href="/diccionario-musical/acordes/acordes-triadas/">chord</a> tone, and it gives you something to hang the others on.</li>
  <li><strong>Join the sections and review.</strong> Press <em>Hear what I have</em>, and use the last two hearings to check, not to start over.</li>
</ol>

<h2>The five levels</h2>

<div style="overflow-x:auto">
<table class="tm-table">
<thead><tr><th>Level</th><th>Measures</th><th>Rhythm</th><th>Keys and intervals</th><th>Already written</th></tr></thead>
<tbody>
<tr><td>1</td><td>4 of 2/4</td><td>Quarter notes, half notes and quarter rests (UK: crotchets, minims and crotchet rests)</td><td>C major, stepwise</td><td>2 measures</td></tr>
<tr><td>2</td><td>4 of 2/4 or 3/4</td><td>Adds eighth notes (UK: quavers), dotted half notes in 3/4 and more rests</td><td>C, G and F major, leaps of a 3rd</td><td>1 measure</td></tr>
<tr><td>3</td><td>8 of 2/4, 3/4 or 4/4</td><td><a href="/diccionario-musical/puntillo/">Dotted</a> quarter notes, whole notes (UK: semibreves), eighth and half rests</td><td>Major and minor keys up to 1 sharp or flat, leaps up to a 4th</td><td>2 measures</td></tr>
<tr><td>4</td><td>8 of 2/4, 3/4 or 6/8</td><td>Sixteenth notes (UK: semiquavers), dotted eighth notes and 6/8</td><td>Major and minor keys up to 2 sharps or flats, leaps up to a 5th</td><td>1 measure</td></tr>
<tr><td>5</td><td>8 of 2/4, 3/4 or 4/4</td><td><a href="/diccionario-musical/compases/sincopa/">Syncopation</a>, off-beats and <a href="/diccionario-musical/grupos-de-valoracion-especial/tresillo/">triplets</a>, some with a rest inside</td><td>Major and minor keys up to 3 sharps or flats, leaps up to a 5th</td><td>None</td></tr>
</tbody>
</table>
</div>

<p>In levels 1, 2 and 3 the quarter note is at 60; in levels 4 and 5, at 50 (in 6/8, the dotted quarter note). Every melody ends on the tonic, and the eight-measure ones have two four-measure phrases, the first of which comes to rest on the dominant. Minor keys use the <a href="/diccionario-musical/tonalidades/escalas-menores/">harmonic minor scale</a>.</p>

<h2>The most common mistakes</h2>

<ul>
  <li><strong>Holding the note and missing the rest.</strong> A quarter note and a quarter rest are not a half note: listen for the moment the sound stops.</li>
  <li><strong>Mistaking a dotted quarter and an eighth for two quarter notes.</strong> If the second note comes late, after the second beat, there is a dot.</li>
  <li><strong>Losing the beat in off-beat rhythms.</strong> Keep tapping: the rest falls on the beat and the note comes after it.</li>
  <li><strong>Writing the leading tone without its accidental.</strong> In D minor, for example, C is sharp (C♯) when it leads up to the tonic.</li>
</ul>

<h2>Frequently asked questions</h2>
<div class="tm-faq-list">
<div class="tm-faq-item"><div class="tm-faq-q">What is melodic dictation with rhythm?</div><div class="tm-faq-a">It is dictation in which you write both the notes and the rhythm of a melody at the same time. It is used in music theory and ear training (aural skills) classes and in many conservatory entrance exams.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">Should I write the rhythm or the notes first?</div><div class="tm-faq-a">Whichever you hear more clearly. Many people find it helps to use the first hearings of each section for the rhythm and the later ones for the notes. Once the first note of each measure is in place, the others are easier to fit in.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">How many times can I listen to it?</div><div class="tm-faq-a">The whole melody twice at the beginning and twice more at the end, and each two-measure section four times. You can pause and resume without using up a listen, and hear what you have written as often as you like.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">Why do I only hear the beat in the measure before?</div><div class="tm-faq-a">Because that is how a real dictation works: the measure before sets the tempo, and then you keep the beat yourself. If you get lost, tap the beat with your hand as you listen.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">How is my answer checked?</div><div class="tm-faq-a">Rhythm and pitch are counted separately. Green is what you got right; blue, notes with the right pitch but the wrong rhythm; and red, notes with the wrong pitch, extra notes and misplaced rests. Then you can hear your version and the correct one.</div></div>
</div>

<p>If it is too much at once, work on the two things separately: <a href="/ejercicios/auditivos/dictado-ritmico/">rhythmic dictation</a> for note values and <a href="/ejercicios/auditivos/dictado-melodico/">melodic dictation</a> for pitch.</p>
`,
});
