/* Buscador de acordes (herramientas/buscador-de-acordes/ y /en/tools/chord-finder/).
   Eliges tipo, fundamental e inversión y sale el acorde en el pentagrama (Verovio, tm-notacion.js), el piano y la guitarra, con sus
   notas, intervalos, cifrado americano y de bajo, y audio. Usa los datos y dibujos de acorde-instrumentos.js (verificados por
   tools/verificar-acorde-instrumentos.js).
   Uso: <div class="tm-ba"></div>. Enlaces directos: ?t=maj7&r=Db&i=1 (t = tipo, r = fundamental en cifrado americano con b/s,
   i = inversión). La URL no se reescribe al cambiar (replaceState inflaba las vistas de GA4). */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };
  var A = window.tmAcordeInstrumentos;
  if (!A) return;

  var LET = 'CDEFGAB', PCL = [0, 2, 4, 5, 7, 9, 11];
  var GRUPOS = [
    { nombre: T('Tríadas', 'Triads'), tipos: ['M', 'm', 'dim', 'aug'] },
    { nombre: T('Acordes de séptima', 'Seventh chords'), tipos: ['maj7', 'm7', '7', 'm7b5', 'dim7'] }
  ];
  /* nombre del tipo, cifrados americanos (el primero es el que se usa), intervalos y página del diccionario */
  var I3M = T('3.ª mayor', 'major 3rd'), I3m = T('3.ª menor', 'minor 3rd'), I5 = T('5.ª justa', 'perfect 5th'), I5d = T('5.ª disminuida', 'diminished 5th'),
    I5a = T('5.ª aumentada', 'augmented 5th'), I7M = T('7.ª mayor', 'major 7th'), I7m = T('7.ª menor', 'minor 7th'), I7d = T('7.ª disminuida', 'diminished 7th');
  var INFO = {
    M: { es: '', nombre: T('Mayor', 'Major'), suf: [''], ints: [I3M, I5], pag: '/diccionario-musical/acordes/acorde-perfecto-mayor/', pagEn: '/en/music-dictionary/chords/major-triad/', mas: T('el acorde perfecto mayor', 'the major triad') },
    m: { es: 'm', nombre: T('Menor', 'Minor'), suf: ['m', 'min', '−'], ints: [I3m, I5], pag: '/diccionario-musical/acordes/acorde-perfecto-menor/', pagEn: '/en/music-dictionary/chords/minor-triad/', mas: T('el acorde perfecto menor', 'the minor triad') },
    dim: { es: ' dim', nombre: T('Disminuido', 'Diminished'), suf: ['dim', '°'], ints: [I3m, I5d], pag: '/diccionario-musical/acordes/acorde-disminuido/', pagEn: '/en/music-dictionary/chords/diminished-triad/', mas: T('el acorde disminuido', 'the diminished triad') },
    aug: { es: ' aum', nombre: T('Aumentado', 'Augmented'), suf: ['aug', '+'], ints: [I3M, I5a], pag: '/diccionario-musical/acordes/acorde-aumentado/', pagEn: '/en/music-dictionary/chords/augmented-triad/', mas: T('el acorde aumentado', 'the augmented triad') },
    maj7: { es: '7M', nombre: T('Séptima mayor', 'Major seventh'), suf: ['maj7', 'M7', '△7'], ints: [I3M, I5, I7M], pag: '/diccionario-musical/acordes/acorde-de-septima-mayor/', pagEn: '/en/music-dictionary/chords/major-seventh-chord/', mas: T('el acorde de séptima mayor', 'the major seventh chord') },
    m7: { es: 'm7', nombre: T('Séptima menor', 'Minor seventh'), suf: ['m7', 'min7', '−7'], ints: [I3m, I5, I7m], pag: '/diccionario-musical/acordes/acorde-de-septima-menor/', pagEn: '/en/music-dictionary/chords/minor-seventh-chord/', mas: T('el acorde de séptima menor', 'the minor seventh chord') },
    '7': { es: '7', nombre: T('Séptima de dominante', 'Dominant seventh'), suf: ['7'], ints: [I3M, I5, I7m], pag: '/diccionario-musical/acordes/acorde-de-septima-de-dominante/', pagEn: '/en/music-dictionary/chords/dominant-seventh-chord/', mas: T('el acorde de séptima de dominante', 'the dominant seventh chord') },
    m7b5: { es: 'm7(♭5)', nombre: T('Séptima de sensible (semidisminuida)', 'Half-diminished (leading-tone) seventh'), suf: ['m7♭5', 'ø7'], ints: [I3m, I5d, I7m], pag: '/diccionario-musical/acordes/acorde-de-septima-de-sensible/', pagEn: '/en/music-dictionary/chords/leading-tone-seventh-chord/', mas: T('el acorde de séptima de sensible', 'the half-diminished seventh chord') },
    dim7: { es: ' dim7', nombre: T('Séptima disminuida', 'Diminished seventh'), suf: ['dim7', '°7'], ints: [I3m, I5d, I7d], pag: '/diccionario-musical/acordes/acorde-de-septima-disminuida/', pagEn: '/en/music-dictionary/chords/diminished-seventh-chord/', mas: T('el acorde de séptima disminuida', 'the diminished seventh chord') }
  };
  var INV3 = [{ n: T('Estado fundamental', 'Root position'), c: '5/3' }, { n: T('1.ª inversión', 'First inversion'), c: '6' }, { n: T('2.ª inversión', 'Second inversion'), c: '6/4' }];
  var INV4 = [{ n: T('Estado fundamental', 'Root position'), c: '7' }, { n: T('1.ª inversión', 'First inversion'), c: '6/5' }, { n: T('2.ª inversión', 'Second inversion'), c: '4/3' }, { n: T('3.ª inversión', 'Third inversion'), c: '4/2' }];
  var ROLES = T(['Fundamental', '3.ª', '5.ª', '7.ª'], ['Root', '3rd', '5th', '7th']);
  var COLORES = ['#8b6914', '#1f5fa6', '#1a7a43', '#b3261e'];
  var ACC = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };
  var NOM_ES = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };

  function nombreRaiz(r) { return (EN ? r[0] : NOM_ES[r[0]]) + ACC[r[1]]; }
  function cifRaiz(r) { return r[0] + ACC[r[1]]; }
  function clave(r) { return r[0] + (r[1] > 0 ? 's' : r[1] < 0 ? 'b' : ''); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function nombreAcorde(tipo, r) {
    var n = nombreRaiz(r), I = INFO[tipo], triada = ['M', 'm', 'dim', 'aug'].indexOf(tipo) >= 0;
    if (EN) return n + ' ' + I.nombre.toLowerCase() + (triada ? ' triad' : ' chord');
    return triada ? 'Acorde de ' + n + ' ' + I.nombre.toLowerCase() : 'Acorde de ' + I.nombre.toLowerCase().replace(' (semidisminuida)', ' o semidisminuido') + ' sobre ' + n;
  }

  /* El acorde en la inversión elegida: notas de grave a agudo con su altura (las mismas del piano), su papel y su tecla para Verovio */
  function voces(tipo, raiz, inv) {
    var notas = A.deletrea(raiz, tipo);
    var rot = notas.slice(inv).concat(notas.slice(0, inv));
    var p = A.piano(rot, rot[0].pc, inv > 0);
    return {
      notas: notas, rot: rot, piano: p,
      voz: rot.map(function (n, k) {
        var m = p.midis[k], oct = Math.floor((m - n.alt - PCL[LET.indexOf(n.L)]) / 12) - 1;
        return { n: n, midi: m, rol: notas.indexOf(n), tecla: n.L.toLowerCase() + (n.alt > 0 ? '##'.slice(0, n.alt) : n.alt < 0 ? 'bb'.slice(0, -n.alt) : '') + '/' + oct };
      })
    };
  }

  var CSS = [
    '.tm-ba{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:22px;position:relative;box-shadow:0 10px 30px rgba(0,0,0,.05);margin:24px 0;color:#1a1a1a}',
    '.tm-ba::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#8b6914;border-radius:12px 12px 0 0}',
    '.tm-ba-g{font-weight:800;font-size:.95rem;margin:14px 0 6px}.tm-ba-g:first-child{margin-top:0}',
    '.tm-ba-sub{font-weight:700;font-size:.85rem;color:#555;margin:6px 0 4px}',
    '.tm-ba-fila{display:flex;flex-wrap:wrap;gap:6px}',
    '.tm-ba-b{font:inherit;font-size:.95rem;font-weight:700;min-height:44px;min-width:44px;padding:6px 12px;border:1px solid #d8d0b8;background:#f5f2ea;color:#1a1a1a;border-radius:6px;cursor:pointer}',
    '.tm-ba-b[aria-pressed="true"]{background:#1a1a1a;color:#fff;border-color:#1a1a1a}',
    '.tm-ba-b:focus-visible,.tm-ba-play:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}',
    '.tm-ba-res{margin-top:18px;border-top:1px solid #e8e0cc;padding-top:14px}',
    '.tm-ba-tit{font-size:1.25rem;font-weight:800;margin:0 0 8px}',
    '.tm-ba-datos{display:grid;grid-template-columns:max-content 1fr;gap:4px 14px;margin:0 0 10px;font-size:.95rem}',
    '.tm-ba-datos dt{font-weight:700}.tm-ba-datos dd{margin:0}',
    '.tm-ba-chips{list-style:none;display:flex;flex-wrap:wrap;gap:8px 14px;padding:0;margin:6px 0 0;font-size:.92rem}',
    '.tm-ba-chips li{display:flex;align-items:center;gap:6px}.tm-ba-pt{width:12px;height:12px;border-radius:50%;display:inline-block}',
    '.tm-ba-pent{min-height:150px;display:flex;align-items:center;justify-content:center;overflow-x:auto}',
    '.tm-ba-pent svg{max-width:100%;height:auto}',
    '.tm-ba-cols{display:grid;grid-template-columns:1fr;gap:18px;margin-top:10px}.tm-ba-col{min-width:0}',
    '.tm-ba .tm-ba-h{font-size:1.05rem;font-weight:800;margin:0 0 8px}',
    '.tm-ba-piano .tm-ai-piano{width:100%;max-width:440px;height:auto;display:block}',
    '.tm-ba-gtr{display:flex;flex-wrap:wrap;gap:10px}',
    '.tm-ba-fig{margin:0;flex:0 1 150px;background:#fdfcf9;border:1px solid #e8e0cc;border-radius:8px;padding:8px;display:flex;flex-direction:column;align-items:center;gap:6px}',
    '.tm-ba-fig figcaption{font-size:.85rem;font-weight:700;text-align:center}.tm-ba-fig svg{width:100%;max-width:170px;height:auto}',
    '.tm-ba-ley{font-size:.88rem;color:#444;margin:8px 0 0}',
    '.tm-ba-bts{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0}',
    '.tm-ba-play{font:inherit;font-weight:800;padding:10px 16px;border:none;border-radius:6px;background:#1a1a1a;color:#fff;cursor:pointer;min-height:44px}',
    '.tm-ba-play.tm-sec{background:#f5f2ea;color:#1a1a1a;border:1px solid #d8d0b8}.tm-ba-gb{padding:8px 12px;font-size:.92rem;margin-top:auto}',
    '.tm-ba-mas{margin:14px 0 0;font-weight:700}',
    '.tm-ba-nota{font-size:.88rem;color:#444}',
    '.tm-ba-irp{display:none;margin:14px 0 0}',
    '@media (max-width:700px){.tm-ba-irp{display:block}}',
    '@media(min-width:900px){.tm-ba-cols{grid-template-columns:minmax(0,2fr) minmax(0,3fr)}}',
    '@media(max-width:520px){.tm-ba{padding:16px}.tm-ba-datos{grid-template-columns:1fr}.tm-ba-datos dt{margin-top:6px}}'
  ].join('');

  function monta(el) {
    var q = new URLSearchParams(location.search);
    var est = { tipo: INFO[q.get('t')] ? q.get('t') : 'M', raiz: q.get('r') || 'C', inv: Math.max(0, parseInt(q.get('i'), 10) || 0) };
    var grupos = GRUPOS.map(function (g) {
      return '<p class="tm-ba-sub">' + g.nombre + '</p><div class="tm-ba-fila">' + g.tipos.map(function (t) {
        return '<button type="button" class="tm-ba-b" data-t="' + t + '" aria-pressed="false">' + esc(INFO[t].nombre) + '</button>';
      }).join('') + '</div>';
    }).join('');
    el.innerHTML = '<div role="group" aria-labelledby="tm-ba-lt"><p class="tm-ba-g" id="tm-ba-lt">1. ' + T('Tipo de acorde', 'Chord type') + '</p>' + grupos + '</div>' +
      '<div role="group" aria-labelledby="tm-ba-lr"><p class="tm-ba-g" id="tm-ba-lr">2. ' + T('Nota fundamental', 'Root note') + '</p><div class="tm-ba-fila tm-ba-raices"></div></div>' +
      '<div role="group" aria-labelledby="tm-ba-li"><p class="tm-ba-g" id="tm-ba-li">3. ' + T('Posición', 'Position') + '</p><div class="tm-ba-fila tm-ba-invs"></div></div>' +
      '<p class="tm-ba-irp"><button type="button" class="tm-ba-play tm-ba-ir">' + T('Ver el acorde ↓', 'See the chord ↓') + '</button></p>' +
      '<div class="tm-ba-res" aria-live="polite"><h2 class="tm-ba-tit"></h2><dl class="tm-ba-datos"></dl></div>' +
      '<div class="tm-ba-pent"><span>' + T('Cargando el pentagrama…', 'Loading the staff…') + '</span></div>' +
      '<ul class="tm-ba-chips" aria-label="' + T('Función de cada nota', 'Role of each note') + '"></ul>' +
      '<div class="tm-ba-cols"><div class="tm-ba-col"><h3 class="tm-ba-h">' + T('Piano', 'Piano') + '</h3><div class="tm-ba-piano"></div><p class="tm-ba-ley tm-ba-lp"></p>' +
      '<p class="tm-ba-bts"><button type="button" class="tm-ba-play" data-a="bloque">▶ ' + T('Escuchar el acorde', 'Listen to the chord') + '</button>' +
      '<button type="button" class="tm-ba-play tm-sec" data-a="arpegio">▶ ' + T('Escuchar en arpegio', 'Listen as an arpeggio') + '</button></p></div>' +
      '<div class="tm-ba-col"><h3 class="tm-ba-h">' + T('Guitarra', 'Guitar') + '</h3><div class="tm-ba-gtr"></div>' +
      '<p class="tm-ba-ley">' + T('En estado fundamental (la fundamental en el bajo). Números = dedos de la mano izquierda · ○ cuerda al aire · × no se toca · 8.º = traste donde empieza el diagrama. Debajo, la nota de cada cuerda.',
        'In root position (root in the bass). Numbers = left-hand fingers · ○ open string · × not played · 8fr = fret where the diagram starts. Below, the note on each string.') + '</p></div></div>' +
      '<p class="tm-ba-mas"></p>';
    var cur = null, posGtr = [];

    function raizActual() {
      var lista = A.RAICES_BUSC[est.tipo];
      var r = lista.filter(function (x) { return clave(x) === est.raiz; })[0];
      if (!r) {   // la enarmónica de esa nota, si este tipo no la ofrece (p. ej. D♭ disminuido → C♯ disminuido)
        var b = (est.raiz.match(/^[A-G]/) || ['C'])[0], alt = /s$/.test(est.raiz) ? 1 : /b$/.test(est.raiz) ? -1 : 0;
        var p0 = A.pc(A.SEMI[b] + alt);
        r = lista.filter(function (x) { return A.pc(A.SEMI[x[0]] + x[1]) === p0; })[0] || lista[0];
        est.raiz = clave(r);
      }
      return r;
    }

    function pinta() {
      var raiz = raizActual(), I = INFO[est.tipo], INV = A.TIPOS[est.tipo].iv.length === 3 ? INV3 : INV4;
      if (est.inv >= INV.length) est.inv = 0;
      el.querySelectorAll('[data-t]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-t') === est.tipo)); });
      el.querySelector('.tm-ba-raices').innerHTML = A.RAICES_BUSC[est.tipo].map(function (r) {
        return '<button type="button" class="tm-ba-b" data-r="' + clave(r) + '" aria-pressed="' + (clave(r) === est.raiz) + '">' + esc(nombreRaiz(r)) + '</button>';
      }).join('');
      el.querySelector('.tm-ba-invs').innerHTML = INV.map(function (p, i) {
        return '<button type="button" class="tm-ba-b" data-i="' + i + '" aria-pressed="' + (i === est.inv) + '">' + esc(p.n) + '</button>';
      }).join('');
      var v = voces(est.tipo, raiz, est.inv);
      cur = v;
      var cifs = I.suf.map(function (s) { return cifRaiz(raiz) + s; });
      var bajo = v.rot[0], cBajo = est.inv ? cifs[0] + '/' + bajo.L + ACC[bajo.alt] : '';
      el.querySelector('.tm-ba-tit').textContent = nombreAcorde(est.tipo, raiz) + ' (' + cifs[0] + ')';
      el.querySelector('.tm-ba-datos').innerHTML =
        '<dt>' + T('Notas', 'Notes') + '</dt><dd>' + esc(v.notas.map(A.nombre).join(' – ')) + (est.inv ? ' · ' + T('de grave a agudo: ', 'low to high: ') + esc(v.rot.map(A.nombre).join(' – ')) : '') + '</dd>' +
        '<dt>' + T('Intervalos sobre la fundamental', 'Intervals above the root') + '</dt><dd>' + esc(I.ints.join(' · ')) + '</dd>' +
        '<dt>' + T('Cifrado americano', 'Chord symbol') + '</dt><dd><strong>' + esc(cifs[0]) + '</strong>' + (cifs.length > 1 ? ' (' + T('también ', 'also ') + esc(cifs.slice(1).join(', ')) + ')' : '') +
          (est.inv ? ' · ' + T('en esta posición: ', 'in this position: ') + '<strong>' + esc(cBajo) + '</strong>' : '') +
          '</dd>' +
          (EN ? '' : '<dt>Cifrado español</dt><dd><strong>' + esc(nombreRaiz(raiz) + I.es) + '</strong> <span class="tm-ba-nota">(con el nombre de la nota; no hay una norma única)</span></dd>') +
        '<dt>' + T('Cifrado de bajo', 'Figured bass') + '</dt><dd>' + esc(INV[est.inv].n) + ': <strong>' + INV[est.inv].c + '</strong> <span class="tm-ba-nota">' + T('(cifra de la posición; las alteraciones dependen de la tonalidad)', '(figures for the position; any accidentals depend on the key)') + '</span></dd>';
      el.querySelector('.tm-ba-chips').innerHTML = v.notas.map(function (n, k) {
        return '<li><span class="tm-ba-pt" style="background:' + COLORES[k] + '"></span><span><strong>' + ROLES[k] + '</strong>: ' + esc(A.nombre(n)) + '</span></li>';
      }).join('');
      el.querySelector('.tm-ba-piano').innerHTML = v.piano.svg;
      el.querySelector('.tm-ba-lp').textContent = est.inv ? T('Las teclas marcadas, de grave a agudo, en la posición elegida.', 'The marked keys, low to high, in the chosen position.') :
        T('Números = dedos de la mano derecha (1 = pulgar).', 'Numbers = right-hand fingers (1 = thumb).');
      posGtr = A.posiciones(raiz, est.tipo);
      el.querySelector('.tm-ba-gtr').innerHTML = posGtr.map(function (pos, i) {
        return '<figure class="tm-ba-fig"><figcaption>' + pos.titulo + '</figcaption>' + A.diagrama(pos, v.notas) +
          '<button type="button" class="tm-ba-play tm-sec tm-ba-gb" data-g="' + i + '" aria-label="' + esc(T('Escuchar en la guitarra: ', 'Listen on guitar: ') + pos.titulo) + '">▶ ' + T('Escuchar', 'Listen') + '</button></figure>';
      }).join('');
      el.querySelector('.tm-ba-mas').innerHTML = '<a href="' + (EN ? I.pagEn : I.pag) + '">' + T('Más sobre ', 'More about ') + I.mas + ' →</a>';
      redibuja();
    }

    function dibuja() {
      var v = cur, raiz = raizActual(), pent = el.querySelector('.tm-ba-pent');
      var alt = el.querySelector('.tm-ba-tit').textContent + ', ' + (A.TIPOS[est.tipo].iv.length === 3 ? INV3 : INV4)[est.inv].n.toLowerCase() + T(', en el pentagrama: ', ', on the staff: ') + v.rot.map(A.nombre).join(', ');
      var fila = { pentagramas: [{ clave: 'sol', compases: [[{ notas: v.voz.map(function (x) { return { key: x.tecla, color: COLORES[x.rol] }; }), d: 'w' }]] }] };
      window.tmNotacion.dibujar(pent, fila, { escala: 1.5, separacion: 0.15, noLineal: 0.2, id: 'ba', alt: alt }).catch(function () {
        pent.innerHTML = '<span>' + T('No se ha podido dibujar el pentagrama. Notas: ', 'The staff could not be drawn. Notes: ') + esc(v.rot.map(A.nombre).join(', ')) + '</span>';
      });
      void raiz;
    }
    var visto = false, redibuja = function () { if (visto) diferido(); };
    var diferido = window.tmNotacion.diferido(dibuja);

    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.classList.contains('tm-ba-ir')) { el.querySelector('.tm-ba-res').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      if (b.hasAttribute('data-t')) { est.tipo = b.getAttribute('data-t'); pinta(); }
      else if (b.hasAttribute('data-r')) { est.raiz = b.getAttribute('data-r'); pinta(); }
      else if (b.hasAttribute('data-i')) { est.inv = +b.getAttribute('data-i'); pinta(); }
      else if (b.hasAttribute('data-a')) A.pianoSuena(cur.piano.midis, b.getAttribute('data-a') === 'arpegio');
      else if (b.hasAttribute('data-g')) {
        var pos = posGtr[+b.getAttribute('data-g')];
        A.rasguea(pos.f.map(function (f, c) { return f == null ? null : A.AIRE[c] + f; }).filter(function (x) { return x != null; }));
      }
    });
    pinta();
    /* Verovio (1,7 MB) solo cuando el pentagrama está a punto de verse */
    var pent = el.querySelector('.tm-ba-pent');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); visto = true; dibuja(); } }, { rootMargin: '300px' });
      io.observe(pent);
    } else { visto = true; dibuja(); }
  }

  function init() {
    var els = document.querySelectorAll('.tm-ba'); if (!els.length) return;
    if (!document.getElementById('tm-ba-css')) { var st = document.createElement('style'); st.id = 'tm-ba-css'; st.textContent = CSS; document.head.appendChild(st); }
    Array.prototype.forEach.call(els, monta);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.tmBuscadorAcordes = { voces: voces, INFO: INFO, nombreAcorde: nombreAcorde };
})();
