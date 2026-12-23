const dictionaryPage = require('../dictionary-page');
const ROOTS = [
  ['do', 'C', 723, 'C', 'C C♯ D D♯ E F F♯ G G♯ A A♯ B'],
  ['do-sostenido', 'C♯', 736, 'C♯', 'C♯ D D♯ E F F♯ G G♯ A A♯ B C'],
  ['re', 'D', 723, 'D', 'D D♯ E F F♯ G G♯ A A♯ B C C♯'],
  ['mi-bemol', 'E♭', 733, 'E♭', 'E♭ E F F♯ G G♯ A A♯ B C C♯ D'],
  ['mi', 'E', 723, 'E', 'E F F♯ G G♯ A A♯ B C C♯ D D♯'],
  ['fa', 'F', 723, 'F', 'F F♯ G G♯ A A♯ B C C♯ D D♯ E'],
  ['fa-sostenido', 'F♯', 736, 'F♯', 'F♯ G G♯ A A♯ B C C♯ D D♯ E F'],
  ['sol', 'G', 723, 'G', 'G G♯ A A♯ B C C♯ D D♯ E F F♯'],
  ['la-bemol', 'A♭', 733, 'A♭', 'A♭ A A♯ B C C♯ D D♯ E F F♯ G'],
  ['la', 'A', 723, 'A', 'A A♯ B C C♯ D D♯ E F F♯ G G♯'],
  ['si-bemol', 'B♭', 735, 'B♭', 'B♭ B C C♯ D D♯ E F F♯ G G♯ A'],
  ['si', 'B', 723, 'B', 'B C C♯ D D♯ E F F♯ G G♯ A A♯'],
];
const seq = n => n.split(' ');
const alt = (r, notes) => `Chromatic scale on ${r.replace('♯', ' sharp').replace('♭', ' flat')}, with the accidentals written next to each note: ${seq(notes).concat([seq(notes)[0]]).map(x => x.replace('♯', ' sharp').replace('♭', ' flat')).join(', ')}.`;
const rows = ROOTS.map(([, r, , , n]) => `<tr><td><strong>${r}</strong></td><td>${n}</td></tr>`).join('\n');
const figs = ROOTS.map(([f, r, w, , n]) => `<figure class="tm-staff"><img src="/assets/img/escalas/${f}-cromatica-dentro.svg" width="${w}" height="122" alt="${alt(r, n)}" loading="lazy" decoding="async"><figcaption>${r}</figcaption></figure>`).join('\n');

module.exports = dictionaryPage({
  path: '/en/music-dictionary/keys-and-scales/chromatic-scale/',
  esPath: '/diccionario-musical/tonalidades/escala-cromatica/',
  title: "Chromatic Scale: What It Is, Notes, Piano and Guitar",
  articleClass: 'tm-article tm-article--herramienta',
  dateModified: '2026-12-15',
  description: 'The chromatic scale: the 12 notes a half step apart. How to write it going up and down, an example on C, the scale in every key and what it is used for.',
  h1: 'Chromatic Scale',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Keys and Scales', '/diccionario-musical/tonalidades/']],
  scripts: ['tm-piano-audio', 'escala-instrumentos'],
  body: `
<p>The <strong>chromatic scale</strong> runs through all twelve notes of Western music, each separated from the next by a <a href="/diccionario-musical/intervalos/tono-y-semitono/">half step (UK: semitone)</a>, dividing the octave into twelve equal steps. Unlike the <a href="/diccionario-musical/tonalidades/escalas-mayores/">major</a> and <a href="/diccionario-musical/tonalidades/escalas-menores/">minor</a> scales, it has no tonic and no tonal hierarchy: all its notes are equally spaced.</p>

<ul>
  <li><strong>How it is built:</strong> the twelve pitches of the octave, each a half step from the previous one. Formula: twelve half steps (H = half step).</li>
  <li><strong>From C, ascending:</strong> C – C♯ – D – D♯ – E – F – F♯ – G – G♯ – A – A♯ – B – C.</li>
  <li><strong>How it is written:</strong> with sharps going up and flats coming down.</li>
  <li><strong>What sets it apart:</strong> it contains every note, so it does not define a key.</li>
</ul>

<h2>What is the chromatic scale?</h2>
<p>It is the series of the twelve different pitches that fit in an octave, each a half step from the previous one (thirteen notes if you count the arrival octave). It is therefore not a seven-note <em>diatonic</em> scale, but the complete sound material from which all other scales are drawn. Its character is neutral and tense at the same time, with no point of rest.</p>

<h2>How it is written: sharps going up, flats going down</h2>
<p>As a convention for readability, when <strong>ascending</strong> the altered notes are written with <strong>sharps</strong> and when <strong>descending</strong> with <strong>flats</strong>, so that the accidental points in the direction of the movement. Writing C♯ or D♭ for the same pitch reflects the difference between a <a href="/diccionario-musical/intervalos/semitono-diatonico-y-semitono-cromatico/">diatonic and a chromatic half step</a>.</p>
<p><strong>Ascending from C:</strong> C · C♯ · D · D♯ · E · F · F♯ · G · G♯ · A · A♯ · B · C.</p>
<figure class="tm-staff"><img src="/assets/img/escalas/do-cromatica-dentro.svg" width="723" height="122" alt="${alt('C', ROOTS[0][4])}" loading="lazy" decoding="async"><figcaption>Ascending chromatic scale from C.</figcaption></figure>
<p><strong>Descending from C:</strong> C · B · B♭ · A · A♭ · G · G♭ · F · E · E♭ · D · D♭ · C.</p>
<p>To practice this spelling with any starting note, ascending or descending, there is an interactive exercise: <a href="/ejercicios/escalas/construir-escala-cromatica/">build the chromatic scale</a>.</p>

<h2>What it is used for</h2>
<ul>
  <li><strong><a href="/diccionario-musical/notas-extranas/nota-de-paso/">Chromatic passing tones</a>:</strong> connecting two notes of the diatonic scale through the note in between, very common in melodies and bass lines.</li>
  <li><strong>Color and tension:</strong> adding chromaticism to a tonal phrase without changing key.</li>
  <li><strong>Voice leading:</strong> approaching the target note of a chord by half step, a central device in jazz and Romantic music.</li>
  <li><strong>Technique:</strong> it is the warm-up exercise par excellence on any instrument.</li>
  <li><strong><a href="/diccionario-musical/dodecafonismo/">Twelve-tone technique</a>:</strong> in the twentieth century, Schoenberg ordered the twelve notes of the chromatic scale into a row, with no tonic, and built whole pieces from it.</li>
</ul>

<h2 id="explore">The chromatic scale on the staff, piano and guitar</h2>

<p>Pick a tonic to see the ascending scale written with sharps on the staff, on the keyboard and on the fretboard, and to hear it going up and down. On the keyboard it covers every key, white and black, between the two tonics.</p>

<div class="tm-ei" data-tipo="cromatica"></div>
<p class="tm-busc-link">This scale and fourteen others, on any tonic, in the <a href="/herramientas/buscador-de-escalas/?t=cromatica">scale finder</a>: switch the type and keep the tonic to compare them.</p>

<h3 id="guitar">How to play it on guitar</h3>

<p>Each fret is a half step, so on each string you play the consecutive frets of the position: one finger per fret, stretching the 1st or 4th finger to reach the fifth fret. Between the 3rd and 2nd strings (G and B) the interval is a major third, so the 2nd string gets one note fewer.</p>

<h2>The chromatic scale in every key</h2>
<p>The chromatic scale written from each of the 12 starting notes, with its correct spelling and its <a href="/diccionario-musical/pentagramas/">staff</a>:</p>
<div class="tm-table-wrap">
<table class="tm-table">
<thead>
<tr><th>Starting note</th><th>Notes (ascending)</th></tr>
</thead>
<tbody>
${rows}
</tbody>
</table>
</div>
<h3>Staff for each starting note</h3>
<div class="tm-img-grid-2" data-scale-grid="cromatica">
${figs}
</div>
<p>The solfège names used in Spanish-, French- and Italian-speaking countries (Do, Re, Mi, Fa, Sol, La, Si) correspond to C, D, E, F, G, A, B.</p>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
<div class="tm-faq-item">
<div class="tm-faq-q">How many notes does the chromatic scale have?</div>
<div class="tm-faq-a">It has 12 different notes within an octave (13 counting the arrival octave), all a half step apart. It is the scale with the most notes in the Western system.</div>
</div>
<div class="tm-faq-item">
<div class="tm-faq-q">Why is it written with sharps going up and flats going down?</div>
<div class="tm-faq-a">It is a readability convention: the accidental points in the direction of the movement. Going up, sharps are used (C♯, D♯…) and going down, flats (B♭, A♭…), even though the same keys sound.</div>
</div>
<div class="tm-faq-item">
<div class="tm-faq-q">Does the chromatic scale have a tonic?</div>
<div class="tm-faq-a">No. Because it is made of equal half steps it is symmetrical and has no resting note and no tonal hierarchy, unlike the major and minor scales.</div>
</div>
<div class="tm-faq-item">
<div class="tm-faq-q">How is it different from the major scale?</div>
<div class="tm-faq-a">The major scale uses 7 notes with the pattern whole-whole-half-whole-whole-whole-half; the chromatic scale uses all 12 notes in a row by half steps. The major scale defines a key; the chromatic scale is the complete sound material.</div>
</div>
 <div class="tm-faq-item">
 <div class="tm-faq-q">How do you play the chromatic scale on guitar?</div>
 <div class="tm-faq-a">By playing every fret in a row on each string: one finger per fret, with a small stretch to reach the fifth. The 2nd string gets one note fewer, because there is a major third between the 3rd and 2nd strings instead of a fourth.</div>
 </div>
</div>
</div>
</div>
</section>
`,
});
