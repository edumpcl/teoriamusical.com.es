/* «Escucha cada figura» — /diccionario-musical/figuras-musicales/ y /en/music-dictionary/note-values/

   Las 7 figuras están ya en el HTML como botones con su imagen (SVG de Verovio,
   assets/img/notacion/figuras/), así que se ven aunque no haya JavaScript. Este
   script solo las hace sonar: al tocar una, suena un compás de 4/4 con el clic
   del metrónomo en cada tiempo y la figura repetida tantas veces como cabe en el
   compás (1 redonda, 2 blancas, 4 negras… 64 semifusas), con una barra que avanza
   a la vez. El tempo (negra = 60…120) cambia los segundos reales.

   Audio: tmPiano.playEvents (assets/js/tm-piano-audio.js), notas y clics con su
   momento exacto en el reloj de Web Audio. */
(function () {
  'use strict';

  var EN = document.documentElement.lang === 'en';
  var SOL4 = 67;   // la nota de las imágenes (2.ª línea en clave de sol)
  // [tiempos que dura, nombre, nombre en plural, imagen del silencio]
  var FIG = EN ? [
    [4, 'whole note', 'whole notes'], [2, 'half note', 'half notes'], [1, 'quarter note', 'quarter notes'],
    [0.5, 'eighth note', 'eighth notes'], [0.25, 'sixteenth note', 'sixteenth notes'],
    [0.125, 'thirty-second note', 'thirty-second notes'], [0.0625, 'sixty-fourth note', 'sixty-fourth notes']
  ] : [
    [4, 'redonda', 'redondas'], [2, 'blanca', 'blancas'], [1, 'negra', 'negras'], [0.5, 'corchea', 'corcheas'],
    [0.25, 'semicorchea', 'semicorcheas'], [0.125, 'fusa', 'fusas'], [0.0625, 'semifusa', 'semifusas']
  ];
  var SIL = ['redonda', 'blanca', 'negra', 'corchea', 'semicorchea', 'fusa', 'semifusa'];
  var TIEMPOS = EN ? ['4 beats', '2 beats', '1 beat', '½ beat', '¼ beat', '⅛ beat', '1/16 beat']
                   : ['4 tiempos', '2 tiempos', '1 tiempo', '½ tiempo', '¼ de tiempo', '⅛ de tiempo', '1/16 de tiempo'];

  function segundos(s) {
    var t = parseFloat(s.toPrecision(3));
    var txt = String(t);
    if (!EN) txt = txt.replace('.', ',');
    return txt + (EN ? (t === 1 ? ' second' : ' seconds') : (t === 1 ? ' segundo' : ' segundos'));
  }

  function montar(raiz) {
    var botones = Array.prototype.slice.call(raiz.querySelectorAll('button[data-fig]'));
    var rango = raiz.querySelector('input[type=range]');
    var salida = raiz.querySelector('output');
    var info = raiz.querySelector('.tm-figtabla-info');
    var barra = raiz.querySelector('.tm-figtabla-barra');
    if (!botones.length || !rango || !info || !barra) return;
    var actual = null, anim = null;

    raiz.classList.add('tm-figtabla--lista');
    var ctrl = raiz.querySelector('.tm-figtabla-ctrl');
    if (ctrl) ctrl.hidden = false;

    function bpm() { return Number(rango.value) || 60; }

    function pintarBarra(n) {
      // un segmento por figura; con 32 o 64 se dibujan finos pero se ven todos
      var html = '';
      for (var i = 0; i < n; i++) html += '<span></span>';
      barra.innerHTML = html;
      barra.setAttribute('data-n', n);
    }

    function explicar(i) {
      var f = FIG[i], n = Math.round(4 / f[0]), seg = f[0] * 60 / bpm();
      var img = '<img src="/assets/img/notacion/figuras/silencio-' + SIL[i] + '.svg" width="67" height="60" alt="' +
        (EN ? cap(f[1]).replace(' note', ' rest') : 'Silencio de ' + f[1]) + '" class="tm-figtabla-sil">';
      info.innerHTML = EN
        ? '<strong>' + cap(f[1]) + '</strong>: ' + TIEMPOS[i] + '. At ♩ = ' + bpm() + ' it lasts <strong>' + segundos(seg) + '</strong>. ' +
          (n === 1 ? 'It fills a whole 4/4 measure.' : n + ' ' + f[2] + ' fit in a 4/4 measure.') +
          ' <span class="tm-figtabla-silwrap">Its rest lasts the same: ' + img + '</span>'
        : '<strong>' + cap(f[1]) + '</strong>: ' + TIEMPOS[i] + '. A ♩ = ' + bpm() + ' dura <strong>' + segundos(seg) + '</strong>. ' +
          (n === 1 ? 'Llena un compás de 4/4 entero.' : 'En un compás de 4/4 caben ' + n + ' ' + f[2] + '.') +
          ' <span class="tm-figtabla-silwrap">Su silencio dura lo mismo: ' + img + '</span>';
    }

    function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

    function parar() {
      if (window.tmPiano) window.tmPiano.stopAll();
      if (anim) cancelAnimationFrame(anim);
      anim = null;
      Array.prototype.forEach.call(barra.children, function (s) { s.className = ''; });
      botones.forEach(function (b) { b.classList.remove('tm-figtabla-sonando'); });
      raiz.classList.remove('tm-figtabla--sonando');
    }

    function tocar(i) {
      parar();
      actual = i;
      botones.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      explicar(i);
      var f = FIG[i], n = Math.round(4 / f[0]), spb = 60 / bpm(), dur = f[0] * spb;
      pintarBarra(n);
      if (!window.tmPiano || !window.tmPiano.playEvents) return;
      var ev = [];
      for (var k = 0; k < 4; k++) ev.push({ click: true, acento: k === 0, when: k * spb });
      ev.push({ click: true, acento: true, when: 4 * spb });   // el 1 del compás siguiente: ahí acaba
      // la nota sostiene casi toda su duración, para que las repetidas se oigan separadas
      for (var j = 0; j < n; j++) ev.push({ midi: SOL4, when: j * dur, dur: Math.max(0.025, dur * (n === 1 ? 0.97 : n <= 8 ? 0.9 : 0.8)), vel: j === 0 ? 1 : 0.8 });
      botones[i].classList.add('tm-figtabla-sonando');
      raiz.classList.add('tm-figtabla--sonando');
      window.tmPiano.playEvents(ev).then(function (total) {
        if (actual !== i || !total) return;
        var t0 = performance.now() + 60, segs = barra.children, fin = 4 * spb * 1000;
        (function paso() {
          var t = performance.now() - t0;
          if (t >= fin) {
            Array.prototype.forEach.call(segs, function (s) { s.className = 'hecho'; });
            botones[i].classList.remove('tm-figtabla-sonando');
            raiz.classList.remove('tm-figtabla--sonando');
            anim = null;
            return;
          }
          var cual = t < 0 ? -1 : Math.floor(t / (dur * 1000));
          for (var s = 0; s < segs.length; s++) segs[s].className = s < cual ? 'hecho' : (s === cual ? 'activo' : '');
          anim = requestAnimationFrame(paso);
        })();
      });
    }

    botones.forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { tocar(Number(b.getAttribute('data-fig'))); });
    });
    rango.addEventListener('input', function () {
      if (salida) salida.textContent = rango.value;
      if (actual != null) { parar(); explicar(actual); }
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) parar(); });
    info.textContent = EN ? 'Tap a note value to hear it.' : 'Toca una figura para oírla.';
  }

  function iniciar() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-tm-figtabla]'), montar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
