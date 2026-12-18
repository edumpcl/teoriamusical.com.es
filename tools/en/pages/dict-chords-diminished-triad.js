const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/chords/diminished-triad/',
  esPath: '/diccionario-musical/acordes/acorde-disminuido/',
  title: 'Diminished Chord: What It Is, How to Build It and Symbol',
  description: 'The diminished chord is a triad with a minor 3rd and a diminished 5th (C–E♭–G♭). How to build it, its symbol (C°, Cdim) and how it differs from a dim7.',
  h1: 'Diminished Chord',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Chords', '/diccionario-musical/acordes/']],
  articleAttrs: 'data-tm-chords',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'explorador-septimas-engine'],
  body: `
<p>The <strong>diminished chord</strong> is a <a href="/diccionario-musical/acordes/acordes-triadas/">triad</a> with a <strong>tense, unstable</strong> sound. It is built with a <strong>minor 3rd</strong> and a <strong>diminished 5th</strong> above the root, which means <strong>two minor thirds stacked</strong>. The diminished 5th (a half step (UK: semitone) narrower than a perfect 5th) gives it a restless character that tends to resolve. It is one of the <a href="/diccionario-musical/acordes/acordes-triadas/">four types of triad</a>, together with the <a href="/diccionario-musical/acordes/acorde-perfecto-mayor/">major</a>, the <a href="/diccionario-musical/acordes/acorde-perfecto-menor/">minor</a> and the <a href="/diccionario-musical/acordes/acorde-aumentado/">augmented</a> triads.</p>

<figure class="tm-staff">
<img src="/assets/img/notacion/acordes/triada-disminuida.svg" width="220" height="122" alt="C diminished chord on the staff: C, E flat and G flat" loading="lazy" decoding="async">
<figcaption>C diminished chord: <strong>C – E♭ – G♭</strong>.</figcaption>
</figure>

<h2>How to build a diminished chord</h2>
<p>Stack <strong>two minor thirds</strong>: one on the root and another on top of it. Between the lowest and the highest note you get a <strong>diminished 5th</strong>. With C as the root:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead>
    <tr><th>Note</th><th>Chord member</th><th>Interval above the root</th></tr>
  </thead>
  <tbody>
    <tr><td>C</td><td>Root</td><td>—</td></tr>
    <tr><td>E♭</td><td>Third</td><td><a href="/diccionario-musical/intervalos/intervalos-musicales/">Minor 3rd</a> (1½ whole steps; UK: tones)</td></tr>
    <tr><td>G♭</td><td>Fifth</td><td>Diminished 5th (3 whole steps)</td></tr>
  </tbody>
</table>
</div>

<p>Compared with the <a href="/diccionario-musical/acordes/acorde-perfecto-menor/">minor triad</a> (C–E♭–G), the diminished chord is identical except that the <strong>fifth is lowered a half step</strong> (G♭ instead of G). That diminished 5th is the famous <em>tritone</em>, the most tense interval in tonal music.</p>

<h2>Explore the diminished chord on any note</h2>
<p>Choose the root and the position to see how it is written on the staff: each note has the color of its function (root, 3rd and 5th) and you can hear it as a block chord or as an arpeggio.</p>
<div class="tm-xs" data-familia="triada" data-tipo="dim" data-fijo></div>
<p class="tm-busc-link">Every triad and seventh chord, on any root and in any position, with piano and guitar: try the <a href="/herramientas/buscador-de-acordes/?t=dim">chord finder</a>.</p>

<h2>Diminished chord symbol</h2>
<p>In lead-sheet chord symbols the diminished chord is written with the sign <strong>"°"</strong> (a small circle) or the abbreviation <strong>"dim"</strong>; "(♭5)" is also seen, though "m(♭5)" is more common in jazz. So the diminished chord on C is written <strong>C°</strong>, <em>Cdim</em> or <em>Cm(♭5)</em>. The table below gives the symbols for all twelve.</p>

<h2>The 12 diminished chords</h2>
<p>All diminished chords are built the same way: <strong>root + minor 3rd + diminished 5th</strong>. Here is the reference table with all twelve, their notes and their symbols:</p>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead>
    <tr><th>Chord</th><th>Notes</th><th>Symbol</th></tr>
  </thead>
  <tbody>
    <tr><td>C diminished</td><td>C · E♭ · G♭</td><td><strong>C°</strong> · Cdim</td></tr>
    <tr><td>C♯ diminished</td><td>C♯ · E · G</td><td>C♯° · C♯dim</td></tr>
    <tr><td>D diminished</td><td>D · F · A♭</td><td>D° · Ddim</td></tr>
    <tr><td>D♯ diminished</td><td>D♯ · F♯ · A</td><td>D♯° · D♯dim</td></tr>
    <tr><td>E diminished</td><td>E · G · B♭</td><td>E° · Edim</td></tr>
    <tr><td>F diminished</td><td>F · A♭ · C♭</td><td>F° · Fdim</td></tr>
    <tr><td>F♯ diminished</td><td>F♯ · A · C</td><td>F♯° · F♯dim</td></tr>
    <tr><td>G diminished</td><td>G · B♭ · D♭</td><td>G° · Gdim</td></tr>
    <tr><td>G♯ diminished</td><td>G♯ · B · D</td><td>G♯° · G♯dim</td></tr>
    <tr><td>A diminished</td><td>A · C · E♭</td><td>A° · Adim</td></tr>
    <tr><td>B♭ diminished</td><td>B♭ · D♭ · F♭</td><td>B♭° · B♭dim</td></tr>
    <tr><td>B diminished</td><td>B · D · F</td><td>B° · Bdim</td></tr>
  </tbody>
</table>
</div>
<p>As with the augmented chord, the diminished 5th requires you to keep the letter names right: in <strong>F diminished</strong> the fifth is C♭, not B, and in <strong>B♭ diminished</strong> it is F♭, not E, because only then is the interval still a 5th. Roots with sharps (C♯, D♯, F♯, G♯) are usually preferred to their flat equivalents so as to avoid double flats: E♭ diminished would need B double flat.</p>

<h2>Diminished chord versus diminished seventh</h2>
<p>Do not confuse two similar things:</p>
<ul>
  <li>The <strong>diminished chord</strong> is a <strong>triad</strong> (3 notes): root + minor 3rd + diminished 5th.</li>
  <li>The <a href="/diccionario-musical/acordes/acorde-de-septima-disminuida/"><strong>diminished seventh chord</strong></a> has <strong>four notes</strong>: the same diminished triad plus a <strong>diminished 7th</strong> on top.</li>
</ul>
<p>In other words, the diminished seventh is just the diminished triad with one more note. You can see it next to the others in the <a href="/diccionario-musical/acordes/acordes-de-septima/">summary of seventh chords</a>.</p>

<h2>Where does the diminished chord appear?</h2>
<p>In the <a href="/diccionario-musical/tonalidades/escalas-mayores/">major scale</a>, the diminished chord is built on the <strong>seventh degree, the leading tone (UK: leading note)</strong>: in C major it is <strong>B–D–F</strong>. In the <a href="/diccionario-musical/tonalidades/escalas-menores/">minor scale</a> it appears on the second degree (and, in harmonic minor, also on the seventh). Its function is always one of <strong>tension</strong> pushing toward the tonic, thanks to the leading tone and the tritone it contains. To see how each degree is named, see the <a href="/diccionario-musical/nombres-de-los-grados-de-la-escala/">scale degrees</a>.</p>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
    <div class="tm-faq-item">
      <div class="tm-faq-q">What is a diminished chord?</div>
      <div class="tm-faq-a">A diminished chord is a triad made of a minor 3rd and a diminished 5th above the root. On C the notes are C–E♭–G♭. It is unstable and tense, and it tends to resolve.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you build a diminished chord?</div>
      <div class="tm-faq-a">Stack two minor thirds: one on the root and one on top. On C: C to E♭ is a minor 3rd, E♭ to G♭ is another minor 3rd, and C to G♭ is a diminished 5th (a half step smaller than a perfect 5th).</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What is the difference between a diminished chord and a diminished seventh?</div>
      <div class="tm-faq-a">The diminished chord is a three-note triad (root, minor 3rd, diminished 5th). The diminished seventh has four notes: the same triad plus a diminished 7th on top.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Where does the diminished chord appear?</div>
      <div class="tm-faq-a">In the major scale it is built on the seventh degree (the leading tone): in C major, B–D–F. In the minor scale it appears on the second degree. Its function is tension that resolves toward the tonic.</div>
    </div>
  </div>
</div>
</div>
</section>
`,
});
