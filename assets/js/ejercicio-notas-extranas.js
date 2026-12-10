/* Ejercicios de notas extrañas (/ejercicios/notas-extranas/…).
   <div class="tm-nee" data-tipo="np|fl|ap|ret|ant|esc|ped|todos"></div>
   Saca una partitura al azar del banco que genera tools/notas-extranas/banco.js (sin repetir hasta agotarlo) y la
   monta con notas-extranas.js en modo ejercicio: se marcan las notas, «Comprobar» enseña la solución en color con la
   explicación de cada nota, y «Siguiente partitura» trae otra. Lleva la cuenta de aciertos de la sesión. */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en';
  var T = function (es, en) { return EN ? en : es; };
  var css = '.tm-nee-marcador{display:flex;flex-wrap:wrap;gap:.4rem 1.2rem;justify-content:center;font-size:.95rem;color:#444;margin:.2rem 0 .4rem}' +
    '.tm-nee-marcador b{color:#1a1a1a}.tm-nee-sig{display:flex;justify-content:center;margin:.6rem 0 0}' +
    '.tm-nee-sig button{font:inherit;font-size:1rem;font-weight:600;padding:.55rem 1.1rem;border-radius:.5rem;border:1px solid #1a1a1a;background:#1a1a1a;color:#fff;cursor:pointer;min-height:44px}' +
    '.tm-nee .tm-ne{margin-top:.6rem}.tm-nee-sig[hidden],.tm-nee .tm-ne-tipos[hidden]{display:none}';

  function iniciar(el) {
    var tipo = el.getAttribute('data-tipo') || 'todos';
    if (!document.getElementById('tm-nee-css')) { var s = document.createElement('style'); s.id = 'tm-nee-css'; s.textContent = css; document.head.appendChild(s); }
    var marcador = document.createElement('div'); marcador.className = 'tm-nee-marcador'; marcador.setAttribute('aria-live', 'polite');
    var hueco = document.createElement('div');
    var sig = document.createElement('div'); sig.className = 'tm-nee-sig'; sig.hidden = true;
    var bSig = document.createElement('button'); bSig.type = 'button'; bSig.textContent = T('Siguiente partitura →', 'Next score →');
    sig.appendChild(bSig);
    el.appendChild(marcador); el.appendChild(hueco); el.appendChild(sig);

    var total = 0, orden = [], pos = 0, cuenta = { partituras: 0, bien: 0, mal: 0, faltan: 0, perfectas: 0 };
    function pinta() {
      marcador.innerHTML = '';
      [[T('Partituras', 'Scores'), cuenta.partituras], [T('Sin fallos', 'Perfect'), cuenta.perfectas], [T('Aciertos', 'Correct'), cuenta.bien], [T('Errores', 'Wrong'), cuenta.mal], [T('Sin encontrar', 'Missed'), cuenta.faltan]]
        .forEach(function (x) { var sp = document.createElement('span'); sp.innerHTML = x[0] + ': <b>' + x[1] + '</b>'; marcador.appendChild(sp); });
    }
    function siguiente() {
      if (window.tmPiano && window.tmPiano.stopAll) window.tmPiano.stopAll();
      if (pos >= orden.length) { orden = baraja(total); pos = 0; }
      var nn = orden[pos++]; var num = (nn < 10 ? '0' : '') + nn;
      var fig = document.createElement('figure');
      fig.className = 'tm-ne';
      fig.setAttribute('data-ne-id', 'ej-' + tipo + '-' + num);
      fig.setAttribute('data-ne-json', '/assets/js/notas-extranas/ejercicios/' + tipo + '/' + num + '.' + (EN ? 'en' : 'es') + '.json');
      fig.setAttribute('data-reto', tipo);
      fig.setAttribute('data-ejercicio', '');
      var img = document.createElement('img');
      img.src = (EN ? '/assets/img/en/' : '/assets/img/') + 'ejercicios/notas-extranas/' + tipo + '/' + num + '.svg';
      img.alt = T('Partitura del ejercicio', 'Exercise score');
      fig.appendChild(img);
      fig.addEventListener('tm-ne-comprobado', function (e) {
        var d = e.detail; cuenta.partituras++; cuenta.bien += d.bien; cuenta.mal += d.mal; cuenta.faltan += d.faltan;
        if (!d.mal && !d.faltan) cuenta.perfectas++;
        pinta(); sig.hidden = false; bSig.focus({ preventScroll: true });
      });
      hueco.innerHTML = ''; hueco.appendChild(fig); sig.hidden = true;
      window.tmNotasExtranas.montar(fig);
    }
    function baraja(n) { var a = []; for (var i = 1; i <= n; i++) a.push(i); for (var j = a.length - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; } return a; }
    bSig.addEventListener('click', function () { siguiente(); hueco.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
    fetch('/assets/js/notas-extranas/ejercicios/indice.json').then(function (r) { return r.json(); }).then(function (ind) {
      total = ind[tipo] || 0;
      if (!total || !window.tmNotasExtranas) throw new Error('sin banco');
      pinta(); siguiente();
    }).catch(function () {
      hueco.innerHTML = '<p class="tm-nota">' + T('No se ha podido cargar el ejercicio. Recarga la página.', 'The exercise could not be loaded. Please reload the page.') + '</p>';
    });
  }
  function init() { Array.prototype.forEach.call(document.querySelectorAll('.tm-nee[data-tipo]'), iniciar); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
