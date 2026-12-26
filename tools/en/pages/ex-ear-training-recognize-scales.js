const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/exercises/ear-training/recognize-scales/',
  esPath: '/ejercicios/auditivos/reconocer-escalas/',
  title: 'Scale Ear Training: Free Online Exercise',
  description: 'Free scale ear training in 6 levels: major, minor, the seven modes, pentatonic and more. Miss one and you hear and see exactly what changes.',
  h1: 'Scale Ear Training',
  crumbs: [['Music Exercises', '/ejercicios/'], ['Ear Training Exercises', '/ejercicios/auditivos/']],
  datePublished: '2026-12-26',
  dateModified: '2026-12-26',
  scripts: ['tm-mei', 'tm-notacion', 'tm-piano-audio', 'auditivo-escalas-engine'],
  body: `<p>A <a href="/diccionario-musical/tonalidades/tipos-de-escalas/">scale</a> plays on the piano, up and down, and you say which one it is. You start by telling <strong>major from minor</strong>, move on to the <strong>types of major and minor scales</strong>, and work up to the <strong>modes</strong>, pentatonic scales and others. When you miss one, you hear the right scale and the one you answered from the same tonic, and, if the two are similar, you see the notes that change in red.</p>

<style>#tmaud_esc:empty{min-height:520px}@media(max-width:700px){#tmaud_esc:empty{min-height:760px}}#tmaud_esc_guia:empty{min-height:900px}</style>
<div id="tmaud_esc"></div>
<script>
  document.addEventListener("DOMContentLoaded", function () {
    tmAudEscalasEngine("tmaud_esc");
    tmAudEscalasGuia("tmaud_esc_guia");
  });
</script>

<p><strong>How to use the exercise:</strong> choose a level, or pick your own scales (Phrygian dominant and Hungarian minor are there too), and press <em>Start</em>. Each test has 10 scales. You can listen to each one up to three times and answer before it ends. Under <em>How it plays</em> you can have the scales go only up or only down, play more slowly, or add the tonic in the bass. In levels with more than two scales, the ones you mix up come back as long as there are questions left.</p>

<h2>How to recognize a scale by ear</h2>

<ol>
  <li><strong>Lock in the tonic.</strong> It is the first note and the last one. Sing it in your head and compare the others with it.</li>
  <li><strong>Listen to the 3rd.</strong> It decides whether the scale is major (C–E) or minor (C–E♭).</li>
  <li><strong>Listen to how the scale ends going up.</strong> If the 7th is a half step below the tonic, there is a leading tone and the ending pushes upward. If it is a whole step below, the ending is softer.</li>
  <li><strong>Listen for the augmented 2nd.</strong> In major and minor scales, if there is a striking leap between the 6th and the 7th, it is the harmonic minor or the harmonic major: the 3rd tells you which.</li>
  <li><strong>For the modes, listen to the beginning.</strong> A half step right at the start points to Phrygian or Locrian; three whole steps in a row, to Lydian.</li>
</ol>

<h2>What each scale sounds like</h2>

<p>All of them start on C so you can compare them. Choose a group: each scale plays up and down, and the cursor follows every note. The key signature is that of C major or C minor, and anything outside it is written next to the note. The Phrygian dominant scale takes the signature of the Phrygian mode; the chromatic and whole-tone scales have no key signature.</p>

<div id="tmaud_esc_guia"></div>

<h2>The scales people mix up most</h2>

<div style="overflow-x:auto">
<table class="tm-table">
<thead><tr><th>Often confused</th><th>What to listen for</th></tr></thead>
<tbody>
<tr><td><a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-naturales/">Natural minor</a> and <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/">harmonic minor</a></td><td>Only the 7th changes. In the harmonic minor it is a half step below the tonic, with an augmented 2nd just before it.</td></tr>
<tr><td>Harmonic minor and <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-melodicas/">melodic minor</a></td><td>Going up, the melodic minor has a major 6th and no augmented 2nd. Coming down, it loses the leading tone.</td></tr>
<tr><td>Melodic minor and <a href="/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-naturales/">major</a></td><td>Going up, only the 3rd changes. Coming down, the melodic minor also has a minor 6th and a minor 7th.</td></tr>
<tr><td>Major and <a href="/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixolidias/">Mixolydian</a></td><td>Only the 7th changes. In Mixolydian it is minor, so there is no leading tone.</td></tr>
<tr><td><a href="/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixtas-principales/">Harmonic major</a> and <a href="/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixtas-secundarias/">melodic major</a></td><td>Both have a minor 6th. The harmonic major has a leading tone and an augmented 2nd; the melodic major ends with two whole steps.</td></tr>
<tr><td>Natural minor and <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-doricas/">Dorian</a></td><td>Only the 6th changes: minor in the natural minor and major in Dorian.</td></tr>
<tr><td><a href="/diccionario-musical/tonalidades/modos-griegos/">Phrygian and Locrian</a></td><td>Both start with a half step. In Locrian, the 5th is diminished.</td></tr>
<tr><td><a href="/diccionario-musical/tonalidades/escala-pentatonica/">Minor pentatonic</a> and <a href="/diccionario-musical/tonalidades/escala-de-blues/">blues</a></td><td>The blues scale is the minor pentatonic with one extra note between the 4th and the 5th, which creates two half steps in a row.</td></tr>
</tbody>
</table>
</div>

<h2>Frequently asked questions</h2>
<div class="tm-faq-list">
<div class="tm-faq-item"><div class="tm-faq-q">How do I tell a major scale from a minor scale by ear?</div><div class="tm-faq-a">Listen for the 3rd. Sing the first three notes and stop on the third: if it is two whole steps above the tonic (C–E), the scale is major; if it is a step and a half (C–E♭), it is minor. The 6th and 7th can change too, but some major scales have a minor 6th and some minor scales have a major 6th, so always decide by the 3rd.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">How do I recognize the three minor scales?</div><div class="tm-faq-a">They all start the same way: what changes is the 6th and the 7th. The natural minor ends with a whole step, with no leading tone. The harmonic minor has a leading tone and, just before it, an augmented 2nd that stands out. The melodic minor goes up in whole steps from the 3rd to the leading tone, ends like a major scale, and comes down like the natural minor.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">Why can’t the melodic minor be recognized going down only?</div><div class="tm-faq-a">Because in its traditional descending form it has the same notes as the natural minor: the 6th and 7th degrees go back to their usual place. You need to hear it go up. That is why, with the “Down only” option, the exercise asks you to remove the melodic minor or choose another direction.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">How do you tell the modes apart?</div><div class="tm-faq-a">Start with the 3rd: Ionian, Lydian and Mixolydian have a major 3rd; Dorian, Aeolian, Phrygian and Locrian have a minor 3rd. Then listen for the note that gives each mode its color: the augmented 4th in Lydian, the minor 7th in Mixolydian, the major 6th in Dorian, the minor 2nd in Phrygian and the diminished 5th in Locrian. Turning on the tonic in the bass helps a lot.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">How is this different from “Major or Minor?”</div><div class="tm-faq-a">There you hear an 8-measure melody and decide whether it is major or minor. Here you hear the scale on its own and say which type it is. If you are just starting out, level 1 of this exercise is a good first step before you try the melodies.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">Can I send my students the exercise already set up?</div><div class="tm-faq-a">Yes. Choose the level or the scales and how they play, then press “Copy link for your class”. Anyone who opens the link gets the exercise with those same settings, with no sign-up.</div></div>
</div>

<p>Once you can tell whether a scale is major or minor, try the <a href="/ejercicios/auditivos/mayor-o-menor/">Major or Minor?</a> exercise, where you hear it inside a melody. To work on the same scales in writing, try the <a href="/ejercicios/escalas/">scale exercises</a>, and to see and play them from any note, the <a href="/herramientas/buscador-de-escalas/">scale finder</a>.</p>
`,
});
