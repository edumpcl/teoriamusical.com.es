'use strict';
/* HTML de una partitura fija de armonía cromática, para las páginas ES y EN:
     figura('V7-V', 'C', 'es', 'Pie de figura')
   El SVG lo dibuja tools/gen-armonia-cromatica.js (que deja ancho, alto y la posición de cada acorde en figuras.json); el cifrado
   va debajo en HTML, colocado en esas posiciones (CSS en assets/css/style.css, «Armonía cromática»), y armonia-cromatica.js
   le pone el botón ▶. */
const AC = require('../../assets/js/armonia-cromatica-datos.js');
const MAN = require('./figuras.json');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function alt(real, lang) {
  const en = lang === 'en';
  const partes = real.acordes.map((a) => `${AC.cifVoz(a.cif, lang)} (${a.notas.map((n) => AC.nombreNota(n.key, lang)).join(', ')})`);
  return (en ? 'Four-part progression in ' : 'Progresión a cuatro voces en ') + real.ton.nombre[lang] + (en ? ' (notes from bass to soprano): ' : ' (notas del bajo a la soprano): ') + partes.join('; ') + '.';
}

function figura(id, ton, lang, pie) {
  const nombre = `${id}-${ton.replace('#', 's')}`, m = MAN[nombre];
  if (!m) throw new Error(`falta la figura ${nombre}: añádela a figuras-lista.js y lanza node tools/gen-armonia-cromatica.js`);
  const real = AC.realizar(AC.plantilla(id), ton, lang);
  const src = lang === 'en' ? `/assets/img/en/armonia-cromatica/${nombre}.svg` : `/assets/img/armonia-cromatica/${nombre}.svg`;
  const cifs = real.acordes.map((a, i) => `<span class="tm-ac-cif${a.crom ? ' tm-ac-foco' : ''}" style="left:${(m.xs[i] * 100).toFixed(2)}%" aria-hidden="true">${AC.cifHtml(a.cif)}</span>`).join('');
  return `<figure class="tm-ac-fig" data-ac="${id}" data-ton="${ton}"><div class="tm-ac-score"><img src="${src}" width="${m.w}" height="${m.h}" alt="${esc(alt(real, lang))}" loading="lazy" decoding="async"><div class="tm-ac-cifs" aria-hidden="true">${cifs}</div></div><figcaption>${pie}</figcaption></figure>`;
}
/* cifrado suelto (para tablas y texto): figura en el mismo estilo */
function cif(id, ton, lang, idx) {
  const real = AC.realizar(AC.plantilla(id), ton, lang);
  const a = idx == null ? real.acordes.find((x) => x.crom) : real.acordes[idx];
  return `<span class="tm-ac-cif tm-ac-suelto">${AC.cifHtml(a.cif)}</span>`;
}
module.exports = { figura, cif };
