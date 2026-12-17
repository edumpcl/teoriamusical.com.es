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

const esUrl = (u) => typeof u === 'string' && /^https?:\/\//.test(u);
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
    for (const campo of ['web', 'youtube']) if (c[campo] && !esUrl(c[campo])) err.push(sl + ': ' + campo + ' no es una URL http(s)');
    for (const campo of ['nombre', 'corto']) if (!c[campo]) err.push(sl + ': falta ' + campo);
    if (!Array.isArray(c.fuentes) || !c.fuentes.length || !c.fuentes.every(esFuente)) err.push(sl + ': faltan fuentes del certamen');

    const anyos = new Set();
    for (const e of c.ediciones || []) {
      const p = sl + ' ' + e.anyo + ': ';
      if (!Number.isInteger(e.anyo)) { err.push(sl + ': edición sin año'); continue; }
      if (anyos.has(e.anyo)) err.push(p + 'año repetido');
      anyos.add(e.anyo);
      if (!Array.isArray(e.fuentes) || !e.fuentes.length || !e.fuentes.every(esFuente)) err.push(p + 'faltan fuentes');

      for (const campo of ['acta', 'bases']) if (e[campo] && !esUrl(e[campo])) err.push(p + campo + ' no es una URL http(s)');
      for (const s of e.secciones || []) {
        for (const b of s.bandas || []) {
          const q = p + (s.nombre || 'sección') + ' / ' + (b.nombre || 'banda sin nombre') + ': ';
          if (!b.nombre) err.push(q + 'banda sin nombre');
          if (b.premio !== undefined) {
            if (!e.acta) err.push(q + 'premio sin acta');
            if (!RANGO_PREMIO.includes(b.premio)) err.push(q + 'premio desconocido «' + b.premio + '»');
          }
          if (b.puntos !== undefined && (typeof b.puntos !== 'number' || !Number.isFinite(b.puntos))) err.push(q + 'puntos no es un número');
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

/* ───────────── norm / slugify (copia exacta de gen-conciertos.js) ───────────── */

const sinAcentos = (s) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '');
const norm = (a) => sinAcentos(a.replace(/\s*\(.*?\)/g, '').trim()).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const slugify = (s) => norm(s).replace(/ /g, '-');

/* ───────────── HTML: utilidades ───────────── */

const CE_INI = '<!-- CE:START (generado por tools/gen-certamenes.js; no editar a mano) -->';
const CE_FIN = '<!-- CE:END -->';
const URL_AGENDA = '/agenda-conciertos-bandas-orquestas/';
const URL_AGRUPACIONES = URL_AGENDA + 'agrupaciones/';
const NO_PUB = 'no publicado en la fuente';
const CTX_VACIO = { mapaAlias: {}, slugsConFicha: new Set() };

function escapar(t) {
  return String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
const envolver = (html) => CE_INI + '\n' + html.trim() + '\n' + CE_FIN + '\n';
const ctxDe = (ctx) => ({ ...CTX_VACIO, ...(ctx || {}) });
const fmtFecha = (iso) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!m) return escapar(iso);
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return Number(m[3]) + ' de ' + meses[Number(m[2]) - 1] + ' de ' + m[1];
};
const fmtFechas = (fs) => {
  if (!fs || !fs.length) return NO_PUB;
  const l = fs.map(fmtFecha);
  return l.length === 1 ? l[0] : l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1];
};

// Serializa JSON-LD para <script type="application/ld+json"> sin poder cerrar la etiqueta.
function jsonLdScript(obj) {
  return '<script type="application/ld+json">' +
    JSON.stringify(obj).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029') +
    '</script>';
}

// Nombre de banda → enlace a su ficha de la agenda si existe; si no, texto escapado.
function enlaceBanda(nombre, mapaAlias, slugsConFicha) {
  const ent = (mapaAlias || {})[norm(nombre)];
  const slug = ent ? (ent.slug || slugify(ent.nombre)) : slugify(nombre);
  if (slugsConFicha && slugsConFicha.has(slug)) {
    return '<a href="' + URL_AGRUPACIONES + slug + '/">' + escapar(nombre) + '</a>';
  }
  return escapar(nombre);
}

// Participaciones de una entidad de la agenda (por su slug) en los certámenes, de más reciente a más antigua.
// Una banda pertenece a la entidad si su alias (o su nombre) resuelve a ese slug.
function participacionesDe(slugEntidad, datos, mapaAlias) {
  const res = [];
  for (const c of (datos && datos.certamenes) || []) {
    for (const e of c.ediciones || []) {
      for (const s of e.secciones || []) {
        for (const b of s.bandas || []) {
          const ent = (mapaAlias || {})[norm(b.nombre)];
          const slug = ent ? (ent.slug || slugify(ent.nombre)) : slugify(b.nombre);
          if (slug !== slugEntidad) continue;
          res.push({
            anyo: e.anyo, certamen: c.corto || c.nombre, seccion: s.nombre,
            premio: tieneResultados(e) ? (b.premio || null) : null,
            url: tieneResultados(e) ? urlResultados(c, e) : urlParticipantes(c, e)
          });
        }
      }
    }
  }
  return res.sort((a, b) => b.anyo - a.anyo);
}

// Apartado «En certámenes» de la ficha de una banda; vacío si no ha participado.
function htmlEnCertamenes(participaciones) {
  if (!participaciones || !participaciones.length) return '';
  const items = participaciones.map((p) =>
    '<li><a href="' + escapar(p.url) + '">' + escapar(p.certamen) + ' ' + escapar(p.anyo) + '</a> · ' + escapar(p.seccion) +
    (p.premio ? ' · ' + escapar(p.premio) : '') + '</li>').join('\n');
  return '<h2 id="certamenes">En certámenes</h2>\n<ul>\n' + items + '\n</ul>\n\n';
}

function listaFuentes(fuentes) {
  if (!fuentes || !fuentes.length) return '';
  return '<h2>Fuentes</h2>\n<ul class="ce-fuentes">\n' +
    fuentes.map((f) => '<li><a href="' + escapar(f[1]) + '" rel="noopener">' + escapar(f[0]) + '</a></li>').join('\n') +
    '\n</ul>';
}

// Fachada de vídeo: miniatura + botón; el iframe lo carga el script al pulsar.
function htmlVideo(v) {
  if (!v || !v.youtube || !v.canal) return '';
  const id = escapar(v.youtube);
  return '<button class="ce-video" data-yt="' + id + '" type="button" aria-label="Reproducir el vídeo de la actuación">' +
    '<img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" width="480" height="360" loading="lazy" alt="Vídeo de la actuación (canal: ' + escapar(v.canal) + ')">' +
    '<span class="ce-video__play" aria-hidden="true">▶</span></button>';
}

// Director bajo el nombre de la banda (una columna menos: la tabla cabe en el móvil).
const htmlDirector = (b) => '<small class="ce-dir">Dir.: ' + (b.director ? escapar(b.director) : NO_PUB) + '</small>';

const obraTxt = (o) => '<em>' + escapar(o.titulo) + '</em>' + (o.compositor ? ' (' + escapar(o.compositor) + ')' : '');
const esObligada = (o) => o.tipo === 'obligada';
const premioGanador = (b) => b.premio === 'Primer premio' || b.premio === 'Primer premio con mención de honor';

// Ganadores de una sección (con acta): las bandas de primer premio, por puntos.
function ganadores(sec) {
  return ordenResultados(sec.bandas || []).filter(premioGanador);
}

const anyosOrdenados = (c) => (c.ediciones || []).slice().sort((a, b) => a.anyo - b.anyo);

/* ───────────── HTML: bloques ───────────── */

function htmlParticipantes(c, e, ctx) {
  const { mapaAlias, slugsConFicha } = ctxDe(ctx);
  let h = '';
  for (const s of e.secciones || []) {
    const bandas = (s.bandas || []).slice().sort((a, b) => (a.orden || 0) - (b.orden || 0));
    if (!bandas.length) continue;
    const conVideo = bandas.some((b) => b.video && b.video.youtube);
    h += '<h2>' + escapar(s.nombre) + '</h2>\n';
    if (s.obligada) h += '<p>Obra obligada: ' + obraTxt(s.obligada) + '.</p>\n';
    h += '<div class="ce-tabla"><table>\n<caption>' + escapar(s.nombre) + ': bandas en orden de actuación</caption>\n' +
      '<thead><tr><th>Orden</th><th>Banda</th><th>Localidad</th><th>Obra libre</th></tr></thead>\n<tbody>\n';
    for (const b of bandas) {
      const libres = (b.obras || []).filter((o) => !esObligada(o));
      h += '<tr><td>' + (b.orden != null ? escapar(b.orden) : '') + '</td>' +
        '<th scope="row">' + enlaceBanda(b.nombre, mapaAlias, slugsConFicha) + htmlDirector(b) + (conVideo ? htmlVideo(b.video) : '') + '</th>' +
        '<td>' + (b.localidad ? escapar(b.localidad) : NO_PUB) + '</td>' +
        '<td>' + (libres.length ? libres.map(obraTxt).join('; ') : NO_PUB) + '</td></tr>\n';
    }
    h += '</tbody>\n</table></div>\n';
  }
  h += '<p><a href="' + urlEdicion(c, e) + '">Volver a la edición ' + e.anyo + '</a></p>\n';
  h += listaFuentes(e.fuentes);
  return envolver(h);
}

function htmlResultados(c, e, ctx) {
  const { mapaAlias, slugsConFicha } = ctxDe(ctx);
  let h = '';
  if (e.acta) h += '<p>Según el <a href="' + escapar(e.acta) + '" rel="noopener">acta oficial del certamen</a>.</p>\n';
  for (const s of e.secciones || []) {
    const bandas = ordenResultados(s.bandas || []);
    if (!bandas.length) continue;
    const conPuntos = bandas.some((b) => typeof b.puntos === 'number');
    const conVideo = bandas.some((b) => b.video && b.video.youtube);
    h += '<h2>' + escapar(s.nombre) + '</h2>\n';
    h += '<div class="ce-tabla"><table>\n<caption>' + escapar(s.nombre) + ': clasificación</caption>\n' +
      '<thead><tr><th>Banda</th><th>Premio</th>' + (conPuntos ? '<th>Puntos</th>' : '') + '</tr></thead>\n<tbody>\n';
    for (const b of bandas) {
      h += '<tr><th scope="row">' + enlaceBanda(b.nombre, mapaAlias, slugsConFicha) +
        (b.localidad ? ' <span class="ce-loc">(' + escapar(b.localidad) + ')</span>' : '') + htmlDirector(b) + (conVideo ? htmlVideo(b.video) : '') + '</th>' +
        '<td>' + (b.premio ? escapar(b.premio) : NO_PUB) +
        (b.extras && b.extras.length ? '<br><small>' + b.extras.map(escapar).join('; ') + '</small>' : '') + '</td>' +
        (conPuntos ? '<td>' + (typeof b.puntos === 'number' ? escapar(b.puntos) : '') + '</td>' : '') + '</tr>\n';
    }
    h += '</tbody>\n</table></div>\n';
  }
  h += '<p><a href="' + urlEdicion(c, e) + '">Volver a la edición ' + e.anyo + '</a></p>\n';
  h += listaFuentes(e.fuentes);
  return envolver(h);
}

function htmlEdicion(c, e, ctx) {
  const eds = anyosOrdenados(c);
  const i = eds.findIndex((x) => x.anyo === e.anyo);
  const ant = i > 0 ? eds[i - 1] : null;
  const sig = i >= 0 && i < eds.length - 1 ? eds[i + 1] : null;
  let h = '<dl class="ce-ficha">\n';
  if (e.numero) h += '<dt>Edición</dt><dd>' + escapar(e.numero) + '</dd>\n';
  h += '<dt>Fechas</dt><dd>' + fmtFechas(e.fechas) + '</dd>\n';
  h += '<dt>Sede</dt><dd>' + (e.sede ? escapar(e.sede) : NO_PUB) + '</dd>\n';
  h += '<dt>Organiza</dt><dd>' + (c.organiza ? escapar(c.organiza) : NO_PUB) + '</dd>\n';
  if (e.jurado && e.jurado.length) h += '<dt>Jurado</dt><dd>' + e.jurado.map(escapar).join(', ') + '</dd>\n';
  if (e.bases) h += '<dt>Bases</dt><dd><a href="' + escapar(e.bases) + '" rel="noopener">Bases del certamen</a></dd>\n';
  h += '</dl>\n<h2>Estado</h2>\n<ul class="ce-estado">\n';
  if (tieneParticipantes(e)) h += '<li><a href="' + urlParticipantes(c, e) + '">Bandas participantes</a></li>\n';
  else h += '<li>Bandas participantes: pendientes de publicar</li>\n';
  if (tieneResultados(e)) h += '<li><a href="' + urlResultados(c, e) + '">Resultados del certamen</a></li>\n';
  else h += '<li>Resultados pendientes: se publicarán cuando exista el acta oficial.</li>\n';
  h += '</ul>\n';
  if (ant || sig) {
    h += '<nav class="ce-ediciones" aria-label="Otras ediciones">\n';
    if (ant) h += '<a rel="prev" href="' + urlEdicion(c, ant) + '">Edición ' + ant.anyo + '</a>\n';
    if (sig) h += '<a rel="next" href="' + urlEdicion(c, sig) + '">Edición ' + sig.anyo + '</a>\n';
    h += '</nav>\n';
  }
  h += '<p><a href="' + urlCertamen(c) + '">Todas las ediciones del ' + escapar(c.nombre) + '</a></p>\n';
  h += listaFuentes(e.fuentes);
  return envolver(h);
}

// Obras tocadas en el certamen: cada obra una vez, con sus apariciones.
const clave = (o) => norm(o.titulo) + '|' + norm(o.compositor || '');
function obrasDelCertamen(c) {
  const mapa = new Map();
  for (const e of anyosOrdenados(c)) {
    for (const s of e.secciones || []) {
      for (const b of s.bandas || []) {
        const lista = (b.obras || []).slice();
        // La obligada de la sección cuenta para todas sus bandas, sin duplicar si la banda ya la lista.
        if (s.obligada && s.obligada.titulo) {
          const ko = clave(s.obligada);
          if (!lista.some((o) => clave(o) === ko)) lista.push({ ...s.obligada, tipo: 'obligada' });
        }
        for (const o of lista) {
          const k = clave(o);
          if (!mapa.has(k)) mapa.set(k, { titulo: o.titulo, compositor: o.compositor, apariciones: [] });
          mapa.get(k).apariciones.push({ anyo: e.anyo, banda: b.nombre, tipo: o.tipo });
        }
      }
    }
  }
  return [...mapa.values()].sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
}

function htmlCertamen(c, ctx) {
  const { mapaAlias, slugsConFicha } = ctxDe(ctx);
  const eds = anyosOrdenados(c).reverse();
  const secNombres = [];
  for (const e of eds) for (const s of e.secciones || []) if (!secNombres.includes(s.nombre)) secNombres.push(s.nombre);
  let h = '';
  if (c.descripcion) h += '<p>' + escapar(c.descripcion) + '</p>\n';
  if (c.organiza) h += '<p>Organiza: ' + escapar(c.organiza) + '.</p>\n';
  if (c.web) h += '<p><a href="' + escapar(c.web) + '" rel="noopener">Web oficial del certamen</a></p>\n';
  if (c.youtube) h += '<p><a href="' + escapar(c.youtube) + '" rel="noopener">Canal oficial de YouTube</a></p>\n';

  h += '<h2 id="ediciones">Ediciones</h2>\n<div class="ce-tabla"><table>\n<caption>Ediciones del ' + escapar(c.nombre) + ' y ganador de cada sección</caption>\n';
  h += '<thead><tr><th>Año</th><th>Número</th><th>Ganador de cada sección</th></tr></thead>\n<tbody>\n';
  for (const e of eds) {
    let g;
    if (!e.acta) g = 'Resultados pendientes';
    else {
      g = (e.secciones || []).map((s) => {
        const gs = ganadores(s);
        return escapar(s.nombre) + ': ' + (gs.length ? gs.map((b) => enlaceBanda(b.nombre, mapaAlias, slugsConFicha)).join(', ') : NO_PUB);
      }).join('<br>');
    }
    h += '<tr><th scope="row"><a href="' + urlEdicion(c, e) + '">' + e.anyo + '</a></th><td>' + (e.numero ? escapar(e.numero) : NO_PUB) + '</td><td>' + g + '</td></tr>\n';
  }
  h += '</tbody>\n</table></div>\n';

  const obras = obrasDelCertamen(c);
  h += '<h2 id="obras">Obras tocadas en el certamen</h2>\n';
  if (obras.length) {
    h += '<div class="ce-tabla"><table>\n<caption>Obras y bandas que las tocaron</caption>\n<thead><tr><th>Obra</th><th>Apariciones (año, banda, tipo)</th></tr></thead>\n<tbody>\n';
    for (const o of obras) {
      h += '<tr><th scope="row"><em>' + escapar(o.titulo) + '</em>' + (o.compositor ? ' (' + escapar(o.compositor) + ')' : '') + '</th><td>' +
        o.apariciones.map((a) => a.anyo + ', ' + enlaceBanda(a.banda, mapaAlias, slugsConFicha) + (a.tipo ? ', ' + (a.tipo === 'obligada' ? 'obra obligada' : a.tipo === 'libre' ? 'obra libre' : escapar(a.tipo)) : '')).join('<br>') +
        '</td></tr>\n';
    }
    h += '</tbody>\n</table></div>\n';
  } else {
    h += '<p>Todavía no hay obras cargadas de este certamen.</p>\n';
  }
  h += listaFuentes(c.fuentes);
  return envolver(h);
}

function htmlPortada(datos, ctx) {
  const { mapaAlias, slugsConFicha } = ctxDe(ctx);
  let h = '<p>Un certamen de bandas es un concurso en el que varias bandas de música tocan ante un jurado, normalmente por secciones según su nivel. Cada banda interpreta una obra obligada, la misma para todas las de su sección, y una obra libre de su elección.</p>\n' +
    '<p>Aquí recogemos los certámenes con sus bandas participantes por orden de actuación y, cuando existe el acta oficial, sus resultados. Solo publicamos lo que podemos comprobar en la fuente y enlazamos siempre a ella.</p>\n';
  h += '<div class="ce-tarjetas">\n';
  for (const c of datos.certamenes || []) {
    const eds = anyosOrdenados(c);
    const ultima = eds[eds.length - 1];
    const conActa = eds.filter((e) => e.acta);
    const ultimaActa = conActa[conActa.length - 1];
    h += '<article class="ce-tarjeta">\n<h2><a href="' + urlCertamen(c) + '">' + escapar(c.nombre) + '</a></h2>\n';
    if (ultima) h += '<p>Última edición cargada: <a href="' + urlEdicion(c, ultima) + '">' + ultima.anyo + '</a>' + (ultima.acta ? '' : ' (resultados pendientes)') + '.</p>\n';
    if (ultimaActa) {
      h += '<p>Ganadores en ' + ultimaActa.anyo + ':</p>\n<ul>\n';
      for (const s of ultimaActa.secciones || []) {
        const gs = ganadores(s);
        if (gs.length) h += '<li>' + escapar(s.nombre) + ': ' + gs.map((b) => enlaceBanda(b.nombre, mapaAlias, slugsConFicha)).join(', ') + '</li>\n';
      }
      h += '</ul>\n';
    }
    h += '</article>\n';
  }
  h += '</div>\n<p>¿Buscas conciertos? Mira la <a href="' + URL_AGENDA + '">agenda de conciertos de bandas y orquestas</a>.</p>\n';
  return envolver(h);
}

/* ───────────── Datos estructurados ───────────── */

function jsonLdEdicion(c, e) {
  const vistos = new Set();
  const performer = [];
  for (const s of e.secciones || []) {
    for (const b of s.bandas || []) {
      if (vistos.has(b.nombre)) continue;
      vistos.add(b.nombre);
      performer.push({ '@type': 'MusicGroup', name: b.nombre });
    }
  }
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'MusicEvent',
    name: c.nombre + ' ' + e.anyo,
    url: 'https://www.teoriamusical.com.es' + urlEdicion(c, e),
    organizer: { '@type': 'Organization', name: c.organiza || c.nombre },
    performer
  };
  if ((e.fechas || [])[0]) ld.startDate = e.fechas[0];
  if (e.sede) ld.location = { '@type': 'Place', name: e.sede };
  if ((e.fechas || []).length > 1) ld.endDate = e.fechas[e.fechas.length - 1];
  return ld;
}

module.exports = {
  RANGO_PREMIO, validar, ordenResultados,
  urlCertamen, urlEdicion, urlParticipantes, urlResultados,
  tieneParticipantes, tieneResultados,
  norm, slugify, escapar, jsonLdScript, enlaceBanda, participacionesDe, htmlEnCertamenes,
  htmlVideo, htmlPortada, htmlCertamen, htmlEdicion, htmlParticipantes, htmlResultados, jsonLdEdicion
};
