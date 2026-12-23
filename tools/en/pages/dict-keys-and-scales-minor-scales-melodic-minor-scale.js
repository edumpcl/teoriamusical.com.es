const dictionaryPage = require('../dictionary-page');

// [name, ascending notes 1-7, descending 7th, descending 6th, key signature, Spanish file slug, width (inside), width (key signature)]
const S = [
  ['A', 'A B C D E F♯ G♯', 'G♮', 'F♮', '', 'la', 823, 0],
  ['E', 'E F♯ G A B C♯ D♯', 'D♮', 'C♮', '1♯', 'mi', 823, 845],
  ['B', 'B C♯ D E F♯ G♯ A♯', 'A♮', 'G♮', '2♯', 'si', 823, 859],
  ['F♯', 'F♯ G♯ A B C♯ D♯ E♯', 'E♮', 'D♮', '3♯', 'fa-sostenido', 837, 871],
  ['C♯', 'C♯ D♯ E F♯ G♯ A♯ B♯', 'B♮', 'A♮', '4♯', 'do-sostenido', 839, 885],
  ['G♯', 'G♯ A♯ B C♯ D♯ E♯ F𝄪', 'F♯', 'E♮', '5♯', 'sol-sostenido', 837, 897],
  ['D♯', 'D♯ E♯ F♯ G♯ A♯ B♯ C𝄪', 'C♯', 'B♮', '6♯', 're-sostenido', 837, 911],
  ['A♯', 'A♯ B♯ C♯ D♯ E♯ F𝄪 G𝄪', 'G♯', 'F♯', '7♯', 'la-sostenido', 837, 923],
  ['D', 'D E F G A B♮ C♯', 'C♮', 'B♭', '1♭', 're', 823, 843],
  ['G', 'G A B♭ C D E♮ F♯', 'F♮', 'E♭', '2♭', 'sol', 823, 856],
  ['C', 'C D E♭ F G A♮ B♮', 'B♭', 'A♭', '3♭', 'do', 823, 866],
  ['F', 'F G A♭ B♭ C D♮ E♮', 'E♭', 'D♭', '4♭', 'fa', 823, 878],
  ['B♭', 'B♭ C D♭ E♭ F G♮ A♮', 'A♭', 'G♭', '5♭', 'si-bemol', 837, 889],
  ['E♭', 'E♭ F G♭ A♭ B♭ C♮ D♮', 'D♭', 'C♭', '6♭', 'mi-bemol', 836, 901],
  ['A♭', 'A♭ B♭ C♭ D♭ E♭ F♮ G♮', 'G♭', 'F♭', '7♭', 'la-bemol', 836, 914],
];
const words = n => n.replace('𝄪', ' double sharp');
const info = s => {
  const a = s[1].split(' ');
  const desc = [s[0], s[2], s[3], a[4], a[3], a[2], a[1], a[0]];
  const changed = [a[5], a[6], s[2], s[3]];
  return { a, asc: [...a, s[0]], desc, changed };
};
const ksText = k => (k.endsWith('♯') ? k.slice(0, -1) + (k[0] === '1' ? ' sharp' : ' sharps') : k.slice(0, -1) + (k[0] === '1' ? ' flat' : ' flats'));
const row = s => {
  const { a } = info(s);
  const alt = (s[4] ? s[4] + ' + ' : 'No key signature + ') + a[5] + ', ' + a[6];
  const id = s[0].replace('♯', '-sharp').replace('♭', '-flat').toLowerCase() + '-melodic-minor';
  return `    <tr id="${id}"><td><strong>${s[0]} melodic minor</strong></td>${a.map(n => `<td>${words(n)}</td>`).join('')}<td>${words(alt)}</td></tr>`;
};
const fig = (s, kind) => {
  const { asc, desc, changed } = info(s);
  const name = s[0] + ' melodic minor';
  const w = kind === 'dentro' ? s[6] : s[7];
  const lead = kind === 'dentro'
    ? `${name}, with the accidentals written next to each note`
    : `${name} with a key signature of ${ksText(s[4])}`;
  const alt = `${lead}: ascending: ${asc.join(', ')}; descending: ${desc.join(', ')}. In red, the notes that change from the natural minor scale: ${changed.join(', ')}.`;
  const file = `${s[5]}-menor-melodica-${kind}.svg`;
  return `<h4>${s[0]} melodic minor</h4>

<figure>
  <img src="/assets/img/escalas/${file}" width="${w}" height="122" alt="${alt}" loading="lazy" decoding="async">
</figure>`;
};
const group = kind => `<h3>Melodic minor scales with sharps</h3>

${S.slice(1, 8).map(s => fig(s, kind)).join('\n\n')}

<h3>Melodic minor scales with flats</h3>

${S.slice(8).map(s => fig(s, kind)).join('\n\n')}`;

module.exports = dictionaryPage({
  path: '/en/music-dictionary/keys-and-scales/minor-scales/melodic-minor-scale/',
  esPath: '/diccionario-musical/tonalidades/escalas-menores/escalas-menores-melodicas/',
  title: 'Melodic Minor Scale in Every Key: Piano and Guitar',
  articleClass: 'tm-article tm-article--herramienta',
  dateModified: '2026-12-15',
  description: "The melodic minor scale raises the 6th and 7th going up and comes down as natural minor: A, B, C, D, E, F♯, G♯. All 15 on the staff, piano and guitar.",
  h1: 'Melodic Minor Scale',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Keys and Scales', '/diccionario-musical/tonalidades/'], ['Minor Scales', '/diccionario-musical/tonalidades/escalas-menores/']],
  scripts: ['tm-piano-audio', 'escala-instrumentos'],
  body: `<p>The <strong>melodic minor scale</strong> is the <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-naturales/">natural minor scale</a> with the <strong>6th and 7th degrees raised by a half step</strong> (UK: semitone) <strong>going up</strong>. Going down, those two degrees return to their original pitch and the scale is the same as natural minor. This gives it a leading tone on the way up to the tonic without the augmented 2nd of the <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/">harmonic minor scale</a>.</p>

<ul>
  <li><strong>How to build it:</strong> going up, write the natural minor scale and raise the 6th and 7th notes by a half step (with a ♯; with a ♮ if the note had a ♭; with a double sharp if it already had a ♯). Going down, you play natural minor, so those two notes go back to their original accidental (♮ in A minor).</li>
  <li><strong>Formula going up:</strong> W – H – W – W – <strong>W – W</strong> – H (W = whole step, H = half step; in half steps: 2-1-2-2-2-2-1). Going down, it follows the natural minor pattern.</li>
  <li><strong>A melodic minor:</strong> up, A – B – C – D – E – <strong>F♯ – G♯</strong> – A; down, A – <strong>G♮ – F♮</strong> – E – D – C – B – A.</li>
  <li><strong>What sets it apart:</strong> of the four types of minor scale, it is the only one that changes depending on direction.</li>
  <li><strong>Don't mix it up:</strong> <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/">harmonic minor</a> raises only the 7th, in both directions; <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-naturales/">natural minor</a> raises neither.</li>
</ul>

<h2 id="explore">Melodic minor scale in every key: staff, piano and guitar</h2>

<p>Pick a tonic to see the scale on the staff, on the keyboard and on the fretboard, and to hear it going up and down. The Ascending and Descending buttons switch both the piano and the guitar between the two forms. The notes that differ from natural minor going up (the 6th and 7th degrees) are shown in red.</p>

<div class="tm-ei" data-tipo="melodica"></div>
<p class="tm-busc-link">This scale and fourteen others, on any tonic, in the <a href="/herramientas/buscador-de-escalas/?t=melodica">scale finder</a>: switch the type and keep the tonic to compare them.</p>

<h3 id="guitar">How to play it on guitar</h3>

<p>On guitar you learn it with <strong>reference positions</strong> that move along the fretboard, with small adjustments depending on the root; positions that use open strings, like A with the root on the 5th string, cannot be moved as they are. The two most common ones are the position with the <strong>root on the 6th string</strong>, which covers two octaves, and the position with the <strong>root on the 5th string</strong>. For A melodic minor, the first starts at the 5th fret of the 6th string and the second starts on the open 5th string. Because the scale changes on the way down, there are really <strong>two fingerings</strong>: going up, the 6th and 7th degrees (F♯ and G♯ in A minor) are one fret higher than in natural minor; going down you return to the natural minor position, and a note or two moves to a different string. Press Descending in the explorer to see the descending position. For some roots, one of the two positions sits high on the fretboard, around the 11th fret: for D♯ and E♭ the 6th-string position, and for G♯ and A♭ the 5th-string position. In those cases the other one is usually more comfortable.</p>

<h3 id="piano">How to play it on piano</h3>

<p>It is usually played with the same fingering as the natural minor scale in that key, both up and down. In A melodic minor, going up, the right hand plays <strong>1-2-3-1-2-3-4-5</strong> and the left hand <strong>5-4-3-2-1-3-2-1</strong>, with the same fingers in reverse order coming down. Going up, F♯ and G♯ are black keys played with the right-hand 3rd and 4th fingers; coming down, the same fingers play G and F on the white keys.</p>

<h2 id="h-why-it-exists">Why does the melodic minor scale exist?</h2>

<p>It helps to start with the problem it solves. The <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-naturales/">natural minor scale</a> has a lowered seventh degree (G♮ in A minor), which weakens the pull toward the tonic. The <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/">harmonic minor scale</a> fixes this by raising the seventh degree (G♯), which creates a leading tone (UK: leading note) that resolves up to A. But that change causes a new problem: between the sixth degree (F) and the raised seventh (G♯) there are three half steps. This interval is an <strong>augmented second</strong>, and it is awkward to sing.</p>

<p>The solution is to raise the sixth degree as well when going up (F → F♯). Now F♯ to G♯ is an ordinary whole step (UK: tone), and the melody rises smoothly. When going down, the leading tone is no longer needed, because the melody is moving away from the tonic. Both degrees go back to their natural values.</p>

<h2 id="chords">Chords of the melodic minor scale</h2>

<p>In classical harmony, melodic minor is above all a scale for <strong>melody</strong>: chords in minor keys are almost always taken from <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/">harmonic minor</a>, and the raised 6th appears in passing, when a voice rises from the 5th degree to the leading tone. Even so, if you build a triad on each degree using the notes of the ascending form, you get these chords:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Degree</th><th>Chord quality</th><th>In A minor (ascending)</th></tr></thead>
  <tbody>
    <tr><td>i</td><td>Minor</td><td>A – C – E</td></tr>
    <tr><td>ii</td><td><strong>Minor</strong></td><td>B – D – F♯</td></tr>
    <tr><td>III+</td><td><strong>Augmented</strong></td><td>C – E – G♯</td></tr>
    <tr><td>IV</td><td><strong>Major</strong></td><td>D – F♯ – A</td></tr>
    <tr><td>V</td><td><strong>Major</strong></td><td>E – G♯ – B</td></tr>
    <tr><td>vi°</td><td><strong>Diminished</strong></td><td>F♯ – A – C</td></tr>
    <tr><td>vii°</td><td><strong>Diminished</strong></td><td>G♯ – B – D</td></tr>
  </tbody>
</table>
</div>

<p>Compared with natural minor, every chord except i changes: ii° (diminished) becomes ii (minor), iv and v (minor) become IV and V (major), III (major) becomes III+ (augmented), and VI and VII (major) become vi° and vii° (diminished). In jazz, melodic minor is played the same way going up and down, and the seventh chords built on it are widely used; the minor-major seventh chord (A – C – E – G♯) is its typical minor tonic chord.</p>

<h2 id="types">How many types of minor scale are there?</h2>

<p>Spanish conservatories teach four: <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-naturales/">natural minor</a> (unaltered), <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/">harmonic minor</a> (raised 7th), <strong>melodic minor</strong> (raised 6th and 7th going up, natural minor coming down) and the <a href="/diccionario-musical/tonalidades/escalas-menores/escalas-menores-doricas/">Dorian minor scale</a> (only the 6th raised). The first three are the ones used in tonal harmony; Dorian is also the Dorian mode. See all four side by side in <a href="/diccionario-musical/tonalidades/escalas-menores/comparar-los-tipos-de-escalas-menores/">Comparing the types of minor scales</a>.</p>

<h2 id="h-comparison">Natural, harmonic and melodic minor compared</h2>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead>
    <tr><th>Degree</th><th>A natural minor</th><th>A harmonic minor</th><th>A melodic minor (ascending)</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>A</td><td>A</td><td>A</td></tr>
    <tr><td>2</td><td>B</td><td>B</td><td>B</td></tr>
    <tr><td>3</td><td>C</td><td>C</td><td>C</td></tr>
    <tr><td>4</td><td>D</td><td>D</td><td>D</td></tr>
    <tr><td>5</td><td>E</td><td>E</td><td>E</td></tr>
    <tr><td>6</td><td>F</td><td>F</td><td><strong>F♯</strong></td></tr>
    <tr><td>7</td><td>G</td><td><strong>G♯</strong></td><td><strong>G♯</strong></td></tr>
    <tr><td>8</td><td>A</td><td>A</td><td>A</td></tr>
  </tbody>
</table>
</div>

<p>The ascending melodic minor raises the 6th and 7th degrees. The descending melodic minor is identical to the natural minor.</p>

<h2 id="h-pattern">Interval pattern</h2>

<p>The distances between degrees (W = whole step, H = half step) are different going up and going down. Each column names the same pair of neighboring degrees in both rows; in the descending row the notes are simply played in the opposite order:</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead>
    <tr><th>Direction</th><th>1–2</th><th>2–3</th><th>3–4</th><th>4–5</th><th>5–6</th><th>6–7</th><th>7–8</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Ascending</strong></td><td>W</td><td>H</td><td>W</td><td>W</td><td>W</td><td>W</td><td>H</td></tr>
    <tr><td><strong>Descending</strong></td><td>W</td><td>H</td><td>W</td><td>W</td><td>H</td><td>W</td><td>W</td></tr>
  </tbody>
</table>
</div>

<p>Start from the natural minor scale:</p>

<figure>
  <img src="/assets/img/escalas/la-menor-natural-dentro.svg" width="840" height="122" alt="A natural minor, with no accidentals: A, B, C, D, E, F, G, A. Between one note and the next: whole step, half step, whole step, whole step, half step, whole step, whole step." loading="lazy" decoding="async">
</figure>

<p>Raise the sixth and seventh notes by a half step and you get the ascending melodic minor scale:</p>

<figure>
  <img src="/assets/img/escalas/la-menor-melodica-dentro.svg" width="823" height="122" alt="A melodic minor, with the accidentals written next to each note: ascending: A, B, C, D, E, F♯, G♯, A; descending: G♮, F♮, E, D, C, B, A. In red, the notes that change from the natural minor scale: F♯, G♯, G♮, F♮." loading="lazy" decoding="async">
</figure>

<p>On the staves of this page the raised notes are marked in red to make them easy to spot. In exercises you do not need to mark them.</p>

<p>Move this pattern to any tonic and you get the melodic minor scale of that note.</p>

<p>The scales are shown in two equivalent forms: with the accidentals written inside the scale, and with a key signature. Which one you need depends on the exercise.</p>

<h2 id="table-melodic-minor-scales">All 15 melodic minor scales (ascending form)</h2>
<p>In the <strong>descending form</strong>, the sixth and seventh degrees return to the values of the natural minor scale.</p>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead>
    <tr><th>Scale</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6↑</th><th>7↑</th><th>Key signature + raised notes</th></tr>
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

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
    <div class="tm-faq-item">
      <div class="tm-faq-q">What is a melodic minor scale?</div>
      <div class="tm-faq-a">The melodic minor scale is a variant of the natural minor scale in which the sixth and seventh degrees are raised by a half step when going up. Going down, the original natural minor degrees come back. This two-way form smooths out the augmented second of the harmonic minor scale.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How is the melodic minor scale different from the harmonic minor?</div>
      <div class="tm-faq-a">The harmonic minor raises only the seventh degree, which creates an augmented second between the sixth and seventh degrees. The melodic minor also raises the sixth degree when going up, which removes that leap and makes the melody flow. Going down, the melodic minor returns to the natural minor degrees, while the harmonic minor keeps the raised seventh in both directions.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Why does the melodic minor scale change when it goes down?</div>
      <div class="tm-faq-a">Going down, the pull of the leading tone toward the tonic is no longer needed, because the melody is moving away from the tonic. So the natural degrees come back, and they sound smoother in a descending line.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What are the notes of the A melodic minor scale?</div>
      <div class="tm-faq-a">Ascending, A melodic minor has the notes A, B, C, D, E, F♯, G♯, A. Descending, it returns to the natural minor: A, G, F, E, D, C, B, A.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Is the melodic minor scale the same in jazz and in classical music?</div>
      <div class="tm-faq-a">No. In classical theory the ascending and descending forms are different. In jazz, the ascending form is used in both directions (the jazz melodic minor). That jazz form is the same as a major scale with a lowered 3rd degree (♭3).</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you play the melodic minor scale on guitar?</div>
      <div class="tm-faq-a">With two reference positions: the most common one puts the root on the 6th string and covers two octaves; the other puts it on the 5th string. In A melodic minor, the first starts at the 5th fret of the 6th string. Going up, the 6th and 7th degrees are one fret higher than in natural minor; going down, you play the natural minor position.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What chords does the melodic minor scale have?</div>
      <div class="tm-faq-a">The notes of the ascending form give i (minor), ii (minor), III+ (augmented), IV (major), V (major), vi° (diminished) and vii° (diminished). In classical harmony it is used mainly for melody, and chords in minor keys are almost always taken from harmonic minor.</div>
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
    <li><a href="/ejercicios/escalas/escalas-menores-melodica/">Identify melodic minor scales</a></li>
    <li><a href="/ejercicios/escalas/construir-escala-menor-melodica/">Build the melodic minor scale</a></li>
    <li><a href="/ejercicios/escalas/construir-escala-menor-melodica-con-armadura/">Build the melodic minor scale with a key signature</a></li>
    <li><a href="/ejercicios/escalas/">All scale exercises</a></li>
  </ul>
</aside>
`,
});
