/* Calculadora del puntillo — /diccionario-musical/puntillo/ y /en/music-dictionary/dotted-notes/

   Eliges figura, puntillo (uno o dos) y compás, y sale:
   - la figura con puntillo = la misma duración escrita con ligadura (SVG de Verovio en
     assets/img/notacion/figuras/, generados y verificados con tools/gen-puntillo-verovio.js);
   - la cuenta en tiempos del compás elegido (negra, blanca o negra con puntillo como tiempo);
   - dos botones para oírla sin puntillo y con puntillo sobre el pulso del compás.
   El HTML ya trae el resultado de «negra con puntillo en 2/4, 3/4 y 4/4» (se ve sin JavaScript);
   los selectores nacen ocultos y este script los muestra. Audio: tmPiano.playEvents. */
(function () {
  'use strict';

  var EN = document.documentElement.lang === 'en';
  var IMG = '/assets/img/notacion/figuras/';
  var SOL4 = 67;
  var U = 192;   // unidades por negra: así todas las fracciones son enteras (semifusa con doble puntillo incluida)
  var SLUG = ['redonda', 'blanca', 'negra', 'corchea', 'semicorchea', 'fusa', 'semifusa'];
  var NOM = EN ? ['whole note', 'half note', 'quarter note', 'eighth note', 'sixteenth note', 'thirty-second note', 'sixty-fourth note', '128th note']
               : ['redonda', 'blanca', 'negra', 'corchea', 'semicorchea', 'fusa', 'semifusa', 'garrapatea'];
  var VAL = [4 * U, 2 * U, U, U / 2, U / 4, U / 8, U / 16, U / 32];
  // compases: unidad del tiempo (en unidades), subdivisión audible (en tiempos ternarios), texto
  var COMPAS = {
    simple: { tiempo: U, sub: 0, caben: [[2, '2/4'], [3, '3/4'], [4, '4/4']], txt: EN ? 'In 2/4, 3/4 and 4/4 the beat is the quarter note' : 'En 2/4, 3/4 y 4/4 el tiempo es la negra' },
    partido: { tiempo: 2 * U, sub: 0, caben: [[2, '2/2']], txt: EN ? 'In 2/2 (cut time) the beat is the half note' : 'En 2/2 (compás partido) el tiempo es la blanca' },
    compuesto: { tiempo: 1.5 * U, sub: 3, caben: [[2, '6/8'], [3, '9/8'], [4, '12/8']], txt: EN ? 'In 6/8, 9/8 and 12/8 the beat is the dotted quarter note (three eighth notes)' : 'En 6/8, 9/8 y 12/8 el tiempo es la negra con puntillo (tres corcheas)' }
  };
  var UNICODE = { '1/2': '½', '1/3': '⅓', '2/3': '⅔', '1/4': '¼', '3/4': '¾', '1/6': '⅙', '5/6': '⅚', '1/8': '⅛', '3/8': '⅜', '5/8': '⅝', '7/8': '⅞' };

  function mcd(a, b) { return b ? mcd(b, a % b) : a; }
  /** n/d tiempos -> «1½», «¾», «7/12», «3» */
  function frac(n, d) {
    var g = mcd(n, d); n /= g; d /= g;
    var ent = Math.floor(n / d), r = n % d;
    if (!r) return String(ent);
    var f = r + '/' + d, fu = UNICODE[f] || f;
    if (!ent) return fu;
    return ent + (UNICODE[f] ? fu : ' ' + (EN ? 'and' : 'y') + ' ' + f);
  }
  function tiempos(n, d) {
    var t = frac(n, d), uno = n === d, menos = n < d;
    if (EN) return t + (uno ? ' beat' : menos ? ' of a beat' : ' beats');
    return t + (uno ? ' tiempo' : menos ? ' de tiempo' : ' tiempos');
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function nombreConPuntillo(i, p) {
    if (EN) return (p === 2 ? 'double-dotted ' : 'dotted ') + NOM[i];
    return NOM[i] + (p === 2 ? ' con doble puntillo' : ' con puntillo');
  }

  function montar(raiz) {
    var est = { fig: 2, p: 1, compas: 'simple' };
    var bSin = raiz.querySelector('[data-tocar="sin"]'), bCon = raiz.querySelector('[data-tocar="con"]');
    var img1 = raiz.querySelector('.tm-puncalc-dot');
    var img2 = raiz.querySelector('.tm-puncalc-lig');
    var igual = raiz.querySelector('.tm-puncalc-igual');
    var titulo = raiz.querySelector('.tm-puncalc-nombre');
    var cuenta = raiz.querySelector('.tm-puncalc-cuenta');
    var nota = raiz.querySelector('.tm-puncalc-nota');
    var grupos = raiz.querySelectorAll('[data-grupo]');
    if (!img1 || !img2 || !cuenta) return;
    Array.prototype.forEach.call(raiz.querySelectorAll('[hidden][data-js]'), function (el) { el.hidden = false; });

    function marcar() {
      Array.prototype.forEach.call(grupos, function (g) {
        var clave = g.getAttribute('data-grupo');
        Array.prototype.forEach.call(g.querySelectorAll('button'), function (b) {
          var v = b.getAttribute('data-v');
          b.setAttribute('aria-pressed', String(String(est[clave]) === v));
          // doble puntillo: hasta la semicorchea (más allá harían falta garrapateas)
          if (clave === 'p' && v === '2') b.disabled = est.fig > 4;
          if (clave === 'fig') b.disabled = est.p === 2 && Number(v) > 4;
        });
      });
    }

    function pintar() {
      var i = est.fig, p = est.p, c = COMPAS[est.compas];
      var partes = [VAL[i], VAL[i + 1]];
      if (p === 2) partes.push(VAL[i + 2]);
      var total = partes.reduce(function (a, b) { return a + b; }, 0);
      var nombres = partes.map(function (_, k) { return NOM[i + k]; });
      var dotted = nombreConPuntillo(i, p);
      img1.src = IMG + 'figura-' + SLUG[i] + (p === 2 ? '-doble-puntillo' : '-puntillo') + '.svg';
      img1.alt = cap(dotted);
      var hayLig = p === 1 ? i <= 5 : i <= 4;
      img2.hidden = igual.hidden = !hayLig;
      if (hayLig) {
        img2.src = IMG + 'ligadura-' + SLUG[i] + (p === 2 ? '-doble-puntillo' : '-puntillo') + '.svg';
        img2.alt = EN ? cap(nombres[0]) + ' tied to ' + nombres.slice(1).map(function (n) { return (/^[aeiou]/.test(n) ? 'an ' : 'a ') + n; }).join(' and ') : cap(nombres[0]) + ' ligada a ' + nombres.slice(1).join(' y ');
      }
      titulo.textContent = cap(dotted) + ' = ' + (EN ? nombres.join(' + ') : nombres.join(' + '));
      var sumandos = partes.map(function (v) { return frac(v, c.tiempo); }).join(' + ');
      cuenta.innerHTML = c.txt + ': ' + sumandos + ' = <strong>' + tiempos(total, c.tiempo) + '</strong>.';
      var avisos = [];
      if (!hayLig) avisos.push(EN
        ? 'Written with a tie it would need a 128th note (1/32 of a quarter-note beat), a value that is rarely used.'
        : 'Escrita con ligadura necesitaría una garrapatea (1/32 de tiempo de negra), una figura que casi no se usa.');
      // si dura más que el compás, que no parezca que se escribe así dentro de él
      var noCabe = c.caben.filter(function (x) { return total > x[0] * c.tiempo; }).map(function (x) { return x[1]; });
      if (noCabe.length) avisos.push(EN
        ? 'It does not fit in a measure of ' + noCabe.join(' or ') + ': in a score it would be written with ties across the bar lines.'
        : 'No cabe en un compás de ' + noCabe.join(' ni de ') + ': en una partitura se escribiría con ligaduras de un compás al siguiente.');
      nota.textContent = avisos.join(' ');
      nota.hidden = !avisos.length;
      if (bCon) bCon.textContent = EN ? (p === 2 ? 'Double-dotted' : 'Dotted') : (p === 2 ? 'Con doble puntillo' : 'Con puntillo');
      marcar();
    }

    function tocar(conPuntillo) {
      if (!window.tmPiano || !window.tmPiano.playEvents) return;
      window.tmPiano.stopAll();
      var i = est.fig, c = COMPAS[est.compas];
      var conP = VAL[i] + VAL[i + 1] + (est.p === 2 ? VAL[i + 2] : 0);
      var dur = conPuntillo ? conP : VAL[i];
      var beats = dur / c.tiempo;
      // el tiempo a 60 por minuto; si la nota con puntillo pasara de 5 s, más deprisa (el mismo tempo en los dos botones)
      var spb = Math.min(1, 5 / (conP / c.tiempo));
      var ev = [], n = Math.max(1, Math.ceil(beats - 1e-9));
      for (var k = 0; k <= n; k++) {
        ev.push({ click: true, acento: k === 0, when: k * spb });
        if (c.sub && k < n) for (var s = 1; s < c.sub; s++) ev.push({ click: true, when: (k + s / c.sub) * spb, vel: 0.35 });
      }
      ev.push({ midi: SOL4, when: 0, dur: beats * spb * 0.97 });
      window.tmPiano.playEvents(ev);
    }

    Array.prototype.forEach.call(grupos, function (g) {
      var clave = g.getAttribute('data-grupo');
      Array.prototype.forEach.call(g.querySelectorAll('button'), function (b) {
        b.addEventListener('click', function () {
          var v = b.getAttribute('data-v');
          est[clave] = clave === 'compas' ? v : Number(v);
          if (window.tmPiano) window.tmPiano.stopAll();
          pintar();
        });
      });
    });
    if (bSin) bSin.addEventListener('click', function () { tocar(false); });
    if (bCon) bCon.addEventListener('click', function () { tocar(true); });
    document.addEventListener('visibilitychange', function () { if (document.hidden && window.tmPiano) window.tmPiano.stopAll(); });
    pintar();
  }

  function iniciar() { Array.prototype.forEach.call(document.querySelectorAll('[data-tm-puncalc]'), montar); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
