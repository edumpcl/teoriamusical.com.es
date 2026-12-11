/* Construye páginas desde sus fuentes (tools/paginas-src/*.js): node tools/paginas-src/build.js <fuente> [--forzar]
   Cada fuente exporta una lista de páginas { dir, js: [scripts extra], title, desc, h1, breadcrumb, body, faq, related, wide, datePublished }.
   Usa tools/nueva-pagina.js y añade los scripts antes de main.js. Después: insert_ads, gen_og_pages, sitemap, validate_jsonld, EN, buscador, version_assets. */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const R = path.resolve(__dirname, '../..');
const fuente = process.argv[2]; if (!fuente) { console.log('Uso: node tools/paginas-src/build.js <fuente.js> [--forzar]'); process.exit(1); }
const pags = require(path.resolve(__dirname, fuente));
const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'pag-'));
for (const p of pags) {
  const f = path.join(tmp, p.dir.replace(/\//g, '_') + '.json');
  const cfg = Object.assign({}, p); delete cfg.js; fs.writeFileSync(f, JSON.stringify(cfg));
  const html = path.join(R, p.dir, 'index.html');
  if (fs.existsSync(html) && !process.argv.includes('--forzar')) { console.log('ya existe', p.dir); continue; }
  if (fs.existsSync(html)) fs.unlinkSync(html);
  console.log(execFileSync('node', [path.join(R, 'tools/nueva-pagina.js'), f], { cwd: R }).toString().trim());
  let s = fs.readFileSync(html, 'utf8');
  const js = (p.js || []);
  s = s.replace(/(<script src="\/assets\/js\/main\.js)/, js.map((j) => `<script src="/assets/js/${j}.js?v=0" defer></script>\n`).join('') + '$1');
  fs.writeFileSync(html, s);
}
