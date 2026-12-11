/* Armonía cromática — explorador y figuras de /diccionario-musical/armonia-avanzada/… (y /en/music-dictionary/advanced-harmony/…)

   1. EXPLORADOR: <div class="tm-ac" data-tipo="secundarias|prestados|napolitana|sextas" data-ini="V7-V"></div>
      Eliges la progresión y la tonalidad; se dibuja a cuatro voces (Verovio, solo cuando se va a ver) con el cifrado debajo,
      las notas ajenas a la tonalidad en rojo, qué hace cada voz al salir del acorde cromático, el audio (piano) y, si existe,
      la misma progresión con el acorde diatónico en su lugar para comparar.
   2. FIGURAS FIJAS: <figure class="tm-ac-fig" data-ac="V7-V" data-ton="C"> (SVG hecho al construir con tools/gen-armonia-cromatica.js)
      reciben aquí su botón ▶.
   Los datos y las voces salen de armonia-cromatica-datos.js (tmAC), auditado por tools/verificar-armonia-cromatica.js. */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en';
  var LANG = EN ? 'en' : 'es';
  var T = function (es, en) { return EN ? en : es; };
  var AC = window.tmAC;
  if (!AC) return;

  var VOCES = EN ? ['Bass', 'Tenor', 'Alto', 'Soprano'] : ['Bajo', 'Tenor', 'Contralto', 'Soprano'];
  /* el CSS está en assets/css/style.css (sección «Armonía cromática»): las partituras fijas lo necesitan aunque no cargue este script */

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function sinOct(k) { return AC.nombreNota(k, LANG).replace(/\d+$/, ''); }
  function notasUnicas(ac) {
    var vistas = {}, r = [];
    ac.notas.forEach(function (n) { var s = sinOct(n.key); if (!vistas[s]) { vistas[s] = 1; r.push({ s: s, crom: n.crom, dest: n.dest }); } });
    return r;
  }
  function filaCifrados(real, op) {
    op = op || {};
    return real.acordes.map(function (a, i) {
      var c = op.gemelo === i && a.gemelo ? a.gemelo.cif : a.cif;
      return { html: AC.cifHtml(c), voz: AC.cifVoz(c, LANG), foco: a.crom && op.gemelo !== i };
    });
  }
  /* coloca los cifrados debajo de cada acorde, en las posiciones medidas en el SVG */
  function ponerCifrados(caja, svgTxt, cifs) {
    var xs = AC.posiciones(svgTxt);
    caja.innerHTML = cifs.map(function (c, i) {
      var x = xs[i] == null ? (i + 0.5) / cifs.length : xs[i];
      return '<span class="tm-ac-cif' + (c.foco ? ' tm-ac-foco' : '') + '" style="left:' + (x * 100).toFixed(2) + '%">' + c.html + '</span>';
    }).join('');
  }
  function textoAlt(real, op) {
    op = op || {};
    var partes = real.acordes.map(function (a, i) {
      var ac = op.gemelo === i && a.gemelo ? a.gemelo : a;
      return AC.cifVoz(ac.cif, LANG) + ' (' + ac.notas.map(function (n) { return AC.nombreNota(n.key, LANG); }).join(', ') + ')';
    });
    return T('Progresión a cuatro voces en ', 'Four-part progression in ') + real.ton.nombre[LANG] + T(' (notas del bajo a la soprano): ', ' (notes from bass to soprano): ') + partes.join('; ') + '.';
  }
  function tocar(real, op, btn) {
    var piano = window.tmPiano;
    if (!piano || !piano.playEvents) return;
    if (btn) { btn.disabled = true; setTimeout(function () { btn.disabled = false; }, real.acordes.length * 1500 + 300); }
    piano.playEvents(AC.eventos(real, op));
  }

  /* ---------- explorador ---------- */
  var cuenta = 0;
  function montar(el) {
    var uid = 'ac' + (++cuenta);
    var tipo = el.getAttribute('data-tipo') || 'secundarias';
    // data-tipo: secundarias | prestados | napolitana | sextas | todos (las cuatro cromáticas) | novena | extendido (o varios, con comas)
    var tipos = tipo === 'todos' ? ['secundarias', 'prestados', 'napolitana', 'sextas'] : tipo.split(',');
    var lista = AC.PLANTILLAS.filter(function (p) { return tipos.indexOf(p.tipo) >= 0; });
    if (!lista.length) return;
    var novena = lista.every(function (p) { return p.tipo === 'novena' || p.tipo === 'extendido'; });
    var ini = AC.plantilla(el.getAttribute('data-ini'));
    var estado = { pl: ini && lista.indexOf(ini) >= 0 ? ini : lista[0], ton: null, gemelo: false };
    estado.ton = el.getAttribute('data-ton') || (estado.pl.modo === 'M' ? 'C' : 'cm');

    var botonesPl = lista.map(function (p, i) {
      var r = AC.realizar(p, p.modo === 'M' ? 'C' : 'cm', LANG), foco = r.acordes.filter(function (a) { return a.crom; })[0];
      return '<button type="button" class="tm-ac-btn" data-pl="' + i + '" aria-pressed="false" aria-label="' + esc(AC.cifVoz(foco.cif, LANG) + ', ' + p.nombre[LANG]) + '"><span class="tm-ac-cif" style="position:static;transform:none;padding:0">' + AC.cifHtml(foco.cif) + '</span>'
        + (p.modo === 'm' && lista.some(function (q) { return q.modo === 'M'; }) ? '<small>' + T('(menor)', '(minor)') + '</small>' : '') + '</button>';
    }).join('');
    el.innerHTML =
      '<p class="tm-ac-titulo">' + T('Explorador: escucha el acorde en su progresión', 'Explorer: hear the chord in its progression') + '</p>' +
      '<p class="tm-ac-ayuda">' + (novena
        ? (lista.every(function (p) { return p.tipo === 'extendido'; }) ? T('Elige la tonalidad. La trecena sale en rojo, igual que las notas que no son de la tonalidad; debajo, qué hace cada voz al salir del acorde.', 'Choose the key. The thirteenth is shown in red, like notes that do not belong to the key; below, what each voice does as it leaves the chord.') : lista.every(function (p) { return p.tipo === 'novena'; }) ? T('Elige el acorde y la tonalidad. La novena sale en rojo, igual que las notas que no son de la tonalidad; debajo, qué hace cada voz al salir del acorde.', 'Choose the chord and the key. The ninth is shown in red, like notes that do not belong to the key; below, what each voice does as it leaves the chord.') : T('Elige el acorde y la tonalidad. La novena (o la trecena) sale en rojo, igual que las notas que no son de la tonalidad; debajo, qué hace cada voz al salir del acorde.', 'Choose the chord and the key. The ninth (or the thirteenth) is shown in red, like notes that do not belong to the key; below, what each voice does as it leaves the chord.'))
        : T('Elige el acorde y la tonalidad. Las notas que no son de la tonalidad salen en rojo; debajo, qué hace cada voz al salir del acorde.', 'Choose the chord and the key. Notes that do not belong to the key are shown in red; below, what each voice does as it leaves the chord.')) + '</p>' +
      (lista.length > 1 ? '<div class="tm-ac-grupo" id="' + uid + '_p">' + T('Acorde', 'Chord') + '</div><div class="tm-ac-filab" role="group" aria-labelledby="' + uid + '_p">' + botonesPl + '</div>' : '') +
      '<div class="tm-ac-grupo" id="' + uid + '_t">' + T('Tonalidad', 'Key') + '</div><div class="tm-ac-filab tm-ac-tons" role="group" aria-labelledby="' + uid + '_t"></div>' +
      '<div class="tm-ac-pent"><span class="tm-ac-cargando">' + T('Cargando la partitura…', 'Loading the score…') + '</span></div>' +
      '<dl class="tm-ac-datos" aria-live="polite"></dl>' +
      '<div class="tm-ac-audio"><button type="button" class="tm-ac-play" data-a="tocar">▶ ' + T('Escuchar', 'Play') + '</button>' +
      '<button type="button" class="tm-ac-play tm-sec" data-a="gemelo" aria-pressed="false" hidden>' + (novena ? T('Comparar con el V7 (sin novena)', 'Compare with V7 (no ninth)') : T('Comparar con el acorde diatónico', 'Compare with the diatonic chord')) + '</button></div>';

    var tons = el.querySelector('.tm-ac-tons'), pent = el.querySelector('.tm-ac-pent'), datos = el.querySelector('.tm-ac-datos');
    var bGem = el.querySelector('[data-a="gemelo"]');
    var real = null;

    function botonesTon() {
      tons.innerHTML = AC.tonalidadesDe(estado.pl.modo).map(function (t) {
        return '<button type="button" class="tm-ac-btn" data-ton="' + t.id + '" aria-pressed="' + (t.id === estado.ton) + '">' + esc(t.nombre[LANG].replace(/ (mayor|menor|major|minor)$/, EN ? '' : '')) + '</button>';
      }).join('');
    }
    function focoIdx() { for (var i = 0; i < real.acordes.length; i++) if (real.acordes[i].crom) return i; return -1; }
    function textos() {
      var f = focoIdx(), a = real.acordes[f], g = estado.gemelo && a.gemelo ? a.gemelo : null, ac = g || a, sig = real.acordes[f + 1];
      var notas = notasUnicas(ac).map(function (n) { return n.crom ? '<span class="tm-ac-crom">' + esc(n.s) + '</span>' : esc(n.s); }).join(' – ');
      var ajenas = notasUnicas(ac).filter(function (n) { return n.crom && !n.dest; }).map(function (n) { return n.s; });
      var ext = '', xd = ac.notas.filter(function (n) { return n.dest; })[0];
      if (xd) {
        var semi = ((xd.midi - ac.notas[0].midi) % 12 + 12) % 12;
        var nombreExt = semi === 9 ? T('trecena mayor', 'major thirteenth') : semi === 2 ? T('novena mayor', 'major ninth') : T('novena menor', 'minor ninth');
        ext = '<dt>' + (semi === 9 ? T('Trecena', 'Thirteenth') : T('Novena', 'Ninth')) + '</dt><dd><span class="tm-ac-crom">' + esc(sinOct(xd.key)) + '</span> (' + nombreExt + T(' sobre la fundamental, ', ' above the root, ') + esc(sinOct(ac.notas[0].key)) + ')</dd>';
      }
      var mov = '';
      if (sig) mov = [3, 2, 1, 0].map(function (v) {
        var x = ac.notas[v], y = sig.notas[v], d = y.midi - x.midi;
        var verbo = d > 0 ? T('sube a', 'rises to') : d < 0 ? T('baja a', 'falls to') : T('se mantiene', 'holds');
        return '<li>' + VOCES[v] + ': ' + (x.crom ? '<span class="tm-ac-crom">' + esc(sinOct(x.key)) + '</span>' : esc(sinOct(x.key))) + ' ' + verbo + (d ? ' ' + esc(sinOct(y.key)) : '') + '</li>';
      }).join('');
      var prog = real.acordes.map(function (x, i) { return AC.cifTexto(estado.gemelo && i === f && x.gemelo ? x.gemelo.cif : x.cif); }).join(' – ');
      datos.innerHTML =
        '<dt>' + T('Progresión', 'Progression') + '</dt><dd>' + esc(real.ton.nombre[LANG]) + ': ' + esc(prog) + '</dd>' +
        '<dt>' + (g ? (novena ? T('Sin novena', 'Without the ninth') : T('Acorde diatónico', 'Diatonic chord')) : esc(estado.pl.nombre[LANG])) + '</dt><dd>' + notas + '</dd>' +
        ext +
        '<dt>' + T('Ajenas a la tonalidad', 'Outside the key') + '</dt><dd>' + (ajenas.length ? esc(ajenas.join(', ')) : (estado.pl.id === 'm-V7-III' && !g ? T('ninguna: en menor, este acorde usa el 7.º grado natural (sin sensible)', 'none: in minor, this chord uses the natural 7th degree (no leading tone)') : T('ninguna', 'none'))) + '</dd>' +
        (sig ? '<dt>' + T('Al salir del acorde', 'Leaving the chord') + '</dt><dd><ul style="margin:0;padding-left:1.1em">' + mov + '</ul></dd>' : '');
    }
    function refrescar() {
      real = AC.realizar(estado.pl, estado.ton, LANG);
      el.querySelectorAll('[data-pl]').forEach(function (b) { b.setAttribute('aria-pressed', String(lista[+b.getAttribute('data-pl')] === estado.pl)); });
      tons.querySelectorAll('[data-ton]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ton') === estado.ton)); });
      var f = focoIdx(), hayGem = !!real.acordes[f].gemelo;
      bGem.hidden = !hayGem; if (!hayGem) estado.gemelo = false;
      bGem.setAttribute('aria-pressed', String(estado.gemelo));
      textos();
    }
    function dibujar() {
      var f = focoIdx(), op = { gemelo: estado.gemelo ? f : -1 };
      var fila = AC.fila(real, op);
      var tmp = document.createElement('div');
      window.tmNotacion.dibujar(tmp, fila, { escala: 1, separacion: 0.3, noLineal: 0.6, margenIzq: 60, id: uid, alt: textoAlt(real, op) }).then(function (r) {
        pent.innerHTML = '<div class="tm-ac-score">' + r.svg + '<div class="tm-ac-cifs" aria-hidden="true"></div></div>';
        var svg = pent.querySelector('svg'); svg.style.maxWidth = '100%'; svg.style.height = 'auto';
        ponerCifrados(pent.querySelector('.tm-ac-cifs'), r.svg, filaCifrados(real, op));
      }).catch(function () {
        pent.innerHTML = '<span class="tm-ac-cargando">' + T('No se ha podido dibujar la partitura.', 'The score could not be drawn.') + '</span>';
      });
    }
    var redibujar = window.tmNotacion.diferido ? window.tmNotacion.diferido(dibujar) : dibujar;
    function cambiar() { refrescar(); if (arrancado) redibujar(); }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-pl')) {
        var p = lista[+b.getAttribute('data-pl')];
        if (p.modo !== estado.pl.modo) estado.ton = p.modo === 'M' ? 'C' : 'cm';
        estado.pl = p; estado.gemelo = false; botonesTon(); cambiar();
      } else if (b.hasAttribute('data-ton')) { estado.ton = b.getAttribute('data-ton'); cambiar(); }
      else if (b.getAttribute('data-a') === 'gemelo') { estado.gemelo = !estado.gemelo; cambiar(); }
      else if (b.getAttribute('data-a') === 'tocar') tocar(real, { gemelo: estado.gemelo ? focoIdx() : -1 }, b);
    });
    botonesTon(); refrescar();
    var arrancado = false;
    function arrancar() { if (arrancado) return; arrancado = true; dibujar(); }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); arrancar(); } }, { rootMargin: '300px' });
      io.observe(el);
    } else arrancar();
  }

  /* ---------- figuras fijas: botón ▶ ---------- */
  function figura(fig) {
    var pl = AC.plantilla(fig.getAttribute('data-ac')), ton = fig.getAttribute('data-ton');
    if (!pl || fig.querySelector('.tm-play-scale')) return;
    var real = AC.realizar(pl, ton, LANG); if (!real) return;
    var btn = document.createElement('button');
    btn.className = 'tm-play-scale tm-play-scale--fig'; btn.type = 'button';
    btn.setAttribute('aria-label', T('Escuchar la progresión', 'Listen to the progression')); btn.textContent = '▶';
    btn.addEventListener('click', function () { tocar(real, {}, btn); });
    fig.classList.add('tm-has-play');
    fig.appendChild(btn);
  }

  function iniciar() {
    Array.prototype.forEach.call(document.querySelectorAll('.tm-ac'), montar);
    Array.prototype.forEach.call(document.querySelectorAll('figure.tm-ac-fig[data-ac]'), figura);
  }
  window.tmACui = { filaCifrados: filaCifrados, ponerCifrados: ponerCifrados, textoAlt: textoAlt, tocar: tocar, sinOct: sinOct, notasUnicas: notasUnicas };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
