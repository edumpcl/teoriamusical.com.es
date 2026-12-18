'use strict';
/*
 * Páginas de los certámenes de bandas, desde data/certamenes.json.
 *
 *  - Portada:        /blog/certamenes/
 *  - Certamen:       /blog/certamenes/<slug>/
 *  - Edición:        /blog/certamenes/<slug>/<año>/
 *  - Participantes:  /blog/certamenes/<slug>/<año>/bandas-participantes/   (si hay bandas)
 *  - Resultados:     /blog/certamenes/<slug>/<año>/resultados/             (solo si la edición tiene resultados: acta o fuentes de resultados)
 *
 * Crea las páginas que faltan con el scaffold de nueva-pagina.js, reescribe lo que hay entre
 * <!-- CE:START --> y <!-- CE:END --> y actualiza dateModified desde «comprobado».
 * No borra nunca páginas: las que existen y ya no tienen datos se avisan con «sin datos: <url>».
 *
 * Uso:  node tools/gen-certamenes.js [--datos=ruta]
 *
 * MODO PRUEBA: si --datos apunta a algo que no es data/certamenes.json, solo se escriben las páginas
 * bajo blog/certamenes/ y se imprime «sitemap: <url>» por cada URL; no se toca sitemap.xml ni se lanzan
 * gen_og_pages.py, version_assets.cjs, insert_ads.py ni build-search-index.js.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const lib = require('./certamenes-lib.js');

const ROOT = path.join(__dirname, '..');
const DATOS_REAL = path.join(ROOT, 'data', 'certamenes.json');
const BASE = '/blog/certamenes/';
const SITE = 'https://www.teoriamusical.com.es';
const AGRUPACIONES = path.join(ROOT, 'agenda-conciertos-bandas-orquestas', 'agrupaciones');
const CE_RE = /<!-- CE:START[\s\S]*?<!-- CE:END -->/;
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function contexto() {
  const f = path.join(ROOT, 'data', 'entidades.json');
  const ents = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).entidades : [];
  const mapaAlias = {};
  for (const e of ents) for (const a of e.agrupaciones) mapaAlias[lib.norm(a)] = e;
  const slugsConFicha = new Set(fs.existsSync(AGRUPACIONES)
    ? fs.readdirSync(AGRUPACIONES, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name) : []);
  return { mapaAlias, slugsConFicha };
}

// Lista de páginas que corresponden a los datos: url, cabecera y bloque CE.
function paginas(datos, ctx) {
  const out = [];
  const blog = { name: 'Blog', url: '/blog/' };
  const cert = { name: 'Certámenes', url: BASE };
  if ((datos.certamenes || []).length) {
    out.push({
      url: BASE,
      title: 'Certámenes de bandas de música: participantes, resultados y obras',
      desc: 'Certámenes de bandas de música: bandas participantes por orden de actuación, resultados con premios cuando están publicados y obras tocadas, con la fuente de cada dato; las no oficiales se indican.',
      h1: 'Certámenes de bandas de música: participantes, resultados y obras',
      breadcrumb: [blog],
      related: [{ text: 'Agenda de conciertos de bandas y orquestas en España', url: '/agenda-conciertos-bandas-orquestas/' }],
      bloque: lib.htmlPortada(datos, ctx),
    });
  }
  for (const c of datos.certamenes || []) {
    const bcC = [blog, cert];
    const bcCert = [blog, cert, { name: c.corto || c.nombre, url: lib.urlCertamen(c) }];
    out.push({
      url: lib.urlCertamen(c),
      title: `${c.nombre}: ediciones, ganadores y obras`,
      desc: `${c.nombre}: ediciones, bandas participantes, resultados cuando están publicados y obras tocadas, con la fuente de cada dato.`,
      h1: `${c.nombre}: ediciones, ganadores y obras`,
      breadcrumb: bcC,
      related: [{ text: 'Certámenes de bandas de música', url: BASE }, AGENDA],
      bloque: lib.htmlCertamen(c, ctx),
    });
    for (const e of c.ediciones || []) {
      const bcEd = [...bcCert, { name: String(e.anyo), url: lib.urlEdicion(c, e) }];
      const rel = [{ text: `${c.nombre}: todas las ediciones`, url: lib.urlCertamen(c) }, { text: 'Certámenes de bandas de música', url: BASE }, AGENDA];
      let bloqueEd = lib.htmlEdicion(c, e, ctx);
      // El JSON-LD va dentro del bloque CE para que la regeneración lo mantenga al día.
      bloqueEd = bloqueEd.replace(/<!-- CE:END -->\s*$/, lib.jsonLdScript(lib.jsonLdEdicion(c, e)) + '\n<!-- CE:END -->\n');
      out.push({
        url: lib.urlEdicion(c, e),
        title: `${c.nombre} ${e.anyo}`,
        desc: `${c.nombre} ${e.anyo}: fechas, sede, jurado, bandas participantes y resultados cuando están publicados, con las fuentes de cada dato.`,
        h1: `${c.nombre} ${e.anyo}`,
        breadcrumb: bcCert,
        related: rel,
        bloque: bloqueEd,
      });
      if (lib.tieneParticipantes(e)) {
        out.push({
          url: lib.urlParticipantes(c, e),
          title: `Bandas participantes en el ${c.nombre} ${e.anyo}`,
          desc: `Bandas participantes en el ${c.nombre} ${e.anyo} por secciones y en orden de actuación, con localidad y obras, ${lib.participantesNoOficiales(e) ? 'con sus fuentes enlazadas (alguna no oficial)' : 'según las fuentes oficiales'}.`,
          h1: `Bandas participantes en el ${c.nombre} ${e.anyo}`,
          breadcrumb: bcEd,
          related: rel,
          bloque: lib.htmlParticipantes(c, e, ctx),
        });
      }
      if (lib.tieneResultados(e)) {
        const tit = lib.hayPuntos(e) ? 'premios y puntuaciones' : 'premios';
        out.push({
          url: lib.urlResultados(c, e),
          title: `Resultados del ${c.nombre} ${e.anyo}: ${tit}`,
          desc: `Resultados del ${c.nombre} ${e.anyo}: ${tit} de cada banda por sección, ${lib.resultadosNoOficiales(e) ? 'con sus fuentes enlazadas (alguna no oficial)' : 'según las fuentes oficiales'}.`,
          h1: `Resultados del ${c.nombre} ${e.anyo}: ${tit}`,
          breadcrumb: bcEd,
          related: rel,
          bloque: lib.htmlResultados(c, e, ctx),
        });
      }
    }
  }
  return out;
}

const AGENDA = { text: 'Agenda de conciertos de bandas y orquestas', url: '/agenda-conciertos-bandas-orquestas/' };
const fileDe = (url) => path.join(ROOT, url.replace(/^\//, ''), 'index.html');

function scaffold(p, comprobado) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ce-'));
  try {
    const bodyFile = path.join(tmp, 'body.html');
    fs.writeFileSync(bodyFile, p.bloque);
    const cfg = {
      dir: p.url.replace(/^\/|\/$/g, ''),
      title: esc(p.title), desc: esc(p.desc), h1: esc(p.h1),
      breadcrumb: p.breadcrumb.map((b) => ({ name: esc(b.name), url: b.url })),
      related: p.related.map((r) => ({ text: esc(r.text), url: r.url })),
      bodyFile, wide: true, datePublished: comprobado, dateModified: comprobado,
    };
    const cfgFile = path.join(tmp, 'config.json');
    fs.writeFileSync(cfgFile, JSON.stringify(cfg));
    const r = spawnSync('node', [path.join(__dirname, 'nueva-pagina.js'), cfgFile], { encoding: 'utf8' });
    if (r.status !== 0) { console.error('nueva-pagina falló:', r.stderr || r.stdout); process.exit(1); }
    // nueva-pagina ya marca «Blog» como sección activa del menú. Solo se añade el script propio.
    const file = fileDe(p.url);
    let page = fs.readFileSync(file, 'utf8');
    const tag = '<script src="/assets/js/main.js';
    page = page.replace(tag, '<script src="/assets/js/certamenes.js" defer></script>\n' + tag);
    fs.writeFileSync(file, page);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

// Reescribe la cabecera (title, descripciones, H1, migas, JSON-LD de Article y BreadcrumbList y «Páginas
// relacionadas») de una página que ya existe, desde la misma configuración que usa scaffold.
// Todas las sustituciones están acotadas a su etiqueta; lo que no se encuentra se deja como está.
function escribirCabecera(file, p) {
  let page = fs.readFileSync(file, 'utf8');
  const canonical = SITE + p.url;
  const items = [{ name: 'Inicio', url: '/' }, ...p.breadcrumb.map((b) => ({ name: esc(b.name), url: b.url })), { name: esc(p.h1) }];
  const SEP = '<span class="tm-crumb-sep">›</span>';
  const migas = items.map((it, i) => (i === items.length - 1 ? `<span aria-current="page">${it.name}</span>` : `<a href="${it.url}">${it.name}</a>`)).join(SEP);
  const t = esc(p.title), d = esc(p.desc), h1 = esc(p.h1);
  const unico = (re, fn) => { page = page.replace(re, fn); };
  unico(/<title>[^<]*<\/title>/, () => `<title>${t}</title>`);
  unico(/(<meta name="description" content=")[^"]*(")/, (_, a, b) => a + d + b);
  unico(/(<meta property="og:title" content=")[^"]*(")/, (_, a, b) => a + t + b);
  unico(/(<meta property="og:description" content=")[^"]*(")/, (_, a, b) => a + d + b);
  unico(/(<meta name="twitter:title" content=")[^"]*(")/, (_, a, b) => a + t + b);
  unico(/(<meta name="twitter:description" content=")[^"]*(")/, (_, a, b) => a + d + b);
  unico(/(<header class="tm-page-header"><div class="tm-container"><h1>)[^<]*(<\/h1>)/, (_, a, b) => a + h1 + b);
  unico(/(<nav class="tm-breadcrumb"[^>]*>\s*<div class="tm-container">\s*)[\s\S]*?(\s*<\/div>\s*<\/nav>)/, (_, a, b) => a + migas + b);
  // JSON-LD: Article (headline, description) y BreadcrumbList
  unico(/(<script type="application\/ld\+json">\s*)(\{"@context":"https:\/\/schema\.org","@type":"Article"[\s\S]*?\})(\s*<\/script>)/, (_, a, js, b) => {
    const o = JSON.parse(js);
    o.headline = p.h1; o.description = p.desc;
    return a + JSON.stringify(o) + b;
  });
  unico(/(<script type="application\/ld\+json">\s*)(\{"@context":"https:\/\/schema\.org","@type":"BreadcrumbList"[\s\S]*?\]\})(\s*<\/script>)/, (_, a, js, b) => {
    const o = JSON.parse(js);
    o.itemListElement = [{ name: 'Inicio', url: SITE + '/' }, ...p.breadcrumb.map((x) => ({ name: x.name, url: SITE + x.url })), { name: p.h1, url: canonical }]
      .map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url }));
    return a + JSON.stringify(o) + b;
  });
  // Páginas relacionadas
  const lis = p.related.map((r) => `    <li><a href="${r.url}">${esc(r.text)}</a></li>`).join('\n');
  const aside = `<aside class="tm-related">\n  <h2>Páginas relacionadas</h2>\n  <ul>\n${lis}\n  </ul>\n</aside>`;
  if (/<aside class="tm-related">[\s\S]*?<\/aside>/.test(page)) page = page.replace(/<aside class="tm-related">[\s\S]*?<\/aside>/, () => aside);
  else page = page.replace(/(<\/article>\s*)/, (m) => m + aside + '\n');
  fs.writeFileSync(file, page);
}

function escribirBloque(file, bloque, comprobado) {
  let page = fs.readFileSync(file, 'utf8');
  if (!CE_RE.test(page)) { console.error('Faltan los marcadores CE:START/CE:END en', file); process.exit(1); }
  page = page.replace(CE_RE, () => bloque.trim());
  page = page.replace(/("@type":"Article"[\s\S]*?"dateModified":")[\d-]+(")/, `$1${comprobado}$2`);
  fs.writeFileSync(file, page);
}

// Todas las páginas index.html que hay bajo blog/certamenes/ (URLs).
function urlsEnDisco() {
  const base = path.join(ROOT, 'blog', 'certamenes');
  const res = [];
  (function rec(d) {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.isDirectory()) rec(path.join(d, e.name));
      else if (e.name === 'index.html') res.push('/' + path.relative(ROOT, d).split(path.sep).join('/') + '/');
    }
  })(base);
  return res;
}

function actualizarSitemap(urls, comprobado, SM = path.join(ROOT, 'sitemap.xml')) {
  let sm = fs.readFileSync(SM, 'utf8');
  const loc = (u) => SITE + u;
  for (const u of urls) {
    const entrada = `  <url><loc>${loc(u)}</loc><lastmod>${comprobado}</lastmod></url>\n`;
    const re = new RegExp(`  <url><loc>${loc(u).replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}</loc><lastmod>[\\d-]+</lastmod></url>\\r?\\n`, 'g');
    let primera = true;
    sm = sm.replace(re, () => (primera ? (primera = false, entrada) : ''));
    if (primera) {
      const ancla = /(  <url><loc>https:\/\/www\.teoriamusical\.com\.es\/blog\/<\/loc>[^\n]*\n)/;
      // Las nuevas URL van tras la de /blog/ y en el orden en que se generan.
      if (ancla.test(sm)) {
        const ultimaCe = new RegExp(`(  <url><loc>${SITE.replace(/[.]/g, '\\.')}/blog/certamenes/[^\\n]*\\n)(?![\\s\\S]*  <url><loc>${SITE.replace(/[.]/g, '\\.')}/blog/certamenes/)`);
        sm = ultimaCe.test(sm) ? sm.replace(ultimaCe, `$1${entrada}`) : sm.replace(ancla, `$1${entrada}`);
      } else sm = sm.replace('</urlset>', `${entrada}</urlset>`);
    }
  }
  fs.writeFileSync(SM, sm);
}

function main(argv) {
  const arg = argv.find((a) => a.startsWith('--datos='));
  const datosFile = arg ? path.resolve(arg.slice('--datos='.length)) : DATOS_REAL;
  const prueba = datosFile !== DATOS_REAL;
  const datos = JSON.parse(fs.readFileSync(datosFile, 'utf8'));

  const errores = lib.validar(datos);
  if (errores.length) {
    console.error('Datos no válidos:\n' + errores.map((e) => '  - ' + e).join('\n'));
    process.exit(1);
  }

  const ctx = contexto();
  const pags = paginas(datos, ctx);
  let creadas = 0;
  for (const p of pags) {
    if (!fs.existsSync(fileDe(p.url))) { scaffold(p, datos.comprobado); creadas++; }
    escribirCabecera(fileDe(p.url), p);
    escribirBloque(fileDe(p.url), p.bloque, datos.comprobado);
  }

  const conDatos = new Set(pags.map((p) => p.url));
  for (const u of urlsEnDisco()) if (!conDatos.has(u)) console.warn('sin datos: ' + u);

  if (prueba) {
    for (const p of pags) console.log('sitemap: ' + p.url);
  } else {
    actualizarSitemap(pags.map((p) => p.url), datos.comprobado);
    if (creadas) {
      const ver = (cmd, script) => {
        const r = spawnSync(cmd, [path.join(__dirname, script)], { encoding: 'utf8' });
        if (r.error || r.status !== 0) console.error(script + ' falló:', r.error ? r.error.message : (r.stderr || r.stdout));
      };
      ver('python', 'gen_og_pages.py');
      ver('node', 'version_assets.cjs');
    }
    for (const p of pags) {
      const r = spawnSync('python', [path.join(__dirname, 'insert_ads.py'), '--apply', fileDe(p.url)], { encoding: 'utf8' });
      if (r.error || r.status !== 0) console.error('insert_ads falló en', p.url, r.error ? r.error.message : (r.stderr || r.stdout));
    }
    const r = spawnSync('node', [path.join(__dirname, 'build-search-index.js')], { encoding: 'utf8' });
    if (r.error || r.status !== 0) console.error('build-search-index falló:', r.error ? r.error.message : (r.stderr || r.stdout));
    console.log('Recuerda: ejecuta node tools/gen-conciertos.js para actualizar las fichas de las bandas');
  }
  console.log(`OK${prueba ? ' (modo prueba)' : ''}: ${pags.length} páginas; nuevas: ${creadas}`);
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { paginas, contexto, main, actualizarSitemap };
