/* Modulación para el círculo de quintas (circulo-quintas.js): acordes comunes entre dos tonalidades, camino por vecinas si están lejos y
   realización a cuatro voces buscada por programación dinámica. Lo comprueba tools/verificar-circulo-modulacion.js. */
(function (raiz) {
  'use strict';
  var C = typeof module !== 'undefined' && module.exports ? require('./circulo-quintas.js') : raiz.tmCirculo;
  var mod = function (a, n) { return ((a % n) + n) % n; };

  /* de las escrituras enarmónicas de cada una, la pareja más cercana en la línea de quintas (a igualdad, la que se pidió) */
  function normaliza(a, b) {
    var m = null;
    C.OPC[C.sectorDe(a.pos)].forEach(function (x) { C.OPC[C.sectorDe(b.pos)].forEach(function (y) {
      var d = Math.abs(x - y) + (x !== a.pos ? .3 : 0) + (y !== b.pos ? .1 : 0);
      if (!m || d < m.d) m = { d: d, a: { pos: x, modo: a.modo }, b: { pos: y, modo: b.modo } };
    }); });
    return m;
  }
  /* pasos en el círculo, con signo: + hacia los sostenidos. Por el camino corto */
  function pasos(a, b) { var d = mod(b.pos - a.pos, 12); return d > 6 || (d === 6 && b.pos < a.pos) ? d - 12 : d; }
  function acordesDe(k) {
    var l = [0, 1, 2, 3, 4, 5, 6].map(function (g) { return C.acorde(k, 'natural', g); });
    if (k.modo === 'm') l.push(C.acorde(k, 'armonica', 4), C.acorde(k, 'armonica', 6));   // V mayor y VII de la sensible
    return l;
  }
  /* preferencia del acorde común por lo que hace en la tonalidad nueva: mejor si prepara la dominante */
  function peso(x, b) {
    var c = x.b, p = (b.modo === 'M' ? [3, 0, 4, 1, 6, 2, 7] : [3, 1, 4, 0, 6, 2, 7])[c.g];
    if (c.cal === 'dis') p += 1.5;
    if (b.modo === 'm' && c.cal !== 'dis' && c.g === 6 || c.g === 4 && c.cal === 'm') p = 9;   // VII y V sin sensible
    if (x.a.g === 4 || x.a.g === 6) p += .5;
    return p;
  }
  /* sh: lo que hay que sumar a las quintas de b para leerlas en la escritura de a (0, o ±12 si el camino cruza la enarmonía) */
  function comunes(a, b, sh) {
    var out = [], lb = acordesDe(b);
    acordesDe(a).forEach(function (x) { lb.forEach(function (y) { if (x.raiz === y.raiz + (sh || 0) && x.cal === y.cal) out.push({ a: x, b: y }); }); });
    out.forEach(function (x) { x.p = peso(x, b); });
    return out.sort(function (x, y) { return x.p - y.p; });
  }
  function camino(a, b) {
    var n = pasos(a, b), l = [Object.assign({ sh: 0 }, a)], v = a.pos, sh = 0;
    for (var i = 1; i <= Math.abs(n); i++) {
      v += n > 0 ? 1 : -1;
      var ult = i === Math.abs(n), p = ult ? b.pos : v + sh, d = 0;
      if (!ult && Math.abs(p) > 6) p += p > 0 ? -12 : 12;
      d = v - p;                                   // de la escritura de esta tonalidad a la línea continua
      l.push({ pos: p, modo: ult ? b.modo : a.modo, sh: d }); sh = -d;
    }
    return l;
  }
  /* lo que va detrás del acorde común hasta confirmar la tonalidad nueva */
  function sigue(k, c) {
    var m = k.modo === 'm', D = [4, 0];
    if (c.g === 1 || c.g === 3) return D;
    if (c.g === 5) return [m ? 3 : 1].concat(D);
    if (c.g === 0 || c.g === 2) return [3].concat(D);
    if (c.g === 4) return c.cal === 'm' ? [5, 3].concat(D) : [0, 3].concat(D);
    return c.cal === 'dis' ? [0, 3].concat(D) : [2, 3].concat(D);
  }
  /* de a a b. elegido: índice del acorde común (solo si la modulación es directa) */
  function plan(a0, b0, elegido) {
    var N = normaliza(a0, b0);
    /* sin acordes comunes no hace falta cambiar lo que se eligió: el camino cambia de escritura por el medio, en Fa♯ = Sol♭ */
    if (!comunes(N.a, N.b, 0).length && Math.abs(a0.pos) <= 7 && Math.abs(b0.pos) <= 7) N = { a: { pos: a0.pos, modo: a0.modo }, b: { pos: b0.pos, modo: b0.modo } };
    var a = N.a, b = N.b, r = { a: a, b: b, pasos: pasos(a, b), misma: C.pc(C.tonica(a)) === C.pc(C.tonica(b)), comunes: comunes(a, b, 0) };
    if (a.pos === b.pos && a.modo === b.modo) { r.nada = true; return r; }
    r.directa = r.comunes.length > 0;
    r.camino = r.directa ? [Object.assign({ sh: 0 }, a), Object.assign({ sh: 0 }, b)] : camino(a, b);
    var ac = [], mete = function (k, c, t) { ac.push(Object.assign({ k: k, c: c }, t)); };
    var dom = function (k, siete) { return C.acorde(k, k.modo === 'm' ? 'armonica' : 'natural', 4, siete); }, nat = function (k, g) { return C.acorde(k, 'natural', g); };
    mete(a, nat(a, 0)); mete(a, dom(a)); mete(a, nat(a, 0));
    for (var i = 1; i < r.camino.length; i++) {
      var de = r.camino[i - 1], k = r.camino[i], cs = r.directa ? r.comunes : comunes(de, k, k.sh - de.sh), p = cs[r.directa && elegido || 0], u = ac[ac.length - 1];
      if (p.a.raiz === u.c.raiz && p.a.cal === u.c.cal) { u.piv = { k: k, c: p.b }; } else mete(de, p.a, { piv: { k: k, c: p.b } });
      sigue(k, p.b).forEach(function (g) { mete(k, g === 4 ? dom(k, true) : nat(k, g)); });
    }
    r.acordes = ac; return r;
  }

  /* ---------------- cuatro voces ---------------- */
  /* Tríadas en estado fundamental; las disminuidas, en primera inversión. Notas {f: quintas en la línea continua, m: midi} */
  function dispos(x) {
    var c = x.c, sh = x.k.sh || 0, n = c.notas.map(function (f) { return { f: f + sh, p: C.pc(f) }; }), dis = c.cal === 'dis', sens = c.cal === 'dis' && c.g === 6 ? 0 : c.g === 4 && c.cal === 'M' ? 1 : -1;
    var en = function (lo, hi) { var l = []; for (var m = lo; m <= hi; m++) n.forEach(function (q, i) { if (mod(m, 12) === q.p) l.push({ m: m, i: i, f: q.f }); }); return l; };
    var B = en(40, 60).filter(function (q) { return q.i === (dis ? 1 : 0); }), Te = en(48, 67), Al = en(55, 74), So = en(60, 79), out = [];
    B.forEach(function (b) { Te.forEach(function (t) { if (t.m <= b.m || t.m - b.m > 19) return; Al.forEach(function (a) { if (a.m < t.m || a.m - t.m > 12) return; So.forEach(function (s) {
      if (s.m <= a.m || s.m - a.m > 12) return;
      var v = [b, t, a, s], q = [0, 0, 0, 0], w = a.m === t.m ? 3 : 0; v.forEach(function (z) { q[z.i]++; });
      if (!q[0] || !q[1] || (n[3] && q[3] !== 1) || (sens >= 0 && q[sens] !== 1)) return;
      if (!q[2]) { if (dis) return; w += 5; }
      if (dis) { if (q[1] !== 2) { if (c.g === 6 || q[0] === 2) return; w += 3; } }
      else { if (q[1] === 2) w += 4; if (q[2] === 2) w += 2; if (q[1] > 2) return; }
      out.push({ v: v, w: w, sens: sens });
    }); }); }); });
    return out;
  }
  function enlace(p, q, xp, xq) {
    var w = 0, a = p.v, b = q.v, i, j, d = [0, 1, 2, 3].map(function (z) { return b[z].m - a[z].m; }), aTon = xp.k.pos === xq.k.pos && xp.k.modo === xq.k.modo && xq.c.g === 0;
    for (i = 0; i < 4; i++) {
      var D = Math.abs(d[i]), q5 = (b[i].f - a[i].f) * (d[i] > 0 ? 1 : -1);
      if (D && q5 >= 6 && !(D === 1 && q5 === 7)) return -1;                  // intervalos aumentados
      if (i ? D > 7 : D > 9 && D !== 12) return -1;
      w += i ? D + (D > 4 ? 3 : 0) : D / 4 + (D === 12 ? 4 : 0);
      if (a[i].i === 3 && d[i] !== -1 && d[i] !== -2) return -1;              // la séptima baja
      if (p.sens >= 0 && a[i].i === p.sens && aTon && d[i] !== 1) { if (i === 3 || i === 0 || d[i] !== -4) return -1; w += 5; }   // la sensible sube
    }
    for (i = 0; i < 4; i++) for (j = i + 1; j < 4; j++) {
      var u = (a[j].m - a[i].m) % 12, v = (b[j].m - b[i].m) % 12;
      if (d[i] && d[j] && (v === 0 || v === 7)) { if (u === v) return -1; if (u === 6 && i === 0) return -1; }
      if (i === 0 && j === 3 && d[0] * d[3] > 0 && (v === 0 || v === 7) && Math.abs(d[3]) > 2) return -1;
      if (j === i + 1 && (b[i].m > a[j].m || b[j].m < a[i].m)) w += 4;
    }
    return w;
  }
  function voces(ac) {
    var ant = null, capas = ac.map(dispos), fin = function (x, t) { return t < ac.length - 1 ? 0 : (x.v[3].i ? 4 : 0) + (x.v[0].m > 57 ? 6 : 0); };   // al acabar: tónica arriba y bajo no por encima del La3
    capas.forEach(function (l, t) {
      l.forEach(function (x) {
        x.t = x.w + fin(x, t) + (t ? 1e9 : Math.abs(x.v[3].m - 69) / 3); x.de = null;
        if (t) ant.forEach(function (y) { if (y.t >= 1e9) return; var e = enlace(y, x, ac[t - 1], ac[t]); if (e >= 0 && y.t + e + x.w + fin(x, t) < x.t) { x.t = y.t + e + x.w + fin(x, t); x.de = y; } });
      });
      ant = l;
    });
    var f = ant.reduce(function (m, x) { return !m || x.t < m.t ? x : m; }, null), out = [];
    if (!f || f.t >= 1e9) return null;
    for (; f; f = f.de) out.unshift(f.v);
    return out;
  }
  var API = { normaliza: normaliza, pasos: pasos, comunes: comunes, camino: camino, plan: plan, voces: voces };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else raiz.tmModula = API;
})(typeof self !== 'undefined' ? self : this);
