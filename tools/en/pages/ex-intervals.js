const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/exercises/intervals/',
  esPath: '/ejercicios/ejercicios-de-intervalos-musicales/',
  title: 'Interval Exercises: Free Online Quizzes on the Staff',
  description: 'Free music interval exercises: seconds to octaves with real notation. Number, quality, direction, consonance, and a full analysis challenge.',
  h1: 'Interval Academy',
  crumbs: [['Music Exercises', '/ejercicios/']],
  articleClass: 'tm-article tm-article--wide',
  scripts: [],
  dateModified: '2026-12-23',
  body: `<style>
.tm-ruta{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px;margin:14px 0 26px;}
.tm-ruta a{display:block;padding:14px 16px;border:1px solid #e8e0cc;border-radius:10px;background:#fff;text-decoration:none;color:inherit;transition:border-color .15s,box-shadow .15s;}
.tm-ruta a:hover,.tm-ruta a:focus-visible{border-color:#8b6914;box-shadow:0 4px 14px rgba(0,0,0,.07);}
.tm-ruta h3{margin:0 0 4px;font-size:1.05rem;color:#8b6914;}
.tm-ruta a:hover h3{text-decoration:underline;}
.tm-ruta p{margin:0;font-size:.88rem;line-height:1.45;color:#555;}
.tm-ruta--num{grid-template-columns:repeat(auto-fill,minmax(96px,1fr));}
.tm-ruta--num a{text-align:center;padding:12px 8px;font-weight:700;color:#8b6914;}
.tm-ruta--num a span{display:block;font-size:1.4rem;line-height:1.1;}
</style>
<p>A learning path for musical intervals, from counting positions on the staff to a complete analysis.</p>

<h2>1. The theory foundations</h2>
<div class="tm-ruta">
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/distancia/">
    <h3>Distance (number)</h3>
    <p>Basic counting of lines and spaces on the staff.</p>
  </a>
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/armonicos-y-melodicos/">
    <h3>Arrangement</h3>
    <p>Analysis of harmonic (vertical) and melodic (horizontal) intervals.</p>
  </a>
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/ascendentes-y-descendentes/">
    <h3>Direction</h3>
    <p>Identifying the direction of melodic motion.</p>
  </a>
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/conjuntos-y-disjuntos/">
    <h3>Steps and leaps</h3>
    <p>Telling conjunct (stepwise) motion from disjunct motion (leaps).</p>
  </a>
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/intervalos-consonantes-y-disonantes/">
    <h3>Harmonic stability</h3>
    <p>Classifying intervals by tension (consonance vs dissonance).</p>
  </a>
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/semitono-diatonico-semitono-cromatico-notas-enarmonicas-y-unisono/">
    <h3>Half steps and enharmonics</h3>
    <p>Recognizing the diatonic half step, the chromatic half step, the enharmonic note or the unison between two notes.</p>
  </a>
</div>

<h2>2. Practice by number</h2>
<div class="tm-ruta tm-ruta--num">
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/segundas/"><span>2nd</span>Seconds</a>
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/terceras/"><span>3rd</span>Thirds</a>
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/cuartas/"><span>4th</span>Fourths</a>
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/quintas/"><span>5th</span>Fifths</a>
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/sextas/"><span>6th</span>Sixths</a>
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/septimas/"><span>7th</span>Sevenths</a>
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/octavas/"><span>8th</span>Octaves</a>
</div>

<h2>3. Transforming intervals</h2>
<div class="tm-ruta">
  <a href="/ejercicios/ejercicios-de-intervalos-musicales/ampliar-reducir-e-invertir/">
    <h3>Widen, narrow and invert</h3>
    <p>You get a written interval and write its second note widened to a compound interval, narrowed to a simple one or inverted, as in an exam.</p>
  </a>
</div>

<h2>Choose your own intervals</h2>
<p>Only 3rds and 5ths? From the 2nd to the 6th, which is as far as your class has gone? In the custom quiz you tick the intervals that appear and practice just those, on screen or on a printable sheet.</p>
<p><a class="tm-btn tm-btn-dorado" href="/ejercicios/ejercicios-de-intervalos-musicales/a-medida/">Open the custom interval quiz</a></p>

<h2>By ear</h2>
<p>Two notes play and you name the interval: ascending, descending or harmonic. Miss one and you hear and see the two you mixed up.</p>
<p><a class="tm-btn tm-btn-dorado" href="/ejercicios/auditivos/reconocer-intervalos/">Interval ear training</a></p>

<h2>The final challenge</h2>
<p>Have you passed all the levels above? Prove it in the complete test: number, quality and arrangement at the same time.</p>
<p><a class="tm-btn tm-btn-dorado" href="/ejercicios/ejercicios-de-intervalos-musicales/analisis-completo-de-intervalos/">Start the complete analysis</a></p>

<h2>For working on paper</h2>
<p>The same skills, without a screen: 26 A4 worksheets with 42 melodic intervals each (one interval at a time, or mixed by level, from 2nd and 3rd up to all seven together), plus a generator that makes new sheets, each with an answer key.</p>
<p><a class="tm-btn tm-btn-dorado" href="/ejercicios/ejercicios-de-intervalos-en-pdf/">Go to the interval worksheets</a></p>

<p>The <a href="/herramientas/metronomo/">online metronome</a> helps you build sight-reading speed.</p>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
    <div class="tm-faq-item">
      <div class="tm-faq-q">What interval exercises does this section include?</div>
      <div class="tm-faq-a">Exercises to identify the number (2nd to octave), the quality (major, minor, perfect, augmented, diminished), the direction (ascending or descending), the arrangement (harmonic or melodic), consonance or dissonance, half steps and enharmonic notes. There are also exercises to build intervals on the staff from the requested type.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How many types of musical intervals are there?</div>
      <div class="tm-faq-a">There are melodic intervals (notes in sequence, forming a melody) and harmonic intervals (notes at the same time, forming harmony). They are classified by number (2nd to octave) and by quality (perfect, major, minor, augmented, diminished).</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you calculate the number of an interval?</div>
      <div class="tm-faq-a">Count the lines and spaces from the lower note to the upper note, including both. From C to G: C (1), D (2), E (3), F (4), G (5), so it is a 5th. Then count the half steps (UK: semitones) to find the quality.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">In what order should you practice the interval exercises?</div>
      <div class="tm-faq-a">Start with the number of the interval, then its quality (by counting half steps), then consonance and dissonance, then direction and arrangement, and finally construction. Within each group, practice the simplest intervals first (2nds, 3rds) and move on to the more complex ones (7ths, augmented and diminished).</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What is the difference between a diatonic and a chromatic half step?</div>
      <div class="tm-faq-a">A diatonic half step joins two notes with different letter names (E–F, B–C). A chromatic half step joins two notes with the same letter name and different accidentals (C–C♯, F–F♯). On the staff, the diatonic one occupies a new position, and the chromatic one stays on the same line or space.</div>
    </div>
  </div>
</div>
</div>
</section>
`,
});
