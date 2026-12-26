const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/exercises/ear-training/recognize-intervals/',
  esPath: '/ejercicios/auditivos/reconocer-intervalos/',
  title: 'Interval Ear Training: Free Online Exercise',
  description: 'Free interval ear training: ascending, descending or harmonic, with 11 instruments. Miss one and you hear and see the two intervals you mixed up.',
  h1: 'Interval Ear Training',
  crumbs: [['Music Exercises', '/ejercicios/'], ['Ear Training Exercises', '/ejercicios/auditivos/']],
  datePublished: '2026-12-23',
  dateModified: '2026-12-26',
  scripts: ['tm-mei', 'tm-notacion', 'tm-piano-audio', 'auditivo-intervalos-engine'],
  body: `<p>Two notes play and you say which <a href="/diccionario-musical/intervalos/intervalos-musicales/">interval</a> they form. You choose which intervals to include, whether they sound <strong>ascending, descending or harmonic</strong>, and which instrument plays them. When you miss one, you hear the right interval and the one you answered back to back, and you see both on the staff.</p>

<style>#tmaud_iv:empty{min-height:560px}@media(max-width:700px){#tmaud_iv:empty{min-height:860px}}</style>
<div id="tmaud_iv"></div>
<script>
  document.addEventListener("DOMContentLoaded", function () {
    tmAudIntervalosEngine("tmaud_iv");
    tmAudIntervalosLista("tmaud_iv_frag");
  });
</script>

<p><strong>How to use the exercise:</strong> choose the intervals and press <em>Start</em>. Each test has 10 intervals and you can listen to each one up to three times; you can answer before the sound ends. The ones you mix up come back later in the same test, as long as there are questions left, and at the end you can practice only those. The notes are always written at concert pitch, even for transposing instruments.</p>

<h2>How to recognize an interval by ear</h2>

<ol>
  <li><strong>Sing both notes in your head.</strong> Nothing helps more. If they sound together, find the lower one first and then the higher one.</li>
  <li><strong>Decide whether it is a step or a leap.</strong> If the notes are neighbors, it is a 2nd; if not, go on to the next step.</li>
  <li><strong>Compare it with what you already know:</strong> the <a href="/diccionario-musical/acordes/acorde-perfecto-mayor/">major triad</a> gives you the major 3rd and the perfect 5th (C–E–G); the <a href="/diccionario-musical/acordes/acorde-perfecto-menor/">minor triad</a>, the minor 3rd (A–C).</li>
  <li><strong>If you are torn between two,</strong> imagine the other option from the same note and see which one matches.</li>
</ol>

<h2>The intervals people mix up most</h2>

<div style="overflow-x:auto">
<table class="tm-table">
<thead><tr><th>Often confused</th><th>What to listen for (ascending)</th></tr></thead>
<tbody>
<tr><td>Minor 2nd and major 2nd</td><td>The minor 2nd sounds like the leading tone rising to the tonic (B–C); the major 2nd, like the start of a major scale (C–D).</td></tr>
<tr><td>Minor 3rd and major 3rd</td><td>They are the first two notes of a minor arpeggio (A–C) and of a major one (C–E).</td></tr>
<tr><td>Perfect 4th and perfect 5th</td><td>In the 4th, the second note sounds like an arrival (G–C). In the 5th, the first note is the one that sounds at rest (C–G).</td></tr>
<tr><td>Tritone and perfect 4th or 5th</td><td>The tritone is unstable: it is a half step away from both. The perfect 4th and 5th sound stable.</td></tr>
<tr><td>Minor 6th and major 6th</td><td>The minor 6th is like going up from the 3rd of a major chord to its root (E–C); the major 6th, from its 5th up to its 3rd (G–E).</td></tr>
<tr><td>Major 7th and octave</td><td>The major 7th stops a half step (UK: semitone) short of the octave and wants to move up; the octave sounds like the same note, only higher.</td></tr>
<tr><td>Minor 7th and major 7th</td><td>The minor 7th is the one in the dominant seventh chord (G–F), a whole step below the octave; the major 7th is tenser.</td></tr>
</tbody>
</table>
</div>

<h2>Tunes to help you remember the intervals</h2>

<p>A classic trick is to link each interval to a piece you already know. The two notes that form it are in red. We do not suggest a tune for the tritone, minor 7th, major 7th or octave when they descend: those are best learned by their sound.</p>

<div id="tmaud_iv_frag"></div>

<p>The scores of the excerpts come from the free editions of the <a href="https://www.mutopiaproject.org/" rel="nofollow noopener">Mutopia Project</a>; only the melody is given here.</p>

<h2>Frequently asked questions</h2>
<div class="tm-faq-list">
<div class="tm-faq-item"><div class="tm-faq-q">How do you learn to recognize intervals by ear?</div><div class="tm-faq-a">With just a few intervals at a time and plenty of repetition. Start with the major 3rd, the perfect 5th and the octave, which sound very different, and add more once you get almost all of them right. Sing the two notes in your head before you answer: if you can sing an interval, you will recognize it.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">What is the difference between a melodic and a harmonic interval?</div><div class="tm-faq-a">In a melodic interval the two notes sound one after the other, going up (ascending) or down (descending). In a harmonic interval they sound together. The size is the same, but many students find harmonic intervals harder to recognize.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">Why do I mix up the perfect 4th and the perfect 5th?</div><div class="tm-faq-a">Because one is the inversion of the other: C–G is a 5th and G–C is a 4th. In an ascending 4th, the second note tends to sound like the tonic; in an ascending 5th, the first one does.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">Why is there no reference A?</div><div class="tm-faq-a">Because you are not asked to name the notes, only the distance between them. An A before each interval would add a third note that can be confusing. In the key exercises it is needed, and there you do hear it.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">Does it work for transposing instruments?</div><div class="tm-faq-a">Yes. You can choose trumpet, clarinet, alto sax or French horn. The notes are written at concert pitch, not as the player reads them, but the interval is the same either way.</div></div>
</div>

<p>To work on intervals in writing, try the <a href="/ejercicios/ejercicios-de-intervalos-musicales/">interval exercises</a>, and to review the theory, <a href="/diccionario-musical/intervalos/intervalos-armonicos-y-melodicos/">harmonic and melodic intervals</a>. Once you can tell the 3rds apart, try saying whether a melody is in a <a href="/ejercicios/auditivos/mayor-o-menor/">major or minor key</a>, or write down a series of notes in <a href="/ejercicios/auditivos/dictado-melodico/">melodic dictation</a>. The next step is <a href="/ejercicios/auditivos/reconocer-acordes/">chord ear training</a>, and there is <a href="/ejercicios/auditivos/reconocer-escalas/">scale ear training</a> too.</p>
`,
});
