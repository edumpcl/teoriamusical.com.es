'use strict';
/**
 * Prueba en el navegador de las páginas de /blog/certamenes/.
 *
 *   node tools/test-certamenes.js [--datos=ruta] [--puerto=8910]
 *
 * Las páginas que se comprueban salen del JSON de datos (portada, certamen, edición, participantes, resultados).
 * Con otro JSON que no sea data/certamenes.json (p. ej. tools/fixtures/certamenes-ejemplo.json) la prueba genera
 * las páginas en modo prueba y, al terminar, borra blog/certamenes/ si no existía antes.
 * Si nadie responde en el puerto, arranca tools/servidor-estatico.js y lo para al final.
 *
 * Comprueba: sin iframe al cargar; al pulsar un vídeo, 1 iframe de youtube-nocookie; CLS < 0,01;
 * sin desbordamiento a 360 px; sin errores de consola propios; enlaces internos con 200; filtro de obras.
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn, execFileSync } = require('child_process');
const { chromium } = require(path.join(__dirname, '..', 'node_modules/playwright'));
const lib = require('./certamenes-lib.js');

const RAIZ = path.join(__dirname, '..');
const args = process.argv.slice(2);
const arg = (n, d) => ((args.find((a) => a.startsWith('--' + n + '=')) || '').split('=')[1]) || d;
const PUERTO = Number(arg('puerto', '8910'));
const DATOS = path.resolve(arg('datos', path.join(RAIZ, 'data', 'certamenes.json')));
const REAL = path.join(RAIZ, 'data', 'certamenes.json');
const BASE = 'http://127.0.0.1:' + PUERTO;
const CARPETA = path.join(RAIZ, 'blog', 'certamenes');

let fallos = 0, comprobaciones = 0;
const ok = (c, m) => { comprobaciones++; if (!c) { fallos++; if (fallos <= 60) console.log('  ✗ ' + m); } };

const responde = () => new Promise((res) => {
  const r = http.get(BASE + '/', (x) => { x.resume(); res(true); });
  r.on('error', () => res(false)); r.setTimeout(1500, () => { r.destroy(); res(false); });
});


function paginasDe(datos) {
  const l = [{ url: '/blog/certamenes/', tipo: 'portada' }];
  for (const c of datos.certamenes || []) {
    l.push({ url: lib.urlCertamen(c), tipo: 'certamen' });
    for (const e of c.ediciones || []) {
      l.push({ url: lib.urlEdicion(c, e), tipo: 'edicion' });
      if (lib.tieneParticipantes(e)) l.push({ url: lib.urlParticipantes(c, e), tipo: 'participantes' });
      if (lib.tieneResultados(e)) l.push({ url: lib.urlResultados(c, e), tipo: 'resultados' });
    }
  }
  return l;
}

async function nuevaPagina(browser, ancho) {
  const ctx = await browser.newContext({ viewport: { width: ancho, height: 900 } });
  await ctx.route('**/*youtube-nocookie.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>v</title>' }));
  // Consentimiento ya dado (solo lo necesario) para que el aviso de cookies no tape los clics.
  await ctx.addCookies([{ name: 'tm_cookie_consent', value: encodeURIComponent(JSON.stringify({ necessary: true, analytics: false, advertising: false })), url: BASE }]);
  await ctx.route(/googlesyndication|googletagmanager|google-analytics|doubleclick|googleadservices/, (r) => r.abort());
  const page = await ctx.newPage();
  const errores = [];
  page.on('console', (m) => { if (m.type() === 'error' && (m.location().url || '').startsWith(BASE)) errores.push(m.text()); });
  page.on('pageerror', (e) => errores.push('pageerror: ' + e.message));
  page.on('response', (r) => { if (r.url().startsWith(BASE) && r.status() >= 400) errores.push(r.status() + ' ' + r.url()); });
  return { ctx, page, errores };
}

async function main() {
  const datos = JSON.parse(fs.readFileSync(DATOS, 'utf8'));
  const modoPrueba = DATOS !== REAL;
  const existia = fs.existsSync(CARPETA);
  let servidor = null, browser = null;
  // Instantánea para restaurar tras el modo prueba (nunca se tocan páginas reales ni el sitemap).
  const original = {};
  const SM = path.join(RAIZ, 'sitemap.xml'), smOriginal = fs.readFileSync(SM);
  (function rec(d) {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const q = path.join(d, e.name);
      if (e.isDirectory()) rec(q); else original[q] = fs.readFileSync(q);
    }
  })(CARPETA);
  try {
  if (modoPrueba) execFileSync('node', [path.join(__dirname, 'gen-certamenes.js'), '--datos=' + DATOS], { cwd: RAIZ, stdio: 'pipe' });

  if (!(await responde())) {
    servidor = spawn('node', [path.join(__dirname, 'servidor-estatico.js'), String(PUERTO)], { stdio: 'ignore' });
    for (let i = 0; i < 30 && !(await responde()); i++) await new Promise((r) => setTimeout(r, 200));
  }
  browser = await chromium.launch();
  {
    const paginas = paginasDe(datos);
    const internos = new Set();

    // 1. Móvil: sin desbordamiento, sin errores, enlaces internos.
    const m = await nuevaPagina(browser, 360);
    for (const p of paginas) {
      m.errores.length = 0;
      await m.page.goto(BASE + p.url, { waitUntil: 'load' });
      const d = await m.page.evaluate(() => ({
        sobra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        tablas: [...document.querySelectorAll('.ce-tabla')].map((t) => t.scrollWidth - t.clientWidth),
        iframes: document.querySelectorAll('main iframe, article iframe, .ce-tabla iframe').length,
        script: !!document.querySelector('script[src*="/assets/js/certamenes.js"]'),
        hrefs: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((h) => h.startsWith('/') && !h.startsWith('//'))
      }));
      if (p.tipo !== 'portada' && p.tipo !== 'certamen') for (const h of ['/blog/certamenes/', '/agenda-conciertos-bandas-orquestas/']) ok(d.hrefs.includes(h), p.url + ': falta el enlace a ' + h);
      ok(d.sobra <= 0, p.url + ': desborda ' + d.sobra + ' px a 360 px');
      if (p.tipo === 'resultados' || p.tipo === 'participantes') ok(d.tablas.length > 0 && d.tablas.every((x) => x <= 0), p.url + ': tabla con scroll horizontal a 360 px ' + d.tablas);
      ok(d.iframes === 0, p.url + ': hay iframe al cargar');
      ok(d.script, p.url + ': falta /assets/js/certamenes.js');
      ok(m.errores.length === 0, p.url + ': errores de consola/red: ' + m.errores.join(' | '));
      d.hrefs.forEach((h) => internos.add(h.split('#')[0]));
    }
    await m.page.goto(BASE + '/blog/', { waitUntil: 'load' });
    ok((await m.page.locator('main a[href="/blog/certamenes/"]').count()) >= 1, '/blog/ no enlaza a /blog/certamenes/');
    await m.ctx.close();

    // 2. Enlaces internos con 200.
    for (const h of internos) {
      if (!h) continue;
      const r = await fetch(BASE + h);
      ok(r.status === 200, 'enlace interno ' + h + ' responde ' + r.status);
    }

    // 3. Vídeo con fachada + CLS en escritorio.
    const d = await nuevaPagina(browser, 1280);
    let conVideo = null;
    for (const p of paginas) {
      if (p.tipo !== 'participantes' && p.tipo !== 'resultados') continue;
      await d.page.goto(BASE + p.url, { waitUntil: 'load' });
      if (await d.page.locator('.ce-video').count()) { conVideo = p; break; }
    }
    if (!conVideo) console.log('  (nota) ninguna página de los datos tiene vídeo: se omiten las comprobaciones de la fachada de vídeo');
    if (conVideo) {
      await d.page.addInitScript(() => {
        window.__cls = 0;
        new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
      });
      const aGoogle = [];
      const mirar = (r) => { if (/ytimg\.com|youtube(-nocookie)?\.com|googlevideo\.com/.test(r.url())) aGoogle.push(r.url()); };
      d.page.on('request', mirar);
      await d.page.goto(BASE + conVideo.url, { waitUntil: 'load' });
      await d.page.waitForTimeout(500);
      ok((await d.page.locator('iframe').count()) === 0, 'iframe antes de pulsar');
      ok(aGoogle.length === 0, 'antes de pulsar no se debe pedir nada a YouTube/Google: ' + aGoogle.slice(0, 2).join(' '));
      d.page.off('request', mirar);
      const t = await d.page.locator('iframe').count() === 0 ? await d.page.locator('.ce-video').first().getAttribute('aria-label') : '';
      ok(/^Reproducir el vídeo de la actuación/.test(t || ''), 'aria-label del botón: ' + t);
      const id = await d.page.locator('.ce-video').first().getAttribute('data-yt');
      const total = await d.page.locator('.ce-video').count();
      await d.page.locator('.ce-video').first().scrollIntoViewIfNeeded();
      await d.page.locator('.ce-video').first().click();
      await d.page.waitForSelector('iframe');
      ok((await d.page.locator('iframe').count()) === 1, 'tras pulsar debe haber 1 iframe');
      const src = await d.page.locator('iframe').first().getAttribute('src');
      ok(src && src.indexOf('https://www.youtube-nocookie.com/embed/' + id) === 0 && /autoplay=1/.test(src), 'src del iframe: ' + src);
      ok(!!(await d.page.locator('iframe').first().getAttribute('title')), 'el iframe necesita title');
      ok((await d.page.locator('.ce-video').count()) === total - 1, 'el vídeo pulsado debe sustituirse por el iframe');
      ok(await d.page.evaluate(() => document.activeElement && document.activeElement.tagName === 'IFRAME'), 'el foco debe pasar al iframe');
      await d.page.waitForTimeout(500);
      const cls = await d.page.evaluate(() => window.__cls);
      ok(cls < 0.01, 'CLS ' + cls.toFixed(4) + ' >= 0,01');
      // ID no válido: no crea iframe.
      await d.page.evaluate(() => { const b = document.createElement('button'); b.className = 'ce-video'; b.id = 'malo'; b.setAttribute('data-yt', '"><x'); document.body.appendChild(b); });
      await d.page.click('#malo');
      ok((await d.page.locator('iframe').count()) === 1, 'un ID no válido no debe crear iframe');
      // Pies de vídeo visibles y sesión con inicio: el iframe lleva start=
      const pies = await d.page.locator('.ce-video-pie').allInnerTexts();
      ok(pies.length >= 1 && pies.every((t) => t.trim().length > 0), 'los pies de vídeo deben ser visibles y no vacíos');
      const conIni = d.page.locator('.ce-video[data-inicio]');
      if (await conIni.count()) {
        const seg = await conIni.first().getAttribute('data-inicio');
        ok(pies.some((t) => /Sesión completa .*empieza en/.test(t)), 'falta el pie de sesión con inicio: ' + pies.join(' | '));
        await conIni.first().scrollIntoViewIfNeeded();
        await conIni.first().click();
        await d.page.waitForFunction(() => document.querySelectorAll('iframe').length === 2);
        const src2 = await d.page.locator('iframe').nth(1).getAttribute('src');
        ok(new RegExp('[?&]start=' + seg + '(&|$)').test(src2), 'src con start=' + seg + ': ' + src2);
      } else console.log('  (nota) ningún vídeo con inicio en la página: se omite la comprobación de start=');
    }

    // 4. Filtro de obras en la página del certamen.
    for (const c of datos.certamenes || []) {
      await d.page.goto(BASE + lib.urlCertamen(c), { waitUntil: 'load' });
      const filas = d.page.locator('#obras ~ .ce-tabla tbody tr');
      const n = await filas.count();
      if (!n) continue;
      const campo = d.page.locator('#ce-filtro-obras');
      ok((await campo.count()) === 1, c.slug + ': falta el campo de filtro de obras');
      if ((await campo.count()) === 1) ok((await campo.getAttribute('placeholder')) === 'Ej.: Gotkovsky', c.slug + ': falta el placeholder del filtro');
      if ((await campo.count()) !== 1) continue;
      ok((await d.page.locator('label', { hasText: 'Filtrar obras o compositores' }).count()) === 1, 'el filtro necesita su label');
      const primera = (await filas.first().locator('th').innerText()).replace(/\s*\(.*$/, '').trim();
      const palabra = primera.split(/\s+/)[0].toUpperCase();
      await campo.fill(palabra);
      const visibles = await filas.evaluateAll((f) => f.filter((x) => x.offsetParent !== null).length);
      ok(visibles >= 1 && visibles <= n, c.slug + ': el filtro «' + palabra + '» deja ' + visibles + ' de ' + n);
      await campo.fill('zzzqqq-no-existe');
      ok((await filas.evaluateAll((f) => f.filter((x) => x.offsetParent !== null).length)) === 0, c.slug + ': el filtro sin coincidencias debe ocultar todo');
      await campo.fill('');
      ok((await filas.evaluateAll((f) => f.filter((x) => x.offsetParent !== null).length)) === n, c.slug + ': al vaciar el filtro vuelven todas las filas');
    }
    await d.ctx.close();
  }
  } finally {
    if (browser) await browser.close();
    if (servidor) servidor.kill();
    if (modoPrueba) {
      if (!existia) fs.rmSync(CARPETA, { recursive: true, force: true });
      else {
        // borra solo lo que creó la prueba y restaura lo que reescribió
        (function rec(d) {
          for (const e of fs.readdirSync(d, { withFileTypes: true })) {
            const q = path.join(d, e.name);
            if (e.isDirectory()) { rec(q); if (!fs.readdirSync(q).length) fs.rmdirSync(q); }
            else if (!(q in original)) fs.rmSync(q, { force: true });
          }
        })(CARPETA);
        for (const [f, buf] of Object.entries(original)) {
          if (!fs.existsSync(f) || !fs.readFileSync(f).equals(buf)) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, buf); }
        }
      }
      if (!fs.readFileSync(SM).equals(smOriginal)) fs.writeFileSync(SM, smOriginal);
    }
  }
  console.log(fallos ? 'FALLOS: ' + fallos + ' de ' + comprobaciones : 'OK (' + comprobaciones + ' comprobaciones)');
  process.exit(fallos ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
