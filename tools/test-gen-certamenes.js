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

  // Paso 3: quitar 2026 → la página sigue y se avisa
  const ed2026 = datos.certamenes[0].ediciones.pop();
  guardar();
  r = correr();
  assert.strictEqual(r.status, 0, r.stderr + r.stdout);
  assert.ok(fs.existsSync(pag('prueba', '2026')), 'la página 2026 no se borra');
  assert.ok((r.stdout + r.stderr).includes('sin datos: /blog/certamenes/prueba/2026/'));

  // Paso 4: 2026 con acta → aparece resultados, enlazada y en el sitemap
  ed2026.acta = 'https://example.org/acta-2026.pdf';
  datos.certamenes[0].ediciones.push(ed2026);
  guardar();
  r = correr();
  assert.strictEqual(r.status, 0, r.stderr + r.stdout);
  assert.ok(fs.existsSync(pag('prueba', '2026', 'resultados')));
  assert.ok(fs.readFileSync(pag('prueba', '2026'), 'utf8').includes('/blog/certamenes/prueba/2026/resultados/'));
  assert.ok(fs.readFileSync(pag('prueba'), 'utf8').includes('/blog/certamenes/prueba/2026/'));
  assert.ok(r.stdout.includes('sitemap: /blog/certamenes/prueba/2026/resultados/'));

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
