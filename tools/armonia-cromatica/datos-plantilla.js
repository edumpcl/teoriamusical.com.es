/* Armonía cromática: datos y utilidades comunes (páginas /diccionario-musical/armonia-avanzada/…, su versión inglesa y el ejercicio).
   NO SE EDITA A MANO: lo escribe tools/armonia-cromatica/plantillas.js (las voces las busca su armonizador) y lo audita
   tools/verificar-armonia-cromatica.js en todas las tonalidades. Sirve con require() y como global `tmAC`.

   Las plantillas están escritas en Do mayor o Do menor, voz a voz (bajo, tenor, contralto, soprano), y se transportan
   intervalo a intervalo: cada nota conserva su distancia a la tónica, nombre incluido (el Fa♯ de V7/V en Do es el Do♯ en Sol). */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else raiz.tmAC = fabrica();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var PLANTILLAS = /*PLANTILLAS*/[];

  var LETRAS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
  var SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  var ALT = { '': 0, '#': 1, b: -1, '##': 2, bb: -2 };
  var ALT_TXT = { '-2': 'bb', '-1': 'b', 0: '', 1: '#', 2: '##' };
  var SIGNO = { '-2': '𝄫', '-1': '♭', 0: '♮', 1: '♯', 2: '𝄪' };
  var NOMBRE = { es: { c: 'Do', d: 'Re', e: 'Mi', f: 'Fa', g: 'Sol', a: 'La', b: 'Si' }, en: { c: 'C', d: 'D', e: 'E', f: 'F', g: 'G', a: 'A', b: 'B' } };
  var SIG_NOMBRE = { '-2': '𝄫', '-1': '♭', 0: '', 1: '♯', 2: '𝄪' };
  var COLOR_CROM = '#b3261e';

  /* tónica (letra + alteración) y armadura; las menores, con la de su relativa */
  var TONALIDADES = [
    ['C', 'c', 0, 'M', 0], ['G', 'g', 0, 'M', 1], ['D', 'd', 0, 'M', 2], ['A', 'a', 0, 'M', 3], ['E', 'e', 0, 'M', 4],
    ['F', 'f', 0, 'M', -1], ['Bb', 'b', -1, 'M', -2], ['Eb', 'e', -1, 'M', -3], ['Ab', 'a', -1, 'M', -4],
    ['am', 'a', 0, 'm', 0], ['em', 'e', 0, 'm', 1], ['bm', 'b', 0, 'm', 2], ['f#m', 'f', 1, 'm', 3], ['c#m', 'c', 1, 'm', 4],
    ['dm', 'd', 0, 'm', -1], ['gm', 'g', 0, 'm', -2], ['cm', 'c', 0, 'm', -3], ['fm', 'f', 0, 'm', -4]
  ].map(function (t) {
    return { id: t[0], letra: t[1], alt: t[2], modo: t[3], arm: t[4],
      nombre: { es: NOMBRE.es[t[1]] + SIG_NOMBRE[t[2]] + (t[3] === 'M' ? ' mayor' : ' menor'), en: NOMBRE.en[t[1]] + SIG_NOMBRE[t[2]] + (t[3] === 'M' ? ' major' : ' minor') } };
  });
  function tonalidad(id) { for (var i = 0; i < TONALIDADES.length; i++) if (TONALIDADES[i].id === id) return TONALIDADES[i]; return null; }
  function tonalidadesDe(modo) { return TONALIDADES.filter(function (t) { return t.modo === modo; }); }
  function plantilla(id) { for (var i = 0; i < PLANTILLAS.length; i++) if (PLANTILLAS[i].id === id) return PLANTILLAS[i]; return null; }

  function leer(key) {
    var m = /^([a-g])(##|bb|#|b)?\/(\d)$/.exec(key);
    var l = m[1], a = ALT[m[2] || ''], o = Number(m[3]);
    return { letra: l, alt: a, oct: o, paso: o * 7 + LETRAS.indexOf(l), midi: (o + 1) * 12 + SEMI[l] + a };
  }
  function escribir(paso, midi) {
    var l = LETRAS[((paso % 7) + 7) % 7], o = Math.floor(paso / 7);
    var alt = midi - ((o + 1) * 12 + SEMI[l]);
    if (alt < -2 || alt > 2) return null;
    return l + ALT_TXT[alt] + '/' + o;
  }
  var ORDEN_SOST = 'fcgdaeb', ORDEN_BEM = 'beadgcf';
  function altArmadura(arm, l) { return arm > 0 && ORDEN_SOST.slice(0, arm).indexOf(l) >= 0 ? 1 : arm < 0 && ORDEN_BEM.slice(0, -arm).indexOf(l) >= 0 ? -1 : 0; }

  /* nota diatónica de la tonalidad en cada letra (menor armónica; el 7.º grado vale con y sin sensible) */
  var MAYOR = [0, 2, 4, 5, 7, 9, 11], MENOR = [0, 2, 3, 5, 7, 8, 11];
  function diatonica(ton, l, alt) {
    var grado = ((LETRAS.indexOf(l) - LETRAS.indexOf(ton.letra)) % 7 + 7) % 7;
    var tpc = SEMI[ton.letra] + ton.alt;
    var esc = ton.modo === 'M' ? MAYOR : MENOR;
    var pc = ((SEMI[l] + alt) % 12 + 12) % 12;
    var quiere = (tpc + esc[grado]) % 12;
    if (pc === (quiere + 12) % 12) return true;
    return ton.modo === 'm' && grado === 6 && pc === ((quiere - 1) % 12 + 12) % 12;
  }

  /* Una plantilla en una tonalidad: las voces ya vienen buscadas para cada tonalidad (bajo, tenor, contralto, soprano). */
  function realizar(pl, tonId, lang) {
    var ton = tonalidad(tonId); lang = lang === 'en' ? 'en' : 'es';
    if (!ton || ton.modo !== pl.modo || !pl.voces[tonId]) return null;
    // dest: grados de la escala que se pintan aunque sean de la tonalidad (la novena o la trecena de la dominante)
    var nota = function (k, dest) {
      var x = leer(k), d = !!dest && dest.indexOf(((LETRAS.indexOf(x.letra) - LETRAS.indexOf(ton.letra)) % 7 + 7) % 7) >= 0;
      var r = { key: k, midi: x.midi, crom: d || !diatonica(ton, x.letra, x.alt) };
      if (d) r.dest = true;
      return r;
    };
    var gem = pl.gemelos[tonId] || {};
    var acordes = pl.acordes.map(function (a, i) {
      var n = pl.voces[tonId][i].split(' ');
      var res = { notas: n.map(function (k) { return nota(k, a.dest); }), cif: cifrado(a.et[lang], n, ton, lang), crom: !!a.crom, sinCrom: !!a.sinCrom };
      if (gem[i]) { var g = gem[i].split(' '); res.gemelo = { notas: g.map(function (k) { return nota(k); }), cif: cifrado(a.etGemelo[lang], g, ton, lang) }; }
      return res;
    });
    return { plantilla: pl, ton: ton, lang: lang, acordes: acordes };
  }

  /* cifrado: { r, f: [{ t, tachado }], s }. «{3}» = alteración de la tercera sobre el bajo respecto de la armadura. */
  function cifrado(e, notas, ton, lang) {
    var bajo = leer(notas[0]);
    var f = (e.f || []).map(function (t) {
      if (t === '{3}') {
        var l3 = LETRAS[(LETRAS.indexOf(bajo.letra) + 2) % 7], nota3 = null;
        notas.forEach(function (k) { var x = leer(k); if (x.letra === l3) nota3 = x; });
        return { t: nota3 ? SIGNO[nota3.alt] : '?' };   // en el bajo cifrado, la alteración sola se refiere a la tercera
      }
      return t.charAt(0) === '~' ? { t: t.slice(1), tachado: true } : { t: t };
    });
    return { r: e.r, f: f, s: e.s || '' };
  }
  /* en una línea de texto: «V7/V», «V6/5̸/V», «IV♭», «N6»; el + de la sensible solo, sin número, no se escribe en texto */
  function cifTexto(c) {
    var f = c.f.filter(function (x) { return x.t !== '+'; }).map(function (x) { return x.t + (x.tachado ? '̸' : ''); });
    return c.r + f.join('/') + c.s;
  }
  function cifHtml(c) {
    var f = c.f.length ? '<span class="tm-ac-fig">' + c.f.map(function (x) { var m = /^([+♭♯♮])([0-9])$/.exec(x.t);
      return '<span' + (x.tachado ? ' class="tm-ac-t"' : '') + '>' + (m ? '<i>' + m[1] + '</i>' + m[2] : x.t) + '</span>'; }).join('') + '</span>' : '';
    return '<span class="tm-ac-rom">' + c.r + '</span>' + f + (c.s ? '<span class="tm-ac-s">' + c.s + '</span>' : '');
  }
  function cifVoz(c, lang) {
    var en = lang === 'en';
    var pal = function (t) { if (t === '+' && !en) return 'sensible'; return t.replace('+', en ? 'plus ' : 'más ').replace('♭', en ? 'flat ' : 'bemol ').replace('♯', en ? 'sharp ' : 'sostenido ').replace('♮', en ? 'natural ' : 'becuadro ').trim(); };
    var rom = c.r.replace('♭', en ? 'flat ' : 'bemol ').replace('°', en ? ' diminished' : '').replace('ø', en ? ' half-diminished' : '');
    var abr = { It: en ? 'Italian augmented sixth' : 'sexta aumentada italiana', Fr: en ? 'French augmented sixth' : 'sexta aumentada francesa', Al: 'sexta aumentada alemana', Ger: 'German augmented sixth', N: en ? 'Neapolitan sixth' : 'sexta napolitana' };
    if (abr[c.r]) return abr[c.r];
    var NUM = { i: 'one', ii: 'two', iii: 'three', iv: 'four', v: 'five', vi: 'six', vii: 'seven' };
    var num = function (t) { return en ? t.replace(/[ivIV]+/, function (r) { return (r === r.toLowerCase() && !/diminished/.test(t) ? 'minor ' : '') + (NUM[r.toLowerCase()] || r); }) : t; };
    return num(rom) + c.f.map(function (x) { return ', ' + pal(x.t) + (x.tachado ? (en ? ' crossed out' : ' tachado') : ''); }).join('') + (c.s ? (en ? ' of ' : ' del ') + num(c.s.slice(1)) : '');
  }
  function nombreNota(key, lang) {
    var x = leer(key); lang = lang === 'en' ? 'en' : 'es';
    return NOMBRE[lang][x.letra] + SIG_NOMBRE[x.alt] + x.oct;
  }
  function nombreSinOct(n, lang) { var l = n[0], a = ALT[n.slice(1)]; return NOMBRE[lang === 'en' ? 'en' : 'es'][l] + SIG_NOMBRE[a]; }

  /* Sistema de piano para tmMEI.aMEIsistema: soprano y contralto en clave de sol, tenor y bajo en clave de fa, en redondas.
     op.gemelo: índice del acorde que se cambia por su gemelo diatónico; op.color: pintar las notas cromáticas; op.marca: índice de un acorde
     que se pinta entero (el que pregunta el ejercicio). */
  function fila(real, op) {
    op = op || {};
    var acs = real.acordes.map(function (a, i) { return op.gemelo === i && a.gemelo ? a.gemelo : a; });
    var ev = function (n, i) {
      var color = op.marca === i ? (op.colorMarca || '#1565c0') : (op.color !== false && n.crom ? COLOR_CROM : null);
      return { notas: [color ? { key: n.key, color: color } : n.key], d: 'w' };
    };
    return {
      armadura: real.ton.arm, llave: true, barraFinal: 'end',
      pentagramas: [
        { clave: 'sol', compases: acs.map(function (a, i) { return [[ev(a.notas[3], i)], [ev(a.notas[2], i)]]; }) },
        { clave: 'fa', compases: acs.map(function (a, i) { return [[ev(a.notas[1], i)], [ev(a.notas[0], i)]]; }) }
      ]
    };
  }
  /* audio: cada acorde, sus cuatro notas a la vez */
  function eventos(real, op) {
    op = op || {}; var secs = op.secs || 1.5, ev = [];
    real.acordes.forEach(function (a, i) {
      var ac = op.gemelo === i && a.gemelo ? a.gemelo : a;
      ac.notas.forEach(function (n) { ev.push({ midi: n.midi, when: i * secs, dur: secs * 0.95 }); });
    });
    return ev;
  }
  /* posiciones horizontales (0-1) de cada acorde en un SVG de Verovio: el centro de las cabezas de cada compás */
  /* las cabezas están en las unidades internas de Verovio (el <svg class="definition-scale">), desplazadas por el margen de la página */
  function posiciones(svg) {
    var vb = /class="definition-scale"[^>]*viewBox="0 0 (\d+(?:\.\d+)?) /.exec(svg) || /viewBox="0 0 (\d+(?:\.\d+)?) [^"]*"[^>]*class="definition-scale"/.exec(svg);
    var ancho = vb ? Number(vb[1]) : 0;
    var mg = /class="page-margin" transform="translate\(([\d.]+),/.exec(svg), dx = mg ? Number(mg[1]) : 0;
    return svg.split(/<g id="[^"]*" class="measure/).slice(1).map(function (p) {
      var xs = [], re = /class="notehead"[^>]*>\s*<use [^>]*transform="translate\(([\d.]+),/g, m;
      while ((m = re.exec(p))) xs.push(Number(m[1]));
      if (!xs.length || !ancho) return null;
      return (dx + (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2 + 140) / ancho;   // +140: medio ancho de una cabeza de redonda
    });
  }
  return { PLANTILLAS: PLANTILLAS, TONALIDADES: TONALIDADES, COLOR_CROM: COLOR_CROM, tonalidad: tonalidad, tonalidadesDe: tonalidadesDe, plantilla: plantilla,
    realizar: realizar, cifTexto: cifTexto, cifHtml: cifHtml, cifVoz: cifVoz, nombreNota: nombreNota, nombreSinOct: nombreSinOct,
    fila: fila, eventos: eventos, posiciones: posiciones, leer: leer, altArmadura: altArmadura, diatonica: diatonica };
});
