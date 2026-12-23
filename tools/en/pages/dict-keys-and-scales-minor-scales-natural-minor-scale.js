const dictionaryPage = require('../dictionary-page');

// [name, notes 1-7, key signature count, accidentals in order, Spanish file slug, width (inside), width (key signature)]
const S = [
  ['A', 'A B C D E F G', '', '', 'la', 840, 0],
  ['E', 'E F♯ G A B C D', '1♯', 'F♯', 'mi', 840, 862],
  ['B', 'B C♯ D E F♯ G A', '2♯', 'F♯ C♯', 'si', 840, 874],
  ['F♯', 'F♯ G♯ A B C♯ D E', '3♯', 'F♯ C♯ G♯', 'fa-sostenido', 854, 888],
  ['C♯', 'C♯ D♯ E F♯ G♯ A B', '4♯', 'F♯ C♯ G♯ D♯', 'do-sostenido', 856, 901],
  ['G♯', 'G♯ A♯ B C♯ D♯ E F♯', '5♯', 'F♯ C♯ G♯ D♯ A♯', 'sol-sostenido', 854, 914],
  ['D♯', 'D♯ E♯ F♯ G♯ A♯ B C♯', '6♯', 'F♯ C♯ G♯ D♯ A♯ E♯', 're-sostenido', 854, 926],
  ['A♯', 'A♯ B♯ C♯ D♯ E♯ F♯ G♯', '7♯', 'F♯ C♯ G♯ D♯ A♯ E♯ B♯', 'la-sostenido', 854, 940],
  ['D', 'D E F G A B♭ C', '1♭', 'B♭', 're', 840, 860],
  ['G', 'G A B♭ C D E♭ F', '2♭', 'B♭ E♭', 'sol', 840, 871],
  ['C', 'C D E♭ F G A♭ B♭', '3♭', 'B♭ E♭ A♭', 'do', 840, 883],
  ['F', 'F G A♭ B♭ C D♭ E♭', '4♭', 'B♭ E♭ A♭ D♭', 'fa', 840, 895],
  ['B♭', 'B♭ C D♭ E♭ F G♭ A♭', '5♭', 'B♭ E♭ A♭ D♭ G♭', 'si-bemol', 853, 906],
  ['E♭', 'E♭ F G♭ A♭ B♭ C♭ D♭', '6♭', 'B♭ E♭ A♭ D♭ G♭ C♭', 'mi-bemol', 853, 918],
  ['A♭', 'A♭ B♭ C♭ D♭ E♭ F♭ G♭', '7♭', 'B♭ E♭ A♭ D♭ G♭ C♭ F♭', 'la-bemol', 853, 929],
];
const ksText = k => (k.endsWith('♯') ? k.slice(0, -1) + (k[0] === '1' ? ' sharp' : ' sharps') : k.slice(0, -1) + (k[0] === '1' ? ' flat' : ' flats'));
const row = s => {
  const a = s[1].split(' ');
  const id = s[0].replace('♯', '-sharp').replace('♭', '-flat').toLowerCase() + '-natural-minor';
  return `    <tr id="${id}"><td><strong>${s[0]} natural minor</strong></td>${a.map(n => `<td>${n}</td>`).join('')}<td>${s[2] ? s[2] + ': ' + s[3] : 'None'}</td></tr>`;
};
const fig = (s, kind) => {
  const a = s[1].split(' ');
  const notes = [...a, s[0]].join(', ');
  const name = s[0] + ' natural minor';
  const steps = ' Between one note and the next: whole step, half step, whole step, whole step, half step, whole step, whole step.';
  const alt = kind === 'dentro'
    ? `${name}, with the accidentals written next to each note: ${notes}.${steps}`
    : `${name} with a key signature of ${ksText(s[2])}: ${notes}.`;
  const w = kind === 'dentro' ? s[5] : s[6];
  const h = kind === 'dentro' ? 147 : 122;
  return `<h4>${s[0]} natural minor</h4>

<figure>
  <img src="/assets/img/escalas/${s[4]}-menor-natural-${kind}.svg" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">
</figure>`;
};
const group = kind => `<h3>Natural minor scales with sharps</h3>

${S.slice(1, 8).map(s => fig(s, kind)).join('\n\n')}

<h3>Natural minor scales with flats</h3>

${S.slice(8).map(s => fig(s, kind)).join('\n\n')}`;
const order = (list, word) => list.map(s => `  <li>${s[0]} minor has ${s[2].slice(0, -1)} ${word}${s[2][0] === '1' ? '' : 's'}.</li>`).join('\n');

module.exports = dictionaryPage({
  path: '/en/music-dictionary/keys-and-scales/minor-scales/natural-minor-scale/',
  esPath: '/diccionario-musical/tonalidades/escalas-menores/escalas-menores-naturales/',
  articleClass: 'tm-article tm-article--herramienta',
  dateModified: "2026-12-15",
  title: "Natural Minor Scale in Every Key: Piano and Guitar",
  description: "The natural minor scale follows W–H–W–W–H–W–W: A, B, C, D, E, F, G. All 15 scales on the staff, piano and guitar, with audio.",
  h1: "Natural Minor Scale",
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Keys and Scales', '/diccionario-musical/tonalidades/'], ['Minor Scales', '/diccionario-musical/tonalidades/escalas-menores/']],
  scripts: ['tm-piano-audio', 'escala-instrumentos'],
  body: `<p>The <strong>natural minor scale</strong> is the minor scale with no alterations, built on the pattern <strong>whole step – half step – whole step – whole step – half step – whole step – whole step</strong> (UK: tone and semitone). It has the same key signature as its <strong>relative major</strong>, and the <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/">harmonic</a> and <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-melodicas/">melodic</a> minor scales are built from it.</p>

<ul>
  <li><strong>How to build it:</strong> from the tonic, apply W – H – W – W – H – W – W. Another way: play the relative major scale starting on its 6th degree (C major from A gives A minor).</li>
  <li><strong>Formula:</strong> W – H – W – W – H – W – W (W = whole step, H = half step; in half steps: 2-1-2-2-1-2-2).</li>
  <li><strong>A natural minor:</strong> A – B – C – D – E – F – G – A, with no accidentals (the white keys of the piano).</li>
  <li><strong>What sets it apart:</strong> the 7th degree is a whole step below the tonic, so there is no leading tone; the half steps fall between the 2nd and 3rd degrees and between the 5th and 6th.</li>
  <li><strong>Don't mix it up:</strong> <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/">harmonic minor</a> raises the 7th; <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-melodicas/">melodic minor</a> raises the 6th and 7th going up.</li>
</ul>

<h2 id="explore">Natural minor scale in every key: staff, piano and guitar</h2>

<p>Pick a tonic to see the scale written with its key signature, on the keyboard and on the fretboard, and to hear it going up and down. It is the reference scale for minor keys: on the harmonic minor, melodic minor and Dorian pages, the notes that differ from it are shown in red.</p>

<div class="tm-ei" data-tipo="natural"></div>
<p class="tm-busc-link">This scale and fourteen others, on any tonic, in the <a href="/herramientas/buscador-de-escalas/?t=natural">scale finder</a>: switch the type and keep the tonic to compare them.</p>

<h3 id="guitar">How to play it on guitar</h3>

<p>On guitar you learn it with <strong>reference positions</strong> that move along the fretboard, with small adjustments depending on the root; positions that use open strings, like A with the root on the 5th string, cannot be moved as they are. The two most common ones are the position with the <strong>root on the 6th string</strong>, which covers two octaves, and the position with the <strong>root on the 5th string</strong>. For A natural minor, the first starts at the 5th fret of the 6th string and the second starts on the open 5th string. Leave out the 2nd and 6th degrees and the same position becomes the <a href="/diccionario-musical/tonalidades/escala-pentatonica/">minor pentatonic scale</a>, the most common scale for improvising in rock and blues. For some roots, one of the two positions sits high on the fretboard, around the 11th fret: for D♯ and E♭ the 6th-string position, and for G♯ and A♭ the 5th-string position. In those cases the other one is usually more comfortable.</p>

<h3 id="piano">How to play it on piano</h3>

<p>In A natural minor every note is a white key: going up, the right hand plays <strong>1-2-3-1-2-3-4-5</strong> and the left hand <strong>5-4-3-2-1-3-2-1</strong>, with the same fingers in reverse order coming down. The fingering changes in keys that start on, or use many, black keys: the general rule is to keep the thumb off the black keys.</p>

<h2>How is a natural minor scale built?</h2>

<p>Every natural minor scale has 8 notes in stepwise order that follow the pattern:</p>

<p>Whole step – half step – whole step – whole step – half step – whole step – whole step</p>

<p>The staff (UK: stave) below shows A natural minor as an example:</p>

<figure>
  <img src="/assets/img/escalas/la-menor-natural-dentro.svg" width="840" height="147" alt="A natural minor, with no accidentals: A, B, C, D, E, F, G, A. Between one note and the next: whole step, half step, whole step, whole step, half step, whole step, whole step." loading="lazy" decoding="async">
</figure>

<p>Move this pattern to any tonic and you get the natural minor scale of that note.</p>

<p>The scales are shown in two equivalent forms: with the accidentals written inside the scale, and with a key signature. Which one you need depends on the exercise.</p>

<h2 id="chords">Chords of the natural minor scale</h2>

<p>If you build a triad on each degree using the notes of the scale, you get these chords, the same ones as in its relative major but starting on a different degree:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Degree</th><th>Chord quality</th><th>In A minor</th></tr></thead>
  <tbody>
    <tr><td>i</td><td>Minor</td><td>A – C – E</td></tr>
    <tr><td>ii°</td><td>Diminished</td><td>B – D – F</td></tr>
    <tr><td>III</td><td>Major</td><td>C – E – G</td></tr>
    <tr><td>iv</td><td>Minor</td><td>D – F – A</td></tr>
    <tr><td>v</td><td><strong>Minor</strong></td><td>E – G – B</td></tr>
    <tr><td>VI</td><td>Major</td><td>F – A – C</td></tr>
    <tr><td>VII</td><td>Major</td><td>G – B – D</td></tr>
  </tbody>
</table>
</div>

<p>The v chord is minor because the scale has no leading tone, so the cadence is weak. Tonal music solves this by raising the 7th degree, which gives the <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/">harmonic minor scale</a> and a major V. In modal music, pop and rock it is used as it is (it is the Aeolian mode), with progressions such as i–VI–VII (A minor – F – G).</p>

<h2 id="types">How many types of minor scale are there?</h2>

<p>Spanish conservatories teach four: <strong>natural minor</strong> (unaltered), <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/">harmonic minor</a> (raised 7th), <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-melodicas/">melodic minor</a> (raised 6th and 7th going up, natural minor coming down) and the <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-doricas/">Dorian minor scale</a> (only the 6th raised). The first three are the ones used in tonal harmony; Dorian is also the Dorian mode. See all four side by side in <a href="/diccionario-musical/tonalidades/escalas-menores/comparar-los-tipos-de-escalas-menores/">Comparing the types of minor scales</a>.</p>

<h2 id="table-natural-minor-scales">All 15 natural minor scales</h2>
<div class="tm-table-wrap">
<table class="tm-table tm-scales" data-notes-cols="1-7" data-figures>
  <thead>
    <tr><th>Scale</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>Accidentals</th></tr>
  </thead>
  <tbody>
${S.map(row).join('\n')}
  </tbody>
</table>
</div>

<h2>Accidentals written inside the scale</h2>

${group('dentro')}

<h2>Accidentals in the key signature</h2>

${group('armadura')}

<h2>Order of the minor keys with sharps</h2>

<ol>
${order(S.slice(1, 8), 'sharp')}
</ol>

<p>The order of the sharp keys comes from going up a perfect 5th each time, starting from A.</p>

<h2>Order of the minor keys with flats</h2>

<ol>
${order(S.slice(8), 'flat')}
</ol>

<p>The order of the flat keys comes from going down a perfect 5th each time, starting from A.</p>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
    <div class="tm-faq-item">
      <div class="tm-faq-q">How is a natural minor scale built?</div>
      <div class="tm-faq-a">A natural minor scale has 8 notes that follow this interval pattern: whole step, half step, whole step, whole step, half step, whole step, whole step. Apply the pattern from any note and you get the natural minor scale of that note.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How is the natural minor scale different from the major scale?</div>
      <div class="tm-faq-a">The natural minor scale has its third, sixth and seventh degrees a half step lower than the major scale. This gives it its darker sound. The major scale follows the pattern W-W-H-W-W-W-H, while the natural minor follows W-H-W-W-H-W-W.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How many natural minor scales are there?</div>
      <div class="tm-faq-a">There are 15 natural minor scales in the standard set of keys: A minor (no accidentals), 7 with sharps (E, B, F♯, C♯, G♯, D♯, A♯) and 7 with flats (D, G, C, F, B♭, E♭, A♭). Each one is the relative minor of a major scale.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What are the notes of the G natural minor scale?</div>
      <div class="tm-faq-a">The G natural minor scale has the notes G, A, B♭, C, D, E♭ and F. It has two flats (B♭ and E♭) and it is the relative minor of B♭ major.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How is the natural minor scale related to the major scale?</div>
      <div class="tm-faq-a">Every natural minor scale has the same notes as a major scale: it is the relative minor. The minor tonic is a minor third below the tonic of its relative major: A minor → C major; E minor → G major; B minor → D major.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you play the natural minor scale on guitar?</div>
      <div class="tm-faq-a">With two reference positions: the most common one puts the root on the 6th string and covers two octaves; the other puts it on the 5th string. In A natural minor, the first starts at the 5th fret of the 6th string. Leave out the 2nd and 6th degrees and that position gives the minor pentatonic scale.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What chords does the natural minor scale have?</div>
      <div class="tm-faq-a">i (minor), ii° (diminished), III (major), iv (minor), v (minor), VI (major) and VII (major). In A minor: Am, B°, C, Dm, Em, F and G. Because v is minor, tonal music raises the 7th degree (harmonic minor) to make it major.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How many types of minor scale are there?</div>
      <div class="tm-faq-a">Four, as taught in Spanish conservatories: natural, harmonic (raised 7th), melodic (raised 6th and 7th going up) and Dorian (only the 6th raised). The first three are the ones used in tonal harmony; Dorian is also the Dorian mode.</div>
    </div>
  </div>
</div>
</div>
</section>

<aside class="tm-related">
  <h2>Related exercises</h2>
  <ul>
    <li><a href="/ejercicios/escalas/escalas-menores-natural/">Identify natural minor scales</a></li>
    <li><a href="/ejercicios/escalas/construir-escala-menor-natural/">Build the natural minor scale</a></li>
    <li><a href="/ejercicios/escalas/construir-escala-menor-natural-con-armadura/">Build the natural minor scale with a key signature</a></li>
    <li><a href="/ejercicios/escalas/">All scale exercises</a></li>
  </ul>
</aside>
`,
});
