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

console.log('OK');
