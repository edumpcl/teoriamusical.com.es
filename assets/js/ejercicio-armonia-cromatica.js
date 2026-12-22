/* Ejercicio: ¿qué acorde cromático es? — /ejercicios/armonia-cromatica/ (y /en/exercises/chromatic-harmony/)

   <div class="tm-eac" data-nivel="secundarias|prestados|napolitana-sextas|todos"></div>
   Una progresión a cuatro voces en una tonalidad al azar; el acorde cromático va pintado en azul y con «?» en el cifrado.
   Se elige su cifrado entre cuatro; al responder se ve la solución (notas ajenas a la tonalidad en rojo), qué hace cada voz
   y se puede escuchar. Las progresiones son las de las páginas de teoría (armonia-cromatica-datos.js), auditadas en todas
   las tonalidades por tools/verificar-armonia-cromatica.js: cada respuesta del ejercicio está comprobada. */
(function () {
  'use strict';

  /* Reparte los elementos barajados y no repite ninguno hasta que han salido todos. Al volver a barajar,
     los últimos que han salido (un tercio) no pueden estar entre los primeros. */
  function mezclar(lista) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function crearBolsa(lista) {
    var cola = [], ultimos = [], n = Math.floor(lista.length / 3);
    return function () {
      if (!cola.length) {
        var a = mezclar(lista);
        var otros = a.filter(function (x) { return ultimos.indexOf(x) === -1; });
        var recientes = a.filter(function (x) { return ultimos.indexOf(x) !== -1; });
        cola = otros.slice(0, n).concat(mezclar(otros.slice(n).concat(recientes)));
      }
      var x = cola.shift();
      ultimos.push(x); if (ultimos.length > n) ultimos.shift();
      return x;
    };
  }

  var EN = document.documentElement.lang === 'en', LANG = EN ? 'en' : 'es';
  var T = function (es, en) { return EN ? en : es; };
  var AC = window.tmAC, UI = window.tmACui;
  if (!AC || !UI) return;

  var NIVELES = {
    secundarias: { tipos: ['secundarias'], nombre: T('Dominantes secundarias', 'Secondary dominants') },
    prestados: { tipos: ['prestados'], nombre: T('Acordes prestados', 'Borrowed chords') },
    'napolitana-sextas': { tipos: ['napolitana', 'sextas'], nombre: T('Napolitana y sextas aumentadas', 'Neapolitan and augmented sixths') },
    todos: { tipos: ['secundarias', 'prestados', 'napolitana', 'sextas'], nombre: T('Todos', 'All') }
  };
  var VOCES = EN ? ['Bass', 'Tenor', 'Alto', 'Soprano'] : ['Bajo', 'Tenor', 'Contralto', 'Soprano'];
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function azar(a) { return a[Math.floor(Math.random() * a.length)]; }
  function barajar(a) { var c = a.slice(); for (var i = c.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = c[i]; c[i] = c[j]; c[j] = t; } return c; }
  function foco(real) { for (var i = 0; i < real.acordes.length; i++) if (real.acordes[i].crom) return i; return -1; }

  var cuenta = 0;
  function montar(el) {
    var uid = 'eac' + (++cuenta);
    var nivel = NIVELES[el.getAttribute('data-nivel')] ? el.getAttribute('data-nivel') : 'secundarias';
    var estado = { nivel: nivel, real: null, f: -1, respondido: false, bien: 0, total: 0 };

    el.innerHTML =
      '<div class="tm-ac-grupo" id="' + uid + '_n">' + T('Nivel', 'Level') + '</div>' +
      '<div class="tm-ac-filab" role="group" aria-labelledby="' + uid + '_n">' + Object.keys(NIVELES).map(function (k) {
        return '<button type="button" class="tm-ac-btn" data-niv="' + k + '" aria-pressed="false">' + esc(NIVELES[k].nombre) + '</button>'; }).join('') + '</div>' +
      '<p class="tm-eac-enunciado" aria-live="polite"></p>' +
      '<div class="tm-ac-pent"><span class="tm-ac-cargando">' + T('Cargando la partitura…', 'Loading the score…') + '</span></div>' +
      '<div class="tm-ac-audio"><button type="button" class="tm-ac-play" data-a="tocar">▶ ' + T('Escuchar', 'Play') + '</button></div>' +
      '<div class="tm-ac-grupo" id="' + uid + '_o">' + T('¿Qué acorde es el marcado en azul?', 'Which chord is the one marked in blue?') + '</div>' +
      '<div class="tm-ac-filab tm-eac-ops" role="group" aria-labelledby="' + uid + '_o"></div>' +
      '<div class="tm-eac-fb" aria-live="polite"></div>' +
      '<div class="tm-ac-audio"><button type="button" class="tm-ac-play" data-a="sig" hidden>' + T('Siguiente', 'Next') + ' →</button></div>' +
      '<p class="tm-eac-marcador" aria-live="polite"></p>';
    var enun = el.querySelector('.tm-eac-enunciado'), pent = el.querySelector('.tm-ac-pent'), ops = el.querySelector('.tm-eac-ops');
    var fb = el.querySelector('.tm-eac-fb'), bSig = el.querySelector('[data-a="sig"]'), marcador = el.querySelector('.tm-eac-marcador');

    function plantillasNivel() { return AC.PLANTILLAS.filter(function (p) { return NIVELES[estado.nivel].tipos.indexOf(p.tipo) >= 0; }); }
    function etiquetaFoco(p) { var a = p.acordes.filter(function (x) { return x.crom; })[0]; return a.et[LANG]; }
    function textoEt(e) { return e.r + (e.f.length ? ' ' + e.f.join('/') : '') + (e.s || ''); }   // clave para comparar opciones

    var bolsas = {};
    function nueva() {
      var pls = plantillasNivel();
      if (!bolsas[estado.nivel]) bolsas[estado.nivel] = crearBolsa(pls);
      var pl = bolsas[estado.nivel]();
      var ton = azar(AC.tonalidadesDe(pl.modo));
      estado.real = AC.realizar(pl, ton.id, LANG); estado.f = foco(estado.real); estado.respondido = false;
      // opciones: la buena y tres cifrados distintos
      var buena = estado.real.acordes[estado.f].cif, claveBuena = textoEt(etiquetaFoco(pl));
      var vistos = {}; vistos[claveBuena] = 1;
      var otras = [];
      // primero las del mismo nivel y el mismo modo, luego cualquier otra del mismo modo; las del otro modo solo si faltan
      var mismo = function (p) { return p.modo === ton.modo; };
      var cromaticas = AC.PLANTILLAS.filter(function (p) { return NIVELES.todos.tipos.indexOf(p.tipo) >= 0; });   // nunca novenas
      barajar(pls.filter(mismo)).concat(barajar(cromaticas.filter(mismo)), barajar(pls), barajar(cromaticas)).forEach(function (p) {
        var k = textoEt(etiquetaFoco(p));
        if (vistos[k] || otras.length >= 3) return;
        var r = AC.realizar(p, p.modo === 'M' ? (ton.modo === 'M' ? ton.id : 'C') : (ton.modo === 'm' ? ton.id : 'am'), LANG);
        if (!r) return;
        vistos[k] = 1; otras.push(r.acordes[foco(r)].cif);
      });
      estado.opciones = barajar([{ cif: buena, ok: true }].concat(otras.map(function (c) { return { cif: c, ok: false }; })));
      enun.textContent = T('Tonalidad: ', 'Key: ') + estado.real.ton.nombre[LANG] + '.';
      ops.innerHTML = estado.opciones.map(function (o, i) {
        return '<button type="button" class="tm-ac-btn tm-eac-op" data-op="' + i + '" aria-label="' + esc(AC.cifVoz(o.cif, LANG)) + '"><span class="tm-ac-cif" style="position:static;transform:none;padding:0">' + AC.cifHtml(o.cif) + '</span></button>';
      }).join('');
      fb.innerHTML = ''; bSig.hidden = true;
      dibujar();
    }
    function dibujar() {
      var real = estado.real, f = estado.f, resp = estado.respondido;
      var fila = AC.fila(real, resp ? {} : { color: false, marca: f });
      var cifs = UI.filaCifrados(real).map(function (c, i) { return i === f && !resp ? { html: '<span class="tm-ac-rom">?</span>', voz: T('acorde por adivinar', 'chord to identify'), foco: true } : c; });
      var alt = resp ? UI.textoAlt(real) : T('Progresión a cuatro voces en ', 'Four-part progression in ') + real.ton.nombre[LANG] + T('; el acorde número ', '; chord number ') + (f + 1) + T(' es el que hay que identificar.', ' is the one to identify.');
      var tmp = document.createElement('div');
      window.tmNotacion.dibujar(tmp, fila, { escala: 1, separacion: 0.3, noLineal: 0.6, margenIzq: 60, id: uid, alt: alt }).then(function (r) {
        pent.innerHTML = '<div class="tm-ac-score">' + r.svg + '<div class="tm-ac-cifs"></div></div>';
        var svg = pent.querySelector('svg'); svg.style.maxWidth = '100%'; svg.style.height = 'auto';
        UI.ponerCifrados(pent.querySelector('.tm-ac-cifs'), r.svg, cifs);
      }).catch(function () { pent.innerHTML = '<span class="tm-ac-cargando">' + T('No se ha podido dibujar la partitura. Recarga la página.', 'The score could not be drawn. Reload the page.') + '</span>'; });
    }
    function responder(i) {
      if (estado.respondido) return;
      estado.respondido = true; estado.total++;
      var o = estado.opciones[i], real = estado.real, f = estado.f, a = real.acordes[f], sig = real.acordes[f + 1];
      if (o.ok) estado.bien++;
      ops.querySelectorAll('[data-op]').forEach(function (b, j) {
        b.disabled = true;
        if (estado.opciones[j].ok) b.setAttribute('aria-pressed', 'true');
        if (j === i && !o.ok) b.style.borderColor = '#b3261e';
      });
      var notas = UI.notasUnicas(a).map(function (n) { return n.crom ? '<span class="tm-ac-crom">' + esc(n.s) + '</span>' : esc(n.s); }).join(' – ');
      var mov = sig ? [3, 2, 1, 0].map(function (v) {
        var x = a.notas[v], y = sig.notas[v], d = y.midi - x.midi;
        return VOCES[v] + ': ' + esc(UI.sinOct(x.key)) + (d ? ' → ' + esc(UI.sinOct(y.key)) : ' =');
      }).join(' · ') : '';
      fb.innerHTML = '<p class="' + (o.ok ? 'tm-eac-bien' : 'tm-eac-mal') + '"><strong>' + (o.ok ? T('¡Correcto!', 'Correct!') : T('No. Es ', 'No. It is ') + esc(AC.cifTexto(a.cif)) + '.') + '</strong> '
        + esc(real.plantilla.nombre[LANG]) + ': ' + notas + '.</p>'
        + (mov ? '<p class="tm-eac-mov">' + T('Al salir del acorde: ', 'Leaving the chord: ') + mov + '</p>' : '');
      marcador.textContent = T('Aciertos: ', 'Score: ') + estado.bien + ' / ' + estado.total;
      bSig.hidden = false;
      dibujar();
      bSig.focus();
    }
    function ponerNivel(k) {
      estado.nivel = k; estado.bien = 0; estado.total = 0; marcador.textContent = '';
      el.querySelectorAll('[data-niv]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-niv') === k)); });
      nueva();
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-niv')) ponerNivel(b.getAttribute('data-niv'));
      else if (b.hasAttribute('data-op')) responder(+b.getAttribute('data-op'));
      else if (b.getAttribute('data-a') === 'sig') nueva();
      else if (b.getAttribute('data-a') === 'tocar' && estado.real) UI.tocar(estado.real, {}, b);
    });
    var arrancado = false;
    function arrancar() { if (arrancado) return; arrancado = true; ponerNivel(estado.nivel); }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); arrancar(); } }, { rootMargin: '300px' });
      io.observe(el);
    } else arrancar();
  }
  function iniciar() { Array.prototype.forEach.call(document.querySelectorAll('.tm-eac'), montar); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
