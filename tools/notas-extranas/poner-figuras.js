'use strict';
/* Figuras de notas extrañas en las páginas.
   En el HTML se escribe   <figure class="tm-ne" data-ne-id="ID" [data-reto="np"]><figcaption>…</figcaption></figure>
   y esto le pone (o le actualiza) el <img> con su ancho, alto y texto alternativo sacados de manifiesto.json.
     node tools/notas-extranas/poner-figuras.js            # todas las páginas ES que tengan figuras tm-ne
   Los módulos ingleses (tools/en/pages/*) usan figura(id, 'en', pie, reto) al construir. */
const fs = require('fs');
const path = require('path');
const RAIZ = path.join(__dirname, '..', '..');
const manifiesto = () => JSON.parse(fs.readFileSync(path.join(__dirname, 'manifiesto.json'), 'utf8'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function img(id, lang, man) {
  const m = (man || manifiesto())[id];
  if (!m || !m[lang]) throw new Error(`no hay figura «${id}» (${lang}) en manifiesto.json: lanza gen-notas-extranas.js`);
  const src = lang === 'es' ? `/assets/img/notas-extranas/${id}.svg` : `/assets/img/en/notas-extranas/${id}.svg`;
  return `<img src="${src}" width="${m[lang].w}" height="${m[lang].h}" alt="${esc(m[lang].alt)}" loading="lazy" decoding="async">`;
}
// El modo «ponte a prueba» (data-reto) está apagado en las páginas por decisión de Eduardo (9-12-2026): se guarda para el ejercicio.
// Para volver a encenderlo, cambiar RETO_EN_PAGINAS a true.
const RETO_EN_PAGINAS = false;
function figura(id, lang, pie, reto) {
  return `<figure class="tm-ne" data-ne-id="${id}"${reto && RETO_EN_PAGINAS ? ` data-reto="${reto}"` : ''}>${img(id, lang)}<figcaption>${pie}</figcaption></figure>`;
}
function ponerEn(html, lang, man) {
  return html.replace(/(<figure class="tm-ne" data-ne-id="([\w-]+)"[^>]*>)(?:<img [^>]*>)?/g, (m0, abre, id) => abre + img(id, lang, man));
}

if (require.main === module) {
  const man = manifiesto();
  const paginas = [];
  const recorre = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) { if (!['en', 'node_modules', 'tools', '.git', 'assets'].includes(f.name)) recorre(p); } else if (f.name === 'index.html') paginas.push(p); } };
  recorre(RAIZ);
  let n = 0;
  for (const p of paginas) {
    const h = fs.readFileSync(p, 'utf8');
    if (!h.includes('class="tm-ne"')) continue;
    const h2 = ponerEn(h, 'es', man);
    if (h2 !== h) { fs.writeFileSync(p, h2); n++; console.log('  ✓', path.relative(RAIZ, p)); }
  }
  console.log(`${n} página(s) actualizadas`);
}
module.exports = { figura, img, ponerEn };
