// /en/tools/chord-finder/ — English edition of /herramientas/buscador-de-acordes/ (widget: assets/js/buscador-acordes.js)
const dictionaryPage = require('../dictionary-page');
const faq = (q, a) => `<div class="tm-faq-item">\n<div class="tm-faq-q">${q}</div>\n<div class="tm-faq-a">${a}</div>\n</div>`;

module.exports = dictionaryPage({
  path: '/en/tools/chord-finder/',
  esPath: '/herramientas/buscador-de-acordes/',
  title: 'Chord Finder: Notes, Piano, Guitar and Chord Symbols',
  description: 'Find any chord: pick the type, root and inversion and see its notes on the staff, the piano and the guitar, with chord symbol, figured bass and audio.',
  h1: 'Chord Finder',
  crumbs: [['Tools', '/herramientas/']],
  articleClass: 'tm-article tm-article--herramienta',
  datePublished: '2026-12-18',
  dateModified: '2026-12-18',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'acorde-instrumentos', 'buscador-acordes'],
  body: `
<p class="tm-lead">Pick the chord type, the root and the inversion: you will see its notes on the staff, on the piano and on the guitar, with the chord symbol and the figured bass, and you can hear it as a block chord or as an arpeggio.</p>

<div class="tm-ba"></div>

<h2 id="tipos">Chords you can look up</h2>
<p>Nine types: the four triads and the five seventh chords studied in harmony. Each one links to its dictionary page, which explains what it is, how it is built and what it is used for.</p>
<div class="tm-table-wrap">
<table class="tm-table">
<thead><tr><th>Type</th><th>Symbol</th><th>Intervals above the root</th><th>On C</th></tr></thead>
<tbody>
<tr><td><a href="/diccionario-musical/acordes/acorde-perfecto-mayor/">Major triad</a></td><td>C</td><td>major 3rd and perfect 5th</td><td>C – E – G</td></tr>
<tr><td><a href="/diccionario-musical/acordes/acorde-perfecto-menor/">Minor triad</a></td><td>Cm</td><td>minor 3rd and perfect 5th</td><td>C – E♭ – G</td></tr>
<tr><td><a href="/diccionario-musical/acordes/acorde-disminuido/">Diminished triad</a></td><td>Cdim</td><td>minor 3rd and diminished 5th</td><td>C – E♭ – G♭</td></tr>
<tr><td><a href="/diccionario-musical/acordes/acorde-aumentado/">Augmented triad</a></td><td>Caug</td><td>major 3rd and augmented 5th</td><td>C – E – G♯</td></tr>
<tr><td><a href="/diccionario-musical/acordes/acorde-de-septima-mayor/">Major seventh</a></td><td>Cmaj7</td><td>major 3rd, perfect 5th and major 7th</td><td>C – E – G – B</td></tr>
<tr><td><a href="/diccionario-musical/acordes/acorde-de-septima-menor/">Minor seventh</a></td><td>Cm7</td><td>minor 3rd, perfect 5th and minor 7th</td><td>C – E♭ – G – B♭</td></tr>
<tr><td><a href="/diccionario-musical/acordes/acorde-de-septima-de-dominante/">Dominant seventh</a></td><td>C7</td><td>major 3rd, perfect 5th and minor 7th</td><td>C – E – G – B♭</td></tr>
<tr><td><a href="/diccionario-musical/acordes/acorde-de-septima-de-sensible/">Half-diminished seventh</a></td><td>Cm7♭5</td><td>minor 3rd, diminished 5th and minor 7th</td><td>C – E♭ – G♭ – B♭</td></tr>
<tr><td><a href="/diccionario-musical/acordes/acorde-de-septima-disminuida/">Diminished seventh</a></td><td>Cdim7</td><td>minor 3rd, diminished 5th and diminished 7th</td><td>C – E♭ – G♭ – B𝄫</td></tr>
</tbody>
</table>
</div>

<h2 id="como-se-lee">How to read the result</h2>
<ul>
<li><strong>Notes:</strong> spelled in thirds from the root, with their correct names (G♯, not A♭, in C augmented). That is why double accidentals can appear: the B𝄫 of C diminished seventh (C – E♭ – G♭ – B𝄫), the double flats of chords on flat roots and the F𝄪 of B augmented (B – D♯ – F𝄪). Other sharp roots that would need a double sharp are offered as their enharmonic.</li>
<li><strong>Position:</strong> in root position the lowest note is the root; in first inversion, the 3rd; in second inversion, the 5th; and in third inversion (seventh chords only), the 7th. The staff and the piano show the chosen position, with each note colored by its role.</li>
<li><strong>Chord symbol:</strong> the one used in jazz and popular music (Cmaj7, Cm7♭5…). Inversions add the bass note after a slash: Cmaj7/E.</li>
<li><strong>Figured bass:</strong> the numbers of figured bass (5/3, 6, 6/4 for triads; 7, 6/5, 4/3, 4/2 for seventh chords), as used in classical harmony. They show the position; any accidentals they carry depend on the key.</li>
<li><strong>Guitar:</strong> the open shape, if there is one, and two movable shapes with the root on the 6th and on the 5th string, always in root position, with the left-hand fingers.</li>
</ul>
<p>If you are looking for a scale rather than a chord, use the <a href="/herramientas/buscador-de-escalas/">scale finder</a>. For practice, there are the <a href="/ejercicios/acordes/">chord exercises</a>, and for chord symbols, <a href="/blog/como-leer-cifrado-de-acordes/">how to read chord symbols</a>.</p>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
${faq('How do you find the notes of a chord?', 'Pick the type (major, minor, diminished, augmented or one of the five seventh chords), the root and the position. The finder spells the notes in thirds from the root, with their correct names, and shows them on the staff, the piano and the guitar.')}
${faq('What is the difference between a chord symbol and figured bass?', 'A chord symbol names the chord with the letter of its root and a suffix (Cmaj7, Am, G7) and is used in jazz and popular music. Figured bass shows with numbers the intervals above the lowest note (6, 6/4, 6/5…) and is used in classical harmony to tell the position of the chord.')}
${faq('What is a chord inversion?', 'It is the chord with a note other than the root in the bass: the 3rd in first inversion, the 5th in second inversion and the 7th in third inversion (seventh chords only). The notes are the same; what changes is which one sounds lowest.')}
${faq('Why are some sharp roots missing?', 'All seven flat notes, from C♭ to B♭, are available for every type, even when one needs a double flat (G♭ minor: G♭ – B𝄫 – D♭); only C♭ and F♭ diminished seventh are missing, since they would need a triple flat. Sharp roots appear only when they need no double sharp: D♯ major would have F𝄪, so its enharmonic, E♭ major, is offered instead. The exception is B augmented (B – D♯ – F𝄪).')}
</div>
</div>
</div>
</section>
`,
});
