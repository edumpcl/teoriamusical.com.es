// Shared pieces of the English chromatic-harmony pages (/en/music-dictionary/advanced-harmony/… and /en/exercises/chromatic-harmony/).
// Scores: tools/gen-armonia-cromatica.js (English titles in /assets/img/en/armonia-cromatica/); the Roman numerals below them are
// HTML in American style (lowercase = minor, ° diminished), placed by tools/armonia-cromatica/figura-html.js.
const { figura, cif } = require('../armonia-cromatica/figura-html.js');
const D = '/diccionario-musical/armonia-avanzada/';
const F = (id, ton, caption) => figura(id, ton, 'en', caption);
const C = (id, ton, i) => cif(id, ton, 'en', i);
const EXPL = (tipo, ini) => `<div class="tm-ac" data-tipo="${tipo}"${ini ? ` data-ini="${ini}"` : ''}></div>`;
const NOTE = '<p class="tm-nota">In the scores, notes that <strong>do not belong to the key</strong> are shown in red, and the chromatic chord has its Roman numeral highlighted. Press ▶ to hear the progression.</p>';
const crumbs = [['Music Dictionary', '/diccionario-musical/'], ['Chromatic Harmony', D]];
const scripts = ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'armonia-cromatica-datos', 'armonia-cromatica'];
module.exports = { D, F, C, EXPL, NOTE, crumbs, scripts };
