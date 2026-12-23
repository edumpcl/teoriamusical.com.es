/**
 * tm-notacion.js — dibuja partituras en el navegador con Verovio (los motores de ejercicios lo usan en lugar de VexFlow).
 *
 * Verovio pesa ~1,7 MB (brotli): se carga BAJO DEMANDA, la primera vez que un motor pide dibujar, y se cachea para siempre
 * (/assets es inmutable). Hasta entonces la pagina solo carga este fichero (unos pocos KB).
 *
 *   tmNotacion.dibujar(contenedor, fila, opciones)  ->  Promise<{ svg, ancho, alto, lineas, ... }>
 *
 * `fila` es la misma descripcion musical que usa el generador de imagenes del diccionario (ver tm-mei.js): clave, armadura,
 * compas, notas ('c/4', 'eb/4'...), silencios, barras, grupos de valoracion especial, etc. El MEI lo construye tm-mei.js, que es
 * el MISMO codigo que ya esta verificado en las imagenes: lo que un ejercicio dibuja sale del mismo camino.
 *
 * Opciones: semilla (fija los ids; solo para pruebas), separacion (spacingLinear), escala (multiplica el tamano), alt (texto
 * alternativo para lectores de pantalla), id (prefijo para ids unicos), color (de las notas dibujadas), noLineal (spacingNonLinear: mas bajo =
 * las figuras largas ocupan menos; sin ella, 0,6).
 */
(function (raiz) {
  'use strict';
  var EN = typeof document !== 'undefined' && document.documentElement.lang === 'en';   // páginas inglesas: textos alternativos en inglés
  var VERSION = '6.3.0';
  var BASE = '/assets/vendor/verovio/';
  var PX_POR_UNIDAD = 11 / 7.2;   // ~11 px entre lineas (igual que las imagenes del diccionario)
  var OPCIONES = {
    font: 'Leland', scale: 40, adjustPageWidth: true, adjustPageHeight: true,
    header: 'none', footer: 'none', breaks: 'none', svgViewBox: true, svgRemoveXlink: true,
    pageMarginLeft: 10, pageMarginRight: 10, pageMarginTop: 10, pageMarginBottom: 10,
    spacingNonLinear: 0.6
  };
  var cargando = null, toolkit = null, contador = 0;

  /** Carga Verovio (una sola vez). Devuelve una promesa del toolkit. */
  function listo() {
    if (cargando) return cargando;
    cargando = (async function () {
      var v = VERSION.replace(/\./g, '');   // «630»: sin puntos en la URL (algunos navegadores/servidores lo toman por extension)
      var mod = await import(BASE + 'verovio-module.mjs?v=' + v);
      var env = await import(BASE + 'verovio.mjs?v=' + v);
      var wasm = await mod.default();
      toolkit = new env.VerovioToolkit(wasm);
      return toolkit;
    })();
    return cargando;
  }

  function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 2147483000; return h + 1; }
  var escAttr = function (s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };

  /** MEI de una fila. */
  function mei(fila) { return fila.pentagramas ? raiz.tmMEI.aMEIsistema(fila) : raiz.tmMEI.aMEI(fila); }

  /** SVG de una fila (sin tocar el DOM): { svg, ancho, alto } con ancho/alto en px. */
  async function svg(fila, op) { await listo(); return svgSync(fila, op); }

  /** Lo mismo, SIN esperar: solo vale cuando Verovio ya esta cargado (tmNotacion.cargado()). Los motores lo usan tras `await listo()`. */
  function svgSync(fila, op) {
    op = op || {};
    var tk = toolkit;
    if (!tk) throw new Error('Verovio todavia no esta cargado: espera a tmNotacion.listo()');
    var semilla = op.semilla || hash((op.id || 'tm') + '#' + (++contador));   // ids unicos: varios dibujos conviven en la misma pagina
    tk.setOptions(Object.assign({}, OPCIONES, { xmlIdSeed: semilla, spacingLinear: op.separacion || 0.25, spacingNonLinear: op.noLineal != null ? op.noLineal : OPCIONES.spacingNonLinear, pageMarginLeft: op.margenIzq || OPCIONES.pageMarginLeft }));
    if (!tk.loadData(mei(fila))) throw new Error('Verovio no lee el MEI');
    var s = tk.renderToSVG(1);
    var vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(s);
    var k = PX_POR_UNIDAD * (op.escala || 1);
    var w = Math.round(Number(vb[1]) * k), h = Math.round(Number(vb[2]) * k);
    var id = (/<svg [^>]* id="([^"]+)"/.exec(s) || [])[1];
    s = s.replace(/<desc>[\s\S]*?<\/desc>\s*/, '').replace(/xlink:href=/g, 'href=').replace(/\s*xmlns:xlink="[^"]*"/, '');
    s = s.replace(/<svg [^>]*>/, '<svg id="' + id + '" viewBox="0 0 ' + vb[1] + ' ' + vb[2] + '" width="' + w + '" height="' + h + '" role="img" xmlns="http://www.w3.org/2000/svg"><title>' + escAttr(op.alt || '') + '</title>');
    return { svg: s.trim(), ancho: w, alto: h };
  }

  /** Dibuja una fila dentro de `contenedor` y devuelve la geometria medida en el DOM (px CSS, relativos al contenedor). */
  async function dibujar(contenedor, fila, op) { await listo(); return dibujarSync(contenedor, fila, op); }

  function dibujarSync(contenedor, fila, op) {
    var r = svgSync(fila, op);
    contenedor.innerHTML = r.svg;
    var el = contenedor.querySelector('svg');
    el.style.maxWidth = '100%'; el.style.height = 'auto';
    r.elemento = el;
    r.geometria = function () { return geometria(el); };
    return r;
  }

  /**
   * Geometria del dibujo, en px CSS relativos a la esquina superior izquierda del <svg>:
   *   lineas: la y de cada una de las 5 lineas (de arriba abajo), y de aqui la posicion de cualquier altura;
   *   cabezas: [{ x, y, ancho }] en orden.
   * Se mide con getBoundingClientRect, asi que vale a cualquier tamano y con cualquier escala.
   */
  function geometria(el) {
    var caja = el.getBoundingClientRect();
    // solo las lineas del pentagrama (hijas directas de .staff): las lineas adicionales de una nota, equiespaciadas con ellas, no cuentan
    var lineasStaff = el.querySelectorAll('.staff > path[stroke-width="13"]');
    var horizontales = Array.prototype.slice.call(lineasStaff.length ? lineasStaff : el.querySelectorAll('path[stroke-width="13"]')).map(function (p) {
      var b = p.getBoundingClientRect();
      return b.width > 4 * b.height ? { y: b.top + b.height / 2 - caja.top } : null;
    }).filter(Boolean).map(function (o) { return Math.round(o.y * 100) / 100; });
    var unicas = horizontales.filter(function (y, i) { return horizontales.indexOf(y) === i; }).sort(function (a, b) { return a - b; });
    // las 5 lineas: equiespaciadas
    var lineas = null;
    for (var i = 0; i + 4 < unicas.length && !lineas; i++) {
      var d = unicas[i + 1] - unicas[i];
      if ([2, 3, 4].every(function (k) { return Math.abs(unicas[i + k] - unicas[i + k - 1] - d) < 0.6; })) lineas = unicas.slice(i, i + 5);
    }
    var cabezas = Array.prototype.slice.call(el.querySelectorAll('.notehead use')).map(function (u) {
      var b = u.getBoundingClientRect();
      return { x: b.left - caja.left, y: b.top + b.height / 2 - caja.top, ancho: b.width };
    });
    return { lineas: lineas, cabezas: cabezas, ancho: caja.width, alto: caja.height };
  }

  /**
   * Como dibujarSync, pero con la linea SUPERIOR del pentagrama siempre a op.top px del borde del contenedor, sea cual sea la altura
   * del contenido (Verovio recorta el SVG: una nota con lineas adicionales lo alarga y moveria el pentagrama). El contenedor debe tener
   * altura fija. Para el primer pentagrama de un sistema.
   */
  function dibujarAlineado(contenedor, fila, op) {
    var r = dibujarSync(contenedor, fila, op);
    var g = r.geometria();
    r.elemento.style.display = 'block'; r.elemento.style.margin = '0 auto';
    if (g.lineas) r.elemento.style.marginTop = Math.round(op.top - g.lineas[0]) + 'px';
    return r;
  }

  /**
   * Dibuja una fila lo mas ancha posible SIN pasar de «ancho» px: busca la separacion (0,15-1,0) cuyo dibujo natural llena el ancho; si ni con la
   * mayor llega, se queda con ella (el llamador centra); si ni con la menor cabe, se encoge el SVG. Para sistemas de varios ejercicios (fichas).
   * Devuelve lo mismo que dibujarSync.
   */
  function dibujarAAncho(contenedor, fila, ancho, op) {
    op = Object.assign({}, op || {});
    /* op.llenar: si ni con la mayor separación llega al ancho, se añaden al compás huecos invisibles (<space>) hasta que llegue: la escala
       de 8 notas ocupa el mismo ancho que la de 15, con las notas al mismo paso */
    if (op.llenar && fila.compases && !fila.pentagramas) {
      var rel = function (k) {
        var cs = fila.compases.map(function (c) { return c.slice(); });
        for (var j = 0; j < k; j++) cs[cs.length - 1].push({ espacio: true, d: 'w' });
        return Object.assign({}, fila, { compases: cs });
      };
      var k = 0;
      while (k < 8 && svgSync(rel(k), Object.assign({}, op, { separacion: 1.0 })).ancho < ancho) k++;
      fila = rel(k);
    }
    var lo = 0.15, hi = 1.0, elegida = hi;
    if (svgSync(fila, Object.assign({}, op, { separacion: hi })).ancho > ancho) {
      if (svgSync(fila, Object.assign({}, op, { separacion: lo })).ancho > ancho) elegida = lo;
      else {
        elegida = lo;
        for (var i = 0; i < 8; i++) {
          var mid = (lo + hi) / 2;
          if (svgSync(fila, Object.assign({}, op, { separacion: mid })).ancho <= ancho) { lo = mid; elegida = mid; } else hi = mid;
        }
      }
    }
    op.separacion = elegida;
    var r = dibujarSync(contenedor, fila, op);
    if (r.ancho > ancho) r.elemento.style.width = ancho + 'px';
    return r;
  }

  /**
   * La escala de un ejercicio de escalas (escalas-*-engine.js): `e` = { notas: ['a/3', ...], acc: mapa {'f/4': '#'} o lista por posicion, vex: 'Bb',
   * conArmadura: true|false }. Los signos de `acc` son ABSOLUTOS ('#', 'b', 'n' natural, '##', 'bb'); las notas sin signo mantienen lo que
   * llevaba la misma altura antes en el compas (o lo de la armadura): de ahi se saca la alteracion real de cada nota y es tm-mei.js quien
   * decide que signos se escriben (regla del compas). `op`: ancho (px maximo), alto, top, escala, id, alt.
   */
  var ARMADURA_N = { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, 'C#': 7, F: -1, Bb: -2, Eb: -3, Ab: -4, Db: -5, Gb: -6, Cb: -7 };
  function dibujarEscala(contenedor, e, op) {
    op = op || {};
    var n = e.conArmadura ? ARMADURA_N[e.vex] : 0;
    var sost = 'fcgdaeb', bem = 'beadgcf';
    var estado = {}, lista = Array.isArray(e.acc);
    var VAL = { '#': 1, b: -1, n: 0, '##': 2, bb: -2 };
    var teclas = e.notas.map(function (p, i) {
      var q = p.split('/'), letra = q[0], oct = q[1], id = letra + oct;
      var simbolo = lista ? e.acc[i] : (e.acc && e.acc[p]);
      var alt;
      if (simbolo) alt = VAL[simbolo];
      else if (id in estado) alt = estado[id];
      else alt = n > 0 && sost.slice(0, n).indexOf(letra) >= 0 ? 1 : n < 0 && bem.slice(0, -n).indexOf(letra) >= 0 ? -1 : 0;
      estado[id] = alt;
      return { key: letra + (alt > 0 ? '##'.slice(0, alt) : alt < 0 ? 'bb'.slice(0, -alt) : '') + '/' + oct, d: 'w' };
    });
    contenedor.style.height = (op.alto || 135) + 'px';
    var fila = { clave: 'sol', armadura: n, compases: [teclas] };
    var r = dibujarAAncho(contenedor, fila, op.ancho || 520, { escala: op.escala || 0.95, id: op.id || 'esc', alt: op.alt || (EN ? 'Scale in treble clef' : 'Escala en clave de sol') });
    var g = geometria(r.elemento);
    r.elemento.style.display = 'block'; r.elemento.style.margin = Math.round((op.top || 42) - g.lineas[0]) + 'px auto 0';
    return r;
  }

  /** Los compases de un dibujo: [{ izq, der }] en px relativos a la esquina izquierda del <svg> (de las lineas del pentagrama de cada uno). */
  function compases(el) {
    var caja = el.getBoundingClientRect();
    return Array.prototype.map.call(el.querySelectorAll('.measure'), function (m) {
      var p = m.querySelector('.staff > path'), b = p.getBoundingClientRect();
      return { izq: b.left - caja.left, der: b.right - caja.left };
    });
  }

  /** INP: ejecuta `fn` DESPUÉS del siguiente pintado. Un clic que dibuja con Verovio tarda 150-500 ms en un
   *  móvil, y el navegador no repinta hasta que acaba: Search Console lo marca (INP > 200 ms, nov-2026).
   *  Con esto el clic responde enseguida (botón pulsado, texto cambiado) y el pentagrama llega un instante después.
   *  Mismo truco que trasPintar() en consent.js. No usarlo con audio ni window.print(): esos deben ir en el clic. */
  function trasPintar(fn) {
    // Si Verovio aún se está descargando, se espera a que acabe: un clic temprano en «Generar otra ficha»
    // dibujaba sin Verovio y fallaba («todavia no esta cargado»).
    if (cargando && !toolkit) { cargando.then(function () { trasPintar(fn); }); return; }
    if (typeof requestAnimationFrame !== 'function' || (typeof document !== 'undefined' && document.hidden)) return setTimeout(fn, 0);
    requestAnimationFrame(function () { setTimeout(fn, 0); });
  }
  /** Dibuja varias filas (los sistemas de una melodía) tras el pintado y de una en una, cediendo el hilo entre ellas: la corrección del
   *  ejercicio se ve al instante y la partitura llega justo después. op(k) da las opciones de dibujarAAncho de la fila k. Si el hueco
   *  ya no está en la página (se ha pasado a otra pregunta), se deja de dibujar. */
  function dibujarFilas(huecos, filas, ancho, op) {
    listo().then(function () {
      trasPintar(function paso(k) {
        k = k || 0;
        if (k >= filas.length || !huecos[k] || !huecos[k].isConnected) return;
        dibujarAAncho(huecos[k], filas[k], ancho, op(k));
        setTimeout(function () { paso(k + 1); }, 0);
      });
    }).catch(function () { huecos.forEach(function (h) { h.style.minHeight = ''; }); });   // sin Verovio, que no quede una caja en blanco
  }
  /** Envuelve un manejador para que su trabajo vaya tras el pintado (mismos argumentos y `this`).
   *  El evento sigue sirviendo para leer ev.target, pero NO para ev.preventDefault(). */
  function diferido(fn) {
    return function () { var yo = this, args = arguments; trasPintar(function () { fn.apply(yo, args); }); };
  }

  /**
   * Medidas de la LUPA de los ejercicios de escribir notas: una lupa de verdad, unas 1,8 veces el tamaño del pentagrama (1,55 en pantallas
   * estrechas, para que no se salga). Devuelve { escala, top, alto }: la escala de dibujo, los px de la línea superior al borde del
   * recuadro y la altura que necesita para enseñar todo el registro, desde `lineaAlta` hasta `lineaBaja` (en líneas desde la superior del
   * pentagrama: -2 es el do6; 6,5 es el sol3). Entre línea y línea hay 11 px por unidad de escala.
   */
  function lupaDe(escala, lineaAlta, lineaBaja) {   // medidas para una escala de lupa dada
    var sp = 11 * escala;
    var top = Math.ceil((Math.max(0, -lineaAlta) + 0.95) * sp);
    return { escala: escala, top: top, alto: Math.ceil(top + (lineaBaja + 0.95) * sp) };
  }
  function lupaGeom(escalaPentagrama, lineaAlta, lineaBaja) {
    var estrecho = typeof window !== 'undefined' && window.innerWidth < 520;
    return lupaDe(Math.round(escalaPentagrama * (estrecho ? 1.55 : 1.8) * 100) / 100, lineaAlta, lineaBaja);
  }
  /** Lo mismo, pero si el dibujo (con muchas notas) a esa escala no cabe en `maxAncho` px, se baja la escala hasta que quepa (sin bajar de la del pentagrama). */
  function lupaAjustada(fila, escalaPentagrama, lineaAlta, lineaBaja, opciones, maxAncho) {
    var g = lupaGeom(escalaPentagrama, lineaAlta, lineaBaja), esc = g.escala;
    var tope = maxAncho || Math.min(560, (typeof window !== 'undefined' ? window.innerWidth : 600) - 48);
    while (esc > escalaPentagrama + 0.01 && svgSync(fila, Object.assign({ id: 'lupa-medida' }, opciones, { escala: esc })).ancho > tope) esc = Math.round((esc - 0.1) * 100) / 100;
    return lupaDe(esc, lineaAlta, lineaBaja);
  }

  raiz.tmNotacion = {
    lupaGeom: lupaGeom, lupaDe: lupaDe, lupaAjustada: lupaAjustada,
    trasPintar: trasPintar, diferido: diferido,
    listo: listo, cargado: function () { return !!toolkit; }, mei: mei,
    svg: svg, svgSync: svgSync, dibujar: dibujar, dibujarSync: dibujarSync, dibujarAlineado: dibujarAlineado, dibujarAAncho: dibujarAAncho, dibujarFilas: dibujarFilas, dibujarEscala: dibujarEscala, compases: compases, geometria: geometria, VERSION: VERSION
  };
})(typeof self !== 'undefined' ? self : this);
