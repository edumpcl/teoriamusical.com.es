// /en/tools/scale-finder/ — English edition of /herramientas/buscador-de-escalas/ (widget: assets/js/buscador-escalas.js)
const dictionaryPage = require('../dictionary-page');
const faq = (q, a) => `<div class="tm-faq-item">\n<div class="tm-faq-q">${q}</div>\n<div class="tm-faq-a">${a}</div>\n</div>`;
const fila = (href, nombre, formula, ej) => `<tr><td><a href="${href}">${nombre}</a></td><td>${formula}</td><td>${ej}</td></tr>`;
const D = '/diccionario-musical/tonalidades/';

module.exports = dictionaryPage({
  path: '/en/tools/scale-finder/',
  esPath: '/herramientas/buscador-de-escalas/',
  title: 'Scale Finder: Notes, Key Signature, Piano and Guitar',
  description: 'Find any scale: pick the type and tonic and see its notes with the key signature on the staff, the piano and the guitar, and hear it. 15 scale types.',
  h1: 'Scale Finder',
  crumbs: [['Tools', '/herramientas/']],
  articleClass: 'tm-article tm-article--herramienta',
  datePublished: '2026-12-18',
  dateModified: '2026-12-18',
  scripts: ['tm-piano-audio', 'escala-instrumentos', 'buscador-escalas'],
  body: `
<p class="tm-lead">Pick the scale type and the tonic: you will see the scale written with its key signature, on the piano and in two positions on the guitar, and you can hear it going up and down.</p>

<div class="tm-be"></div>

<h2 id="tipos">Scales you can look up</h2>
<p>Fifteen scales: the four major-type and four minor-type scales taught in Spanish conservatories (including the Mixolydian and the Dorian), the pentatonic scales, the blues scale and four more. Each one links to its dictionary page, which explains how it is built and what it is used for.</p>
<div class="tm-table-wrap">
<table class="tm-table">
<thead><tr><th>Scale</th><th>Formula</th><th>Example</th></tr></thead>
<tbody>
${fila(D + 'escalas-mayores/escalas-mayores-naturales/', 'Major', 'W – W – H – W – W – W – H', 'C – D – E – F – G – A – B')}
${fila(D + 'escalas-mayores/escalas-mayores-mixolidias/', 'Mixolydian', 'W – W – H – W – W – H – W', 'C – D – E – F – G – A – B♭')}
${fila(D + 'escalas-mayores/escalas-mayores-mixtas-principales/', 'Harmonic major', 'W – W – H – W – H – A2 – H', 'C – D – E – F – G – A♭ – B')}
${fila(D + 'escalas-mayores/escalas-mayores-mixtas-secundarias/', 'Melodic major', 'W – W – H – W – H – W – W', 'C – D – E – F – G – A♭ – B♭')}
${fila(D + 'escalas-menores/escalas-menores-naturales/', 'Natural minor', 'W – H – W – W – H – W – W', 'A – B – C – D – E – F – G')}
${fila(D + 'escalas-menores/escalas-menores-armonicas/', 'Harmonic minor', 'W – H – W – W – H – A2 – H', 'A – B – C – D – E – F – G♯')}
${fila(D + 'escalas-menores/escalas-menores-melodicas/', 'Melodic minor', 'W – H – W – W – W – W – H ascending; descending, as natural minor', 'A – B – C – D – E – F♯ – G♯')}
${fila(D + 'escalas-menores/escalas-menores-doricas/', 'Dorian minor', 'W – H – W – W – W – H – W', 'A – B – C – D – E – F♯ – G')}
${fila(D + 'escala-pentatonica/', 'Major pentatonic', 'W – W – m3 – W – m3', 'C – D – E – G – A')}
${fila(D + 'escala-pentatonica/', 'Minor pentatonic', 'm3 – W – W – m3 – W', 'A – C – D – E – G')}
${fila(D + 'escala-de-blues/', 'Blues', 'm3 – W – H – H – m3 – W', 'A – C – D – E♭ – E – G')}
${fila(D + 'escala-hispano-arabe/', 'Phrygian dominant', 'H – A2 – H – W – H – W – W', 'E – F – G♯ – A – B – C – D')}
${fila(D + 'escala-oriental/', 'Hungarian minor', 'W – H – A2 – H – H – A2 – H', 'A – B – C – D♯ – E – F – G♯')}
${fila(D + 'escala-de-tonos-enteros/', 'Whole-tone', 'W – W – W – W – W – W', 'C – D – E – F♯ – G♯ – A♯')}
${fila(D + 'escala-cromatica/', 'Chromatic', '12 half steps', 'C – C♯ – D – D♯ – E – F – …')}
</tbody>
</table>
</div>
<p>W = whole step · H = half step · A2 = augmented 2nd · m3 = minor 3rd.</p>

<h2 id="como-se-lee">How to read the result</h2>
<ul>
<li><strong>Staff:</strong> the scale with the key signature of its key. Only the notes outside it are shown in red: the leading tone of the harmonic minor, the 6th and 7th degrees of the melodic minor, the blue note…</li>
<li><strong>Tonics:</strong> fifteen for the major and minor scales, one for each key signature; twelve, one per pitch class, for the Phrygian dominant, Hungarian minor, whole-tone and chromatic scales.</li>
<li><strong>Piano:</strong> the scale from tonic to tonic, with the tonic marked. For the melodic minor you can see both the ascending and the descending form.</li>
<li><strong>Guitar:</strong> two positions, with the tonic on the 6th and on the 5th string; each dot shows the scale degree.</li>
</ul>
<p>If you are looking for a chord rather than a scale, use the <a href="/herramientas/buscador-de-acordes/">chord finder</a>. To compare scales with each other, see the <a href="/diccionario-musical/tonalidades/tipos-de-escalas/">types of scales</a>, and for practice, the <a href="/ejercicios/escalas/">scale exercises</a>.</p>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
${faq('How do you find the notes of a scale?', 'Pick the scale type with the buttons and the tonic in the drop-down menu. The finder writes the scale with the key signature of its key, marks it on the piano and in two positions on the guitar, and plays it going up and down.')}
${faq('Why are some notes in red?', 'Because they do not belong to the key signature: the leading tone of the harmonic minor, the 6th and 7th degrees of the melodic minor, the 6th degree of the Dorian minor or the blue note of the blues scale. The key signature already gives all the other notes.')}
${faq('How many tonics does each scale have?', 'The major and minor scales have fifteen tonics, one for each key signature (from 7 flats to 7 sharps). The Phrygian dominant, Hungarian minor, whole-tone and chromatic scales have twelve: one for each pitch class.')}
${faq('Which scales does the finder include?', 'Fifteen: major, Mixolydian, harmonic major and melodic major; natural, harmonic, melodic and Dorian minor; major and minor pentatonic, blues, Phrygian dominant, Hungarian minor, whole-tone and chromatic.')}
</div>
</div>
</div>
</section>
`,
});
