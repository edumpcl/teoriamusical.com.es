/* Buscador de escalas (herramientas/buscador-de-escalas/ y /en/tools/scale-finder/).
   Eliges el tipo de escala y, dentro del explorador de escala-instrumentos.js (pentagrama con armadura, piano, guitarra y audio),
   la tónica. Al cambiar de tipo se conserva la tónica si ese tipo la tiene.
   Uso: <div class="tm-be"></div>. Enlaces directos: ?t=armonica&r=A (t = tipo de escala-instrumentos.js, r = tónica en cifrado
   americano con s/b). La URL no se reescribe al cambiar (replaceState inflaba las vistas de GA4). */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };
  var E = window.tmEscalaInstrumentos;
  if (!E || !E.monta) return;

  var GRUPOS = [
    { nombre: T('Mayores', 'Major'), tipos: ['mayor', 'mixolidia', 'mixta-principal', 'mixta-secundaria'] },
    { nombre: T('Menores', 'Minor'), tipos: ['natural', 'armonica', 'melodica', 'dorica'] },
    { nombre: T('Pentatónicas y blues', 'Pentatonic and blues'), tipos: ['pentatonica-mayor', 'pentatonica-menor', 'blues'] },
    { nombre: T('Otras escalas', 'Other scales'), tipos: ['hispano-arabe', 'oriental', 'tonos-enteros', 'cromatica'] }
  ];
  /* Texto del botón y página del diccionario de cada tipo */
  var INFO = {
    mayor: [T('Mayor', 'Major'), '/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-naturales/', T('la escala mayor', 'the major scale')],
    mixolidia: [T('Mixolidia', 'Mixolydian'), '/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixolidias/', T('la escala mixolidia', 'the Mixolydian scale')],
    'mixta-principal': [T('Mixta principal', 'Harmonic major'), '/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixtas-principales/', T('la escala mayor mixta principal', 'the harmonic major scale')],
    'mixta-secundaria': [T('Mixta secundaria', 'Melodic major'), '/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixtas-secundarias/', T('la escala mayor mixta secundaria', 'the melodic major scale')],
    natural: [T('Natural', 'Natural'), '/diccionario-musical/tonalidades/escalas-menores/escalas-menores-naturales/', T('la escala menor natural', 'the natural minor scale')],
    armonica: [T('Armónica', 'Harmonic'), '/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/', T('la escala menor armónica', 'the harmonic minor scale')],
    melodica: [T('Melódica', 'Melodic'), '/diccionario-musical/tonalidades/escalas-menores/escalas-menores-melodicas/', T('la escala menor melódica', 'the melodic minor scale')],
    dorica: [T('Dórica', 'Dorian'), '/diccionario-musical/tonalidades/escalas-menores/escalas-menores-doricas/', T('la escala menor dórica', 'the Dorian minor scale')],
    'pentatonica-mayor': [T('Pentatónica mayor', 'Major pentatonic'), '/diccionario-musical/tonalidades/escala-pentatonica/', T('la escala pentatónica', 'the pentatonic scale')],
    'pentatonica-menor': [T('Pentatónica menor', 'Minor pentatonic'), '/diccionario-musical/tonalidades/escala-pentatonica/', T('la escala pentatónica', 'the pentatonic scale')],
    blues: [T('Blues', 'Blues'), '/diccionario-musical/tonalidades/escala-de-blues/', T('la escala de blues', 'the blues scale')],
    'hispano-arabe': [T('Hispano-árabe', 'Phrygian dominant'), '/diccionario-musical/tonalidades/escala-hispano-arabe/', T('la escala hispano-árabe', 'the Phrygian dominant scale')],
    oriental: [T('Oriental', 'Hungarian minor'), '/diccionario-musical/tonalidades/escala-oriental/', T('la escala oriental', 'the Hungarian minor scale')],
    'tonos-enteros': [T('Tonos enteros', 'Whole-tone'), '/diccionario-musical/tonalidades/escala-de-tonos-enteros/', T('la escala de tonos enteros', 'the whole-tone scale')],
    cromatica: [T('Cromática', 'Chromatic'), '/diccionario-musical/tonalidades/escala-cromatica/', T('la escala cromática', 'the chromatic scale')]
  };
  /* Páginas inglesas (las crea tools/en/build.js con estas rutas) */
  var EN_PAG = {
    '/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-naturales/': '/en/music-dictionary/keys-and-scales/major-scales/natural-major-scales/',
    '/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixolidias/': '/en/music-dictionary/keys-and-scales/major-scales/mixolydian-scales/',
    '/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixtas-principales/': '/en/music-dictionary/keys-and-scales/major-scales/harmonic-major-scales/',
    '/diccionario-musical/tonalidades/escalas-mayores/escalas-mayores-mixtas-secundarias/': '/en/music-dictionary/keys-and-scales/major-scales/melodic-major-scales/',
    '/diccionario-musical/tonalidades/escalas-menores/escalas-menores-naturales/': '/en/music-dictionary/keys-and-scales/minor-scales/natural-minor-scale/',
    '/diccionario-musical/tonalidades/escalas-menores/escalas-menores-armonicas/': '/en/music-dictionary/keys-and-scales/minor-scales/harmonic-minor-scales/',
    '/diccionario-musical/tonalidades/escalas-menores/escalas-menores-melodicas/': '/en/music-dictionary/keys-and-scales/minor-scales/melodic-minor-scale/',
    '/diccionario-musical/tonalidades/escalas-menores/escalas-menores-doricas/': '/en/music-dictionary/keys-and-scales/minor-scales/dorian-scales/',
    '/diccionario-musical/tonalidades/escala-pentatonica/': '/en/music-dictionary/keys-and-scales/pentatonic-scale/',
    '/diccionario-musical/tonalidades/escala-de-blues/': '/en/music-dictionary/keys-and-scales/blues-scale/',
    '/diccionario-musical/tonalidades/escala-hispano-arabe/': '/en/music-dictionary/keys-and-scales/phrygian-dominant-scale/',
    '/diccionario-musical/tonalidades/escala-oriental/': '/en/music-dictionary/keys-and-scales/hungarian-minor-scale/',
    '/diccionario-musical/tonalidades/escala-de-tonos-enteros/': '/en/music-dictionary/keys-and-scales/whole-tone-scale/',
    '/diccionario-musical/tonalidades/escala-cromatica/': '/en/music-dictionary/keys-and-scales/chromatic-scale/'
  };
  function clave(t) { return t[0] + (t[1] > 0 ? 's' : t[1] < 0 ? 'b' : ''); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  var CSS = [
    '.tm-be-sel{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:18px 22px;margin:24px 0 0}',
    '.tm-be-g{font-weight:800;font-size:.95rem;margin:0 0 6px}',
    '.tm-be-sub{font-weight:700;font-size:.85rem;color:#555;margin:8px 0 4px}',
    '.tm-be-fila{display:flex;flex-wrap:wrap;gap:6px}',
    '.tm-be-b{font:inherit;font-size:.95rem;font-weight:700;min-height:44px;padding:6px 12px;border:1px solid #d8d0b8;background:#f5f2ea;color:#1a1a1a;border-radius:6px;cursor:pointer}',
    '.tm-be-b[aria-pressed="true"]{background:#1a1a1a;color:#fff;border-color:#1a1a1a}',
    '.tm-be-b:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}',
    '.tm-be-paso{font-weight:800;font-size:.95rem;margin:18px 0 -10px}',
    '.tm-be-mas{margin:0 0 24px;font-weight:700}',
    '@media(max-width:520px){.tm-be-sel{padding:14px 16px}}'
  ].join('');

  function monta(el) {
    var q = new URLSearchParams(location.search);
    var est = { tipo: E.TIPOS[q.get('t')] && INFO[q.get('t')] ? q.get('t') : 'mayor', ton: q.get('r') || '' };
    el.innerHTML = '<div class="tm-be-sel" role="group" aria-labelledby="tm-be-lt"><p class="tm-be-g" id="tm-be-lt">1. ' + T('Tipo de escala', 'Scale type') + '</p>' +
      GRUPOS.map(function (g) {
        return '<p class="tm-be-sub">' + g.nombre + '</p><div class="tm-be-fila">' + g.tipos.map(function (t) {
          return '<button type="button" class="tm-be-b" data-t="' + t + '" aria-pressed="false">' + esc(INFO[t][0]) + '</button>';
        }).join('') + '</div>';
      }).join('') + '</div>' +
      '<p class="tm-be-paso">2. ' + T('Tónica: elígela en el desplegable de debajo (Do mayor, Sol mayor…)', 'Tonic: choose it in the menu below (C major, G major…)') + '</p>' +
      '<div class="tm-be-host"></div><p class="tm-be-mas"></p>';
    var host = el.querySelector('.tm-be-host'), actual = null;

    function tonicaActual() {
      if (!actual) return est.ton;
      var s = actual.querySelector('select'); if (!s) return est.ton;
      var t = E.tonicas(actual.getAttribute('data-tipo'))[+s.value];
      return t ? clave(t) : est.ton;
    }
    function pinta() {
      est.ton = tonicaActual();
      el.querySelectorAll('[data-t]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-t') === est.tipo)); });
      var d = document.createElement('div');
      d.className = 'tm-ei'; d.setAttribute('data-tipo', est.tipo);
      if (est.ton) d.setAttribute('data-ton', est.ton);
      host.innerHTML = ''; host.appendChild(d);
      E.monta(d); actual = d;
      var I = INFO[est.tipo];
      el.querySelector('.tm-be-mas').innerHTML = '<a href="' + (EN ? EN_PAG[I[1]] : I[1]) + '">' + T('Más sobre ', 'More about ') + I[2] + ' →</a>';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]'); if (!b || !el.contains(b)) return;
      est.tipo = b.getAttribute('data-t'); pinta();
    });
    pinta();
  }

  function init() {
    var els = document.querySelectorAll('.tm-be'); if (!els.length) return;
    if (!document.getElementById('tm-be-css')) { var st = document.createElement('style'); st.id = 'tm-be-css'; st.textContent = CSS; document.head.appendChild(st); }
    Array.prototype.forEach.call(els, monta);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
