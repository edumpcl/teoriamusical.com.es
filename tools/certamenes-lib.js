'use strict';
/**
 * Biblioteca de los certámenes de bandas (data/certamenes.json).
 * Aquí viven los datos y su validación, y las funciones de URL y orden.
 * Las funciones que generan HTML se añaden más abajo, en su apartado.
 */

const BASE = '/blog/certamenes/';

// De mejor a peor. Un premio que no esté aquí va al final y validar() lo avisa.
const RANGO_PREMIO = [
  'Primer premio con mención de honor',
  'Primer premio',
  'Segundo premio',
  'Tercer premio',
  'Mención de honor',
  'Sin premio'
];

const TIPOS_OBRA = ['obligada', 'libre', 'pasodoble', 'otra'];

/* ───────────── URLs (siempre con «/» al final) ───────────── */

function urlCertamen(c) { return BASE + c.slug + '/'; }
function urlEdicion(c, e) { return urlCertamen(c) + e.anyo + '/'; }
function urlParticipantes(c, e) { return urlEdicion(c, e) + 'bandas-participantes/'; }
function urlResultados(c, e) { return urlEdicion(c, e) + 'resultados/'; }

/* ───────────── Estado de una edición ───────────── */

function tieneParticipantes(e) {
  return (e.secciones || []).some((s) => (s.bandas || []).length > 0);
}
function tieneResultados(e) { return !!e.acta; }

/* ───────────── Orden ───────────── */

function rangoPremio(p) {
  const i = RANGO_PREMIO.indexOf(p);
  return i === -1 ? RANGO_PREMIO.length : i;
}

// Por premio; dentro de cada premio, más puntos delante (los que no tienen puntos, detrás);
// y, si no hay puntos, por orden de actuación. No modifica la lista recibida.
function ordenResultados(bandas) {
  const num = (v) => (typeof v === 'number' ? v : -Infinity);
  return bandas.slice().sort((a, b) =>
    rangoPremio(a.premio) - rangoPremio(b.premio) ||
    num(b.puntos) - num(a.puntos) ||
    (a.orden || 0) - (b.orden || 0)
  );
}

/* ───────────── Validación ───────────── */

function esFuente(f) {
  return Array.isArray(f) && f.length === 2 && typeof f[0] === 'string' && f[0] && typeof f[1] === 'string' && /^https?:\/\//.test(f[1]);
}

// Devuelve la lista de errores («<slug> <año>: …»); vacía si todo está bien.
function validar(datos) {
  const err = [];
  if (!datos || !Array.isArray(datos.certamenes)) return ['datos: falta la lista «certamenes»'];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(datos.comprobado || '')) err.push('datos: falta la fecha «comprobado» (AAAA-MM-DD)');

  const slugs = new Set();
  for (const c of datos.certamenes) {
    const sl = c.slug || '(sin slug)';
    if (!c.slug || !/^[a-z0-9-]+$/.test(c.slug)) err.push(sl + ': slug no válido');
    if (slugs.has(c.slug)) err.push(sl + ': slug repetido');
    slugs.add(c.slug);
    for (const campo of ['nombre', 'corto']) if (!c[campo]) err.push(sl + ': falta ' + campo);
    if (!Array.isArray(c.fuentes) || !c.fuentes.length || !c.fuentes.every(esFuente)) err.push(sl + ': faltan fuentes del certamen');

    const anyos = new Set();
    for (const e of c.ediciones || []) {
      const p = sl + ' ' + e.anyo + ': ';
      if (!Number.isInteger(e.anyo)) { err.push(sl + ': edición sin año'); continue; }
      if (anyos.has(e.anyo)) err.push(p + 'año repetido');
      anyos.add(e.anyo);
      if (!Array.isArray(e.fuentes) || !e.fuentes.length || !e.fuentes.every(esFuente)) err.push(p + 'faltan fuentes');

      for (const s of e.secciones || []) {
        for (const b of s.bandas || []) {
          const q = p + (s.nombre || 'sección') + ' / ' + (b.nombre || 'banda sin nombre') + ': ';
          if (!b.nombre) err.push(q + 'banda sin nombre');
          if (b.premio !== undefined) {
            if (!e.acta) err.push(q + 'premio sin acta');
            if (!RANGO_PREMIO.includes(b.premio)) err.push(q + 'premio desconocido «' + b.premio + '»');
          }
          if (b.puntos !== undefined && !e.acta) err.push(q + 'puntos sin acta');
          if (b.video && (!b.video.youtube || !b.video.canal)) {
            err.push(q + (b.video.canal ? 'video sin id de youtube' : 'video sin canal'));
          }
          for (const o of b.obras || []) {
            if (!o.titulo) err.push(q + 'obra sin título');
            if (o.tipo && !TIPOS_OBRA.includes(o.tipo)) err.push(q + 'tipo de obra desconocido «' + o.tipo + '»');
          }
        }
      }
    }
  }
  return err;
}

module.exports = {
  RANGO_PREMIO, validar, ordenResultados,
  urlCertamen, urlEdicion, urlParticipantes, urlResultados,
  tieneParticipantes, tieneResultados
};
