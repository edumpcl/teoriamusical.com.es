const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/chords/minor-seventh-chord/',
  esPath: '/diccionario-musical/acordes/acorde-de-septima-menor/',
  title: 'Minor Seventh Chord (Cm7, Am7, Dm7…) on Every Note',
  description: 'Cm7 = C–E♭–G–B♭: a minor triad plus a minor 7th. The minor seventh chord on all 14 roots, how to play it on piano and guitar, its symbols and inversions.',
  articleClass: 'tm-article tm-article--herramienta',
  dateModified: '2026-12-14',
  h1: 'Minor Seventh Chord',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Chords', '/diccionario-musical/acordes/']],
  articleAttrs: 'data-tm-chords',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'explorador-septimas-engine', 'progresion-audio', 'acorde-instrumentos'],
  body: `
<p>The <strong>minor seventh chord</strong> (symbol <strong>Cm7</strong>) is a four-note chord: a <a href="/diccionario-musical/acordes/acorde-perfecto-menor/">minor triad</a> with a <strong>minor 7th</strong> added on top. Its sound is <strong>dark but soft and stable</strong> (it is not a tense chord), and it is one of the most characteristic sounds of jazz, pop and bossa nova. It is one of the five <a href="/diccionario-musical/acordes/acordes-de-septima/">seventh chords</a>.</p>

<figure class="tm-staff">
<img src="/assets/img/notacion/acordes/septima-menor.svg" width="220" height="122" alt="C minor seventh chord (Cm7) on the staff: C, E-flat, G, B-flat" loading="lazy" decoding="async">
<figcaption>Minor seventh chord on C (Cm7): <strong>C – E♭ – G – B♭</strong>.</figcaption>
</figure>

<ul>
  <li><strong>Cm7 = C – E♭ – G – B♭</strong>: root, minor 3rd, perfect 5th and minor 7th.</li>
  <li><strong>Other symbols for the same chord:</strong> C−7, Cmin7 and Cmi7.</li>
  <li><strong>Watch the m:</strong> Cm7 (lowercase m) is a minor seventh; <a href="/diccionario-musical/acordes/acorde-de-septima-mayor/">CM7 or Cmaj7</a> (capital M) is a major seventh, C – E – G – B; and <a href="/diccionario-musical/acordes/acorde-de-septima-de-dominante/">C7</a> is a dominant seventh, C – E – G – B♭.</li>
  <li>It is built the same way on every other note: <strong>Am7</strong> = A – C – E – G, <strong>Dm7</strong> = D – F – A – C, <strong>Em7</strong> = E – G – B – D (all 14 are in <a href="#on-every-note">the table</a>).</li>
</ul>

<h2>How to build a minor seventh chord</h2>
<p>Stack a minor triad (minor 3rd + perfect 5th) on the <strong>root</strong> and, above it, a <strong>minor 7th</strong>. With C as the root:</p>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Note</th><th>Chord member</th><th>Interval above the root</th></tr></thead>
  <tbody>
    <tr><td>C</td><td>Root</td><td>—</td></tr>
    <tr><td>E♭</td><td>Third</td><td><a href="/diccionario-musical/intervalos/intervalos-musicales/">Minor 3rd</a></td></tr>
    <tr><td>G</td><td>Fifth</td><td>Perfect 5th</td></tr>
    <tr><td>B♭</td><td>Seventh</td><td>Minor 7th</td></tr>
  </tbody>
</table>
</div>
<p>It differs from the <a href="/diccionario-musical/acordes/acorde-de-septima-de-dominante/">dominant seventh chord</a> in the <strong>third</strong> (minor instead of major), and from the <a href="/diccionario-musical/acordes/acorde-de-septima-de-sensible/">half-diminished (leading-tone seventh) chord</a> in the <strong>fifth</strong> (perfect instead of diminished).</p>

<h2 id="piano-guitar">How to play a minor seventh chord on piano and guitar</h2>
<p><strong>On the piano</strong>, Cm7 is C – E♭ – G – B♭ (two white keys and two black keys). Right hand: fingers <strong>1-2-3-5</strong> (thumb on C); left hand: <strong>5-3-2-1</strong> (pinky on C). Am7, Dm7 and Em7 use only white keys.</p>
<p><strong>On the guitar</strong>, Am7, Dm7 and Em7 have open shapes: <strong>Am7 x02010</strong>, <strong>Dm7 xx0211</strong> and <strong>Em7 020000</strong>. Cm7 has none, so it is played as a barre chord, with one of the two shapes that work on any root:</p>
<ul>
  <li><strong>Root on the 6th string</strong>: 8-10-8-8-8-8 for Cm7 (fingers 1-3-1-1-1-1, barre at the 8th fret); at the 5th fret it is Am7.</li>
  <li><strong>Root on the 5th string</strong>: x35343 for Cm7 (fingers 1-3-1-2-1, barre at the 3rd fret).</li>
</ul>
<p>Choose a chord to see the piano keys with their fingering and the guitar chord diagrams (the numbers are left-hand fingers; ○ = open string, × = not played), and listen to them.</p>
<div class="tm-ai" data-tipo="m7"></div>

<h2>Explore the minor seventh chord on any note</h2>
<p>Here you see how it is written on the staff (above, how it is played). Choose the root and the position: each note has the color of its function (root, 3rd, 5th and 7th) and you can hear it as a block chord or as an arpeggio.</p>
<div class="tm-xs" data-tipo="m7" data-fijo></div>
<p class="tm-busc-link">Every triad and seventh chord, on any root and in any position, with piano and guitar: try the <a href="/herramientas/buscador-de-acordes/?t=m7">chord finder</a>.</p>

<h2>Minor seventh chord symbols</h2>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Chord</th><th>Symbol</th></tr></thead>
  <tbody>
    <tr><td>C minor seventh</td><td><strong>Cm7</strong> · C−7 · Cmin7 · Cmi7</td></tr>
    <tr><td>D minor seventh</td><td>Dm7</td></tr>
    <tr><td>A minor seventh</td><td>Am7</td></tr>
  </tbody>
</table>
</div>
<p>When the chord is inverted, the chord symbol shows the bass note after a slash (a slash chord): <strong>Cm7/E♭</strong> (1st inversion, with E♭ in the bass), <strong>Cm7/G</strong> (2nd) and <strong>Cm7/B♭</strong> (3rd, with the seventh in the bass).</p>
<figure class="tm-staff" data-tm-prog="c/4 eb/4 g/4 bb/4, eb/4 g/4 bb/4 c/5, g/4 bb/4 c/5 eb/5, bb/3 c/4 eb/4 g/4" data-tm-prog-secs="1.4"><img src="/assets/img/notacion/acordes/septima-menor-inversiones-en.svg" width="952" height="138" alt="C minor seventh chord (Cm7) in its four positions. Root position: C, E-flat, G, B-flat. First inversion (Cm7/E♭): E-flat, G, B-flat, C. Second inversion (Cm7/G): G, B-flat, C, E-flat. Third inversion (Cm7/B♭): B-flat, C, E-flat, G." loading="lazy" decoding="async"><figcaption>Cm7 in root position and its three inversions, each with its chord symbol. Press ▶ to listen.</figcaption></figure>

<h2 id="on-every-note">The minor seventh chord on every note</h2>
<p>Every minor seventh chord has the same structure (minor 3rd, perfect 5th and minor 7th); only the starting note changes. This table lists the 14 most common ones with their chord symbol and correctly spelled notes. On altered roots the simpler spelling is chosen: <strong>C♯m7</strong> rather than D♭m7 (which would need F♭ and C♭), while <strong>D♯m7</strong> and <strong>E♭m7</strong>, or <strong>G♯m7</strong> and <strong>A♭m7</strong>, sound the same but are written differently.</p>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Symbol</th><th>Chord</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td><strong>Cm7</strong></td><td>C minor seventh</td><td>C – E♭ – G – B♭</td></tr>
    <tr><td><strong>C♯m7</strong></td><td>C♯ minor seventh</td><td>C♯ – E – G♯ – B</td></tr>
    <tr><td><strong>Dm7</strong></td><td>D minor seventh</td><td>D – F – A – C</td></tr>
    <tr><td><strong>D♯m7</strong></td><td>D♯ minor seventh</td><td>D♯ – F♯ – A♯ – C♯</td></tr>
    <tr><td><strong>E♭m7</strong></td><td>E♭ minor seventh</td><td>E♭ – G♭ – B♭ – D♭</td></tr>
    <tr><td><strong>Em7</strong></td><td>E minor seventh</td><td>E – G – B – D</td></tr>
    <tr><td><strong>Fm7</strong></td><td>F minor seventh</td><td>F – A♭ – C – E♭</td></tr>
    <tr><td><strong>F♯m7</strong></td><td>F♯ minor seventh</td><td>F♯ – A – C♯ – E</td></tr>
    <tr><td><strong>Gm7</strong></td><td>G minor seventh</td><td>G – B♭ – D – F</td></tr>
    <tr><td><strong>G♯m7</strong></td><td>G♯ minor seventh</td><td>G♯ – B – D♯ – F♯</td></tr>
    <tr><td><strong>A♭m7</strong></td><td>A♭ minor seventh</td><td>A♭ – C♭ – E♭ – G♭</td></tr>
    <tr><td><strong>Am7</strong></td><td>A minor seventh</td><td>A – C – E – G</td></tr>
    <tr><td><strong>B♭m7</strong></td><td>B♭ minor seventh</td><td>B♭ – D♭ – F – A♭</td></tr>
    <tr><td><strong>Bm7</strong></td><td>B minor seventh</td><td>B – D – F♯ – A</td></tr>
  </tbody>
</table>
</div>

<h2>On which degrees does it appear?</h2>
<p>In the <a href="/diccionario-musical/tonalidades/escalas-mayores/">major scale</a>, the minor seventh chord is built on degrees <strong>ii, iii and vi</strong>. In C major they are <strong>Dm7 (ii), Em7 (iii) and Am7 (vi)</strong>. It is also the <strong>ii</strong> chord in the jazz ii–V–I progression (Dm7 – G7 – Cmaj7).</p>
<p>Two of them appear in the <strong>I – vi – ii – V</strong> progression, very common in jazz and popular songs: Cmaj7 – Am7 – Dm7 – G7. Its minor seventh chords are the vi and the ii.</p>
<figure class="tm-staff" data-tm-prog="c/4 e/4 g/4 b/4, a/3 c/4 e/4 g/4, d/4 f/4 a/4 c/5, g/4 b/4 d/5 f/5" data-tm-prog-secs="1.5"><img src="/assets/img/notacion/acordes/septima-menor-i-vi-ii-v-en.svg" width="878" height="142" alt="I–vi–ii–V progression in C major with seventh chords: Cmaj7 (C, E, G, B), Am7 (A, C, E, G), Dm7 (D, F, A, C) and G7 (G, B, D, F). The minor seventh chords are on vi and ii." loading="lazy" decoding="async"><figcaption>I – vi – ii – V in C major: Cmaj7, Am7, Dm7 and G7. Press ▶ to listen.</figcaption></figure>
<p>Add a 9th (D) to Cm7 and you get <strong>Cm9</strong>, one of the <a href="/diccionario-musical/acordes/acordes-extendidos/">extended chords</a>.</p>

<p><strong>A note on terminology:</strong> "minor seventh chord" is the name used with <strong>lead-sheet chord symbols and in jazz</strong>. In classical harmonic analysis this chord has no functional name of its own (unlike the <a href="/diccionario-musical/acordes/acorde-de-septima-de-dominante/">dominant seventh</a> or the <a href="/diccionario-musical/acordes/acorde-de-septima-de-sensible/">leading-tone seventh</a>): it is simply the diatonic seventh chord built on degree ii, iii or vi.</p>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
    <div class="tm-faq-item">
      <div class="tm-faq-q">What does the Cm7 chord mean?</div>
      <div class="tm-faq-a">Cm7 is the minor seventh chord on C: C, E♭, G and B♭. The lowercase "m" means a minor triad and the "7" is the added minor 7th. It is also written C−7, Cmin7 or Cmi7.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What is the difference between Cm7, C7 and Cmaj7?</div>
      <div class="tm-faq-a">Cm7 is the minor seventh (C–E♭–G–B♭); C7 is the dominant seventh (C–E–G–B♭), with a major 3rd and the tension that wants to resolve; and Cmaj7 or CM7 is the major seventh (C–E–G–B). A lowercase m means a minor triad; a capital M or "maj" means a major seventh.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you play Cm7 on the piano?</div>
      <div class="tm-faq-a">With C, E♭, G and B♭. Right hand: fingers 1-2-3-5, thumb on C. Left hand: 5-3-2-1, pinky on C.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you play Cm7 on the guitar?</div>
      <div class="tm-faq-a">As a barre chord: x35343 (root on the 5th string, barre at the 3rd fret) or 8-10-8-8-8-8 (root on the 6th string, barre at the 8th fret). Am7 (x02010), Dm7 (xx0211) and Em7 (020000) have open shapes.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you build a minor seventh chord?</div>
      <div class="tm-faq-a">Stack a minor 3rd, a perfect 5th and a minor 7th on the root. On C: C (root), E♭ (minor 3rd), G (perfect 5th) and B♭ (minor 7th).</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">On which degrees does the minor seventh chord appear?</div>
      <div class="tm-faq-a">In the major scale, on degrees ii, iii and vi. In C major: Dm7, Em7 and Am7. It is the ii chord in the ii–V–I progression.</div>
    </div>
  </div>
</div>
</div>
</section>
`,
});
