const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: "/en/music-dictionary/keys-and-scales/major-scales/natural-major-scales/",
  esPath: "/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-naturales/",
  articleClass: 'tm-article tm-article--herramienta',
  dateModified: "2026-12-15",
  title: "Major Scale in Every Key: Piano and Guitar",
  description: "The major scale follows W–W–H–W–W–W–H: C, D, E, F, G, A, B. All 15 major scales on the staff, piano and guitar, with audio and their chords.",
  h1: "Natural Major Scale",
  crumbs: [["Music Dictionary","/diccionario-musical/"],["Keys and Scales","/diccionario-musical/tonalidades/"],["Major Scales","/diccionario-musical/tonalidades/escalas-mayores/"]],
  scripts: ['tm-piano-audio', 'escala-instrumentos'],
  body: `<p>The <strong>major scale</strong> (also called the <strong>natural major scale</strong>) is the seven-note scale built on the pattern <strong>whole step – whole step – half step – whole step – whole step – whole step – half step</strong> (UK: tone and semitone). It is the basis of the major mode in tonal music: major keys, their key signatures and their chords all come from it. Each of its notes sits on a <a href="/diccionario-musical/nombres-de-los-grados-de-la-escala/">scale degree</a> with its own name and function (tonic, dominant, leading tone…).</p>

<ul>
  <li><strong>How to build it:</strong> from the tonic, apply W – W – H – W – W – W – H. It is made of two identical tetrachords (W – W – H) a whole step apart.</li>
  <li><strong>Formula:</strong> W – W – H – W – W – W – H (W = whole step, H = half step; in half steps: 2-2-1-2-2-2-1).</li>
  <li><strong>C major:</strong> C – D – E – F – G – A – B – C, with no accidentals (the white keys of the piano).</li>
  <li><strong>What sets it apart:</strong> the major 3rd between the tonic and the 3rd degree, which gives it its name, and the leading tone a half step below the tonic.</li>
  <li><strong>Relative minor:</strong> the <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-naturales/">natural minor scale</a> that starts on its 6th degree, with the same key signature (C major and A minor).</li>
</ul>

<h2 id="explore">Major scale in every key: staff, piano and guitar</h2>

<p>Pick a tonic to see the scale written with its key signature, on the keyboard and on the fretboard, and to hear it going up and down. It is the reference scale for major keys: on the Mixolydian, harmonic major and melodic major pages, the notes that differ from it are shown in red.</p>

<div class="tm-ei" data-tipo="mayor"></div>
<p class="tm-busc-link">This scale and fourteen others, on any tonic, in the <a href="/herramientas/buscador-de-escalas/?t=mayor">scale finder</a>: switch the type and keep the tonic to compare them.</p>

<h3 id="guitar">How to play it on guitar</h3>

<p>On guitar you learn it with <strong>reference positions</strong> that move along the fretboard, with small adjustments depending on the root; positions that use open strings cannot be moved as they are. The two most common ones are the position with the <strong>root on the 6th string</strong>, which covers two octaves, and the position with the <strong>root on the 5th string</strong>. For C major, the first starts at the 8th fret of the 6th string and the second starts at the 3rd fret of the 5th string. For some roots, one of the two positions sits high on the fretboard; in those cases the other one is usually more comfortable.</p>

<h3 id="piano">How to play it on piano</h3>

<p>In C major, going up, the right hand plays <strong>1-2-3-1-2-3-4-5</strong> and the left hand <strong>5-4-3-2-1-3-2-1</strong>, with the same fingers in reverse order coming down. G, D, A and E major use the same fingering. F major changes in the right hand (<strong>1-2-3-4-1-2-3-4</strong>) so that B♭ falls on the 4th finger; in keys with many black keys, the general rule is to keep the thumb off the black keys.</p>

<h2 id="chords">Chords of the major scale</h2>

<p>If you build a triad on each degree using the notes of the scale, you get three major chords, three minor chords and one diminished chord. This is called <strong>harmonizing the major scale</strong>:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Degree</th><th>Chord quality</th><th>In C major</th></tr></thead>
  <tbody>
    <tr><td>I</td><td>Major</td><td>C – E – G</td></tr>
    <tr><td>ii</td><td>Minor</td><td>D – F – A</td></tr>
    <tr><td>iii</td><td>Minor</td><td>E – G – B</td></tr>
    <tr><td>IV</td><td>Major</td><td>F – A – C</td></tr>
    <tr><td>V</td><td>Major</td><td>G – B – D</td></tr>
    <tr><td>vi</td><td>Minor</td><td>A – C – E</td></tr>
    <tr><td>vii°</td><td>Diminished</td><td>B – D – F</td></tr>
  </tbody>
</table>
</div>

<p>The three major chords, I, IV and V, are the <a href="/diccionario-musical/funciones-tonales/">primary chords</a> (tonic, subdominant and dominant). With a seventh, V gives the <a href="/diccionario-musical/acordes/acorde-de-septima-de-dominante/">dominant seventh chord</a> (G – B – D – F in C major).</p>

<h2 id="types">How many types of major scale are there?</h2>

<p>Spanish solfège textbooks teach four: the <strong>natural major</strong>, the <a href="/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixolidias/">Mixolydian</a> (lowered 7th), the <a href="/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixtas-principales/">harmonic major</a> (lowered 6th; Spanish <em>mixta principal</em>) and the <a href="/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixtas-secundarias/">melodic major</a> (lowered 6th and 7th; Spanish <em>mixta secundaria</em>). See all four side by side in <a href="/diccionario-musical/tonalidades/escalas-mayores/comparar-los-tipos-de-escalas-mayores/">Comparing the types of major scales</a>. Starting the major scale on each of its degrees also gives the seven <a href="/diccionario-musical/tonalidades/modos-griegos/">modes</a>: Ionian (the major scale itself), Dorian, Phrygian, Lydian, Mixolydian, Aeolian (natural minor) and Locrian.</p>

<figure><img src="/assets/img/escalas/do-mayor-dentro.svg" width="840" height="147" alt="C major scale, no accidentals: C, D, E, F, G, A, B, C. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<p>A scale can be written in two ways: with the accidentals written next to the notes inside the scale, or with a <a href="/diccionario-musical/tonalidades/tonalidades-y-armaduras/">key signature</a> at the start of the staff (UK: stave). Both ways sound the same. Exercises usually ask for one of them, so practice both.</p>

<h2 id="table-natural-major-scales">All 15 natural major scales</h2>
<p>Fifteen major keys are usually written out: C major (no accidentals), seven keys with sharps and seven keys with flats. The last column shows the key signature.</p>
<div class="tm-table-wrap">
<table class="tm-table tm-scales" data-notes-cols="1-7" data-figures>
  <thead>
    <tr><th>Scale</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>Accidentals</th></tr>
  </thead>
  <tbody>
    <tr id="c-major"><td><strong>C major</strong></td><td>C</td><td>D</td><td>E</td><td>F</td><td>G</td><td>A</td><td>B</td><td>None</td></tr>
    <tr id="g-major"><td><strong>G major</strong></td><td>G</td><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F♯</td><td>1♯: F♯</td></tr>
    <tr id="d-major"><td><strong>D major</strong></td><td>D</td><td>E</td><td>F♯</td><td>G</td><td>A</td><td>B</td><td>C♯</td><td>2♯: F♯ C♯</td></tr>
    <tr id="a-major"><td><strong>A major</strong></td><td>A</td><td>B</td><td>C♯</td><td>D</td><td>E</td><td>F♯</td><td>G♯</td><td>3♯: F♯ C♯ G♯</td></tr>
    <tr id="e-major"><td><strong>E major</strong></td><td>E</td><td>F♯</td><td>G♯</td><td>A</td><td>B</td><td>C♯</td><td>D♯</td><td>4♯: F♯ C♯ G♯ D♯</td></tr>
    <tr id="b-major"><td><strong>B major</strong></td><td>B</td><td>C♯</td><td>D♯</td><td>E</td><td>F♯</td><td>G♯</td><td>A♯</td><td>5♯: F♯ C♯ G♯ D♯ A♯</td></tr>
    <tr id="f-sharp-major"><td><strong>F♯ major</strong></td><td>F♯</td><td>G♯</td><td>A♯</td><td>B</td><td>C♯</td><td>D♯</td><td>E♯</td><td>6♯: F♯ C♯ G♯ D♯ A♯ E♯</td></tr>
    <tr id="c-sharp-major"><td><strong>C♯ major</strong></td><td>C♯</td><td>D♯</td><td>E♯</td><td>F♯</td><td>G♯</td><td>A♯</td><td>B♯</td><td>7♯: F♯ C♯ G♯ D♯ A♯ E♯ B♯</td></tr>
    <tr id="f-major"><td><strong>F major</strong></td><td>F</td><td>G</td><td>A</td><td>B♭</td><td>C</td><td>D</td><td>E</td><td>1♭: B♭</td></tr>
    <tr id="b-flat-major"><td><strong>B♭ major</strong></td><td>B♭</td><td>C</td><td>D</td><td>E♭</td><td>F</td><td>G</td><td>A</td><td>2♭: B♭ E♭</td></tr>
    <tr id="e-flat-major"><td><strong>E♭ major</strong></td><td>E♭</td><td>F</td><td>G</td><td>A♭</td><td>B♭</td><td>C</td><td>D</td><td>3♭: B♭ E♭ A♭</td></tr>
    <tr id="a-flat-major"><td><strong>A♭ major</strong></td><td>A♭</td><td>B♭</td><td>C</td><td>D♭</td><td>E♭</td><td>F</td><td>G</td><td>4♭: B♭ E♭ A♭ D♭</td></tr>
    <tr id="d-flat-major"><td><strong>D♭ major</strong></td><td>D♭</td><td>E♭</td><td>F</td><td>G♭</td><td>A♭</td><td>B♭</td><td>C</td><td>5♭: B♭ E♭ A♭ D♭ G♭</td></tr>
    <tr id="g-flat-major"><td><strong>G♭ major</strong></td><td>G♭</td><td>A♭</td><td>B♭</td><td>C♭</td><td>D♭</td><td>E♭</td><td>F</td><td>6♭: B♭ E♭ A♭ D♭ G♭ C♭</td></tr>
    <tr id="c-flat-major"><td><strong>C♭ major</strong></td><td>C♭</td><td>D♭</td><td>E♭</td><td>F♭</td><td>G♭</td><td>A♭</td><td>B♭</td><td>7♭: B♭ E♭ A♭ D♭ G♭ C♭ F♭</td></tr>
  </tbody>
</table>
</div>

<h2>Accidentals written inside the scale</h2>

<h3>Keys with sharps</h3>

<h4>G Major Scale</h4>

<figure><img src="/assets/img/escalas/sol-mayor-dentro.svg" width="840" height="147" alt="G major scale, with the accidentals written next to each note: G, A, B, C, D, E, F♯, G. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h4>D Major Scale</h4>

<figure><img src="/assets/img/escalas/re-mayor-dentro.svg" width="840" height="147" alt="D major scale, with the accidentals written next to each note: D, E, F♯, G, A, B, C♯, D. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h4>A Major Scale</h4>

<figure><img src="/assets/img/escalas/la-mayor-dentro.svg" width="840" height="147" alt="A major scale, with the accidentals written next to each note: A, B, C♯, D, E, F♯, G♯, A. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h4>E Major Scale</h4>

<figure><img src="/assets/img/escalas/mi-mayor-dentro.svg" width="840" height="147" alt="E major scale, with the accidentals written next to each note: E, F♯, G♯, A, B, C♯, D♯, E. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h4>B Major Scale</h4>

<figure><img src="/assets/img/escalas/si-mayor-dentro.svg" width="840" height="147" alt="B major scale, with the accidentals written next to each note: B, C♯, D♯, E, F♯, G♯, A♯, B. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h4>F♯ Major Scale</h4>

<figure><img src="/assets/img/escalas/fa-sostenido-mayor-dentro.svg" width="854" height="147" alt="F♯ major scale, with the accidentals written next to each note: F♯, G♯, A♯, B, C♯, D♯, E♯, F♯. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h4>C♯ Major Scale</h4>

<figure><img src="/assets/img/escalas/do-sostenido-mayor-dentro.svg" width="856" height="147" alt="C♯ major scale, with the accidentals written next to each note: C♯, D♯, E♯, F♯, G♯, A♯, B♯, C♯. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h3>Keys with flats</h3>

<h4>F Major Scale</h4>

<figure><img src="/assets/img/escalas/fa-mayor-dentro.svg" width="840" height="147" alt="F major scale, with the accidentals written next to each note: F, G, A, B♭, C, D, E, F. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h4>B♭ Major Scale</h4>

<figure><img src="/assets/img/escalas/si-bemol-mayor-dentro.svg" width="853" height="147" alt="B♭ major scale, with the accidentals written next to each note: B♭, C, D, E♭, F, G, A, B♭. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h4>E♭ Major Scale</h4>

<figure><img src="/assets/img/escalas/mi-bemol-mayor-dentro.svg" width="853" height="147" alt="E♭ major scale, with the accidentals written next to each note: E♭, F, G, A♭, B♭, C, D, E♭. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h4>A♭ Major Scale</h4>

<figure><img src="/assets/img/escalas/la-bemol-mayor-dentro.svg" width="853" height="147" alt="A♭ major scale, with the accidentals written next to each note: A♭, B♭, C, D♭, E♭, F, G, A♭. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h4>D♭ Major Scale</h4>

<figure><img src="/assets/img/escalas/re-bemol-mayor-dentro.svg" width="853" height="147" alt="D♭ major scale, with the accidentals written next to each note: D♭, E♭, F, G♭, A♭, B♭, C, D♭. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h4>G♭ Major Scale</h4>

<figure><img src="/assets/img/escalas/sol-bemol-mayor-dentro.svg" width="853" height="147" alt="G♭ major scale, with the accidentals written next to each note: G♭, A♭, B♭, C♭, D♭, E♭, F, G♭. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h4>C♭ Major Scale</h4>

<figure><img src="/assets/img/escalas/do-bemol-mayor-dentro.svg" width="853" height="147" alt="C♭ major scale, with the accidentals written next to each note: C♭, D♭, E♭, F♭, G♭, A♭, B♭, C♭. Between one note and the next: whole step, whole step, half step, whole step, whole step, whole step, half step." loading="lazy" decoding="async"></figure>

<h2>Accidentals in the key signature</h2>

<h3>Keys with sharps</h3>

<h4>G Major Scale</h4>

<figure><img src="/assets/img/escalas/sol-mayor-armadura.svg" width="862" height="122" alt="G major scale with a key signature of 1 sharp: G, A, B, C, D, E, F♯, G." loading="lazy" decoding="async"></figure>

<h4>D Major Scale</h4>

<figure><img src="/assets/img/escalas/re-mayor-armadura.svg" width="874" height="122" alt="D major scale with a key signature of 2 sharps: D, E, F♯, G, A, B, C♯, D." loading="lazy" decoding="async"></figure>

<h4>A Major Scale</h4>

<figure><img src="/assets/img/escalas/la-mayor-armadura.svg" width="888" height="122" alt="A major scale with a key signature of 3 sharps: A, B, C♯, D, E, F♯, G♯, A." loading="lazy" decoding="async"></figure>

<h4>E Major Scale</h4>

<figure><img src="/assets/img/escalas/mi-mayor-armadura.svg" width="901" height="122" alt="E major scale with a key signature of 4 sharps: E, F♯, G♯, A, B, C♯, D♯, E." loading="lazy" decoding="async"></figure>

<h4>B Major Scale</h4>

<figure><img src="/assets/img/escalas/si-mayor-armadura.svg" width="914" height="122" alt="B major scale with a key signature of 5 sharps: B, C♯, D♯, E, F♯, G♯, A♯, B." loading="lazy" decoding="async"></figure>

<h4>F♯ Major Scale</h4>

<figure><img src="/assets/img/escalas/fa-sostenido-mayor-armadura.svg" width="926" height="122" alt="F♯ major scale with a key signature of 6 sharps: F♯, G♯, A♯, B, C♯, D♯, E♯, F♯." loading="lazy" decoding="async"></figure>

<h4>C♯ Major Scale</h4>

<figure><img src="/assets/img/escalas/do-sostenido-mayor-armadura.svg" width="940" height="122" alt="C♯ major scale with a key signature of 7 sharps: C♯, D♯, E♯, F♯, G♯, A♯, B♯, C♯." loading="lazy" decoding="async"></figure>

<h3>Keys with flats</h3>

<h4>F Major Scale</h4>

<figure><img src="/assets/img/escalas/fa-mayor-armadura.svg" width="860" height="122" alt="F major scale with a key signature of 1 flat: F, G, A, B♭, C, D, E, F." loading="lazy" decoding="async"></figure>

<h4>B♭ Major Scale</h4>

<figure><img src="/assets/img/escalas/si-bemol-mayor-armadura.svg" width="871" height="122" alt="B♭ major scale with a key signature of 2 flats: B♭, C, D, E♭, F, G, A, B♭." loading="lazy" decoding="async"></figure>

<h4>E♭ Major Scale</h4>

<figure><img src="/assets/img/escalas/mi-bemol-mayor-armadura.svg" width="883" height="122" alt="E♭ major scale with a key signature of 3 flats: E♭, F, G, A♭, B♭, C, D, E♭." loading="lazy" decoding="async"></figure>

<h4>A♭ Major Scale</h4>

<figure><img src="/assets/img/escalas/la-bemol-mayor-armadura.svg" width="895" height="122" alt="A♭ major scale with a key signature of 4 flats: A♭, B♭, C, D♭, E♭, F, G, A♭." loading="lazy" decoding="async"></figure>

<h4>D♭ Major Scale</h4>

<figure><img src="/assets/img/escalas/re-bemol-mayor-armadura.svg" width="906" height="122" alt="D♭ major scale with a key signature of 5 flats: D♭, E♭, F, G♭, A♭, B♭, C, D♭." loading="lazy" decoding="async"></figure>

<h4>G♭ Major Scale</h4>

<figure><img src="/assets/img/escalas/sol-bemol-mayor-armadura.svg" width="918" height="122" alt="G♭ major scale with a key signature of 6 flats: G♭, A♭, B♭, C♭, D♭, E♭, F, G♭." loading="lazy" decoding="async"></figure>

<h4>C♭ Major Scale</h4>

<figure><img src="/assets/img/escalas/do-bemol-mayor-armadura.svg" width="929" height="122" alt="C♭ major scale with a key signature of 7 flats: C♭, D♭, E♭, F♭, G♭, A♭, B♭, C♭." loading="lazy" decoding="async"></figure>

<h2>Order of the keys with sharps</h2>

<ol>
  <li>G major has 1 sharp.</li>
  <li>D major has 2 sharps.</li>
  <li>A major has 3 sharps.</li>
  <li>E major has 4 sharps.</li>
  <li>B major has 5 sharps.</li>
  <li>F♯ major has 6 sharps.</li>
  <li>C♯ major has 7 sharps.</li>
</ol>

<p>Each new key with sharps is found by going up a perfect 5th from the previous tonic, starting on C (C, G, D, A, E, B, F♯, C♯). It adds one sharp, always on the new leading tone.</p>

<h2>Order of the keys with flats</h2>

<ol>
  <li>F major has 1 flat.</li>
  <li>B♭ major has 2 flats.</li>
  <li>E♭ major has 3 flats.</li>
  <li>A♭ major has 4 flats.</li>
  <li>D♭ major has 5 flats.</li>
  <li>G♭ major has 6 flats.</li>
  <li>C♭ major has 7 flats.</li>
</ol>

<p>Each new key with flats is found by going down a perfect 5th from the previous tonic, starting on C (C, F, B♭, E♭, A♭, D♭, G♭, C♭). It adds one flat. Three pairs of keys sound the same although they are written differently (B major and C♭ major, F♯ major and G♭ major, C♯ major and D♭ major); this is an example of <a href="/diccionario-musical/intervalos/notas-enarmonicas/">enharmony</a>.</p>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
    <div class="tm-faq-item">
      <div class="tm-faq-q">How is a major scale built?</div>
      <div class="tm-faq-a">A major scale is built by applying the pattern whole step, whole step, half step, whole step, whole step, whole step, half step from the tonic. These seven steps give the eight notes of any major scale.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How many major scales are there?</div>
      <div class="tm-faq-a">Fifteen major scales are usually written out: C major (no accidentals), seven with sharps (G, D, A, E, B, F♯, C♯) and seven with flats (F, B♭, E♭, A♭, D♭, G♭, C♭). Because B, F♯ and C♯ major sound the same as C♭, G♭ and D♭ major, there are only 12 different major scales by sound. Conservatories ask for all 15 to practice reading key signatures.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How many sharps or flats does each major key have?</div>
      <div class="tm-faq-a">G major has 1 sharp, D major 2, A major 3, E major 4, B major 5, F♯ major 6 and C♯ major 7. For flats: F major has 1, B♭ major 2, E♭ major 3, A♭ major 4, D♭ major 5, G♭ major 6 and C♭ major 7.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What are the notes of the G major scale?</div>
      <div class="tm-faq-a">G A B C D E F♯. It is the first key with sharps and has only one, F♯. Applying the pattern whole, whole, half, whole, whole, whole, half from G gives exactly these seven notes.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do I build a major scale step by step?</div>
      <div class="tm-faq-a">Choose the tonic and apply the pattern: whole step (2 half steps), whole step, half step (1 half step), whole step, whole step, whole step, half step. For example, from D: D, E (whole step), F♯ (whole step), G (half step), A (whole step), B (whole step), C♯ (whole step), D (half step). A scale uses seven different letter names, one for each degree.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you play the major scale on guitar?</div>
      <div class="tm-faq-a">With two reference positions: the most common one puts the root on the 6th string and covers two octaves; the other puts it on the 5th string. In C major, the first starts at the 8th fret of the 6th string and the second at the 3rd fret of the 5th string.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What chords does the major scale have?</div>
      <div class="tm-faq-a">I (major), ii (minor), iii (minor), IV (major), V (major), vi (minor) and vii° (diminished). In C major: C, Dm, Em, F, G, Am and B°. The major chords I, IV and V are the primary chords.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What are the 4 types of major scale?</div>
      <div class="tm-faq-a">Natural major, Mixolydian (lowered 7th), harmonic major (lowered 6th; Spanish "mixta principal") and melodic major (lowered 6th and 7th; Spanish "mixta secundaria"). This is how Spanish solfège textbooks classify them.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What are the 7 modes of the major scale?</div>
      <div class="tm-faq-a">Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian and Locrian: the same major scale started on each of its seven degrees. Ionian is the major scale and Aeolian is the natural minor scale.</div>
    </div>
  </div>
</div>
</div>
</section>

<aside class="tm-related">
  <h2>Related exercises</h2>
  <ul>
    <li><a href="/ejercicios/escalas/escalas-mayores/">Identify major scales</a></li>
    <li><a href="/ejercicios/escalas/construir-escala-mayor/">Build the major scale</a></li>
    <li><a href="/ejercicios/escalas/construir-escala-mayor-con-armadura/">Build the major scale with a key signature</a></li>
    <li><a href="/ejercicios/escalas/">All scale exercises</a></li>
  </ul>
</aside>
`,
});
