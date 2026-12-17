'use strict';
/**
 * Prueba de tools/certamenes-lib.js (datos y validación de los certámenes de bandas).
 *   node tools/test-certamenes-lib.js
 */
const assert = require('node:assert');
const path = require('node:path');
const fs = require('node:fs');
const lib = require('./certamenes-lib.js');

const clon = (o) => JSON.parse(JSON.stringify(o));
const ejemplo = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'certamenes-ejemplo.json'), 'utf8'));
const c = ejemplo.certamenes[0];
const e2025 = c.ediciones.find((e) => e.anyo === 2025);
const e2026 = c.ediciones.find((e) => e.anyo === 2026);

// El ejemplo es válido
assert.deepStrictEqual(lib.validar(ejemplo), []);

// El fichero real de datos también
const real = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'certamenes.json'), 'utf8'));
assert.deepStrictEqual(lib.validar(real), []);

// Edición sin fuentes
let d = clon(ejemplo);
d.certamenes[0].ediciones[0].fuentes = [];
assert.deepStrictEqual(lib.validar(d), ['prueba 2025: faltan fuentes']);

// Vídeo sin canal
d = clon(ejemplo);
delete d.certamenes[0].ediciones[0].secciones[0].bandas[0].video.canal;
assert.ok(lib.validar(d).some((m) => m.startsWith('prueba 2025: ') && m.includes('video sin canal')));

// Premio en edición sin acta
d = clon(ejemplo);
d.certamenes[0].ediciones[1].secciones[0].bandas[0].premio = 'Primer premio';
assert.ok(lib.validar(d).some((m) => m.startsWith('prueba 2026: ') && m.includes('premio sin acta')));

// Año repetido
d = clon(ejemplo);
d.certamenes[0].ediciones[1].anyo = 2025;
assert.ok(lib.validar(d).some((m) => m.includes('año repetido')));

// Premio desconocido
d = clon(ejemplo);
d.certamenes[0].ediciones[0].secciones[0].bandas[0].premio = 'Premio inventado';
assert.ok(lib.validar(d).some((m) => m.includes('premio desconocido')));

// Orden de resultados: 97 antes que 95; sin puntos, por «orden»
const prim = e2025.secciones[0].bandas;
const ord = lib.ordenResultados(prim);
assert.deepStrictEqual(ord.map((b) => b.puntos), [97, 95, 90]);
const sinPuntos = lib.ordenResultados(e2025.secciones[1].bandas);
assert.deepStrictEqual(sinPuntos.map((b) => b.nombre), ['Banda Sin Puntos B', 'Banda Sin Puntos A']);
assert.ok(prim[0].puntos === 95, 'ordenResultados no debe mutar la entrada');
// Premio fuera de rango va al final
const raro = lib.ordenResultados([{ nombre: 'X', premio: 'Raro', orden: 1 }, { nombre: 'Y', premio: 'Sin premio', orden: 2 }]);
assert.deepStrictEqual(raro.map((b) => b.nombre), ['Y', 'X']);

// Estados y URLs
assert.strictEqual(lib.tieneResultados(e2026), false);
assert.strictEqual(lib.tieneResultados(e2025), true);
assert.strictEqual(lib.tieneParticipantes(e2026), true);
assert.strictEqual(lib.tieneParticipantes({ secciones: [] }), false);
assert.strictEqual(lib.urlResultados(c, e2025), '/blog/certamenes/prueba/2025/resultados/');
assert.strictEqual(lib.urlParticipantes(c, e2025), '/blog/certamenes/prueba/2025/bandas-participantes/');
assert.strictEqual(lib.urlEdicion(c, e2025), '/blog/certamenes/prueba/2025/');
assert.strictEqual(lib.urlCertamen(c), '/blog/certamenes/prueba/');
assert.strictEqual(lib.RANGO_PREMIO.length, 6);

/* ───────────── HTML de los bloques (tarea 2) ───────────── */
const cuenta = (txt, sub) => txt.split(sub).length - 1;
const ini = '<!-- CE:START (generado por tools/gen-certamenes.js; no editar a mano) -->';
const ctx = {
  mapaAlias: { [lib.norm("Unió Musical d'Altea")]: { nombre: "Unió Musical d'Altea", agrupaciones: ["Unió Musical d'Altea"] } },
  slugsConFicha: new Set(['unio-musical-d-altea'])
};

// norm / slugify: mismo comportamiento que gen-conciertos.js
assert.strictEqual(lib.norm("Unió Musical d'Altea (Alicante)"), 'unio musical d altea');
assert.strictEqual(lib.slugify("Unió Musical d'Altea"), 'unio-musical-d-altea');

// enlaceBanda
assert.ok(lib.enlaceBanda("Unió Musical d'Altea", ctx.mapaAlias, ctx.slugsConFicha)
  .includes('href="/agenda-conciertos-bandas-orquestas/agrupaciones/unio-musical-d-altea/"'));
assert.strictEqual(lib.enlaceBanda('Banda <X>', {}, new Set()), 'Banda &lt;X&gt;');
assert.ok(!lib.enlaceBanda("Unió Musical d'Altea", ctx.mapaAlias, new Set()).includes('<a '));

// escapar y JSON-LD seguro
assert.strictEqual(lib.escapar(`<a href="x">&'`), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;');
const ls = lib.jsonLdScript({ a: '</script>' });
assert.ok(ls.startsWith('<script type="application/ld+json">') && ls.endsWith('</script>'));
assert.ok(!ls.slice(35, -9).includes('<'), 'el contenido no puede cerrar la etiqueta');
assert.deepStrictEqual(JSON.parse(ls.slice(35, -9)), { a: '</script>' });

// Participantes
const hp = lib.htmlParticipantes(c, e2025, ctx);
assert.ok(hp.startsWith(ini) && hp.trimEnd().endsWith('<!-- CE:END -->'));
assert.ok(hp.indexOf('Unió Musical d&#39;Altea') < hp.indexOf('Banda Ficticia de Prueba'));
assert.ok(hp.indexOf('Banda Ficticia de Prueba') < hp.indexOf('Sociedad Musical Inventada'));
assert.ok(hp.indexOf('Banda Sin Puntos B') < hp.indexOf('Banda Sin Puntos A'), 'orden de actuación');
assert.strictEqual(cuenta(hp, 'Obra obligada de prueba'), 1, 'obligada una sola vez');
assert.ok(!hp.includes("d'Altea\""), 'sin comilla simple sin escapar');
assert.ok(hp.includes('class="ce-tabla"'));
assert.ok(hp.includes('<a href="https://example.org/acta-2025.pdf" rel="noopener">Acta 2025 (ficticia)</a>'), 'fuente de la edición enlazada');
assert.ok(hp.includes('data-yt="dQw4w9WgXcQ"'));
assert.ok(hp.includes('no publicado en la fuente'));

// Resultados
const hr = lib.htmlResultados(c, e2025, ctx);
assert.ok(hr.startsWith(ini) && hr.trimEnd().endsWith('<!-- CE:END -->'));
assert.ok(hr.indexOf('97') < hr.indexOf('>95<'), '97 antes que 95');
assert.strictEqual(cuenta(hr, '<th>Puntos</th>'), 1, 'Puntos solo en la sección con puntos');
assert.ok(hr.includes('href="https://example.org/acta-2025.pdf"'));
assert.ok(hr.includes('Premio al mejor director'));
assert.ok(hr.includes('data-yt="dQw4w9WgXcQ"'));

// Edición
const he25 = lib.htmlEdicion(c, e2025, ctx);
assert.ok(he25.includes('/blog/certamenes/prueba/2025/resultados/'));
assert.ok(he25.includes('/blog/certamenes/prueba/2025/bandas-participantes/'));
assert.ok(he25.includes('/blog/certamenes/prueba/2026/'), 'enlace a la siguiente');
assert.ok(!he25.includes('Resultados pendientes'));
assert.ok(he25.includes('Jurado Uno'));
const he26 = lib.htmlEdicion(c, e2026, ctx);
assert.ok(he26.includes('Resultados pendientes'));
assert.ok(!he26.includes('/resultados/'));
assert.ok(he26.includes('/blog/certamenes/prueba/2025/'), 'enlace a la anterior');
assert.ok(he26.includes('/blog/certamenes/prueba/2026/bandas-participantes/'));
const sinPart = clon(e2026); sinPart.secciones = [];
assert.ok(!lib.htmlEdicion(c, sinPart, ctx).includes('/bandas-participantes/'));

// Certamen
const hc = lib.htmlCertamen(c, ctx);
assert.ok(hc.startsWith(ini) && hc.trimEnd().endsWith('<!-- CE:END -->'));
assert.ok(hc.includes('id="obras"'));
assert.ok(hc.includes('Banda Ficticia de Prueba'), 'ganador 2025 primera');
assert.ok(hc.includes('https://example.org/certamen'));
assert.ok(hc.includes('https://www.youtube.com/@certamen-prueba'));
assert.strictEqual(cuenta(hc, '<th scope="row"><em>Obra obligada de prueba</em>'), 1, 'cada obra una vez');
assert.strictEqual(cuenta(hc, 'Obra libre dos'), 1);
assert.ok(hc.includes('/blog/certamenes/prueba/2025/'));
assert.ok(!hc.includes('/blog/certamenes/prueba/2026/resultados/'));
const sinYt = clon(c); delete sinYt.youtube;
assert.ok(!lib.htmlCertamen(sinYt, ctx).includes('youtube.com/@'));

// Portada
const hpo = lib.htmlPortada(ejemplo, ctx);
assert.ok(hpo.startsWith(ini) && hpo.trimEnd().endsWith('<!-- CE:END -->'));
assert.ok(hpo.includes('/blog/certamenes/prueba/'));
assert.ok(hpo.includes('/agenda-conciertos-bandas-orquestas/'));
assert.ok(hpo.includes('Banda Ficticia de Prueba'));
assert.ok(!hpo.includes('/blog/certamenes/obras/'));

// Vídeo: fachada sin iframe
assert.ok(!hp.includes('<iframe') && !hr.includes('<iframe'));
assert.ok(!hc.includes('ce-video'));
const v = lib.htmlVideo({ youtube: 'dQw4w9WgXcQ', canal: 'Canal de prueba' });
assert.ok(v.includes('<button class="ce-video" data-yt="dQw4w9WgXcQ"'));
assert.ok(v.includes('https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg') && v.includes('width="480" height="360" loading="lazy"'));
assert.ok(v.includes('canal: Canal de prueba'));
assert.strictEqual(lib.htmlVideo(undefined), '');
const sinVideo = clon(e2025); sinVideo.secciones.forEach((s) => s.bandas.forEach((b) => delete b.video));
assert.ok(!lib.htmlParticipantes(c, sinVideo, ctx).includes('ce-video'));

// JSON-LD
const ld = lib.jsonLdEdicion(c, e2025);
const ld2 = JSON.parse(JSON.stringify(ld));
assert.strictEqual(ld2['@type'], 'MusicEvent');
assert.strictEqual(ld2.performer.length, 5);
assert.ok(ld2.performer.every((p) => p['@type'] === 'MusicGroup'));
assert.strictEqual(ld2.startDate, '2025-07-12');
assert.ok(ld2.location && ld2.organizer && ld2.name);


// Correcciones de la revisión
// fechas con «mayo» y listas largas
assert.ok(lib.htmlEdicion(c, { ...e2025, fechas: ['2025-05-01', '2025-05-02', '2025-05-03'] }, ctx).includes('1 de mayo de 2025, 2 de mayo de 2025 y 3 de mayo de 2025'));
assert.ok(he25.includes('12 de julio de 2025 y 13 de julio de 2025'));
// sin premio en los datos no se imprime «Sin premio»
const sp = clon(e2025); delete sp.secciones[0].bandas[2].premio;
const hsp = lib.htmlResultados(c, sp, ctx);
assert.ok(!hsp.includes('Sin premio') && hsp.includes('no publicado en la fuente'));
const sp2 = clon(e2025); sp2.secciones[0].bandas[2].premio = 'Sin premio';
assert.ok(lib.htmlResultados(c, sp2, ctx).includes('Sin premio'));
// la obligada de sección aparece en #obras con todas las bandas de la sección, una sola vez
const filaObl = hc.slice(hc.indexOf('<th scope="row"><em>Obra obligada de prueba</em>'));
const celdaObl = filaObl.slice(0, filaObl.indexOf('</tr>'));
for (const n of ["Unió Musical d&#39;Altea", 'Banda Ficticia de Prueba', 'Sociedad Musical Inventada']) assert.ok(celdaObl.includes(n), n);
assert.ok(celdaObl.includes('obra obligada'));
// si la banda ya la lista, no se duplica
const dup = clon(c); dup.ediciones[0].secciones[0].bandas[0].obras.unshift({ titulo: 'Obra obligada de prueba', compositor: 'Compositor Ficticio', tipo: 'obligada' });
assert.strictEqual(cuenta(lib.htmlCertamen(dup, ctx).split('id="obras"')[1], 'Altea'), cuenta(hc.split('id="obras"')[1], 'Altea'));
// vídeo sin canal no se pinta
assert.strictEqual(lib.htmlVideo({ youtube: 'abc' }), '');
// JSON-LD sin undefined ni marcadores
const ldv = lib.jsonLdEdicion(c, { anyo: 2030, secciones: [] });
assert.ok(!('location' in ldv) && !('startDate' in ldv) && !('endDate' in ldv));
assert.ok(!JSON.stringify(ldv).includes('no publicado'));
assert.strictEqual(ld2.endDate, '2025-07-13');
// validar: URLs y puntos
let dv = clon(ejemplo); dv.certamenes[0].ediciones[0].acta = 'javascript:alert(1)';
assert.ok(lib.validar(dv).some((m) => m.includes('acta no es una URL')));
dv = clon(ejemplo); dv.certamenes[0].ediciones[0].bases = 'ftp://x';
assert.ok(lib.validar(dv).some((m) => m.includes('bases no es una URL')));
dv = clon(ejemplo); dv.certamenes[0].ediciones[0].fuentes = [['x', 'javascript:alert(1)']];
assert.ok(lib.validar(dv).some((m) => m.includes('faltan fuentes')));
dv = clon(ejemplo); dv.certamenes[0].ediciones[0].secciones[0].bandas[0].puntos = '95';
assert.ok(lib.validar(dv).some((m) => m.includes('puntos no es un número')));

// JSON-LD: URLs absolutas siempre con www
{
  const txt = JSON.stringify(lib.jsonLdEdicion(clon(ejemplo).certamenes[0], clon(ejemplo).certamenes[0].ediciones[0]));
  assert.ok(!txt.includes('https://teoriamusical.com.es'), 'URL sin www en el JSON-LD');
  assert.ok(txt.includes('https://www.teoriamusical.com.es/blog/certamenes/'));
}
// Sin H2 que repita el título del H1; el director va bajo la banda y no hay columna Director.
for (const [n, h] of [['participantes', hp], ['resultados', hr], ['edición', he25], ['certamen', lib.htmlCertamen(c, ctx)], ['portada', lib.htmlPortada(ejemplo, ctx)]]) {
  assert.ok(!/<h2>(Resultados del|Bandas participantes en el|Certamen de Prueba)/.test(h), n + ': H2 repite el título');
  assert.ok(!h.includes('<h3'), n + ': jerarquía: los apartados son H2');
}
for (const [n, h] of [['participantes', hp], ['resultados', hr]]) {
  assert.ok(!h.includes('<th>Director</th>'), n + ': sin columna Director');
  assert.ok(h.includes('<small class="ce-dir">Dir.: '), n + ': director bajo la banda');
  assert.ok(h.includes('<small class="ce-dir">Dir.: no publicado en la fuente</small>'), n + ': director ausente dicho');
  assert.ok(!h.includes('<th>Vídeo</th>'), n + ': vídeo bajo la banda, sin columna');
}

// Integración con la agenda: participacionesDe y htmlEnCertamenes
{
  const pa = lib.participacionesDe('unio-musical-d-altea', ejemplo, {});
  assert.strictEqual(pa.length, 2, 'Altea juega 2 ediciones');
  assert.deepStrictEqual(pa.map((x) => x.anyo), [2026, 2025], 'de más reciente a más antigua');
  assert.strictEqual(pa[0].premio, null, '2026 sin acta: sin premio');
  assert.strictEqual(pa[1].premio, 'Primer premio');
  assert.strictEqual(pa[0].url, lib.urlParticipantes(c, e2026));
  assert.strictEqual(pa[1].url, lib.urlResultados(c, e2025));
  assert.strictEqual(pa[1].certamen, 'Prueba');
  assert.strictEqual(pa[1].seccion, 'Sección primera');
  // alias: otro nombre de la misma entidad
  const alias = { [lib.norm("Banda Altea Alias")]: { nombre: "Unió Musical d'Altea", slug: 'unio-musical-d-altea', agrupaciones: [] } };
  const d2 = clon(ejemplo); d2.certamenes[0].ediciones[0].secciones[0].bandas[1].nombre = 'Banda Altea Alias';
  assert.strictEqual(lib.participacionesDe('unio-musical-d-altea', d2, alias).length, 3);
  assert.strictEqual(lib.participacionesDe('no-existe', ejemplo, {}).length, 0);
  assert.strictEqual(lib.htmlEnCertamenes([]), '');
  const h = lib.htmlEnCertamenes(pa);
  assert.ok(h.includes('<h2 id="certamenes">En certámenes</h2>'));
  assert.ok(h.includes('href="' + lib.urlResultados(c, e2025) + '"'));
  assert.ok(h.includes('href="' + lib.urlParticipantes(c, e2026) + '"'));
  assert.ok(h.includes('Primer premio'));
  assert.ok(h.indexOf('2026') < h.indexOf('2025'));
}
console.log('OK');
