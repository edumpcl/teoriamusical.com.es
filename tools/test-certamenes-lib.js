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
assert.ok(v.includes('<small class="ce-video-pie">Vídeo: canal Canal de prueba</small>'));
assert.ok(!v.includes('data-inicio'));
assert.ok(lib.htmlVideo({ youtube: 'dQw4w9WgXcQ', canal: 'X' }, { nombre: 'Banda <b>' }).includes('alt="Vídeo de la actuación de Banda &lt;b&gt;"'));
assert.ok(lib.htmlVideo({ youtube: 'dQw4w9WgXcQ', canal: 'X' }, { nombre: 'Banda <b>' }).includes('aria-label="Reproducir el vídeo de la actuación de Banda &lt;b&gt;"'));
const pie = (vv, b) => lib.htmlVideo(vv, b).match(/<small class="ce-video-pie">(.*?)<\/small>/)[1];
assert.strictEqual(pie({ youtube: 'abcdefg', canal: 'C', oficial: false }), 'Vídeo: canal C (canal no oficial)');
assert.strictEqual(pie({ youtube: 'abcdefg', canal: 'C', oficial: true }), 'Vídeo: canal C');
assert.strictEqual(pie({ youtube: 'abcdefg', canal: 'C', sesion: true, inicio: 1030 }), 'Sesión completa (canal C); empieza en 17:10');
assert.strictEqual(pie({ youtube: 'abcdefg', canal: 'C', sesion: true, inicio: 3725, inicioFuente: 'el acta' }), 'Sesión completa (canal C); empieza en 1:02:05 · minuto según el acta');
assert.strictEqual(pie({ youtube: 'abcdefg', canal: 'C', sesion: true, inicio: 0 }), 'Sesión completa (canal C); empieza en 0:00');
assert.strictEqual(pie({ youtube: 'abcdefg', canal: 'C', sesion: true }, { orden: 3 }), 'Sesión completa (canal C); la banda actúa en 3.º lugar');
assert.strictEqual(pie({ youtube: 'abcdefg', canal: 'C', sesion: true }, {}), 'Sesión completa (canal C)');
assert.strictEqual(pie({ youtube: 'abcdefg', canal: 'C', nota: 'A & B <i>' }), 'Vídeo: canal C · A &amp; B &lt;i&gt;');
assert.strictEqual(pie({ youtube: 'abcdefg', canal: 'C<' }), 'Vídeo: canal C&lt;');
assert.ok(lib.htmlVideo({ youtube: 'abcdefg', canal: 'C', inicio: 90 }).includes('data-inicio="90"'));
// la página pinta los cuatro tipos del ejemplo
assert.ok(hr.includes('Sesión completa (canal Canal de sesiones); empieza en 17:10 · minuto según la descripción del vídeo'));
assert.ok(hr.includes('la banda actúa en 3.º lugar') || hp.includes('la banda actúa en 3.º lugar'));
assert.ok(hr.includes('(canal no oficial)') || hp.includes('(canal no oficial)'));
assert.ok(hp.includes('data-inicio="1030"'));
assert.strictEqual(lib.htmlVideo(undefined), '');
const sinVideo = clon(e2025); sinVideo.secciones.forEach((s) => s.bandas.forEach((b) => delete b.video));
assert.ok(!lib.htmlParticipantes(c, sinVideo, ctx).includes('ce-video'));

// Sesión de canal no oficial, inicio sin sesión y escape de inicioFuente
assert.strictEqual(pie({ youtube: 'abcdefg', canal: 'C', sesion: true, oficial: false }), 'Sesión completa (canal C, no oficial)');
assert.strictEqual(pie({ youtube: 'abcdefg', canal: 'C', sesion: true, oficial: false, inicio: 60 }), 'Sesión completa (canal C, no oficial); empieza en 1:00');
assert.strictEqual(pie({ youtube: 'abcdefg', canal: 'C', inicio: 90 }), 'Vídeo: canal C; empieza en 1:30');
assert.strictEqual(pie({ youtube: 'abcdefg', canal: 'C', sesion: true, inicio: 60, inicioFuente: '<b>x</b> & "y"' }), 'Sesión completa (canal C); empieza en 1:00 · minuto según &lt;b&gt;x&lt;/b&gt; &amp; &quot;y&quot;');
assert.ok(!lib.htmlVideo({ youtube: 'abcdefg', canal: 'C', inicio: 86401 }).includes('data-inicio'));
assert.ok(lib.htmlVideo({ youtube: 'abcdefg', canal: 'C', inicio: 86400 }).includes('data-inicio="86400"'));
// Validación de los campos nuevos de vídeo
for (const [campo, malo] of [['inicio', -1], ['inicio', 86401], ['inicio', 1.5], ['inicio', '90'], ['oficial', 'si'], ['sesion', 1], ['inicioFuente', 5], ['nota', 5]]) {
  const dv = clon(ejemplo); dv.certamenes[0].ediciones[0].secciones[0].bandas[0].video[campo] = malo;
  assert.ok(lib.validar(dv).some((m) => m.includes('video') && m.includes(campo)), 'validar debe rechazar ' + campo + '=' + malo);
}
{ const dv = clon(ejemplo); Object.assign(dv.certamenes[0].ediciones[0].secciones[0].bandas[0].video, { inicio: 0, oficial: false, sesion: true, inicioFuente: 'x', nota: 'y' }); assert.deepStrictEqual(lib.validar(dv), []); }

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

/* ───────────── Ronda del equipo (tarea 6) ───────────── */
{
  const cl = clon(ejemplo).certamenes[0];
  const ed = cl.ediciones.find((x) => x.anyo === 2025);
  // 1. «Fuente de los resultados» en lugar de «acta oficial»
  let h = lib.htmlResultados(cl, ed, ctx);
  assert.ok(!h.includes('acta oficial del certamen'), 'ya no se dice «acta oficial»');
  assert.ok(h.includes('Fuente de los resultados: <a href="https://example.org/acta-2025.pdf" rel="noopener">Acta 2025 (ficticia)</a>'), 'texto de la entrada de fuentes con la misma URL');
  let e2 = clon(ed); e2.fuentes = [['Otra', 'https://example.org/otra']];
  assert.ok(!lib.htmlResultados(cl, e2, ctx).includes('documento del organizador'), 'ya no hay plan B «documento del organizador»');
  assert.ok(lib.validar({ comprobado: '2026-01-01', certamenes: [{ ...cl, ediciones: [e2] }] }).some((m) => m.includes('acta sin su entrada en fuentes')), 'acta sin entrada en fuentes ni fuentesResultados: error');
  e2 = clon(ed); e2.fuentesResultados = [['Nota de la Diputación', 'https://example.org/n'], ['Radiobanda (fuente no oficial)', 'https://example.org/r']];
  h = lib.htmlResultados(cl, e2, ctx);
  assert.ok(h.includes('Fuentes de los resultados: <a href="https://example.org/n" rel="noopener">Nota de la Diputación</a>') && h.includes('Radiobanda (fuente no oficial)</a>'));
  assert.ok(!h.includes('Fuentes de los resultados: <a href="https://example.org/acta'), 'fuentesResultados sustituye a acta en el texto');
  e2.fuentesResultados = [['x', 'javascript:alert(1)']];
  assert.ok(lib.validar({ comprobado: '2026-01-01', certamenes: [{ ...cl, ediciones: [e2] }] }).some((m) => m.includes('fuentesResultados')));
  // 3. notas visibles
  e2 = clon(ed); e2.notas = 'Aviso <importante>';
  for (const f of [lib.htmlResultados, lib.htmlParticipantes, lib.htmlEdicion]) {
    const x = f(cl, e2, ctx);
    assert.ok(x.includes('<p class="ce-nota">Aviso &lt;importante&gt;</p>'), f.name + ': nota');
  }
  assert.ok(!lib.htmlEdicion(cl, ed, ctx).includes('ce-nota'), 'sin notas, sin nota');
  // 7. columnas vacías
  e2 = clon(ed);
  for (const sec of e2.secciones) for (const b of sec.bandas) { delete b.director; delete b.localidad; delete b.obras; delete b.orden; delete b.video; }
  h = lib.htmlParticipantes(cl, e2, ctx);
  assert.ok(!h.includes('<th>Localidad</th>') && !h.includes('<th>Obra libre</th>') && !h.includes('<th>Orden</th>'), 'columnas sin datos no se pintan');
  assert.ok(!h.includes('Dir.:'), 'sin línea Dir.');
  assert.ok(h.includes('<p class="ce-nota">La fuente no publica el orden de actuación, el director, la localidad ni la obra libre.</p>'), 'una nota con lo que falta');
  assert.ok(!h.includes('en orden de actuación'), 'sin orden, el título no lo dice');
  assert.ok(!h.includes('no publicado en la fuente</td>'), 'sin celdas «no publicado» en columnas ausentes');
  h = lib.htmlParticipantes(cl, ed, ctx);
  assert.ok(h.includes('bandas en orden de actuación') && h.includes('<th>Orden</th>'));
  const rd = lib.htmlResultados(cl, e2, ctx);
  assert.ok(!rd.includes('Dir.:') && rd.includes('<p class="ce-nota">La fuente no publica el director ni la localidad.</p>'), 'resultados: nota de lo que falta (sección 2 sin puntos aparte)');
  // 8. tipos de obra
  e2 = clon(ed);
  e2.secciones[0].bandas[0].obras = [
    { titulo: 'Libre A', tipo: 'libre' }, { titulo: 'Paso B', compositor: 'P. Doble', tipo: 'pasodoble' }, { titulo: 'Otra C', tipo: 'otra' }];
  h = lib.htmlParticipantes(cl, e2, ctx);
  assert.ok(h.includes('<th>Otras obras</th>'), 'columna Otras obras');
  const fila = h.slice(h.indexOf('Unió Musical d&#39;Altea'), h.indexOf('</tr>', h.indexOf('Unió Musical d&#39;Altea')));
  const celdas = fila.split('<td>');
  assert.ok(celdas[celdas.length - 2].includes('Libre A') && !celdas[celdas.length - 2].includes('Paso B'), 'obra libre solo libres');
  assert.ok(celdas[celdas.length - 1].includes('Paso B') && celdas[celdas.length - 1].includes('(pasodoble)') && celdas[celdas.length - 1].includes('(otra obra)'));
  assert.ok(!lib.htmlParticipantes(cl, ed, ctx).includes('Otras obras'), 'sin otras obras no hay columna');
  const tc = lib.htmlCertamen({ ...cl, ediciones: [e2] }, ctx);
  assert.ok(tc.includes(', pasodoble') && tc.includes(', otra obra') && tc.includes(', obra libre'), 'tipos en la tabla de obras');
  assert.ok(!/, (libre|otra)(<|$)/m.test(tc), 'sin tipos crudos');
  // 9. «Bandas con primer premio»
  const tcc = lib.htmlCertamen(cl, ctx);
  assert.ok(tcc.includes('Bandas con primer premio') && !tcc.includes('Ganador de cada sección'));
  e2 = clon(ed); e2.secciones[1].bandas.forEach((b) => { b.premio = 'Segundo premio'; });
  assert.ok(lib.htmlCertamen({ ...cl, ediciones: [e2] }, ctx).includes('Sin primer premio'), 'todas con premio y ninguna primera');
  e2 = clon(ed); e2.secciones[1].bandas.forEach((b) => { delete b.premio; });
  assert.ok(lib.htmlCertamen({ ...cl, ediciones: [e2] }, ctx).includes('Sección segunda: no publicado en la fuente'));
  // 10. portada
  const po = lib.htmlPortada(ejemplo, ctx);
  assert.ok(po.includes('Ediciones: <a href="/blog/certamenes/prueba/2026/">2026</a> (resultados pendientes), <a href="/blog/certamenes/prueba/2025/">2025</a>'), 'todas las ediciones enlazadas');
  assert.ok(po.includes('Lo habitual es que cada banda interprete una obra obligada, común a su sección, y una obra libre; según el certamen hay secciones sin obra obligada o pasodobles adicionales.'));
  assert.ok(po.includes('por secciones, según el número de músicos o el nivel de las obras') && !po.includes('normalmente'));
  assert.ok(po.includes('Bandas con primer premio en 2025') && !po.includes('Ganadores en'));
}
// JSON-LD: organizadores como nombres limpios
{
  const cl = clon(ejemplo).certamenes[0];
  delete cl.organizadores; assert.ok(!('organizer' in lib.jsonLdEdicion(cl, cl.ediciones[0])), 'sin organizadores, sin organizer');
  cl.organizadores = ['Ayuntamiento de Ficticia', 'Otra Entidad'];
  const og = lib.jsonLdEdicion(cl, cl.ediciones[0]).organizer;
  assert.deepStrictEqual(og.map((o) => o['@type']), ['Organization', 'Organization']);
  for (const certamen of real.certamenes) {
    assert.ok(certamen.organizadores && certamen.organizadores.length, certamen.slug + ': faltan organizadores');
    for (const o of lib.jsonLdEdicion(certamen, certamen.ediciones[0]).organizer) assert.ok(!o.name.includes('(') && !o.name.includes(' con '), certamen.slug + ': organizer con prosa: ' + o.name);
  }
}

/* ───────────── Ronda final: fuentes no oficiales ───────────── */
{
  const cl = clon(ejemplo).certamenes[0];
  const ed = cl.ediciones.find((x) => x.anyo === 2025);
  const ctxF = { mapaAlias: {}, slugsConFicha: new Set() };
  // resultadosNoOficiales / participantesNoOficiales
  assert.strictEqual(lib.resultadosNoOficiales(ed), false);
  assert.strictEqual(lib.participantesNoOficiales(ed), false);
  let e2 = clon(ed); e2.fuentesResultados = [['Radiobanda (fuente no oficial)', 'https://example.org/r']];
  assert.strictEqual(lib.resultadosNoOficiales(e2), true);
  e2 = clon(ed); e2.fuentes = [['Acta 2025 (ficticia)', ed.acta], ['Prensa (fuente no oficial)', 'https://example.org/p']];
  assert.strictEqual(lib.participantesNoOficiales(e2), true);
  assert.strictEqual(lib.resultadosNoOficiales(e2), false, 'el acta es oficial');
  // fuentesResultados sin acta cuenta como resultados
  e2 = clon(ed); e2.acta = null; e2.fuentesResultados = [['Radiobanda (fuente no oficial)', 'https://example.org/r']];
  assert.strictEqual(lib.tieneResultados(e2), true);
  assert.deepStrictEqual(lib.validar({ comprobado: '2026-01-01', certamenes: [{ ...cl, ediciones: [e2] }] }), [], 'premio y puntos aceptados con fuentesResultados');
  e2.fuentesResultados = [];
  assert.strictEqual(lib.tieneResultados(e2), false);
  assert.ok(lib.validar({ comprobado: '2026-01-01', certamenes: [{ ...cl, ediciones: [e2] }] }).some((m) => m.includes('premio sin acta')));
  // validar: dominio no oficial sin etiqueta
  for (const url of ['https://www.radiobanda.com/x', 'https://www.todalamusica.es/x', 'https://www.elperiodic.com/x', 'https://www.eldebate.com/x', 'https://www.levante-emv.com/x', 'https://www.lasprovincias.es/x', 'https://www.informacion.es/x', 'https://www.elmundo.es/x', 'https://www.elespanol.com/x']) {
    e2 = clon(ed); e2.fuentes = [['Acta 2025 (ficticia)', ed.acta], ['Nota', url]];
    assert.ok(lib.validar({ comprobado: '2026-01-01', certamenes: [{ ...cl, ediciones: [e2] }] }).some((m) => m.includes('fuente no oficial')), 'sin etiqueta: ' + url);
    e2.fuentes[1][0] = 'Nota (fuente no oficial)';
    assert.deepStrictEqual(lib.validar({ comprobado: '2026-01-01', certamenes: [{ ...cl, ediciones: [e2] }] }), [], 'con etiqueta: ' + url);
  }
  e2 = clon(ed); e2.fuentes = [['Radiobanda: acta', ed.acta]];
  assert.ok(lib.validar({ comprobado: '2026-01-01', certamenes: [{ ...cl, ediciones: [e2] }] }).some((m) => m.includes('fuente no oficial')), 'el texto con radiobanda también');
  // tabla de ediciones y portada: marca visible
  e2 = clon(ed); e2.fuentesResultados = [['Radiobanda (fuente no oficial)', 'https://example.org/r']];
  assert.ok(lib.htmlCertamen({ ...cl, ediciones: [e2] }, ctxF).includes('fuente no oficial</td>') || lib.htmlCertamen({ ...cl, ediciones: [e2] }, ctxF).includes(' · fuente no oficial'), 'tabla de ediciones marca no oficial');
  assert.ok(lib.htmlPortada({ certamenes: [{ ...cl, ediciones: [e2] }] }, ctxF).includes(' · fuente no oficial'), 'portada marca no oficial');
  assert.ok(!lib.htmlPortada(ejemplo, ctxF).includes('fuente no oficial'), 'sin no oficiales, sin marca');
  assert.ok(!lib.htmlPortada(ejemplo, ctxF).includes('el acta como fuente') && lib.htmlPortada(ejemplo, ctxF).includes('las no oficiales se indican'), 'texto neutro en la portada');
  // fichas de la agenda
  const dNo = { certamenes: [{ ...cl, ediciones: [e2] }] };
  const paNo = lib.participacionesDe('unio-musical-d-altea', dNo, {});
  assert.ok(lib.htmlEnCertamenes(paNo).includes('Primer premio (fuente no oficial)'), 'ficha: premio no oficial');
  assert.ok(!lib.htmlEnCertamenes(lib.participacionesDe('unio-musical-d-altea', ejemplo, {})).includes('no oficial'));
}

/* ───────────── Ronda final: tipos de jurado, extras y fechas; título de resultados ───────────── */
{
  const cl = clon(ejemplo).certamenes[0];
  const val = (f) => { const x = clon(cl); f(x.ediciones[0]); return lib.validar({ comprobado: '2026-01-01', certamenes: [x] }); };
  assert.ok(val((e) => { e.jurado = 'Uno'; }).some((m) => m.includes('jurado')));
  assert.ok(val((e) => { e.jurado = [1]; }).some((m) => m.includes('jurado')));
  assert.ok(val((e) => { e.secciones[0].bandas[0].extras = 'x'; }).some((m) => m.includes('extras')));
  assert.ok(val((e) => { e.secciones[0].bandas[0].extras = [3]; }).some((m) => m.includes('extras')));
  assert.ok(val((e) => { e.fechas = '2025-07-12'; }).some((m) => m.includes('fechas')));
  assert.ok(val((e) => { e.fechas = ['12/07/2025']; }).some((m) => m.includes('fechas')));
  assert.deepStrictEqual(val(() => {}), []);
  assert.strictEqual(lib.hayPuntos(cl.ediciones[0]), true);
  assert.strictEqual(lib.hayPuntos(cl.ediciones[1]), false);
}

console.log('OK');
