const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: "/en/music-dictionary/keys-and-scales/pentatonic-scale/",
  esPath: "/diccionario-musical/tonalidades/escala-pentatonica/",
  title: "Pentatonic Scale: Major and Minor, Notes, Piano and Guitar",
  dateModified: '2026-12-26',
  description: "The five-note pentatonic scale: major and minor pentatonic, how to build them from the major scale, examples in C and A, and why they sound good.",
  h1: "Pentatonic Scale",
  crumbs: [["Music Dictionary","/diccionario-musical/"],["Keys and Scales","/diccionario-musical/tonalidades/"]],
  articleClass: 'tm-article tm-article--herramienta',
  scripts: ['tm-piano-audio', 'escala-instrumentos'],
  body: `<p>The <strong>pentatonic scale</strong> has <strong>five notes</strong> per octave. It is one of the most universal scales in music: it appears in the folk music of almost every culture and is the basis of melody in blues, rock, pop and jazz. It has two main forms: the <strong>major pentatonic</strong> and the <strong>minor pentatonic</strong>.</p>

<ul>
  <li><strong>Major pentatonic:</strong> degrees 1, 2, 3, 5 and 6 of the major scale. Formula: W – W – m3 – W – m3 (W = whole step, m3 = minor third). On C: C – D – E – G – A.</li>
  <li><strong>Minor pentatonic:</strong> degrees 1, 3, 4, 5 and 7 of natural minor (1, ♭3, 4, 5 and ♭7 compared with the parallel major). Formula: m3 – W – W – m3 – W. On A: A – C – D – E – G.</li>
  <li><strong>What sets it apart:</strong> it has no half steps; minor-third leaps (m3) take the place of the missing degrees.</li>
  <li><strong>How the two are related:</strong> the minor pentatonic has the same notes as the major pentatonic a minor third above (A minor pentatonic = C major pentatonic).</li>
</ul>

<h2>What is a pentatonic scale?</h2>

<p>It is a scale of five pitches that you get from the <a href="/diccionario-musical/tonalidades/escalas-mayores/">major scale</a> by removing the two notes that create half steps (UK: semitones), and so the most tension. With no half steps, all its notes "fit" together, which makes the scale very easy to use for improvising.</p>

<h2>Major pentatonic</h2>

<p>It is built from degrees <strong>1, 2, 3, 5 and 6</strong> of the major scale (the 4th and 7th are removed). On <strong>C</strong>: C · D · E · G · A. It has a happy, open character, typical of folk and country music.</p>

<figure class="tm-staff"><img src="/assets/img/escalas/do-pentatonica-mayor-dentro.svg" width="646" height="122" alt="C major pentatonic scale, with no accidentals: C, D, E, G, A, C." loading="lazy" decoding="async"><figcaption>C major pentatonic: C D E G A.</figcaption></figure>

<h2>Minor pentatonic</h2>

<p>It is built from degrees <strong>1, ♭3, 4, 5 and ♭7</strong> of the <a href="/diccionario-musical/tonalidades/escalas-menores/">minor scale</a>. On <strong>A</strong>: A · C · D · E · G. It is the scale of guitar solos par excellence and the basis of the <a href="/diccionario-musical/tonalidades/escala-de-blues/">blues scale</a>.</p>

<figure class="tm-staff"><img src="/assets/img/escalas/la-pentatonica-menor-dentro.svg" width="646" height="122" alt="A minor pentatonic scale, with no accidentals: A, C, D, E, G, A." loading="lazy" decoding="async"><figcaption>A minor pentatonic: A C D E G.</figcaption></figure>

<h2>How the two are related</h2>

<p>Just like relative keys, the minor pentatonic has exactly the same notes as the major pentatonic a minor 3rd above it: A minor pentatonic = C major pentatonic.</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead>
    <tr><th>Type</th><th>Degrees</th><th>Example</th><th>Character</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Major pentatonic</strong></td><td>1 · 2 · 3 · 5 · 6</td><td>C D E G A</td><td>Happy, bright</td></tr>
    <tr><td><strong>Minor pentatonic</strong></td><td>1 · ♭3 · 4 · 5 · ♭7</td><td>A C D E G</td><td>Dark, bluesy</td></tr>
  </tbody>
</table>
</div>

<h2>Why it is used so much</h2>

<p>Because it has no half steps, no note "clashes" with the harmony: any note of the pentatonic scale sounds good over the chords of the key. That is why it is the first scale people learn for improvising and the backbone of blues, rock and pop.</p>

<h2>Well-known pentatonic melodies</h2>

<p>Many popular melodies move only through the five notes of a pentatonic scale. Here are two examples in the <strong>major pentatonic</strong>; press ▶ to listen to them.</p>

<h3>Amazing Grace, in G major pentatonic</h3>

<p>The opening of "Amazing grace, how sweet the sound" uses only <strong>G, A, B, D and E</strong>: degrees 1, 2, 3, 5 and 6 of G major, with no C and no F♯ (the 4th and 7th). It starts with a <a href="/diccionario-musical/compases/anacrusa/">pickup (anacrusis)</a>, has an eighth-note triplet in the first measure (UK: bar), and the last measure is incomplete because this is only an excerpt.</p>

<figure class="tm-staff" data-tm-melody="d/4:q g/4:h b/4:8t a/4:8t g/4:8t b/4:h a/4:q g/4:h e/4:q d/4:h" data-tm-bpm="100"><img src="/assets/img/notacion/pentatonica/amazing-grace-sol-mayor.svg" width="611" height="122" alt="Amazing Grace in G major, a pickup and four measures in 3/4: D; G half note, triplet B A G, B half note, A quarter note; G half note, E quarter note; D half note." loading="lazy" decoding="async"><figcaption>Amazing Grace in G major, using only the notes of the pentatonic scale. Press ▶ to listen.</figcaption></figure>

<h3>Auld Lang Syne, in F major pentatonic</h3>

<p>"Should auld acquaintance be forgot, and never brought to mind" moves only through <strong>F, G, A, C and D</strong>: the F major pentatonic. It is in 4/4, with a pickup, and the last measure is also incomplete.</p>

<figure class="tm-staff" data-tm-melody="c/4:q f/4:q. f/4:8 f/4:q a/4:q g/4:q. f/4:8 g/4:q a/4:q f/4:q. f/4:8 a/4:q c/5:q d/5:h." data-tm-bpm="100"><img src="/assets/img/notacion/pentatonica/auld-lang-syne-fa-mayor.svg" width="793" height="122" alt="Auld Lang Syne, excerpt in F major and 4/4: pickup C, then four measures: dotted quarter F, F, F, A; dotted quarter G, F, G, A; dotted quarter F, F, A, C; dotted half note D." loading="lazy" decoding="async"><figcaption>Auld Lang Syne in F major, using only the notes of the pentatonic scale. Press ▶ to listen.</figcaption></figure>

<h2 id="explore">The pentatonic scale on the staff, piano and guitar</h2>

<p>Pick a tonic to see the scale written with the key signature of its key, on the keyboard and on the fretboard, and to hear it going up and down. Since all its notes belong to the key, it needs no accidentals: D major pentatonic is written with the two sharps of D major. On the guitar, the numbers are the degrees of the scale it comes from (1, 2, 3, 5 and 6 in major; 1, 3, 4, 5 and 7 in minor).</p>

<h3 id="explore-major">Major pentatonic</h3>

<div class="tm-ei" data-tipo="pentatonica-mayor"></div>

<h3 id="explore-minor">Minor pentatonic</h3>

<div class="tm-ei" data-tipo="pentatonica-menor"></div>
<p class="tm-busc-link">The <a href="/herramientas/buscador-de-escalas/?t=pentatonica-mayor">major</a> and <a href="/herramientas/buscador-de-escalas/?t=pentatonica-menor">minor</a> pentatonic, and thirteen other scales, on any tonic, in the scale finder: switch the type and keep the tonic to compare them.</p>

<h3 id="guitar">How to play it on guitar</h3>

<p>The minor pentatonic position with the root on the 6th string is the best-known shape on the guitar: two notes per string, starting at the 5th fret in A minor. It is the first of the five positions ("boxes") that cover the whole neck. The major pentatonic uses the same boxes shifted: C major pentatonic has the same notes as A minor pentatonic.</p>

<h2>The major pentatonic scale in all keys</h2>
<p>The major pentatonic scale written from each of the 15 keys, with its correct spelling and its staff:</p>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead>
    <tr><th>Type</th><th>Degrees</th><th>Example</th><th>Character</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Major pentatonic</strong></td><td>1 · 2 · 3 · 5 · 6</td><td>C D E G A</td><td>Bright, cheerful</td></tr>
    <tr><td><strong>Minor pentatonic</strong></td><td>1 · ♭3 · 4 · 5 · ♭7</td><td>A C D E G</td><td>Dark, bluesy</td></tr>
  </tbody>
</table>
</div>

<h3>Staff in each key</h3>
<div class="tm-img-grid-2">
<figure class="tm-staff"><img src="/assets/img/escalas/do-pentatonica-mayor-dentro.svg" width="646" height="122" alt="Pentatonic scale in C: C, D, E, G, A, C." loading="lazy" decoding="async"><figcaption data-tm-scale="C D E G A">C</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/sol-pentatonica-mayor-dentro.svg" width="646" height="122" alt="Pentatonic scale in G: G, A, B, D, E, G." loading="lazy" decoding="async"><figcaption data-tm-scale="G A B D E">G</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/re-pentatonica-mayor-dentro.svg" width="646" height="122" alt="Pentatonic scale in D: D, E, F♯, A, B, D." loading="lazy" decoding="async"><figcaption data-tm-scale="D E F♯ A B">D</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/la-pentatonica-mayor-dentro.svg" width="646" height="122" alt="Pentatonic scale in A: A, B, C♯, E, F♯, A." loading="lazy" decoding="async"><figcaption data-tm-scale="A B C♯ E F♯">A</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/mi-pentatonica-mayor-dentro.svg" width="646" height="122" alt="Pentatonic scale in E: E, F♯, G♯, B, C♯, E." loading="lazy" decoding="async"><figcaption data-tm-scale="E F♯ G♯ B C♯">E</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/si-pentatonica-mayor-dentro.svg" width="646" height="122" alt="Pentatonic scale in B: B, C♯, D♯, F♯, G♯, B." loading="lazy" decoding="async"><figcaption data-tm-scale="B C♯ D♯ F♯ G♯">B</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/fa-sostenido-pentatonica-mayor-dentro.svg" width="660" height="122" alt="Pentatonic scale in F♯: F♯, G♯, A♯, C♯, D♯, F♯." loading="lazy" decoding="async"><figcaption data-tm-scale="F♯ G♯ A♯ C♯ D♯">F♯</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/do-sostenido-pentatonica-mayor-dentro.svg" width="660" height="122" alt="Pentatonic scale in C♯: C♯, D♯, E♯, G♯, A♯, C♯." loading="lazy" decoding="async"><figcaption data-tm-scale="C♯ D♯ F G♯ A♯">C♯</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/fa-pentatonica-mayor-dentro.svg" width="646" height="122" alt="Pentatonic scale in F: F, G, A, C, D, F." loading="lazy" decoding="async"><figcaption data-tm-scale="F G A C D">F</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/si-bemol-pentatonica-mayor-dentro.svg" width="658" height="122" alt="Pentatonic scale in B♭: B♭, C, D, F, G, B♭." loading="lazy" decoding="async"><figcaption data-tm-scale="A♯ C D F G">B♭</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/mi-bemol-pentatonica-mayor-dentro.svg" width="657" height="122" alt="Pentatonic scale in E♭: E♭, F, G, B♭, C, E♭." loading="lazy" decoding="async"><figcaption data-tm-scale="D♯ F G A♯ C">E♭</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/la-bemol-pentatonica-mayor-dentro.svg" width="657" height="122" alt="Pentatonic scale in A♭: A♭, B♭, C, E♭, F, A♭." loading="lazy" decoding="async"><figcaption data-tm-scale="G♯ A♯ C D♯ F">A♭</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/re-bemol-pentatonica-mayor-dentro.svg" width="657" height="122" alt="Pentatonic scale in D♭: D♭, E♭, F, A♭, B♭, D♭." loading="lazy" decoding="async"><figcaption data-tm-scale="C♯ D♯ F G♯ A♯">D♭</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/sol-bemol-pentatonica-mayor-dentro.svg" width="657" height="122" alt="Pentatonic scale in G♭: G♭, A♭, B♭, D♭, E♭, G♭." loading="lazy" decoding="async"><figcaption data-tm-scale="F♯ G♯ A♯ C♯ D♯">G♭</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/do-bemol-pentatonica-mayor-dentro.svg" width="658" height="122" alt="Pentatonic scale in C♭: C♭, D♭, E♭, G♭, A♭, C♭." loading="lazy" decoding="async"><figcaption data-tm-scale="B C♯ D♯ F♯ G♯">C♭</figcaption></figure>
</div>

<h2>The minor pentatonic scale in all keys</h2>
<p>The minor pentatonic scale written from each of the 15 keys, with its correct spelling and its staff:</p>
<div class="tm-table-wrap">
<table class="tm-table">
<thead>
<tr><th>Key</th><th>1</th><th>2</th><th>3</th><th>5</th><th>6</th></tr>
</thead>
<tbody>
<tr><td><strong>C</strong></td><td>C</td><td>D</td><td>E</td><td>G</td><td>A</td></tr>
<tr><td><strong>G</strong></td><td>G</td><td>A</td><td>B</td><td>D</td><td>E</td></tr>
<tr><td><strong>D</strong></td><td>D</td><td>E</td><td>F♯</td><td>A</td><td>B</td></tr>
<tr><td><strong>A</strong></td><td>A</td><td>B</td><td>C♯</td><td>E</td><td>F♯</td></tr>
<tr><td><strong>E</strong></td><td>E</td><td>F♯</td><td>G♯</td><td>B</td><td>C♯</td></tr>
<tr><td><strong>B</strong></td><td>B</td><td>C♯</td><td>D♯</td><td>F♯</td><td>G♯</td></tr>
<tr><td><strong>F♯</strong></td><td>F♯</td><td>G♯</td><td>A♯</td><td>C♯</td><td>D♯</td></tr>
<tr><td><strong>C♯</strong></td><td>C♯</td><td>D♯</td><td>E♯</td><td>G♯</td><td>A♯</td></tr>
<tr><td><strong>F</strong></td><td>F</td><td>G</td><td>A</td><td>C</td><td>D</td></tr>
<tr><td><strong>B♭</strong></td><td>B♭</td><td>C</td><td>D</td><td>F</td><td>G</td></tr>
<tr><td><strong>E♭</strong></td><td>E♭</td><td>F</td><td>G</td><td>B♭</td><td>C</td></tr>
<tr><td><strong>A♭</strong></td><td>A♭</td><td>B♭</td><td>C</td><td>E♭</td><td>F</td></tr>
<tr><td><strong>D♭</strong></td><td>D♭</td><td>E♭</td><td>F</td><td>A♭</td><td>B♭</td></tr>
<tr><td><strong>G♭</strong></td><td>G♭</td><td>A♭</td><td>B♭</td><td>D♭</td><td>E♭</td></tr>
<tr><td><strong>C♭</strong></td><td>C♭</td><td>D♭</td><td>E♭</td><td>G♭</td><td>A♭</td></tr>
</tbody>
</table>
</div>

<h3>Staff in each key</h3>
<div class="tm-img-grid-2">
<figure class="tm-staff"><img src="/assets/img/escalas/la-pentatonica-menor-dentro.svg" width="646" height="122" alt="Pentatonic scale in A: A, C, D, E, G, A." loading="lazy" decoding="async"><figcaption data-tm-scale="A C D E G">A</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/mi-pentatonica-menor-dentro.svg" width="646" height="122" alt="Pentatonic scale in E: E, G, A, B, D, E." loading="lazy" decoding="async"><figcaption data-tm-scale="E G A B D">E</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/si-pentatonica-menor-dentro.svg" width="646" height="122" alt="Pentatonic scale in B: B, D, E, F♯, A, B." loading="lazy" decoding="async"><figcaption data-tm-scale="B D E F♯ A">B</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/fa-sostenido-pentatonica-menor-dentro.svg" width="660" height="122" alt="Pentatonic scale in F♯: F♯, A, B, C♯, E, F♯." loading="lazy" decoding="async"><figcaption data-tm-scale="F♯ A B C♯ E">F♯</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/do-sostenido-pentatonica-menor-dentro.svg" width="660" height="122" alt="Pentatonic scale in C♯: C♯, E, F♯, G♯, B, C♯." loading="lazy" decoding="async"><figcaption data-tm-scale="C♯ E F♯ G♯ B">C♯</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/sol-sostenido-pentatonica-menor-dentro.svg" width="660" height="122" alt="Pentatonic scale in G♯: G♯, B, C♯, D♯, F♯, G♯." loading="lazy" decoding="async"><figcaption data-tm-scale="G♯ B C♯ D♯ F♯">G♯</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/re-sostenido-pentatonica-menor-dentro.svg" width="660" height="122" alt="Pentatonic scale in D♯: D♯, F♯, G♯, A♯, C♯, D♯." loading="lazy" decoding="async"><figcaption data-tm-scale="D♯ F♯ G♯ A♯ C♯">D♯</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/la-sostenido-pentatonica-menor-dentro.svg" width="660" height="122" alt="Pentatonic scale in A♯: A♯, C♯, D♯, E♯, G♯, A♯." loading="lazy" decoding="async"><figcaption data-tm-scale="A♯ C♯ D♯ F G♯">A♯</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/re-pentatonica-menor-dentro.svg" width="646" height="122" alt="Pentatonic scale in D: D, F, G, A, C, D." loading="lazy" decoding="async"><figcaption data-tm-scale="D F G A C">D</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/sol-pentatonica-menor-dentro.svg" width="646" height="122" alt="Pentatonic scale in G: G, B♭, C, D, F, G." loading="lazy" decoding="async"><figcaption data-tm-scale="G A♯ C D F">G</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/do-pentatonica-menor-dentro.svg" width="646" height="122" alt="Pentatonic scale in C: C, E♭, F, G, B♭, C." loading="lazy" decoding="async"><figcaption data-tm-scale="C D♯ F G A♯">C</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/fa-pentatonica-menor-dentro.svg" width="646" height="122" alt="Pentatonic scale in F: F, A♭, B♭, C, E♭, F." loading="lazy" decoding="async"><figcaption data-tm-scale="F G♯ A♯ C D♯">F</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/si-bemol-pentatonica-menor-dentro.svg" width="658" height="122" alt="Pentatonic scale in B♭: B♭, D♭, E♭, F, A♭, B♭." loading="lazy" decoding="async"><figcaption data-tm-scale="A♯ C♯ D♯ F G♯">B♭</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/mi-bemol-pentatonica-menor-dentro.svg" width="657" height="122" alt="Pentatonic scale in E♭: E♭, G♭, A♭, B♭, D♭, E♭." loading="lazy" decoding="async"><figcaption data-tm-scale="D♯ F♯ G♯ A♯ C♯">E♭</figcaption></figure>
<figure class="tm-staff"><img src="/assets/img/escalas/la-bemol-pentatonica-menor-dentro.svg" width="657" height="122" alt="Pentatonic scale in A♭: A♭, C♭, D♭, E♭, G♭, A♭." loading="lazy" decoding="async"><figcaption data-tm-scale="G♯ B C♯ D♯ F♯">A♭</figcaption></figure>
</div>

<p>To tell the major pentatonic from the minor, and from the blues scale, try level 6 of <a href="/ejercicios/auditivos/reconocer-escalas/">scale ear training</a>.</p>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
<div class="tm-faq-item">
<div class="tm-faq-q">How many notes does the pentatonic scale have?</div>
<div class="tm-faq-a">Five different notes per octave, hence its name (from the Greek "penta", five). It is one of the simplest and most universal scales in music.</div>
</div>
<div class="tm-faq-item">
<div class="tm-faq-q">What is the difference between the major and minor pentatonic?</div>
<div class="tm-faq-a">The major uses degrees 1-2-3-5-6 of the major scale and sounds happy. The minor uses degrees 1-♭3-4-5-♭7 and sounds darker. They share notes: the minor pentatonic is the relative of the major pentatonic (a minor 3rd below it).</div>
</div>
<div class="tm-faq-item">
<div class="tm-faq-q">Why does the pentatonic scale sound good in any style?</div>
<div class="tm-faq-a">Because it has no half steps, the most tense intervals. With those notes removed, all the others fit with the harmony without creating dissonance, which makes improvising much easier.</div>
</div>
<div class="tm-faq-item">
<div class="tm-faq-q">How is it related to the blues scale?</div>
<div class="tm-faq-a">The blues scale is a minor pentatonic with one extra note, the "blue note" (the diminished 5th), which gives it its expressive color.</div>
</div>
 <div class="tm-faq-item">
 <div class="tm-faq-q">How do you play the pentatonic scale on guitar?</div>
 <div class="tm-faq-a">With two notes per string. The best-known position is the minor pentatonic with the root on the 6th string: in A minor it starts at the 5th fret. It is the first of the five positions that cover the neck; the major pentatonic uses the same ones, because C major pentatonic has the notes of A minor pentatonic.</div>
 </div>
 <div class="tm-faq-item">
 <div class="tm-faq-q">What key signature is the pentatonic scale written with?</div>
 <div class="tm-faq-a">With that of its key: the major pentatonic with the key signature of the major scale on its tonic, and the minor pentatonic with that of natural minor. Since all its notes belong to that key, it needs no accidentals.</div>
 </div>
</div>
</div>
</div>
</section>`,
});
