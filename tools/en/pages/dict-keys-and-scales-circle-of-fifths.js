const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/keys-and-scales/circle-of-fifths/',
  esPath: '/diccionario-musical/tonalidades/circulo-de-quintas/',
  title: 'Interactive Circle of Fifths: How to Read It + Free PDF',
  description: 'Interactive circle of fifths with sound: tap a key to see its key signature, chords and closely related keys. Modulate, transpose and print it as a PDF.',
  h1: 'Circle of Fifths',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Keys and Scales', '/diccionario-musical/tonalidades/']],
  articleClass: 'tm-article tm-article--herramienta',
  dateModified: '2026-12-23',
  scripts: ['tm-piano-audio', 'circulo-quintas-datos', 'tm-mei', 'tm-notacion', 'circulo-quintas', 'circulo-modulacion'],
  body: `
<p>The <strong>circle of fifths</strong> is a diagram that arranges the 12 major keys in a circle, each one a <strong>perfect 5th</strong> away from the next.</p>

<p>Tap a key to see its key signature, scale and chords, and to hear them.</p>

<style>.tm-cq:empty{min-height:1780px;margin:1.2rem 0}@media(min-width:700px){.tm-cq:empty{min-height:1050px}}</style>
<div class="tm-cq" id="circulo"></div>
<noscript><style>.tm-cq:empty{display:none}</style><p>The interactive circle needs JavaScript. The complete diagram is further down this page.</p></noscript>

<p>At a glance, the circle shows how many <strong>sharps or flats</strong> each <a href="/diccionario-musical/tonalidades/tonalidades-y-armaduras/">key signature</a> has, which keys are <a href="/diccionario-musical/tonalidades/tonalidades-vecinas/">closely related</a> and what the <strong>relative minor</strong> of each major key is. It is one of the most useful reference tools in music theory.</p>

<h2>What you can do with the interactive circle</h2>

<ul>
  <li><strong><a href="#explore">Explore</a> a key:</strong> its key signature in seven clefs, its scale on the keyboard, its chords with their Roman numerals, its relative and parallel keys and its closely related keys. In minor you can switch between the natural, harmonic and melodic forms.</li>
  <li><strong><a href="#modulate">Modulate</a> from one key to another:</strong> it finds the common chords, plays a <a href="/diccionario-musical/modulacion/">modulation</a> in four voices at the tempo you choose and shows you the score. If the two keys share no chords, it takes you there through closely related keys.</li>
  <li><strong><a href="#transpose">Transpose</a>:</strong> pick an instrument and the key that should sound, and see which key it reads. It also lists the key for every <a href="/diccionario-musical/instrumentos-transpositores/">transposing instrument</a> in the band.</li>
  <li><strong>Print it:</strong> a complete A4 sheet, worksheets to fill in and an A3 classroom poster, in seven clefs.</li>
</ul>

<h2>How to read the circle of fifths</h2>

<p>Reading the diagram follows four simple rules:</p>

<ul>
  <li><strong>C major at the top</strong> (no accidentals). This is the starting point.</li>
  <li><strong>Clockwise = sharps.</strong> Each step to the right goes up a perfect 5th and <strong>adds one sharp</strong>: G (1), D (2), A (3), E (4), B (5), F♯ (6).</li>
  <li><strong>Counterclockwise = flats.</strong> Each step to the left goes down a perfect 5th (or up a perfect 4th) and <strong>adds one flat</strong>: F (1), B♭ (2), E♭ (3), A♭ (4), D♭ (5), G♭ (6).</li>
  <li><strong>Inner ring = relative minors.</strong> Under each major key is its relative minor, which shares the same key signature: A minor under C major, E minor under G major, and so on.</li>
</ul>

<figure class="tm-staff">
<picture><source type="image/webp" srcset="/assets/img/tonalidades/circulo-de-quintas.webp?v=5f48f05d"><img src="/assets/img/tonalidades/circulo-de-quintas.png?v=5f48f05d" width="760" height="760" loading="lazy" decoding="async" alt="Circle of fifths diagram: the 12 major keys on the outer ring, their relative minors on the inner ring, and the key signature of each written on a staff; the three bottom positions are enharmonic (B and C flat, F sharp and G flat, D flat and C sharp), covering 7 flats to 7 sharps"></picture>
<figcaption>The complete circle of fifths in treble clef. To print it, in other clefs or as a blank worksheet, use <a href="#printable-pdf">Printable PDF</a>, at the bottom of the interactive circle; this same diagram is also available <a href="/assets/img/en/tonalidades/circulo-de-quintas.pdf">as a PDF</a>. On US Letter paper, print with "Fit to page".</figcaption>
</figure>

<p>At the bottom, the keys overlap and are <strong>enharmonic</strong>: <strong>F♯ major</strong> (6 sharps) sounds the same as <strong>G♭ major</strong> (6 flats), <strong>B major</strong> (5 sharps) the same as <strong>C♭ major</strong> (7 flats) and <strong>D♭ major</strong> (5 flats) the same as <strong>C♯ major</strong> (7 sharps). That is why the circle "closes" on itself: after twelve fifths, in equal temperament, you are back at the starting point.</p>

<h2>What the circle of fifths is for</h2>

<p>It is not just a pretty diagram: it is a practical tool used every day in harmony and composition.</p>

<p>It also helps your ear: when you recognize a key by ear you have to name it and know its key signature, and the circle is the quickest way to remember them. You can practice with the listening exercises <a href="/ejercicios/auditivos/reconocer-la-tonalidad-mayor/">recognize the major key</a>, <a href="/ejercicios/auditivos/reconocer-la-tonalidad-menor/">recognize the minor key</a> and, with both modes mixed, <a href="/ejercicios/auditivos/reconocer-la-tonalidad/">recognize the key: major and minor</a>.</p>

<ul>
  <li><strong>Remembering key signatures.</strong> You can tell at once how many sharps or flats any key has, without memorizing them one by one. To write them on the staff, follow the <a href="/diccionario-musical/tonalidades/orden-de-los-sostenidos-y-bemoles/">order of the accidentals in the key signature</a>.</li>
  <li><strong>Finding closely related keys.</strong> The keys next to each other on the circle (and their relatives) are the <a href="/diccionario-musical/tonalidades/tonalidades-vecinas/">closely related keys</a>: they share almost their whole key signature and are the ones you modulate to most naturally.</li>
  <li><strong>Finding the relative minor.</strong> Useful for moving from a major key to its <a href="/diccionario-musical/tonalidades/escalas-menores/">relative minor</a> without changing the key signature.</li>
  <li><strong>Understanding progressions by fifths.</strong> Many progressions, starting with the <strong>V–I</strong> cadence and the <strong>ii–V–I</strong> turnaround, move around the circle. The motion from the <a href="/diccionario-musical/nombres-de-los-grados-de-la-escala/">dominant to the tonic</a> is precisely a step of a fifth.</li>
</ul>

<h2>Key signature chart for all keys</h2>

<p>This table summarizes what the circle shows: each major key, its relative minor and the accidentals of its key signature. It answers questions such as "which key has three sharps?" or "which key has two flats?"</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead>
    <tr><th>Key signature</th><th>Major key</th><th>Relative minor</th><th>Accidentals</th></tr>
  </thead>
  <tbody>
    <tr><td>0</td><td><strong>C major</strong></td><td>A minor</td><td>—</td></tr>
    <tr><td>1 ♯</td><td><strong>G major</strong></td><td>E minor</td><td>F♯</td></tr>
    <tr><td>2 ♯</td><td><strong>D major</strong></td><td>B minor</td><td>F♯ C♯</td></tr>
    <tr><td>3 ♯</td><td><strong>A major</strong></td><td>F♯ minor</td><td>F♯ C♯ G♯</td></tr>
    <tr><td>4 ♯</td><td><strong>E major</strong></td><td>C♯ minor</td><td>F♯ C♯ G♯ D♯</td></tr>
    <tr><td>5 ♯</td><td><strong>B major</strong></td><td>G♯ minor</td><td>F♯ C♯ G♯ D♯ A♯</td></tr>
    <tr><td>6 ♯</td><td><strong>F♯ major</strong></td><td>D♯ minor</td><td>F♯ C♯ G♯ D♯ A♯ E♯</td></tr>
    <tr><td>7 ♯</td><td><strong>C♯ major</strong></td><td>A♯ minor</td><td>all 7 sharps</td></tr>
    <tr><td>1 ♭</td><td><strong>F major</strong></td><td>D minor</td><td>B♭</td></tr>
    <tr><td>2 ♭</td><td><strong>B♭ major</strong></td><td>G minor</td><td>B♭ E♭</td></tr>
    <tr><td>3 ♭</td><td><strong>E♭ major</strong></td><td>C minor</td><td>B♭ E♭ A♭</td></tr>
    <tr><td>4 ♭</td><td><strong>A♭ major</strong></td><td>F minor</td><td>B♭ E♭ A♭ D♭</td></tr>
    <tr><td>5 ♭</td><td><strong>D♭ major</strong></td><td>B♭ minor</td><td>B♭ E♭ A♭ D♭ G♭</td></tr>
    <tr><td>6 ♭</td><td><strong>G♭ major</strong></td><td>E♭ minor</td><td>B♭ E♭ A♭ D♭ G♭ C♭</td></tr>
    <tr><td>7 ♭</td><td><strong>C♭ major</strong></td><td>A♭ minor</td><td>all 7 flats</td></tr>
  </tbody>
</table>
</div>

<h2>How to memorize the circle of fifths</h2>

<p>There are classic tricks that save you from memorizing the diagram:</p>

<ul>
  <li><strong>The order of sharps</strong> is <strong>F - C - G - D - A - E - B</strong>. Each new key with sharps adds the next one on the list.</li>
  <li><strong>The order of flats</strong> is the reverse: <strong>B - E - A - D - G - C - F</strong>.</li>
  <li>To find the major key from a <strong>sharp</strong> key signature, go up a half step (UK: semitone) from the last sharp (with three sharps, the last is G♯ → A major). With <strong>flats</strong>, the key is the second-to-last flat (with three flats, B♭-E♭-A♭ → E♭ major). The flat rule works from two flats up; F major, with one flat, has to be memorized.</li>
</ul>

<p>To check whether you know them, try the <a href="/ejercicios/tonalidades/">key signature exercises</a>, the <a href="/ejercicios/tonalidades/tonalidades-vecinas/">closely related keys exercises</a> and the <a href="/ejercicios/transporte/">transposition exercises</a>.</p>

<p>The solfège names used in Spanish-, French- and Italian-speaking countries (Do, Re, Mi, Fa, Sol, La, Si) correspond to C, D, E, F, G, A, B.</p>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
    <div class="tm-faq-item">
      <div class="tm-faq-q">What is the circle of fifths?</div>
      <div class="tm-faq-a">The circle of fifths is a diagram that arranges the 12 major keys in a circle, each a perfect fifth from the next. It shows at a glance how many sharps or flats each key signature has, which keys are neighbors and what the relative minor of each major key is.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Why is it called the circle of fifths?</div>
      <div class="tm-faq-a">Because each key is a perfect fifth from the next one going clockwise: from C to G is a fifth, from G to D is another, and so on until you return to C after all 12 keys. Going the other way, the steps are perfect fourths (the so-called circle of fourths).</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you read sharps and flats on the circle of fifths?</div>
      <div class="tm-faq-a">Starting from C major (no accidentals), each step clockwise adds one sharp to the key signature (G = 1, D = 2, A = 3…). Each step counterclockwise adds one flat (F = 1, B♭ = 2, E♭ = 3…). At the bottom, the keys are enharmonic: F♯ major (6 sharps) sounds the same as G♭ major (6 flats), B major the same as C♭ major, and D♭ major the same as C♯ major.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you find the relative minor with the circle of fifths?</div>
      <div class="tm-faq-a">Each major key on the outer ring has its relative minor in the same position on the inner ring. The relative minor shares exactly the same key signature as its major and lies a minor third below it: the relative of C major is A minor, that of G major is E minor, and so on.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What is the circle of fifths used for?</div>
      <div class="tm-faq-a">It is used to remember the key signatures of all keys, find the closely related keys you can modulate to naturally, locate the relative minor of each major key and understand chord progressions that move by fifths, such as the ii–V–I cadence. It is a basic reference tool in harmony and composition.</div>
    </div>
  </div>
</div>
</div>
</section>
`,
});
