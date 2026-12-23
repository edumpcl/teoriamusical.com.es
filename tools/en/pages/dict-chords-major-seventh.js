const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/chords/major-seventh-chord/',
  esPath: '/diccionario-musical/acordes/acorde-de-septima-mayor/',
  title: 'Major Seventh Chord (Cmaj7, Fmaj7…) on Every Note',
  description: 'Cmaj7 = C–E–G–B: a major triad plus a major 7th. The major seventh chord on all 14 roots, how to play it on piano and guitar, its symbols and inversions.',
  articleClass: 'tm-article tm-article--herramienta',
  dateModified: '2026-12-14',
  h1: 'Major Seventh Chord',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Chords', '/diccionario-musical/acordes/']],
  articleAttrs: 'data-tm-chords',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'explorador-septimas-engine', 'progresion-audio', 'acorde-instrumentos'],
  body: `
<p>The <strong>major seventh chord</strong> (symbol <strong>Cmaj7</strong>) is a four-note chord: a <a href="/diccionario-musical/acordes/acorde-perfecto-mayor/">major triad</a> with a <strong>major 7th</strong> added on top. Its sound is <strong>bright, sweet and "floating"</strong>, very typical of jazz, bossa nova and pop. It is one of the five <a href="/diccionario-musical/acordes/acordes-de-septima/">seventh chords</a>.</p>

<figure class="tm-staff">
<img src="/assets/img/notacion/acordes/septima-mayor.svg" width="220" height="122" alt="C major seventh chord (Cmaj7) on the staff: C, E, G, B" loading="lazy" decoding="async">
<figcaption>Major seventh chord on C (Cmaj7): <strong>C – E – G – B</strong>.</figcaption>
</figure>

<ul>
  <li><strong>Cmaj7 = C – E – G – B</strong>: root, major 3rd, perfect 5th and major 7th.</li>
  <li><strong>Other symbols for the same chord:</strong> CM7, C△7 and Cma7.</li>
  <li><strong>Watch the M:</strong> CM7 (capital M) is a major seventh; <a href="/diccionario-musical/acordes/acorde-de-septima-menor/">Cm7</a> (lowercase m) is a minor seventh, C – E♭ – G – B♭; and plain <a href="/diccionario-musical/acordes/acorde-de-septima-de-dominante/">C7</a> is a dominant seventh, C – E – G – B♭.</li>
  <li>It is built the same way on every other note: <strong>Fmaj7</strong> = F – A – C – E, <strong>Gmaj7</strong> = G – B – D – F♯ (all 14 are in <a href="#on-every-note">the table</a>).</li>
</ul>

<h2>How to build a major seventh chord</h2>
<p>Stack a major triad (major 3rd + perfect 5th) on the <strong>root</strong> and, above it, a <strong>major 7th</strong>. With C as the root:</p>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Note</th><th>Chord member</th><th>Interval above the root</th></tr></thead>
  <tbody>
    <tr><td>C</td><td>Root</td><td>—</td></tr>
    <tr><td>E</td><td>Third</td><td><a href="/diccionario-musical/intervalos/intervalos-musicales/">Major 3rd</a></td></tr>
    <tr><td>G</td><td>Fifth</td><td>Perfect 5th</td></tr>
    <tr><td>B</td><td>Seventh</td><td>Major 7th</td></tr>
  </tbody>
</table>
</div>
<p>The key to its color is the <strong>major 7th</strong> (C–B), only a half step (UK: semitone) below the octave. This sets it apart from the <a href="/diccionario-musical/acordes/acorde-de-septima-de-dominante/">dominant seventh chord</a>, which has a <em>minor</em> 7th (B♭) and sounds tense. The major seventh, in contrast, is stable and bright.</p>

<h2 id="piano-guitar">How to play a major seventh chord on piano and guitar</h2>
<p><strong>On the piano</strong>, Cmaj7 is played on four white keys: C – E – G – B. Right hand: fingers <strong>1-2-3-5</strong> (thumb on C); left hand: <strong>5-3-2-1</strong> (pinky on C). The same fingering is a good starting point on every other root; when black keys are involved it is only a guide, and teachers may adjust it.</p>
<p><strong>On the guitar</strong>, the most common Cmaj7 is the open shape <strong>x32000</strong>: ring finger on the 3rd fret of the 5th string (C), middle finger on the 2nd fret of the 4th string (E), and the three highest strings open (G, B, E); the 6th string is not played. To move it to any root there are two movable shapes that slide up and down the neck:</p>
<ul>
  <li><strong>Root on the 6th string</strong>: 8x998x for Cmaj7, or 3x443x for Gmaj7 (fingers 2-3-4-1, no barre, with the 5th and 1st strings muted).</li>
  <li><strong>Root on the 5th string</strong>: x35453 for Cmaj7 (fingers 1-3-2-4-1, barre at the 3rd fret).</li>
</ul>
<p>Choose a chord to see the piano keys with their fingering and the guitar chord diagrams (the numbers are left-hand fingers; ○ = open string, × = not played), and listen to them.</p>
<div class="tm-ai" data-tipo="maj7"></div>

<h2>Explore the major seventh chord on any note</h2>
<p>Here you see how it is written on the staff (above, how it is played). Choose the root and the position: each note has the color of its function (root, 3rd, 5th and 7th) and you can hear it as a block chord or as an arpeggio.</p>
<div class="tm-xs" data-tipo="maj7" data-fijo></div>
<p class="tm-busc-link">Every triad and seventh chord, on any root and in any position, with piano and guitar: try the <a href="/herramientas/buscador-de-acordes/?t=maj7">chord finder</a>.</p>

<h2>Major seventh chord symbols</h2>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Chord</th><th>Symbol</th></tr></thead>
  <tbody>
    <tr><td>C major seventh</td><td><strong>Cmaj7</strong> · CM7 · C△7 · Cma7</td></tr>
    <tr><td>G major seventh</td><td>Gmaj7</td></tr>
    <tr><td>F major seventh</td><td>Fmaj7</td></tr>
  </tbody>
</table>
</div>
<p>When the chord is inverted, the chord symbol shows the bass note after a slash (a slash chord): <strong>Cmaj7/E</strong> (1st inversion, with E in the bass), <strong>Cmaj7/G</strong> (2nd) and <strong>Cmaj7/B</strong> (3rd, with the seventh in the bass).</p>
<figure class="tm-staff" data-tm-prog="c/4 e/4 g/4 b/4, e/4 g/4 b/4 c/5, g/4 b/4 c/5 e/5, b/3 c/4 e/4 g/4" data-tm-prog-secs="1.4"><img src="/assets/img/notacion/acordes/septima-mayor-inversiones-en.svg" width="894" height="138" alt="C major seventh chord (Cmaj7) in its four positions. Root position: C, E, G, B. First inversion (Cmaj7/E): E, G, B, C. Second inversion (Cmaj7/G): G, B, C, E. Third inversion (Cmaj7/B): B, C, E, G." loading="lazy" decoding="async"><figcaption>Cmaj7 in root position and its three inversions, each with its chord symbol. Press ▶ to listen.</figcaption></figure>

<h2 id="on-every-note">The major seventh chord on every note</h2>
<p>Every major seventh chord has the same structure (major 3rd, perfect 5th and major 7th); only the starting note changes. This table lists the 14 most common ones with their chord symbol and correctly spelled notes. Chords that start on an altered note are spelled with sharps or flats according to the root: <strong>C♯maj7</strong> and <strong>D♭maj7</strong>, or <strong>F♯maj7</strong> and <strong>G♭maj7</strong>, sound the same but are written differently.</p>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Symbol</th><th>Chord</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td><strong>Cmaj7</strong></td><td>C major seventh</td><td>C – E – G – B</td></tr>
    <tr><td><strong>C♯maj7</strong></td><td>C♯ major seventh</td><td>C♯ – E♯ – G♯ – B♯</td></tr>
    <tr><td><strong>D♭maj7</strong></td><td>D♭ major seventh</td><td>D♭ – F – A♭ – C</td></tr>
    <tr><td><strong>Dmaj7</strong></td><td>D major seventh</td><td>D – F♯ – A – C♯</td></tr>
    <tr><td><strong>E♭maj7</strong></td><td>E♭ major seventh</td><td>E♭ – G – B♭ – D</td></tr>
    <tr><td><strong>Emaj7</strong></td><td>E major seventh</td><td>E – G♯ – B – D♯</td></tr>
    <tr><td><strong>Fmaj7</strong></td><td>F major seventh</td><td>F – A – C – E</td></tr>
    <tr><td><strong>F♯maj7</strong></td><td>F♯ major seventh</td><td>F♯ – A♯ – C♯ – E♯</td></tr>
    <tr><td><strong>G♭maj7</strong></td><td>G♭ major seventh</td><td>G♭ – B♭ – D♭ – F</td></tr>
    <tr><td><strong>Gmaj7</strong></td><td>G major seventh</td><td>G – B – D – F♯</td></tr>
    <tr><td><strong>A♭maj7</strong></td><td>A♭ major seventh</td><td>A♭ – C – E♭ – G</td></tr>
    <tr><td><strong>Amaj7</strong></td><td>A major seventh</td><td>A – C♯ – E – G♯</td></tr>
    <tr><td><strong>B♭maj7</strong></td><td>B♭ major seventh</td><td>B♭ – D – F – A</td></tr>
    <tr><td><strong>Bmaj7</strong></td><td>B major seventh</td><td>B – D♯ – F♯ – A♯</td></tr>
  </tbody>
</table>
</div>

<h2>On which degrees does it appear?</h2>
<p>In the <a href="/diccionario-musical/tonalidades/escalas-mayores/">major scale</a>, the major seventh chord is built on degrees <strong>I and IV</strong>. In C major they are <strong>Cmaj7 (I)</strong> and <strong>Fmaj7 (IV)</strong>.</p>
<p>Its most typical use is as the arrival chord of the <strong>ii – V – I</strong> progression, the basic cadence of jazz: Dm7 – G7 – Cmaj7. It follows the same path as in classical harmony (subdominant, dominant, tonic): the final V – I has the shape of an <a href="/diccionario-musical/cadencias/">authentic cadence</a> (dominant → tonic in root position), here with a seventh in all three chords.</p>
<figure class="tm-staff" data-tm-prog="d/4 f/4 a/4 c/5, g/4 b/4 d/5 f/5, c/4 e/4 g/4 b/4" data-tm-prog-secs="1.6"><img src="/assets/img/notacion/acordes/septima-mayor-ii-v-i-en.svg" width="672" height="130" alt="ii–V–I progression in C major with seventh chords: Dm7 (D, F, A, C), G7 (G, B, D, F) and Cmaj7 (C, E, G, B)." loading="lazy" decoding="async"><figcaption>ii – V – I in C major: Dm7, G7 and Cmaj7. Press ▶ to listen.</figcaption></figure>
<p>Add a 9th (D) to Cmaj7 and you get <strong>Cmaj9</strong>, one of the <a href="/diccionario-musical/acordes/acordes-extendidos/">extended chords</a>.</p>

<p><strong>A note on terminology:</strong> "major seventh chord" is the name used with <strong>lead-sheet chord symbols and in jazz</strong>. In classical harmonic analysis this chord is simply the seventh chord built on degree I or IV, with no functional name of its own (unlike the <a href="/diccionario-musical/acordes/acorde-de-septima-de-dominante/">dominant seventh</a> or the <a href="/diccionario-musical/acordes/acorde-de-septima-de-sensible/">leading-tone seventh</a>).</p>
<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
    <div class="tm-faq-item">
      <div class="tm-faq-q">What does the Cmaj7 chord mean?</div>
      <div class="tm-faq-a">Cmaj7 is the major seventh chord on C: C, E, G and B. "maj7" means that, on top of the major triad, it has a major 7th (B). It is also written CM7, C△7 or Cma7.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What is the difference between C7 and Cmaj7?</div>
      <div class="tm-faq-a">Only the seventh. Cmaj7 has a major 7th (C–E–G–B) and sounds stable and bright; C7 is the dominant seventh, with a minor 7th (C–E–G–B♭), which sounds tense and wants to resolve. Cm7 is a different chord again: C–E♭–G–B♭.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you play Cmaj7 on the piano?</div>
      <div class="tm-faq-a">With the white keys C, E, G and B. Right hand: fingers 1-2-3-5, thumb on C. Left hand: 5-3-2-1, pinky on C.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you play Cmaj7 on the guitar?</div>
      <div class="tm-faq-a">The open shape is x32000: 5th string at the 3rd fret (C), 4th string at the 2nd fret (E) and the three highest strings open; the 6th string is not played. Higher up the neck, x35453 (root on the 5th string, with a barre) or 8x998x (root on the 6th string).</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you build a major seventh chord?</div>
      <div class="tm-faq-a">Stack a major 3rd, a perfect 5th and a major 7th on the root. On C: C (root), E (major 3rd), G (perfect 5th) and B (major 7th).</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What is the maj7 chord on each note?</div>
      <div class="tm-faq-a">It is built the same way on any note: Cmaj7 = C–E–G–B, Dmaj7 = D–F♯–A–C♯, Fmaj7 = F–A–C–E, Gmaj7 = G–B–D–F♯, Amaj7 = A–C♯–E–G♯. All 14 are in the table on this page.</div>
    </div>
  </div>
</div>
</div>
</section>
`,
});
