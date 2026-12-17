'use strict';
/**
 * Prueba de tools/gen-certamenes.js en modo prueba (--datos distinto del real).
 * Trabaja con una COPIA del ejemplo en el directorio temporal y verifica los pasos 1-4 del encargo.
 * Antes de empezar guarda una instantánea de blog/certamenes/** y sitemap.xml; al terminar borra solo blog/certamenes/prueba/**
 * y restaura desde la instantánea cualquier fichero previo que el modo prueba haya reescrito (la portada). Nunca toca páginas reales ni el sitemap.
 */
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const GEN = path.join(__dirname, 'gen-certamenes.js');
const EJEMPLO = path.join(__dirname, 'fixtures', 'certamenes-ejemplo.json');
const DIR_CE = path.join(ROOT, 'blog', 'certamenes');
const existiaDir = fs.existsSync(DIR_CE);
const SM = path.join(ROOT, 'sitemap.xml');
const smOriginal = fs.readFileSync(SM);
const original = {};
(function rec(d) {
  if (!fs.existsSync(d)) return;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) rec(p); else original[p] = fs.readFileSync(p);
  }
})(DIR_CE);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gen-ce-'));
const datosFile = path.join(tmp, 'datos.json');
const datos = JSON.parse(fs.readFileSync(EJEMPLO, 'utf8'));
const guardar = () => fs.writeFileSync(datosFile, JSON.stringify(datos, null, 2));
const correr = () => spawnSync('node', [GEN, '--datos=' + datosFile], { cwd: ROOT, encoding: 'utf8' });
const pag = (...p) => path.join(DIR_CE, ...p, 'index.html');
const git = () => spawnSync('git', ['status', '--porcelain', 'blog/certamenes', 'sitemap.xml'], { cwd: ROOT, encoding: 'utf8' }).stdout;
function instantanea() {
  const h = {};
  (function rec(d) {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) rec(p); else h[p] = fs.readFileSync(p, 'utf8');
    }
  })(DIR_CE);
  h.sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  return h;
}

try {
  assert.ok(!fs.existsSync(path.join(DIR_CE, 'prueba')), 'blog/certamenes/prueba ya existe: bórralo antes');

  // Paso 1: siete páginas, sin 2026/resultados
  guardar();
  let r = correr();
  assert.strictEqual(r.status, 0, r.stderr + r.stdout);
  const siete = [[], ['prueba'], ['prueba', '2025'], ['prueba', '2025', 'bandas-participantes'], ['prueba', '2025', 'resultados'], ['prueba', '2026'], ['prueba', '2026', 'bandas-participantes']];
  for (const p of siete) assert.ok(fs.existsSync(pag(...p)), 'falta ' + p.join('/'));
  assert.ok(!fs.existsSync(pag('prueba', '2026', 'resultados')), '2026/resultados no debe existir');
  const ed = fs.readFileSync(pag('prueba', '2025'), 'utf8');
  assert.ok(ed.includes('<!-- CE:START') && ed.includes('"@type":"MusicEvent"'), 'la edición lleva su bloque CE y el JSON-LD');
  assert.ok(ed.indexOf('"@type":"MusicEvent"') < ed.indexOf('<!-- CE:END -->'), 'JSON-LD dentro del bloque CE');
  assert.ok(ed.includes('<script src="/assets/js/certamenes.js" defer></script>'));
  assert.ok(/Blog/.test(ed) && /Certámenes/.test(ed));
  assert.ok(r.stdout.includes('sitemap: /blog/certamenes/prueba/2025/resultados/'));
  assert.ok(fs.readFileSync(SM).equals(smOriginal), 'modo prueba no toca el sitemap');

  // Paso 2: idempotente
  const g1 = git(), s1 = instantanea();
  r = correr();
  assert.strictEqual(r.status, 0, r.stderr + r.stdout);
  assert.strictEqual(git(), g1);
  assert.deepStrictEqual(instantanea(), s1, 'una segunda ejecución no cambia nada');

  // Paso 2b: cambiar nombre/corto → las cabeceras de las páginas existentes se reescriben; segunda ejecución sin cambios
  {
    const viejo = datos.certamenes[0].nombre, viejoCorto = datos.certamenes[0].corto;
    datos.certamenes[0].nombre = 'Certamen Renombrado «Villa Nueva»';
    datos.certamenes[0].corto = 'Renombrado';
    guardar();
    r = correr();
    assert.strictEqual(r.status, 0, r.stderr + r.stdout);
    for (const p of siete.slice(1)) {
      const t = fs.readFileSync(pag(...p), 'utf8');
      assert.ok(!t.includes(viejo) && !t.includes('>' + viejoCorto + '<') && !t.includes('"' + viejoCorto + '"'), 'sin nombre viejo en ' + p.join('/'));
      assert.ok(/<title>[^<]*Certamen Renombrado «Villa Nueva»/.test(t), 'title nuevo en ' + p.join('/'));
      assert.ok(/<h1>[^<]*Certamen Renombrado «Villa Nueva»/.test(t), 'h1 nuevo');
      assert.ok(t.includes('meta property="og:title" content="') && /og:title" content="[^"]*Certamen Renombrado/.test(t), 'og:title nuevo');
      assert.ok(/twitter:description" content="[^"]*Certamen Renombrado/.test(t), 'twitter nuevo');
    }
    const t25 = fs.readFileSync(pag('prueba', '2025'), 'utf8');
    assert.ok(t25.includes('>Renombrado</a>') && t25.includes('"name":"Renombrado"'), 'migas HTML y JSON-LD con el nombre corto nuevo');
    assert.ok(/"headline":"Certamen Renombrado/.test(t25) && /"@type":"Article"[^]*"description":"Certamen Renombrado/.test(t25), 'Article actualizado');
    assert.ok(t25.includes('Certamen Renombrado «Villa Nueva»: todas las ediciones</a>'), 'relacionadas actualizadas');
    assert.ok(t25.includes('/agenda-conciertos-bandas-orquestas/'), 'relacionadas con la agenda');
    assert.ok(t25.includes('"@type":"MusicEvent"') && t25.includes('<!-- CE:END -->'), 'bloque CE intacto');
    const s2 = instantanea();
    r = correr();
    assert.strictEqual(r.status, 0, r.stderr + r.stdout);
    assert.deepStrictEqual(instantanea(), s2, 'segunda ejecución tras el cambio: sin cambios');
    datos.certamenes[0].nombre = viejo; datos.certamenes[0].corto = viejoCorto;
    guardar();
    r = correr();
    assert.strictEqual(r.status, 0, r.stderr + r.stdout);
    assert.deepStrictEqual(instantanea(), s1, 'al volver al nombre original, páginas idénticas a las primeras');
  }

  // Paso 2c: fuentes no oficiales en las descripciones; título sin «puntuaciones» si no hay puntos
  {
    const ed0 = datos.certamenes[0].ediciones[0];
    const guarda = JSON.stringify(ed0);
    let t = fs.readFileSync(pag('prueba', '2025', 'resultados'), 'utf8');
    assert.ok(/<meta name="description" content="[^"]*según las fuentes oficiales/.test(t), 'resultados oficiales: «según las fuentes oficiales»');
    assert.ok(/<title>[^<]*premios y puntuaciones/.test(t), 'con puntos: premios y puntuaciones');
    ed0.fuentesResultados = [['Radiobanda (fuente no oficial)', 'https://example.org/r']];
    ed0.fuentes.push(['Prensa (fuente no oficial)', 'https://example.org/p']);
    guardar();
    r = correr();
    assert.strictEqual(r.status, 0, r.stderr + r.stdout);
    t = fs.readFileSync(pag('prueba', '2025', 'resultados'), 'utf8');
    assert.ok(/<meta name="description" content="[^"]*con sus fuentes enlazadas \(alguna no oficial\)/.test(t) && !/content="[^"]*según el acta oficial/.test(t), 'resultados no oficiales');
    assert.ok(/og:description" content="[^"]*alguna no oficial/.test(t) && /"description":"[^"]*alguna no oficial/.test(t), 'og y Article también');
    const tp = fs.readFileSync(pag('prueba', '2025', 'bandas-participantes'), 'utf8');
    assert.ok(/<meta name="description" content="[^"]*alguna no oficial/.test(tp) && !tp.includes('según las fuentes oficiales'), 'participantes no oficiales');
    for (const q of [pag(), pag('prueba'), pag('prueba', '2025')]) assert.ok(!fs.readFileSync(q, 'utf8').includes('acta oficial'), 'sin «acta oficial» en ' + q);
    datos.certamenes[0].ediciones[0] = JSON.parse(guarda);
    guardar();
    r = correr();
    assert.strictEqual(r.status, 0, r.stderr + r.stdout);
    assert.deepStrictEqual(instantanea(), s1, 'vuelta a lo oficial: páginas idénticas');
  }

  // Paso 3: quitar 2026 → la página sigue y se avisa
  const ed2026 = datos.certamenes[0].ediciones.pop();
  guardar();
  r = correr();
  assert.strictEqual(r.status, 0, r.stderr + r.stdout);
  assert.ok(fs.existsSync(pag('prueba', '2026')), 'la página 2026 no se borra');
  assert.ok((r.stdout + r.stderr).includes('sin datos: /blog/certamenes/prueba/2026/'));

  // Paso 4: 2026 con acta → aparece resultados, enlazada y en el sitemap
  ed2026.acta = 'https://example.org/acta-2026.pdf';
  ed2026.fuentes.push(['Acta 2026 (ficticia)', ed2026.acta]);
  datos.certamenes[0].ediciones.push(ed2026);
  guardar();
  r = correr();
  assert.strictEqual(r.status, 0, r.stderr + r.stdout);
  assert.ok(fs.existsSync(pag('prueba', '2026', 'resultados')));
  assert.ok(fs.readFileSync(pag('prueba', '2026'), 'utf8').includes('/blog/certamenes/prueba/2026/resultados/'));
  assert.ok(fs.readFileSync(pag('prueba'), 'utf8').includes('/blog/certamenes/prueba/2026/'));
  assert.ok(r.stdout.includes('sitemap: /blog/certamenes/prueba/2026/resultados/'));
  assert.ok(/<title>Resultados del [^<]*2026: premios<\/title>/.test(fs.readFileSync(pag('prueba', '2026', 'resultados'), 'utf8')), 'sin puntos: «premios» a secas');

  // Validación: errores → exit 1 y nada escrito
  const roto = JSON.parse(JSON.stringify(datos));
  roto.certamenes[0].ediciones[0].fuentes = [];
  fs.writeFileSync(datosFile, JSON.stringify(roto));
  const antes = instantanea();
  r = correr();
  assert.strictEqual(r.status, 1);
  assert.deepStrictEqual(instantanea(), antes);
  // actualizarSitemap sobre una copia del sitemap
  {
    const { actualizarSitemap } = require('./gen-certamenes.js');
    const sm = path.join(tmp, 'sitemap.xml');
    fs.copyFileSync(path.join(ROOT, 'sitemap.xml'), sm);
    const W = 'https://www.teoriamusical.com.es';
    const urls = ['/blog/certamenes/', '/blog/certamenes/prueba/', '/blog/certamenes/prueba/2025/'];
    actualizarSitemap(urls, '2026-12-17', sm);
    let t = fs.readFileSync(sm, 'utf8');
    for (const u of urls) assert.strictEqual(t.split('<loc>' + W + u + '</loc>').length - 1, 1, 'una sola entrada ' + u);
    assert.ok(t.indexOf('/blog/</loc>') < t.indexOf('/blog/certamenes/</loc>'), 'después de /blog/');
    actualizarSitemap(urls, '2026-12-17', sm);
    assert.strictEqual(fs.readFileSync(sm, 'utf8'), t, 'segunda llamada sin cambios');
    actualizarSitemap(urls, '2027-01-02', sm);
    t = fs.readFileSync(sm, 'utf8');
    assert.ok(t.includes('<loc>' + W + '/blog/certamenes/prueba/</loc><lastmod>2027-01-02</lastmod>'), 'lastmod actualizado');
    assert.strictEqual(t.split('/blog/certamenes/prueba/</loc>').length - 1, 1, 'sin duplicados');
    assert.ok(!t.includes('/blog/certamenes/prueba/</loc><lastmod>2026-12-17'), 'sin lastmod viejo');
  }
  
  console.log('OK: gen-certamenes (pasos 1-4 y validación)');
} finally {
  // Paso 5: solo se borra lo que ha creado la prueba y se restaura lo que reescribió
  fs.rmSync(path.join(DIR_CE, 'prueba'), { recursive: true, force: true });
  if (!existiaDir) fs.rmSync(DIR_CE, { recursive: true, force: true });
  else {
    if (!(pag() in original)) fs.rmSync(pag(), { force: true });
    for (const [f, buf] of Object.entries(original)) {
      if (!fs.existsSync(f) || !fs.readFileSync(f).equals(buf)) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, buf); }
    }
  }
  if (!fs.readFileSync(SM).equals(smOriginal)) fs.writeFileSync(SM, smOriginal);
  fs.rmSync(tmp, { recursive: true, force: true });
}
