/* «Escucha el 6/8: en 2, en 6 y frente al 3/4»
   /diccionario-musical/compases/compas-de-6-8/ y /en/music-dictionary/time-signatures/6-8-time/

   Las mismas seis corcheas, tres maneras de oírlas: el 6/8 contado en 2 (golpe
   cada tres corcheas), el 6/8 contado en 6 (golpe en cada corchea, apoyos en la
   1 y la 4) y el 3/4 (golpe cada dos corcheas). Suenan cuatro compases con el
   metrónomo y la cuenta se ilumina debajo de la partitura. La partitura es una
   de las imágenes de Verovio que ya usan las páginas del 6/8 y del 3/4.

   El tempo se fija en la corchea, igual en los tres modos, para que solo cambie
   la agrupación: ♪ = 180 es ♩. = 60 en 6/8 y ♩ = 90 en 3/4. El rango baja a
   ♪ = 72 para poder oír el 6/8 lento, que es cuando se cuenta en 6.

   Audio: tmPiano.playEvents (assets/js/tm-piano-audio.js). */
(function () {
  'use strict';

  var EN = document.documentElement.lang === 'en';
  var SOL4 = 67;
  var COMPASES = 4;
  var IMG = '/assets/img/notacion/compases/';
  // centro de cada corchea en las dos imágenes, en % de su anchura (medido en los SVG)
  var X = [35.7, 46.4, 57.1, 67.8, 78.5, 89.1];

  // golpes: corcheas donde suena el metrónomo; cuenta: lo que se lee en cada corchea;
  // fuertes: corcheas que se marcan en la cuenta
  var MODOS = {
    dos: {
      golpes: [0, 3], fuertes: [0, 3],
      cuenta: ['1', '·', '·', '2', '·', '·'],
      img: ['compas-6-8-subdivision.svg', 257,
        EN ? 'Six eighth notes in 6/8 grouped in two groups of three (3+3)' : 'Seis corcheas en 6/8 agrupadas en dos grupos de tres (3+3)']
    },
    seis: {
      golpes: [0, 1, 2, 3, 4, 5], fuertes: [0, 3],
      cuenta: ['1', '2', '3', '4', '5', '6'],
      img: null   // la misma que «dos»
    },
    tres: {
      golpes: [0, 2, 4], fuertes: [0, 2, 4],
      cuenta: EN ? ['1', '&', '2', '&', '3', '&'] : ['1', 'y', '2', 'y', '3', 'y'],
      img: ['compas-3-4-subdivision.svg', 258,
        EN ? 'Six eighth notes in 3/4 grouped in twos (2+2+2)' : 'Seis corcheas en 3/4 agrupadas de dos en dos (2+2+2)']
    }
  };
  MODOS.seis.img = MODOS.dos.img;

  function texto(modo, c) {
    var pc = c / 3, n = c / 2;
    if (EN) {
      if (modo === 'dos') return '<strong>6/8 in 2:</strong> compound duple meter: two beats per measure, one every three eighth notes (each beat divides into three). Each beat is a dotted quarter note (♩. = ' + pc + '). This is how 6/8 is felt at a moderate or fast tempo.';
      if (modo === 'seis') return '<strong>6/8 in 6:</strong> a click on every eighth note, with the main accent on 1 and a lighter one on 4. You count it this way at a slow tempo, to place every note (lower the tempo to hear it). As soon as the tempo goes up, it is felt in two again.';
      return '<strong>3/4:</strong> simple triple meter: the same six eighth notes, grouped in twos. Three beats per measure, one per quarter note (♩ = ' + n + '). Compare it with 6/8: here the beat is in three and divides into two, as in a waltz.';
    }
    if (modo === 'dos') return '<strong>6/8 en 2:</strong> compás compuesto binario: dos pulsos por compás, uno cada tres corcheas (subdivisión ternaria). Cada pulso es una negra con puntillo (♩. = ' + pc + '). Así se siente el 6/8 a tempo moderado o rápido.';
    if (modo === 'seis') return '<strong>6/8 en 6:</strong> una marca en cada corchea, con el apoyo principal en la 1 y otro más suave en la 4. Se cuenta así a tempo lento, para colocar cada nota (baja el tempo para oírlo); en cuanto el tempo sube, vuelve a sentirse en 2.';
    return '<strong>3/4:</strong> compás simple ternario: las mismas seis corcheas, agrupadas de dos en dos. Tres pulsos por compás, uno por negra (♩ = ' + n + '). Compáralo con el 6/8: aquí el pulso es de tres y la subdivisión, binaria, como en el vals.';
  }

  function montar(raiz) {
    var botones = Array.prototype.slice.call(raiz.querySelectorAll('button[data-modo]'));
    var img = raiz.querySelector('.tm-seisocho-img');
    var cuenta = raiz.querySelector('.tm-seisocho-cuenta');
    var info = raiz.querySelector('.tm-seisocho-info');
    var play = raiz.querySelector('.tm-seisocho-play');
    var rango = raiz.querySelector('input[type=range]');
    var salida = raiz.querySelector('output');
    if (!botones.length || !img || !cuenta || !info || !play || !rango) return;
    var modo = 'dos', anim = null, sonando = false, turno = 0;

    function corchea() { return Number(rango.value) || 180; }

    function pintar() {
      var m = MODOS[modo];
      botones.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-modo') === modo ? 'true' : 'false'); });
      if (img.getAttribute('src').indexOf(m.img[0]) < 0) {
        img.setAttribute('src', IMG + m.img[0]);
        img.setAttribute('width', m.img[1]);
      }
      img.setAttribute('alt', m.img[2]);
      var html = '';
      for (var k = 0; k < 6; k++) {
        html += '<span' + (m.fuertes.indexOf(k) >= 0 ? ' class="fuerte"' : '') + ' style="left:' + X[k] + '%">' + m.cuenta[k] + '</span>';
      }
      cuenta.innerHTML = html;
      info.innerHTML = texto(modo, corchea());
    }

    function celdas() { return cuenta.querySelectorAll('span'); }

    function parar() {
      turno++;
      if (window.tmPiano) window.tmPiano.stopAll();
      if (anim) cancelAnimationFrame(anim);
      anim = null;
      sonando = false;
      Array.prototype.forEach.call(celdas(), function (s) { s.classList.remove('activo'); });
      play.textContent = EN ? 'Listen' : 'Escuchar';
      play.classList.remove('tm-seisocho-play--parar');
    }

    function tocar() {
      parar();
      if (!window.tmPiano || !window.tmPiano.playEvents) return;
      var m = MODOS[modo], c = 60 / corchea(), ev = [], total = COMPASES * 6;
      for (var k = 0; k < total; k++) {
        var p = k % 6, t = k * c;
        if (m.golpes.indexOf(p) >= 0) {
          // en «seis» las corcheas que no son tiempo van más suaves
          var vel = p === 0 ? 1 : (m.fuertes.indexOf(p) >= 0 ? 0.8 : 0.5);
          ev.push({ click: true, acento: p === 0, when: t, vel: vel });
        }
        ev.push({ midi: SOL4, when: t, dur: c * 0.85, vel: p === 0 ? 1 : (m.fuertes.indexOf(p) >= 0 ? 0.8 : 0.55) });
      }
      ev.push({ click: true, acento: true, when: total * c });   // el 1 del compás siguiente: ahí acaba
      sonando = true;
      var mio = turno;
      play.textContent = EN ? 'Stop' : 'Parar';
      play.classList.add('tm-seisocho-play--parar');
      window.tmPiano.playEvents(ev).then(function (ok) {
        if (mio !== turno || !ok) return;
        var t0 = performance.now() + 60, fin = total * c * 1000, cs = celdas();
        (function paso() {
          if (mio !== turno) return;
          var t = performance.now() - t0;
          if (t >= fin) { parar(); return; }
          var cual = t < 0 ? -1 : Math.floor(t / (c * 1000)) % 6;
          for (var s = 0; s < cs.length; s++) cs[s].classList.toggle('activo', s === cual);
          anim = requestAnimationFrame(paso);
        })();
      });
    }

    botones.forEach(function (b) {
      b.addEventListener('click', function () {
        var seguir = sonando;
        modo = b.getAttribute('data-modo');
        parar();
        pintar();
        if (seguir) tocar();
      });
    });
    play.addEventListener('click', function () { if (sonando) parar(); else tocar(); });
    rango.addEventListener('input', function () {
      if (salida) salida.textContent = rango.value;
      info.innerHTML = texto(modo, corchea());
      if (sonando) parar();
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) parar(); });
    pintar();
  }

  function iniciar() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-tm-seisocho]'), montar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
