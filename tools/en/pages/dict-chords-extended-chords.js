const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { F, C, EXPL } = require('../chromatic');
const A = '/diccionario-musical/acordes/';
const XS = (lista, ini) => `<div class="tm-xs" data-familia="extendido" data-lista="${lista}" data-tipo="${ini}"></div>`;
module.exports = dictionaryPage({
  path: '/en/music-dictionary/chords/extended-chords/',
  esPath: '/diccionario-musical/acordes/acordes-extendidos/',
  title: 'Extended Chords: Eleventh and Thirteenth Chords',
  description: 'What extended chords are: the dominant eleventh and thirteenth in classical harmony, and 11 and 13 chords in lead-sheet symbols. With scores and audio.',
  h1: 'Extended Chords: Eleventh and Thirteenth',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Chords', A]],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-11', dateModified: '2026-12-11',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'armonia-cromatica-datos', 'armonia-cromatica', 'explorador-septimas-engine'],
  body: `<p><strong>Extended chords</strong> keep stacking thirds above the seventh: the <a href="${A}acorde-de-novena-de-dominante/">ninth</a> is joined by the <strong>eleventh</strong> (11th) and then the <strong>thirteenth</strong> (13th). On the fifth degree of C major, the full stack is <strong>G – B – D – F – A – C – E</strong>: seven notes, which is every note of the scale. They are also called ninth, eleventh and thirteenth chords. An extended chord is never played complete: you choose the notes that define it and leave out the rest.</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Chord</th><th>Notes on G (C major)</th><th>New note</th><th>Symbols</th></tr></thead>
  <tbody>
    <tr><td><a href="${A}acorde-de-septima-de-dominante/">Dominant seventh</a></td><td>G – B – D – F</td><td>7th (F)</td><td>V7 · G7</td></tr>
    <tr><td><a href="${A}acorde-de-novena-de-dominante/">Dominant ninth</a></td><td>G – B – D – F – A</td><td>9th (A)</td><td>V9 · G9</td></tr>
    <tr><td>Dominant eleventh</td><td>G – B – D – F – A – C (in practice, without the third)</td><td>11th (C)</td><td>V11 · G11</td></tr>
    <tr><td>Dominant thirteenth</td><td>G – B – D – F – A – C – E</td><td>13th (E)</td><td>V13 · G13</td></tr>
  </tbody>
</table>
</div>
<p>As intervals, the eleventh is a compound fourth and the thirteenth a compound sixth (see <a href="/diccionario-musical/intervalos/intervalos-simples-y-compuestos/">simple and compound intervals</a>).</p>

<h2>The dominant thirteenth</h2>
<p>In classical harmony the thirteenth almost always appears on the dominant. In four parts you write the notes that define it: the <strong>root</strong> in the bass, the <strong>leading tone</strong>, the <strong>seventh</strong> and the <strong>thirteenth</strong>, which goes in the soprano, above the leading tone. The fifth, ninth and eleventh are left out. The thirteenth (E over G, in C major) is the same note as the third of the tonic chord: when the chord resolves it can be <strong>held</strong> as the third of I, as in the example (the final chord then has no fifth and a doubled third), or <strong>fall a third</strong> to the tonic.</p>

${F('V13-M', 'C', 'C major: I – IV – V13 – I. The thirteenth (E, in red) is in the soprano and is held as the third of the C chord; the leading tone rises and the seventh falls.')}

<p class="tm-nota">In the scores, the thirteenth is shown in red and the chord has its Roman numeral highlighted: ${C('V13-M', 'C')}. Press ▶ to hear the progression.</p>

<h2>The dominant eleventh</h2>
<p>The eleventh of the dominant is the tonic (C over G), and, placed above the leading tone, it forms a minor ninth with it (B – C): a harsh clash, which textbooks handle in two ways. Either the <strong>third</strong> (the leading tone) is left out, and the chord becomes G – D – F – A – C, which sounds like a IV triad over a dominant bass note; or the eleventh is explained as an <a href="/diccionario-musical/notas-extranas/apoyatura/">appoggiatura</a> or a <a href="/diccionario-musical/notas-extranas/retardo/">suspension</a> of the third, falling to the leading tone. As a true chord, with all its dissonances resolving at once, it is rare in classical music.</p>

<h2>Explorer: hear the thirteenth in its progression</h2>
${EXPL('extendido', 'V13-M')}

<h2>In lead-sheet symbols: 11 and 13 chords</h2>
<p>In jazz and popular music the notes above the seventh are called <strong>tensions</strong> (9, 11 and 13), and they are used on every kind of chord, not just the dominant. The highest number in the symbol includes the seventh and, in principle, the tensions below it; in practice some notes are left out:</p>
<ul>
  <li>the <strong>fifth</strong> is the first note to go, unless it is altered;</li>
  <li>on a chord with a major third, the <strong>perfect eleventh</strong> clashes with the third: in 13 chords it is left out, and if you want an eleventh you use the <strong>augmented eleventh</strong> (♯11);</li>
  <li>a <strong>C11</strong> chord is usually played without the third, and then it amounts to a C9sus4 (or B♭/C);</li>
  <li>on a minor chord the eleventh does not clash with the third: <strong>Cm11</strong> is a very common chord.</li>
</ul>
<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Symbol</th><th>Notes usually played (on C)</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><strong>C11</strong></td><td>C – G – B♭ – D – F</td><td>dominant eleventh, no third (C9sus4)</td></tr>
    <tr><td><strong>Cm11</strong></td><td>C – E♭ – G – B♭ – D – F</td><td>minor chord with seventh, ninth and eleventh</td></tr>
    <tr><td><strong>Cmaj9♯11</strong></td><td>C – E – G – B – D – F♯</td><td>major seventh with ninth and augmented eleventh</td></tr>
    <tr><td><strong>C13</strong></td><td>C – E – G – B♭ – D – A</td><td>dominant thirteenth, no eleventh</td></tr>
    <tr><td><strong>Cmaj13</strong></td><td>C – E – G – B – D – A</td><td>major seventh with ninth and thirteenth</td></tr>
  </tbody>
</table>
</div>
<p>Choose the type and the root; each note is colored by its function (7th, 9th, 11th, 13th):</p>
${XS('11,m11,maj7#11,13,maj13', '13')}

<h2>Common mistakes</h2>
<ul>
  <li><strong>Trying to write the full chord.</strong> With seven notes it contains the whole scale and stops sounding like a chord: you have to choose.</li>
  <li><strong>Putting a perfect eleventh over a chord with a major third</strong> without resolving it: it clashes with the third at a minor ninth.</li>
  <li><strong>Placing the thirteenth below the seventh or the leading tone</strong>: it sounds like an added sixth (C6), not a thirteenth.</li>
  <li><strong>Mixing up C13 and C6</strong>: 13 includes the seventh; 6 does not.</li>
</ul>

${faq([
  ['What is an extended chord?', 'A chord that stacks thirds above the seventh: with the ninth, the eleventh (11th) or the thirteenth (13th). On G in C major, G – B – D – F – A – C – E; since it contains every note of the scale, it is never played complete.'],
  ['Which notes are written in a thirteenth chord?', 'In four parts, the root in the bass, the leading tone, the seventh and the thirteenth in the soprano. The fifth, ninth and eleventh are left out. As a chord symbol, C13 is played without the eleventh, and often without the fifth too.'],
  ['Why is the eleventh chord usually played without the third?', 'Because the perfect eleventh forms a minor ninth with the major third of the chord, a very harsh clash. In classical harmony the third is left out or the eleventh is treated as an appoggiatura or a suspension; in jazz, C11 is played without the third (C9sus4) or the augmented eleventh (♯11) is used instead.'],
])}`,
});
