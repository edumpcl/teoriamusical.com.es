const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/chords/augmented-triad/',
  esPath: '/diccionario-musical/acordes/acorde-aumentado/',
  title: 'Augmented Chord: What It Is, How to Build It and Symbol',
  description: 'The augmented chord is a triad with a major 3rd and an augmented 5th (C–E–G♯). How to build it, its symbol (C+, Caug) and where it appears.',
  h1: 'Augmented Chord',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Chords', '/diccionario-musical/acordes/']],
  articleAttrs: 'data-tm-chords',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'explorador-septimas-engine'],
  body: `
<p>The <strong>augmented chord</strong> is a <a href="/diccionario-musical/acordes/acordes-triadas/">triad</a> with a <strong>tense, unstable and mysterious</strong> sound. It is built with a <strong>major 3rd</strong> and an <strong>augmented 5th</strong> above the root, which means <strong>two major thirds stacked</strong>. The augmented 5th (a half step (UK: semitone) wider than a perfect 5th) takes away the sense of rest and makes the chord "ask" to resolve. It is one of the <a href="/diccionario-musical/acordes/acordes-triadas/">four types of triad</a>, together with the <a href="/diccionario-musical/acordes/acorde-perfecto-mayor/">major</a>, the <a href="/diccionario-musical/acordes/acorde-perfecto-menor/">minor</a> and the <a href="/diccionario-musical/acordes/acorde-disminuido/">diminished</a> triads.</p>

<figure class="tm-staff">
<img src="/assets/img/notacion/acordes/triada-aumentada.svg" width="220" height="122" alt="C augmented chord on the staff: C, E and G sharp" loading="lazy" decoding="async">
<figcaption>C augmented chord: <strong>C – E – G♯</strong>.</figcaption>
</figure>

<h2>How to build an augmented chord</h2>
<p>Stack <strong>two major thirds</strong>: one on the root and another on top of it. Between the lowest and the highest note you get an <strong>augmented 5th</strong>. With C as the root:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead>
    <tr><th>Note</th><th>Chord member</th><th>Interval above the root</th></tr>
  </thead>
  <tbody>
    <tr><td>C</td><td>Root</td><td>—</td></tr>
    <tr><td>E</td><td>Third</td><td><a href="/diccionario-musical/intervalos/intervalos-musicales/">Major 3rd</a> (2 whole steps; UK: tones)</td></tr>
    <tr><td>G♯</td><td>Fifth</td><td>Augmented 5th (4 whole steps)</td></tr>
  </tbody>
</table>
</div>

<p>Compared with the <a href="/diccionario-musical/acordes/acorde-perfecto-mayor/">major triad</a> (C–E–G), the augmented chord is identical except that the <strong>fifth is raised a half step</strong> (G♯ instead of G). That small change completely transforms its character.</p>

<h2>Explore the augmented chord on any note</h2>
<p>Choose the root and the position to see how it is written on the staff: each note has the color of its function (root, 3rd and 5th) and you can hear it as a block chord or as an arpeggio.</p>
<div class="tm-xs" data-familia="triada" data-tipo="aug" data-fijo></div>
<p class="tm-busc-link">Every triad and seventh chord, on any root and in any position, with piano and guitar: try the <a href="/herramientas/buscador-de-acordes/?t=aug">chord finder</a>.</p>

<h2>Augmented chord symbol</h2>
<p>In lead-sheet chord symbols the augmented chord is written with a <strong>"+"</strong> sign or the abbreviation <strong>"aug"</strong>; a "(♯5)" or "(5+)" is also seen. So the augmented chord on C is written <strong>C+</strong>, <em>Caug</em> or <em>C(♯5)</em>. The table below gives the symbols for all twelve.</p>

<h2>The 12 augmented chords</h2>
<p>All augmented chords are built the same way: <strong>root + major 3rd + augmented 5th</strong>. Here is the reference table with all twelve, their notes and their symbols:</p>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead>
    <tr><th>Chord</th><th>Notes</th><th>Symbol</th></tr>
  </thead>
  <tbody>
    <tr><td>C augmented</td><td>C · E · G♯</td><td><strong>C+</strong> · Caug</td></tr>
    <tr><td>D♭ augmented</td><td>D♭ · F · A</td><td>D♭+ · D♭aug</td></tr>
    <tr><td>D augmented</td><td>D · F♯ · A♯</td><td>D+ · Daug</td></tr>
    <tr><td>E♭ augmented</td><td>E♭ · G · B</td><td>E♭+ · E♭aug</td></tr>
    <tr><td>E augmented</td><td>E · G♯ · B♯</td><td>E+ · Eaug</td></tr>
    <tr><td>F augmented</td><td>F · A · C♯</td><td>F+ · Faug</td></tr>
    <tr><td>G♭ augmented</td><td>G♭ · B♭ · D</td><td>G♭+ · G♭aug</td></tr>
    <tr><td>G augmented</td><td>G · B · D♯</td><td>G+ · Gaug</td></tr>
    <tr><td>A♭ augmented</td><td>A♭ · C · E</td><td>A♭+ · A♭aug</td></tr>
    <tr><td>A augmented</td><td>A · C♯ · E♯</td><td>A+ · Aaug</td></tr>
    <tr><td>B♭ augmented</td><td>B♭ · D · F♯</td><td>B♭+ · B♭aug</td></tr>
    <tr><td>B augmented</td><td>B · D♯ · F double sharp</td><td>B+ · Baug</td></tr>
  </tbody>
</table>
</div>
<p>Notice that the augmented 5th forces some accidentals that other chords do not need: in <strong>B augmented</strong> you must use a <a href="/diccionario-musical/alteraciones/">double sharp</a> (F double sharp), because the note has to keep the letter F for the interval to be a 5th and not a 6th.</p>

<h2>Where does the augmented chord appear?</h2>
<p>Unlike major and minor chords, the augmented chord <strong>does not occur naturally in the major scale</strong>. It appears on the <strong>third degree of the <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/">harmonic minor scale</a></strong> (and of the ascending melodic minor), where the raised leading tone creates the augmented 5th. In practice it is used mostly as a <strong>color or passing chord</strong>: its characteristic tension resolves well by moving the augmented 5th up to the 6th. To see how each degree is named, see the <a href="/diccionario-musical/nombres-de-los-grados-de-la-escala/">scale degrees</a>.</p>

<p>Because it is symmetrical (it divides the octave into three equal major thirds), the augmented chord has only <strong>four different sounds</strong>: every augmented chord is enharmonically equal to two others. In the table above they group like this: C+ = E+ = A♭+; D♭+ = F+ = A+; D+ = G♭+ = B♭+; E♭+ = G+ = B+. They sound the same, but each is spelled differently depending on the key.</p>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
    <div class="tm-faq-item">
      <div class="tm-faq-q">What is an augmented chord?</div>
      <div class="tm-faq-a">An augmented chord is a triad made of a major 3rd and an augmented 5th above the root. On C the notes are C–E–G♯. It is unstable and tense, and it asks for resolution.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you build an augmented chord?</div>
      <div class="tm-faq-a">Stack two major thirds: one on the root and one on top. On C: C to E is a major 3rd, E to G♯ is another major 3rd, and C to G♯ is an augmented 5th (a half step larger than a perfect 5th).</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How is an augmented chord written as a symbol?</div>
      <div class="tm-faq-a">The root letter followed by "+" or "aug": C+ or Caug for C augmented. It may also be written C(♯5).</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Where does the augmented chord appear?</div>
      <div class="tm-faq-a">Naturally on the third degree of the harmonic minor scale (and of the ascending melodic minor). It is also used as a passing or color chord, because its tension tends to resolve by opening the augmented 5th up to a 6th.</div>
    </div>
  </div>
</div>
</div>
</section>
`,
});
