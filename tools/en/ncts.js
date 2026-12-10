// Shared pieces of the English non-chord-tone pages (tools/en/pages/dict-non-chord-tones*.js).
// Figures come from tools/gen-notas-extranas.js (English labels in /assets/img/en/notas-extranas/).
const { figura } = require('../notas-extranas/poner-figuras.js');
const H = '/diccionario-musical/notas-extranas/';
const F = (id, caption, test) => figura(id, 'en', caption, test);
const howTo = '<p class="tm-nota">Tap any note in the scores to find out whether it is a chord tone or a non-chord tone, and why. Use <strong>Listen</strong> and <strong>Without non-chord tones</strong> to compare how the music sounds with and without them.</p>';
const crumbs = [['Music Dictionary', '/diccionario-musical/'], ['Non-Chord Tones', H]];
function table(current) {
  const rows = [
    ['nota-de-paso', 'Passing tone', 'by step', 'by step, in the same direction', 'unaccented (sometimes accented)'],
    ['floreo', 'Neighbor tone', 'by step', 'returns to the note it left', 'unaccented'],
    ['apoyatura', 'Appoggiatura', 'unprepared, by leap or by step', 'by step', 'accented'],
    ['retardo', 'Suspension', 'prepared: the same note in the previous chord', 'by step (almost always down)', 'accented'],
    ['anticipacion', 'Anticipation', 'usually by step', 'repeated: it already belongs to the next chord', 'unaccented'],
    ['escapada', 'Escape tone', 'by step', 'by leap, in the opposite direction', 'unaccented'],
    ['nota-pedal', 'Pedal point', 'starts as a chord tone', 'ends as a chord tone', 'lasts several chords'],
  ];
  return `<div class="tm-table-wrap">
<table class="tm-table">
  <thead><tr><th>Type</th><th>Approached</th><th>Left</th><th>Metric position</th></tr></thead>
  <tbody>
${rows.map(([s, n, a, b, c]) => `    <tr><td><strong>${s === current ? n : `<a href="${H}${s}/">${n}</a>`}</strong></td><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('\n')}
  </tbody>
</table>
</div>`;
}
module.exports = { H, F, howTo, crumbs, table, scripts: ['tm-piano-audio', 'notas-extranas'] };
