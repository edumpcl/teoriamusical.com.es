const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/exercises/ear-training/melodic-dictation/',
  esPath: '/ejercicios/auditivos/dictado-melodico/',
  title: 'Melodic Dictation Practice: Free Online Exercise',
  description: 'Free melodic dictation: hear an A and a series of notes, then write them on the staff. Five levels, 4 to 8 notes. Compare your answer with the correct one.',
  h1: 'Melodic Dictation',
  crumbs: [['Music Exercises', '/ejercicios/'], ['Ear Training Exercises', '/ejercicios/auditivos/']],
  datePublished: '2026-12-23',
  dateModified: '2026-12-23',
  scripts: ['tm-mei', 'tm-notacion', 'tm-piano-audio', 'dictado-melodico-engine'],
  body: `<p>You hear an A and then a series of notes that all last the same, with no rhythm. The first one is already written, and in the easy levels so are a few more: <strong>place the missing ones on the staff</strong>. When you check your answer, you see where you went wrong and can hear what you wrote and the correct version back to back.</p>

<style>#tmdm:empty{min-height:560px}@media(max-width:700px){#tmdm:empty{min-height:700px}}</style>
<div id="tmdm"></div>
<script>document.addEventListener("DOMContentLoaded", function () { tmDictadoMelodico("tmdm"); });</script>

<p><strong>How to write the notes:</strong> tap the staff inside the box for each note, drag to the pitch you want and let go. To change a note, tap its box again; to remove it, press <em>Erase</em>. Accidentals in the key signature are added for you; in level 5, you raise the leading tone (UK: leading note) in minor keys with the ♯ button, or with ♮ in C minor, where B is flat in the key signature.</p>

<h2>How to do a melodic dictation</h2>

<ol>
  <li><strong>Settle into the key.</strong> Look at the key signature and the first note, and sing the scale and the tonic chord in your head.</li>
  <li><strong>The first time, listen without writing.</strong> Follow the line: where it goes up, where it goes down, which note is the highest and where it ends.</li>
  <li><strong>Tell steps from leaps.</strong> You can follow steps by singing the scale. For leaps, think of the <a href="/diccionario-musical/intervalos/intervalos-musicales/">interval</a> or of the <a href="/diccionario-musical/nombres-de-los-grados-de-la-escala/">scale degree</a> you land on.</li>
  <li><strong>Use the notes already written as support.</strong> If you get lost, pick up again at the next one you know and work backward.</li>
  <li><strong>Listen back before you check.</strong> Press <em>Hear what I have</em> and compare it with what you remember.</li>
</ol>

<h2>The five levels</h2>

<div style="overflow-x:auto">
<table class="tm-table">
<thead><tr><th>Level</th><th>Notes</th><th>Keys</th><th>What you practice</th></tr></thead>
<tbody>
<tr><td>1</td><td>4</td><td>C major</td><td>Steps: hearing whether the line goes up or down, and telling whole steps (UK: tones) from half steps (UK: semitones)</td></tr>
<tr><td>2</td><td>4</td><td>C major</td><td>Adds 3rds</td></tr>
<tr><td>3</td><td>5</td><td>C, G and F major</td><td>Leaps of a 4th and a 5th</td></tr>
<tr><td>4</td><td>6</td><td>Major keys, up to 3 sharps or flats</td><td>Leaps up to a 6th</td></tr>
<tr><td>5</td><td>8</td><td>Major keys up to 2 sharps or flats, minor keys up to 3</td><td>Leaps up to an octave (no 7ths or tritones), and the leading tone in minor</td></tr>
</tbody>
</table>
</div>

<p>From level 3 on, the series always ends on the tonic or the 3rd of the key, and leaps of a 4th or more are between notes of the tonic, subdominant or dominant chord. Minor keys use the <a href="/diccionario-musical/tonalidades/escalas-menores/">harmonic minor scale</a>.</p>

<h2>The most common mistakes</h2>

<ul>
  <li><strong>One slip that throws off everything after it.</strong> If you work out each note only from the one before, a single error shifts all the notes that follow. Compare with the tonic too.</li>
  <li><strong>Falling short on leaps.</strong> It is common to write a 3rd where there was a 4th, or a 5th where there was a 6th. Fill in the leap by singing the notes in between.</li>
  <li><strong>Forgetting the leading tone in minor.</strong> In A minor, for example, G is sharp (G♯) when it leads up to the tonic.</li>
</ul>

<h2>Frequently asked questions</h2>
<div class="tm-faq-list">
<div class="tm-faq-item"><div class="tm-faq-q">How do you do a melodic dictation?</div><div class="tm-faq-a">First listen to the whole thing without writing, to follow the line: where it goes up, where it goes down and which note it comes to rest on. On the following playings, write the notes, starting with the ones you are surest of, and at the end, silently sing through what you have written to check that it matches.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">What is the difference between melodic and rhythmic dictation?</div><div class="tm-faq-a">In rhythmic dictation you write the note values and rests, whatever the pitch. In melodic dictation you write the pitches. This exercise works on pitch only: all the notes last the same, so you can concentrate on the intervals. Entrance exams usually combine the two in a single dictation, with both rhythm and pitch.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">Why does an A sound before the dictation?</div><div class="tm-faq-a">A4 (440 Hz) is the usual reference in class. Some exams also play a cadence or the main chords of the key; here you only hear the A, and you know the key from the key signature and the first note, which is already written. Sing the interval from the A to that note before the series starts.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">How many times can I listen to the dictation?</div><div class="tm-faq-a">Three times in levels 1, 2 and 3, and four in levels 4 and 5. You can hear what you have written as often as you like, without using up a listen.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">Which level should I start with?</div><div class="tm-faq-a">The first one: four notes moving by step in C major, with half of them already written. Once you get at least eight out of ten right, do the same with only the first note written, and then move up a level.</div></div>
</div>

<p>If the leaps give you trouble, practice <a href="/ejercicios/auditivos/reconocer-intervalos/">recognizing intervals by ear</a> first. And to work on note values and rests, try <a href="/ejercicios/auditivos/dictado-ritmico/">rhythmic dictation</a>. Once you are comfortable with both, put them together in <a href="/ejercicios/auditivos/dictado-ritmicomelodico/">melodic dictation with rhythm</a>.</p>
`,
});
