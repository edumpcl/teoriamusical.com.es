const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/exercises/ear-training/recognize-chords/',
  esPath: '/ejercicios/auditivos/reconocer-acordes/',
  title: 'Chord Ear Training: Free Online Exercise',
  description: 'Free chord ear training in 5 levels: major, minor, augmented, diminished, inversions and 7th chords. Miss one and you hear and see both chords.',
  h1: 'Chord Ear Training',
  crumbs: [['Music Exercises', '/ejercicios/'], ['Ear Training Exercises', '/ejercicios/auditivos/']],
  datePublished: '2026-12-23',
  dateModified: '2026-12-23',
  scripts: ['tm-mei', 'tm-notacion', 'tm-piano-audio', 'auditivo-acordes-engine'],
  body: `<p>A <a href="/diccionario-musical/acordes/">chord</a> plays on the piano and you say which one it is. You start by telling <strong>major from minor</strong> and work up to <strong>inversions and seventh chords</strong>. When you miss one, you hear the right chord and the one you answered back to back, built on the same root, and you see what changes in red on the staff.</p>

<style>#tmaud_ac:empty{min-height:460px}@media(max-width:700px){#tmaud_ac:empty{min-height:640px}}#tmaud_ac_guia:empty{min-height:900px}</style>
<div id="tmaud_ac"></div>
<script>
  document.addEventListener("DOMContentLoaded", function () {
    tmAudAcordesEngine("tmaud_ac");
    tmAudAcordesGuia("tmaud_ac_guia");
  });
</script>

<p><strong>How to use the exercise:</strong> choose a level and press <em>Start</em>. Each test has 10 chords and you can listen to each one up to three times, with the notes together. You can answer before the sound ends, and once you have answered you can also hear it note by note. In levels with more than two chords, the ones you mix up come back as long as there are questions left.</p>

<h2>How to recognize a chord by ear</h2>

<ol>
  <li><strong>Find the lowest note</strong> and sing it in your head. It is your anchor.</li>
  <li><strong>Move up note by note.</strong> In root position, the first distance is the 3rd: major (C–E) or minor (C–E♭).</li>
  <li><strong>Check the 5th.</strong> If it is perfect, the chord is major or minor. If it sounds narrower, the chord is diminished; if it sounds wider, augmented.</li>
  <li><strong>Count the notes.</strong> If there is a fourth note above the 5th, it is a <a href="/diccionario-musical/acordes/acordes-de-septima/">seventh chord</a>.</li>
  <li><strong>If it is inverted, find the perfect 4th.</strong> In major and minor triads, the top note of that 4th is the root: in E–G–C and in G–C–E it is C. Then check the 3rd above that note.</li>
</ol>

<h2>What each chord sounds like</h2>

<p>All nine, built on C and in root position: first with the notes together, then note by note.</p>

<div id="tmaud_ac_guia"></div>

<h2>The chords people mix up most</h2>

<div style="overflow-x:auto">
<table class="tm-table">
<thead><tr><th>Often confused</th><th>What to listen for</th></tr></thead>
<tbody>
<tr><td><a href="/diccionario-musical/acordes/acorde-perfecto-menor/">Minor</a> and <a href="/diccionario-musical/acordes/acorde-disminuido/">diminished</a></td><td>The 3rd is the same. In the diminished triad the 5th is a half step lower and the chord loses its stability.</td></tr>
<tr><td><a href="/diccionario-musical/acordes/acorde-perfecto-mayor/">Major</a> and <a href="/diccionario-musical/acordes/acorde-aumentado/">augmented</a></td><td>The 3rd is the same. In the augmented triad the 5th is a half step higher.</td></tr>
<tr><td>Major and <a href="/diccionario-musical/acordes/acorde-de-septima-de-dominante/">dominant 7th</a></td><td>The dominant 7th is the same major chord with one more note, and that note forms a tritone with the 3rd.</td></tr>
<tr><td>Dominant 7th and <a href="/diccionario-musical/acordes/acorde-de-septima-mayor/">major 7th</a></td><td>Only the 7th changes. In the dominant 7th chord it is a whole step below the octave; in the major 7th chord, a half step.</td></tr>
<tr><td><a href="/diccionario-musical/acordes/acorde-de-septima-de-sensible/">Half-diminished 7th</a> and <a href="/diccionario-musical/acordes/acorde-de-septima-disminuida/">diminished 7th</a></td><td>They share the diminished triad. The 7th is minor in the half-diminished chord and diminished, a half step lower, in the other.</td></tr>
<tr><td><a href="/diccionario-musical/acordes/acorde-de-septima-menor/">Minor 7th</a> and half-diminished 7th</td><td>Only the 5th changes: perfect in the minor 7th chord and diminished in the half-diminished.</td></tr>
<tr><td>1st and 2nd inversion (major and minor)</td><td>In 2nd inversion, the two lowest notes form a perfect 4th (G–C). In 1st inversion, the 4th is on top (E–G–C).</td></tr>
</tbody>
</table>
</div>

<h2>Frequently asked questions</h2>
<div class="tm-faq-list">
<div class="tm-faq-item"><div class="tm-faq-q">How do I tell a major chord from a minor chord by ear?</div><div class="tm-faq-a">Listen for the 3rd. Sing the lowest note in your head and move up to the next one: if it is a major 3rd, the chord is major (C–E–G); if it is a minor 3rd, the chord is minor (C–E♭–G). The 5th is the same in both. This works in root position; in inversions, find the root first: it is the top note of the perfect 4th.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">How do I recognize diminished and augmented chords?</div><div class="tm-faq-a">Both are tense, but for different reasons. In a diminished triad, the 5th is a half step lower and forms a tritone with the root. In an augmented triad, the 5th is a half step higher and both 3rds are major. If you are not sure, sing the 3rd: it is minor in the diminished triad and major in the augmented one.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">How do you recognize an inversion by ear?</div><div class="tm-faq-a">By its bass note. In root position, the lowest note is the root and the chord sounds settled. In 1st inversion the bass is the 3rd, and in 2nd inversion it is the 5th; in major and minor triads you can tell because the two lowest notes form a perfect 4th. Seventh chords also have a 3rd inversion, with the 7th in the bass.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">Why are inversions of augmented and diminished 7th chords not included?</div><div class="tm-faq-a">Because you cannot tell them apart by ear. These chords divide the octave into equal parts, so each inversion sounds just like another chord of the same type in root position. They only differ in how they are written and how they resolve.</div></div>
<div class="tm-faq-item"><div class="tm-faq-q">Why is there no reference A?</div><div class="tm-faq-a">Because you are not asked to name the notes, only the type of chord, which is the same from any note. Melodic dictation and the key exercises do need a reference A, and there you hear it.</div></div>
</div>

<p>If 3rds and 5ths give you trouble, practice <a href="/ejercicios/auditivos/reconocer-intervalos/">recognizing intervals by ear</a> first. To work on the same chords in writing, try the <a href="/ejercicios/acordes/">chord exercises</a>, and to see and hear them on a keyboard, the <a href="/herramientas/buscador-de-acordes/">chord finder</a>.</p>
`,
});
