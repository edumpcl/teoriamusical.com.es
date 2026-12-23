'use strict';
/* Círculo de quintas para imprimir (1 hoja): 4 versiones en A4 y el cartel en A3 para el aula × 7 claves, en español y en inglés (70 PDF).
     node tools/generate-circulo-quintas-pdf.js [--lang=es|en] [--png=DIR]   (--png: además, capturas para revisar)
   Las tonalidades, los nombres y las armaduras salen del mismo código que el círculo interactivo (assets/js/circulo-quintas.js).
   Los nombres de archivo los construye también el botón de descarga del círculo: si cambian aquí, cambiar allí (función archivoPdf). */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), sharp = require('sharp');
const ROOT = path.join(__dirname, '..'), arg = (n) => (process.argv.find((a) => a.startsWith('--' + n + '=')) || '').slice(n.length + 3);
const js = (f) => fs.readFileSync(path.join(ROOT, 'assets/js', f), 'utf8');

function hoja(o) {   // se ejecuta en la página
  const C = window.tmCirculo, EN = o.en, T = (a, b) => (EN ? b : a), c = 400, X = 395, M = 176, I = 84, V = o.v === 'cartel' ? 'completo' : o.v;
  const conN = V === 'completo' || V === 'sin-armaduras', conA = V === 'completo' || V === 'sin-nombres';
  const pol = (r, g) => { const a = (g - 90) * Math.PI / 180; return [c + r * Math.cos(a), c + r * Math.sin(a)]; }, f = (x) => x.toFixed(1);
  const gajo = (r1, r2, i) => { const a = i * 30 - 15, b = i * 30 + 15, p = [pol(r2, a), pol(r2, b), pol(r1, b), pol(r1, a)].map((q) => q.map(f).join(' ')); return `M${p[0]}A${r2} ${r2} 0 0 1 ${p[1]}L${p[2]}A${r1} ${r1} 0 0 0 ${p[3]}Z`; };
  const txt = (x, y, t, k) => `<text x="${f(x)}" y="${f(y)}" class="${k}">${t}</text>`, raya = (x, y, w) => `<path class="raya" d="M${f(x - w / 2)} ${f(y)}h${w}"/>`;
  const nM = (p) => C.nota(C.tonica({ pos: p, modo: 'M' }), EN), nm = (p) => { const n = C.nota(C.tonica({ pos: p, modo: 'm' }), EN); return EN ? n + 'm' : n.toLowerCase(); };
  const pent = (p, x, y, w) => { let s = C.dib.pentagrama(p, o.clave, x, y, w); return conA ? s : C.dib.pentagrama(0, o.clave, x, y, w); };
  /* centro de cada pentagrama [radio, grados respecto al eje del sector]: buscado para que quepa lo más grande posible en las 7 claves */
  const SITIO = [[[318, 0]], [[300, 1]], [[291, 1]], [[294, 1]], [[318, 0]], [[247, 0], [346, 4]], [[256, 0], [355, -3]], [[241, 0], [337, -4]], [[300, -1]], [[294, -1]], [[291, -1]], [[318, 0]]];
  let s = '';
  for (let i = 0; i < 12; i++) {
    const l = C.OPC[i], Q = SITIO[i].map((z) => pol(z[0], i * 30 + z[1])), a = Q[0], b = pol((M + I) / 2 + 3, i * 30);
    s += `<path class="gM ${i && i < 5 ? 's' : i > 7 ? 'b' : ''}" d="${gajo(M, X, i)}"/><path class="gm" d="${gajo(I, M, i)}"/>`;
    const g = (h, k) => `<g data-i="${i}" data-r="${k}">${h}</g>`;
    if (l.length === 1) s += g((conN ? txt(a[0], a[1] - 45, nM(l[0]), 'M') : raya(a[0], a[1] - 45, 66)) + pent(l[0], a[0], a[1], 142), 'M') + g(conN ? txt(b[0], b[1] + 7, nm(l[0]), 'm') : raya(b[0], b[1] + 8, 48), 'm');
    else {
      const o2 = l.slice().sort((x, y) => Math.abs(x) - Math.abs(y) || y - x);
      o2.forEach((p, j) => { const q = Q[j]; s += g((conN ? txt(q[0], q[1] - 37.5, nM(p), 'M e') : raya(q[0], q[1] - 37.5, 50)) + pent(p, q[0], q[1], 111), 'M'); });
      s += g(o2.map((p, j) => { const y = b[1] + (j ? 23 : -2); return conN ? txt(b[0], y, nm(p), 'm e') : raya(b[0], y, 40); }).join(''), 'm');
    }
  }
  s += `<circle class="hub" cx="${c}" cy="${c}" r="${I}"/>` + txt(c, c - 6, '← ♭ &#160; ♯ →', 'fl') + txt(c, c + 20, T('de 5.ª en 5.ª', 'by fifths'), 'h2');
  const L = EN ? ['F', 'C', 'G', 'D', 'A', 'E', 'B'] : ['Fa', 'Do', 'Sol', 'Re', 'La', 'Mi', 'Si'], fila = (t, l, sg) => `<tr><th>${t}</th>${l.map((n) => `<td>${conA ? n + sg : ''}</td>`).join('')}</tr>`;
  const que = { completo: '', 'sin-armaduras': T('Escribe la armadura de cada tonalidad mayor (la relativa menor lleva la misma).', 'Write the key signature of each major key (its relative minor shares it).'), 'sin-nombres': T('Escribe el nombre de cada tonalidad mayor (fuera) y el de su relativa menor (dentro).', 'Write the name of each major key (outside) and of its relative minor (inside).'), 'en-blanco': T('Escribe el nombre de cada tonalidad, su relativa menor y la armadura.', 'Write the name of each major key, its relative minor and their key signature.') }[V];
  const orden = conA ? '' : T(' Completa también el orden de los sostenidos y los bemoles.', ' Also fill in the order of sharps and flats.');
  document.documentElement.className = o.v === 'cartel' ? 'a3' : '';
  document.getElementById('hoja').textContent = `@page{size:${o.v === 'cartel' ? 'A3' : 'A4'};margin:0}`;
  document.body.innerHTML = `<header><h1>${T('Círculo de quintas', 'Circle of fifths')}</h1><p>${o.nombreClave}</p></header><p class="ley">${T('Fuera, las tonalidades mayores; dentro, sus relativas menores.', 'Major keys outside, their relative minors inside.')}</p>` + (que ? `<p class="alumno"><span>${T('Nombre', 'Name')}</span><span>${T('Fecha', 'Date')}</span></p><p class="que">${que + orden}</p>` : '') +
    `<svg viewBox="4 4 792 792">${s}</svg><table>${fila(T('Orden de los sostenidos', 'Order of sharps'), L, '♯')}${fila(T('Orden de los bemoles', 'Order of flats'), L.slice().reverse(), '♭')}</table><footer>teoriamusical.com.es</footer>`;
}
const CSS = `.a3 body{zoom:1.41421;height:295.5mm}.a3 .gM.s,.img .gM.s{fill:#fbf3df}.a3 .gM.b,.img .gM.b{fill:#eaf1f7}.img body{display:block;padding:0;width:760px;height:760px}.img svg{width:760px;height:760px;margin:0}.img body>:not(svg){display:none}.a3 .gm{fill:#fff}*{box-sizing:border-box}html,body{margin:0}body{width:210mm;height:296mm;padding:12mm 11mm 9mm;font-family:Arial,"Segoe UI Symbol",sans-serif;color:#1a1a1a;display:flex;flex-direction:column;background:#fff}
header{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5px solid #1a1a1a;padding-bottom:2mm}h1{font-size:23pt;margin:0}p{margin:0}header p{font-size:13pt}
.ley{margin-top:3mm;font-size:11.5pt}.alumno{display:flex;gap:8mm;margin-top:5mm;font-size:11pt}.alumno span{flex:3;border-bottom:1px solid #555;padding-bottom:1mm}.alumno span+span{flex:1}.que{margin-top:4mm;font-size:11.5pt;line-height:1.35}
svg{width:188mm;height:188mm;margin:auto 0;display:block}.gM{fill:#fff;stroke:#1a1a1a;stroke-width:1.6}.gm{fill:#f1ece0;stroke:#1a1a1a;stroke-width:1.6}.hub{fill:#fff;stroke:#1a1a1a;stroke-width:1.6}
text{text-anchor:middle;fill:#1a1a1a}.M{font-size:29px;font-weight:700}.M.e{font-size:22px}.m{font-size:23px}.m.e{font-size:20px}.h{font-size:18px}.h2{font-size:17px}.fl{font-size:22px;font-weight:700}.raya{stroke:#555;stroke-width:1.3}
.tm-cq-pent{fill:#1a1a1a;color:#1a1a1a}.tm-cq-lin{stroke:#1a1a1a;stroke-width:15;fill:none}
table{border-collapse:collapse;width:100%;font-size:12pt}th{text-align:left;font-weight:700;width:56mm}td{border:1px solid #8a8370;text-align:center;height:9mm;width:18.8mm}footer{text-align:right;font-size:9pt;color:#444;margin-top:3mm}`;
const VERS = { completo: ['completo', 'complete'], 'sin-armaduras': ['sin-armaduras', 'no-key-signatures'], 'sin-nombres': ['sin-nombres', 'no-names'], 'en-blanco': ['en-blanco', 'blank'], cartel: ['cartel-a3', 'poster-a3'] };
const CLAV = { sol: ['sol', 'treble', 'Clave de Sol', 'Treble clef'], fa4: ['fa-en-4a', 'bass', 'Clave de Fa en 4.ª', 'Bass clef'], do3: ['do-en-3a', 'alto', 'Clave de Do en 3.ª', 'Alto clef'], do4: ['do-en-4a', 'tenor', 'Clave de Do en 4.ª', 'Tenor clef'], do1: ['do-en-1a', 'soprano', 'Clave de Do en 1.ª', 'Soprano clef'], do2: ['do-en-2a', 'mezzo-soprano', 'Clave de Do en 2.ª', 'Mezzo-soprano clef'], fa3: ['fa-en-3a', 'baritone', 'Clave de Fa en 3.ª', 'Baritone clef'] };
(async () => {
  const b = await chromium.launch(); let n = 0, bytes = 0, mal = 0;
  await Promise.all((arg('lang') ? [arg('lang')] : ['es', 'en']).map(async (lang) => {
    const en = lang === 'en' ? 1 : 0, dir = path.join(ROOT, 'assets/img', en ? 'en' : '', 'tonalidades/circulo'); fs.mkdirSync(dir, { recursive: true });
    const p = await b.newPage({ viewport: { width: 794, height: 1122 }, deviceScaleFactor: 1.5 });
    await p.setContent(`<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title>${en ? 'Circle of fifths' : 'Círculo de quintas'}</title><style>${CSS}</style><style id="hoja"></style></head><body></body></html>`);
    await p.addScriptTag({ content: js('circulo-quintas-datos.js') }); await p.addScriptTag({ content: js('circulo-quintas.js') });
    for (const v of Object.keys(VERS)) for (const k of Object.keys(CLAV)) {
      await p.evaluate(hoja, { v, clave: k, en: !!en, nombreClave: CLAV[k][2 + en] });
      const r = await p.evaluate(() => {   // nada se pisa y todo queda dentro de su sector
        const S = document.querySelector('svg'), R = S.getBoundingClientRect(), u = 792 / R.width, x = [], caja = (e) => { const q = e.getBoundingClientRect(), h = e.tagName === 'text' ? q.height * .2 : 0; return { l: (q.left - R.left) * u + 4, r: (q.right - R.left) * u + 4, t: (q.top + h - R.top) * u + 4, b: (q.bottom - h - R.top) * u + 4 }; };
        document.querySelectorAll('g[data-i]').forEach((g) => {
          const i = +g.dataset.i, [r1, r2] = g.dataset.r === 'M' ? [176, 395] : [84, 176], P = [...g.querySelectorAll('text,.tm-cq-pent path,.raya')].map((e) => [e.tagName === 'text' ? 'texto' : e.classList.contains('tm-cq-lin') ? 'linea' : e.classList.contains('raya') ? 'raya' : 'signo', caja(e)]);
          P.forEach(([k, q]) => [[q.l, q.t], [q.r, q.t], [q.l, q.b], [q.r, q.b]].forEach(([a, b]) => { const X = a - 400, Y = b - 400, d = Math.hypot(X, Y); let an = (Math.atan2(X, -Y) * 180 / Math.PI - i * 30 + 900) % 360 - 180; if (d > r2 - 1 || d < r1 + 1 || Math.abs(an) > 14.8) x.push(i + g.dataset.r + ' ' + k + ' sale'); }));
          P.filter((q) => q[0] === 'texto' || q[0] === 'raya').forEach(([, a]) => P.forEach(([k, b]) => { if (a !== b && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 0 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > -1) x.push(i + g.dataset.r + ' nombre con ' + k); }));
        });
        return { x: [...new Set(x)], alto: document.body.scrollHeight - document.body.clientHeight };
      });
      if (r.x.length || r.alto > 0) { mal++; console.log('✗', lang, v, k, r.x.join(' | '), r.alto); }
      const nom = (en ? `circle-of-fifths-${VERS[v][1]}-${CLAV[k][1]}-clef` : `circulo-de-quintas-${VERS[v][0]}-clave-de-${CLAV[k][0]}`), buf = await p.pdf({ path: path.join(dir, nom + '.pdf'), preferCSSPageSize: true, printBackground: true });
      n++; bytes += buf.length; const pag = (buf.toString('latin1').match(/\/Type \/Page\b(?!s)/g) || []).length; const caja = (buf.toString('latin1').match(/\/MediaBox \[0 0 ([\d.]+) ([\d.]+)/) || []).slice(1).map((x) => Math.round(x / 72 * 25.4)).join('x');
      if (caja !== (v === 'cartel' ? '297x420' : '210x297')) { mal++; console.log('✗', nom, caja, 'mm'); }
      if (pag !== 1) { mal++; console.log('✗', nom, pag, 'páginas'); }
      if (arg('png')) await p.screenshot({ fullPage: true, path: path.join(arg('png'), nom + '.png') });
    }
    /* la imagen de la página (y de Google Imágenes): el círculo completo del cartel en clave de Sol */
    await p.evaluate(hoja, { v: 'cartel', clave: 'sol', en: !!en, nombreClave: '' }); await p.evaluate(() => { document.documentElement.className = 'a3 img'; document.body.style.zoom = 1; });
    const q = await b.newPage({ viewport: { width: 760, height: 760 }, deviceScaleFactor: 2 }); await q.setContent(await p.content()); const png = await q.locator('svg').screenshot(), img = path.join(dir, '../circulo-de-quintas');
    await sharp(png).png({ palette: true, colours: 64 }).toFile(img + '.png'); await sharp(img + '.png').webp({ lossless: true, effort: 6 }).toFile(img + '.webp');
    fs.copyFileSync(path.join(dir, en ? 'circle-of-fifths-poster-a3-treble-clef.pdf' : 'circulo-de-quintas-cartel-a3-clave-de-sol.pdf'), img + '.pdf');   // la dirección del PDF antiguo sigue valiendo
  }));
  await b.close(); console.log(n + ' PDF, ' + Math.round(bytes / 1024) + ' KB en total, ' + mal + ' avisos'); process.exit(mal ? 1 : 0);
})();
