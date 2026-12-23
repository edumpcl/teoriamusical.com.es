/* Motor — Ejercicio auditivo «Reconocer acordes de oído».
   Cinco niveles (tríadas, séptima de dominante, inversiones, séptimas) o los acordes que elija el alumno. Test de 10, 3 escuchas, siempre con las
   notas juntas; nota a nota, solo en la corrección. Todos los ▶ se pueden pausar y seguir.
   - Si falla, suenan seguidos el acorde que era y el que ha dicho, con la misma fundamental, y se ven los dos escritos con lo que cambia en rojo.
   - Los dos que ha confundido vuelven a salir en el mismo test (y uno de los pares que más confunde, en el siguiente: se guarda en el navegador).
   - El aumentado y la 7.ª disminuida son simétricos: sus inversiones suenan igual que otro del mismo tipo. Van en fundamental y no se pregunta su estado.
   Depende de tm-piano-audio.js (piano) y de tm-mei.js + tm-notacion.js (la partitura). */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en', T = function (es, en) { return EN ? en : es; };
  var TOTAL = 10, MAX_ESCUCHAS = 3, CLAVE_LS = 'tm_acordes_v1', ROJO = '#c62828';

  /* ---------- Teoría ---------- */
  /* st: semitonos de cada nota sobre la fundamental (fundamental, 3.ª, 5.ª, 7.ª). sim: simétrico. */
  var AC = [
    { id: 'PM', st: [0, 4, 7], t: T('Perfecto mayor', 'Major'), de: T('acorde perfecto mayor', 'major chord') },
    { id: 'Pm', st: [0, 3, 7], t: T('Perfecto menor', 'Minor'), de: T('acorde perfecto menor', 'minor chord') },
    { id: 'Dis', st: [0, 3, 6], t: T('Disminuido', 'Diminished'), de: T('acorde disminuido', 'diminished chord') },
    { id: 'Aum', st: [0, 4, 8], sim: 1, t: T('Aumentado', 'Augmented'), de: T('acorde aumentado', 'augmented chord') },
    { id: 'V7', st: [0, 4, 7, 10], t: T('7.ª de dominante', 'Dominant 7th'), de: T('acorde de 7.ª de dominante', 'dominant 7th chord') },
    { id: 'Sen', st: [0, 3, 6, 10], t: T('7.ª de sensible', 'Half-diminished 7th'), sub: T('semidisminuida', ''), de: T('acorde de 7.ª de sensible', 'half-diminished 7th chord') },
    { id: 'Dis7', st: [0, 3, 6, 9], sim: 1, t: T('7.ª disminuida', 'Diminished 7th'), de: T('acorde de 7.ª disminuida', 'diminished 7th chord') },
    { id: 'm7', st: [0, 3, 7, 10], t: T('7.ª menor', 'Minor 7th'), sub: T('tríada menor', ''), de: T('acorde de 7.ª menor', 'minor 7th chord') },
    { id: 'M7', st: [0, 4, 7, 11], t: T('7.ª mayor', 'Major 7th'), sub: T('tríada mayor', ''), de: T('acorde de 7.ª mayor', 'major 7th chord') }
  ];
  var POR_ID = {}; AC.forEach(function (x) { POR_ID[x.id] = x; });
  var TIPOS = AC.map(function (x) { return x.id; });
  var EST = [T('Fundamental', 'Root position'), T('1.ª inversión', '1st inversion'), T('2.ª inversión', '2nd inversion'), T('3.ª inversión', '3rd inversion')];
  var EN_EST = [T('en estado fundamental', 'in root position'), T('en 1.ª inversión', 'in 1st inversion'), T('en 2.ª inversión', 'in 2nd inversion'), T('en 3.ª inversión', 'in 3rd inversion')];
  var GRADO = [T('la fundamental', 'the root'), T('la 3.ª', 'the 3rd'), T('la 5.ª', 'the 5th'), T('la 7.ª', 'the 7th')];
  var CLASE = [null, { 3: T('menor', 'minor'), 4: T('mayor', 'major') }, { 6: T('disminuida', 'diminished'), 7: T('justa', 'perfect'), 8: T('aumentada', 'augmented') }, { 9: T('disminuida', 'diminished'), 10: T('menor', 'minor'), 11: T('mayor', 'major') }];
  var ORD = ['', T('3.ª', '3rd'), T('5.ª', '5th'), T('7.ª', '7th')];
  var NIVELES = [
    { t: T('1. Mayor y menor', '1. Major and minor'), d: T('perfecto mayor y perfecto menor', 'major and minor triads'), tipos: ['PM', 'Pm'], est: [0] },
    { t: T('2. Las cuatro tríadas', '2. The four triads'), d: T('y también disminuido y aumentado', 'plus diminished and augmented'), tipos: ['PM', 'Pm', 'Dis', 'Aum'], est: [0] },
    { t: T('3. Con 7.ª de dominante', '3. With dominant 7th'), d: T('las cuatro tríadas y la 7.ª de dominante', 'the four triads and the dominant 7th'), tipos: ['PM', 'Pm', 'Dis', 'Aum', 'V7'], est: [0] },
    { t: T('4. Inversiones', '4. Inversions'), d: T('mayor y menor: tipo y estado', 'major and minor: type and position'), tipos: ['PM', 'Pm'], est: [0, 1, 2] },
    { t: T('5. Séptimas', '5. Seventh chords'), d: T('los cinco acordes de séptima principales', 'the five main seventh chords'), tipos: ['V7', 'Sen', 'Dis7', 'm7', 'M7'], est: [0] }
  ];
  var LET = ['c', 'd', 'e', 'f', 'g', 'a', 'b'], NAT = [0, 2, 4, 5, 7, 9, 11];
  var NOM = EN ? ['C', 'D', 'E', 'F', 'G', 'A', 'B'] : ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  var ACC = { '-2': 'bb', '-1': 'b', 0: '', 1: '#', 2: '##' }, ACC_T = { '-2': '♭♭', '-1': '♭', 0: '', 1: '♯', 2: '♯♯' };
  /* nota = { l: letra 0-6, a: alteración, o: octava } */
  function midi(x) { return 12 * (x.o + 1) + NAT[x.l] + x.a; }
  function key(x) { return LET[x.l] + ACC[x.a] + '/' + x.o; }
  function nombre(x) { return NOM[x.l] + ACC_T[x.a]; }
  function mover(x, grados, st) {
    var p = x.o * 7 + x.l + grados, y = { l: ((p % 7) + 7) % 7, o: Math.floor(p / 7), a: 0 };
    y.a = midi(x) + st - midi(y); return y;
  }
  /* Notas del acorde de grave a aguda. g: qué es cada una (0 fundamental, 1 la 3.ª, 2 la 5.ª, 3 la 7.ª). */
  function acorde(tipo, est, raiz) {
    var ns = POR_ID[tipo].st.map(function (s, i) { var y = mover(raiz, 2 * i, s); y.g = i; return y; });
    for (var k = 0; k < est; k++) { var b = ns.shift(); ns.push({ l: b.l, a: b.a, o: b.o + 1, g: b.g }); }
    return ns;
  }
  function octavar(ns, d) { return ns.map(function (x) { return { l: x.l, a: x.a, o: x.o + d, g: x.g }; }); }
  function coste(ns) { return ns.reduce(function (s, y) { return s + Math.abs(y.a) + (Math.abs(y.a) > 1 ? 50 : 0) + ((y.a === 1 && (y.l === 2 || y.l === 6)) || (y.a === -1 && (y.l === 0 || y.l === 3)) ? 2 : 0); }, 0); }
  /* El acorde cuyo bajo es ese MIDI, con la escritura más sencilla; null si pediría un doble sostenido o un doble bemol. `con`: los tipos con los que se
     puede comparar; entre dos escrituras se prefiere la que también los deja escribir sin dobles (Mi♭ menor y no Re♯ menor, por Mi♭ mayor). */
  var RAROS = { Dis7: [0, 5, 10], Aum: [6, 11] };   // desde estos bajos pedirían escrituras rebuscadas (Si♯-Re♯-Fa♯-La, Do♭-Mi♭-Sol): no salen
  function conBajo(tipo, est, bajo, con) {
    if (RAROS[tipo] && RAROS[tipo].indexOf(bajo % 12) > -1) return null;
    var mejor = null, m = 1e9;
    for (var o = 1; o < 6; o++) for (var l = 0; l < 7; l++) for (var a = -1; a <= 1; a++) {
      var r = { l: l, a: a, o: o }, ns = acorde(tipo, est, r);
      if (midi(ns[0]) !== bajo) continue;
      var c = coste(ns); if (c >= 50) continue;
      (con || []).forEach(function (t) { acorde(t, 0, r).forEach(function (y) { if (Math.abs(y.a) > 1) c += 4; }); });
      if (c < m) { m = c; mejor = { raiz: r, ns: ns }; }
    }
    return mejor;
  }
  var BAJO0 = 52, BAJO1 = 66;   // el bajo, siempre entre Mi3 y Fa♯4: así la altura no delata la inversión
  /* Los acordes que salen con esos tipos y estados. */
  function posibles(tipos, est) {
    var out = [];
    tipos.forEach(function (t) { (POR_ID[t].sim ? [0] : est).forEach(function (e) { if (e < POR_ID[t].st.length) out.push(t + '_' + e); }); });
    return out;
  }
  function tipoDe(it) { return it.split('_')[0]; }
  function estDe(it) { return +it.split('_')[1]; }

  /* ---------- Sonido ---------- */
  /* Las muestras del piano no están grabadas al mismo volumen (hasta 12 dB); sin igualarlas, la 3.ª o la 5.ª pueden quedar tapadas.
     dB del primer segundo y medio, media de mono y estéreo; se llevan a -28. */
  var DB = { Fs2: -22.5, A2: -25, C3: -25.3, Ds3: -24.5, Fs3: -28, A3: -29.9, C4: -25.4, Ds4: -28, Fs4: -27.3, A4: -28.7, C5: -31.6, Ds5: -30.6, Fs5: -28.8, A5: -32.2, C6: -35.2 };
  function igualar(m) {
    var pc = m % 12, o = Math.floor(m / 12) - 1, k = pc === 11 ? 'C' + (o + 1) : ['C', 'C', 'Ds', 'Ds', 'Ds', 'Fs', 'Fs', 'Fs', 'A', 'A', 'A'][pc] + o;
    return k in DB ? Math.max(0.55, Math.min(1.6, Math.pow(10, (-28 - DB[k]) / 20))) : 1;
  }
  var LARGO = 2.2, PASO = 0.6;
  function evJunto(ns, t0) { return ns.map(function (x) { return { midi: midi(x), when: t0, dur: LARGO, vel: 0.5 * igualar(midi(x)) }; }); }
  function evNotas(ns, t0) {   // nota a nota y después juntas
    return ns.map(function (x, i) { return { midi: midi(x), when: t0 + i * PASO, dur: PASO, vel: 0.75 * igualar(midi(x)) }; }).concat(evJunto(ns, t0 + ns.length * PASO + 0.15));
  }
  /* rep: lo que suena o está en pausa { id del botón, ev, fin, des (segundo por el que va), run, marcas: [{ t, sel }] }. */
  var rep = null, gen = 0, reloj = [], alPintar = [], pendiente = null;
  function callar() { gen++; reloj.forEach(clearTimeout); reloj = []; if (window.tmPiano) window.tmPiano.stopAll(); }
  function luego(fn, s) { reloj.push(setTimeout(fn, s * 1000)); }
  function marcar(sel) { document.querySelectorAll('.tm-aco .hoja.on').forEach(function (h) { h.classList.remove('on'); }); if (sel) { var h = document.querySelector(sel); if (h) h.classList.add('on'); } }
  function parar() { callar(); rep = pendiente = null; marcar(); pintar(); }
  function sonar(r) { if (rep && rep.id === 'oir' && r.id !== 'oir') { if (rep.run) pausar(); pendiente = rep; } callar(); marcar(); r.des = 0; rep = r; seguir(); }
  function seguir() {
    callar(); var R = rep, g = gen, des = R.des; R.run = true; R.t = 0; pintar();
    var ev = R.ev.filter(function (e) { return e.when + e.dur > des + 0.05; }).map(function (e) { return { midi: e.midi, when: Math.max(0, e.when - des), dur: Math.min(e.dur, e.when + e.dur - des), vel: e.vel }; });
    window.tmPiano.playEvents(ev).then(function (d) {
      if (g !== gen) return;
      if (!d) { R.run = false; if (!des) rep = null; if (R.fallo) R.fallo(!des); pintar(); return; }
      R.t = performance.now() + 60;
      (R.marcas || []).forEach(function (m, i, l) {
        if (m.t >= des) luego(function () { marcar(m.sel); }, m.t - des + 0.06);
        else if (!l[i + 1] || l[i + 1].t > des) marcar(m.sel);
      });
      luego(function () { rep = null; marcar(); pintar(); }, R.fin - des);
    });
  }
  function pausar() {
    var R = rep, t = R.t ? R.des + Math.max(0, performance.now() - R.t) / 1000 : R.des, ult = R.ev[R.ev.length - 1];
    callar(); R.run = false;
    R.des = Math.max(0, Math.min(t, ult.when + ult.dur - 0.8)); pintar();   // al seguir, que quede al menos un trozo que se oiga
  }
  /* Pulsar un botón ▶: pausa lo suyo, lo sigue o empieza (crea() da lo que tiene que sonar, o null). */
  function boton(id, crea) {
    if (rep && rep.id === id) return rep.run ? pausar() : seguir();
    if (id === 'oir' && pendiente) { callar(); marcar(); rep = pendiente; pendiente = null; return seguir(); }
    var r = crea(); if (r) { r.id = id; sonar(r); }
  }
  function estadoDe(id) { return rep && rep.id === id ? rep : id === 'oir' ? pendiente : null; }
  function rotulo(b, R, base) {
    var t = R ? (R.run ? T('❚❚ Pausar', '❚❚ Pause') : T('▶ Seguir', '▶ Resume')) : base;
    if (b.textContent !== t) { if (R && b.offsetWidth) b.style.minWidth = b.offsetWidth + 'px'; b.textContent = t; }   // al cambiar el rótulo, el botón no encoge
    var n = b.dataset.nom || base.replace(/^\S+ /, '');
    if (R || b.dataset.nom) b.setAttribute('aria-label', (R ? t : base).replace(/^\S+ /, '') + ': ' + n); else b.removeAttribute('aria-label');
  }
  function pintar() {
    document.querySelectorAll('.tm-aco [data-son]').forEach(function (b) { if (b.dataset.son !== 'oir') rotulo(b, estadoDe(b.dataset.son), b.dataset.base); });
    alPintar.forEach(function (f) { f(); });
  }

  /* ---------- Varios ---------- */
  function rnd(n) { return Math.floor(Math.random() * n); }
  function mezclar(l) { var a = l.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* Reparto equilibrado de las 10 preguntas. Con dos acordes no siempre son 5 y 5 (si no, la última se sabría contando) ni van alternos. */
  function repartir(its) {
    var l = [], n = its.length, max = n === 2 ? 3 : 2, k;
    if (n === 2) { k = 4 + rnd(3); while (l.length < TOTAL) l.push(its[l.length < k ? 0 : 1]); }
    else while (l.length < TOTAL) l = l.concat(mezclar(its)).slice(0, TOTAL);
    for (k = 0; k < 400; k++) {
      l = mezclar(l);
      var racha = 1, peor = 1; for (var i = 1; i < TOTAL; i++) { racha = l[i] === l[i - 1] ? racha + 1 : 1; peor = Math.max(peor, racha); }
      if (peor <= max) break;
    }
    return l;
  }
  function leer() { try { return JSON.parse(localStorage.getItem(CLAVE_LS)) || {}; } catch (e) { return {}; } }
  function guardar(o) { try { localStorage.setItem(CLAVE_LS, JSON.stringify(o)); } catch (e) {} }
  function claveDe(ns) { var s = 0; ns.forEach(function (x) { s += midi(x); }); return s / ns.length < 57 ? 'fa' : 'sol'; }
  function fila(ns, clave, rojas) {
    return { armadura: 0, pentagramas: [{ clave: clave, compases: [[{ d: 'w', notas: ns.map(function (x) { return rojas && rojas[x.g] ? { key: key(x), color: ROJO } : key(x); }) }]] }] };
  }
  function lista(ns) { return ns.map(nombre).join(T('-', '–')); }
  function min(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function un(t) { return EN ? (/^[aeiou]/.test(t) ? 'an ' : 'a ') + t : 'un ' + t; }
  function forma(tipo) { var s = POR_ID[tipo].st; return s.slice(1).map(function (x, i) { return EN ? CLASE[i + 1][x] + ' ' + ORD[i + 1] : ORD[i + 1] + ' ' + CLASE[i + 1][x]; }).join(', ').replace(/, ([^,]*)$/, T(' y ', ' and ') + '$1'); }
  /* Por qué era `a` y no `b` (los dos con la misma fundamental). */
  function porque(a, b, na, nb) {
    var A = POR_ID[tipoDe(a)].st, B = POR_ID[tipoDe(b)].st, ea = estDe(a), eb = estDe(b), f = [], x = {}, i;
    na.forEach(function (y) { x[y.g] = nombre(y); });
    for (i = 1; i < 3; i++) if (A[i] !== B[i]) f.push(EN ? 'Its ' + ORD[i] + ' is ' + CLASE[i][A[i]] + ' (' + x[0] + '–' + x[i] + '), not ' + CLASE[i][B[i]] + '.' : 'Su ' + ORD[i] + ' es ' + CLASE[i][A[i]] + ' (' + x[0] + '-' + x[i] + '), no ' + CLASE[i][B[i]] + '.');
    if (A[3] && !B[3]) f.push(T('Tiene cuatro notas: lleva además una 7.ª ' + CLASE[3][A[3]] + ' (' + x[0] + '-' + x[3] + ').', 'It has four notes: there is also a ' + CLASE[3][A[3]] + ' 7th (' + x[0] + '–' + x[3] + ').'));
    else if (!A[3] && B[3]) f.push(T('Solo tiene tres notas: no lleva 7.ª.', 'It only has three notes: there is no 7th.'));
    else if (A[3] !== B[3]) f.push(T('Su 7.ª es ' + CLASE[3][A[3]] + ' (' + x[0] + '-' + x[3] + '), no ' + CLASE[3][B[3]] + '.', 'Its 7th is ' + CLASE[3][A[3]] + ' (' + x[0] + '–' + x[3] + '), not ' + CLASE[3][B[3]] + '.'));
    if (ea !== eb) f.push(T('En el bajo suena ' + GRADO[ea] + ' (' + nombre(na[0]) + '), no ' + GRADO[eb] + ' (' + nombre(nb[0]) + ').', 'The bass note is ' + GRADO[ea] + ' (' + nombre(na[0]) + '), not ' + GRADO[eb] + ' (' + nombre(nb[0]) + ').'));
    return f.join(' ');
  }
  /* Qué se pinta en rojo: las notas que no están en el otro acorde y, si cambia el estado, el bajo. */
  function rojas(a, b, na, nb) {
    var r = {}, n = {}; nb.forEach(function (y) { n[nombre(y)] = 1; });
    na.forEach(function (y) { if (!n[nombre(y)]) r[y.g] = 1; });
    if (estDe(a) !== estDe(b)) r[na[0].g] = 1;
    return r;
  }

  var CSS = [
    '.tm-aco,.tm-aco *{box-sizing:border-box}.tm-aco{margin-bottom:1.5rem;scroll-margin-top:105px}',
    '.tm-aco .tm-card{background:#fff;border:1px solid #d8d0b8;border-top:4px solid #8b6914;border-radius:12px;padding:22px;box-shadow:0 10px 30px rgba(0,0,0,.05)}',
    '.tm-aco fieldset{border:0;padding:0;margin:0 0 18px;min-width:0}.tm-aco legend{font-weight:700;color:#1a1a2e;margin-bottom:8px;padding:0}',
    '.tm-aco button{font:inherit;cursor:pointer}.tm-aco button:focus-visible{outline:3px solid #1a5fb4;outline-offset:2px}',
    '.tm-aco .niv{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px}',
    '.tm-aco .niv button{padding:10px 12px;text-align:left;border:2px solid #d8d0b8;border-radius:10px;background:#faf8f3;color:#1a1a2e;font-weight:700;line-height:1.25}',
    '.tm-aco small{display:block;font-weight:400;color:#555;font-size:.82rem;margin-top:2px}',
    '.tm-aco details{margin:0 0 18px;border:1px solid #e8e0cc;border-radius:10px;background:#fdfcf9;padding:0 14px}.tm-aco summary{cursor:pointer;font-weight:700;color:#1a1a2e;padding:12px 0;min-height:44px}.tm-aco details p{margin:0 0 8px;font-size:.92rem;color:#555}',
    '.tm-aco .chips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:14px}.tm-aco .chips.est{grid-template-columns:repeat(4,minmax(0,1fr))}',
    '.tm-aco .chips button{min-height:44px;padding:6px 4px;border:2px solid #d8d0b8;border-radius:10px;background:#fff;color:#555;font-weight:600;font-size:.92rem;line-height:1.2}',
    '.tm-aco [aria-pressed=true]{border-color:#8b6914!important;background:#fdf3d9!important;color:#1a1a2e!important}',
    '.tm-aco .fila{display:flex;gap:10px;flex-wrap:wrap;align-items:center}',
    '.tm-aco .pri{padding:14px 28px;border:0;border-radius:999px;background:#8b6914;color:#fff;font-weight:800;min-height:50px}',
    '.tm-aco .sec{padding:11px 16px;border:1px solid #cbbf9c;border-radius:999px;background:#f8f4e8;color:#1a1a2e;font-weight:700;min-height:44px}',
    '.tm-aco button[disabled],.tm-aco button[aria-disabled=true]{cursor:default;opacity:.55}',
    '.tm-aco .aviso{color:#b71c1c;font-weight:600;min-height:1.5em;margin:6px 0 0;font-size:.92rem}',
    '.tm-aco .cab{display:flex;align-items:center;gap:12px;font-size:.9rem;color:#555;margin-bottom:14px}.tm-aco .cab i{flex:1;height:6px;border-radius:3px;background:#e4e9f2;overflow:hidden}.tm-aco .cab i b{display:block;height:100%;width:0;background:#8b6914;transition:width .3s}',
    '.tm-aco .cab .lnk{margin:-10px -6px -10px 0;padding:10px 6px;min-height:44px;border:0;background:none;color:#6b5010;text-decoration:underline;font-size:.9rem}.tm-aco .rep{margin:0 0 8px;font-weight:700;color:#1a1a2e}',
    '.tm-aco .oir{text-align:center;margin-bottom:14px}.tm-aco .oir p{margin:8px 0 0;color:#555;font-size:.92rem;min-height:1.5em}',
    '.tm-aco .ops{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:10px}.tm-aco .ops.dos{grid-template-columns:repeat(2,minmax(0,1fr))}.tm-aco .ops.cuatro{grid-template-columns:repeat(4,minmax(0,1fr))}',
    '.tm-aco .ops button{min-height:54px;padding:8px 4px;border:2px solid #d8d0b8;border-radius:10px;background:#faf8f3;color:#1a1a2e;font-weight:700;line-height:1.2}',
    '.tm-aco .ops button.ok{background:#2e7d32!important;border-color:#2e7d32!important;color:#fff!important;opacity:1}.tm-aco .ops button.ko{background:#c62828!important;border-color:#c62828!important;color:#fff!important;opacity:1}.tm-aco .ops .ok small,.tm-aco .ops .ko small{color:#fff}',
    '.tm-aco .rot{margin:0 0 6px;font-weight:700;color:#1a1a2e;font-size:.95rem}.tm-aco .corr{text-align:center;margin-top:4px}',
    '.tm-aco .fb{margin-top:14px;padding:12px 14px;border-radius:8px;line-height:1.5}.tm-aco .fb.ok{background:#e8f5e9;color:#1b5e20}.tm-aco .fb.ko{background:#ffebee;color:#8e1616}',
    '.tm-aco .duo{display:grid;grid-template-columns:1fr;gap:10px;margin-top:12px}.tm-aco .duo.dos{grid-template-columns:repeat(2,minmax(0,1fr))}',
    '.tm-aco .hoja{border:2px solid #e8e0cc;border-radius:10px;background:#fdfcf9;padding:10px;text-align:center;min-width:0;display:flex;flex-direction:column;align-items:center}.tm-aco .hoja.on{border-color:#8b6914;background:#fdf3d9}',
    '.tm-aco .hoja strong{display:block;line-height:1.3}.tm-aco .hoja span{font-size:.88rem;color:#555}.tm-aco .hoja .sec{margin-top:auto}.tm-aco .hoja span:last-of-type{margin-bottom:8px}',
    '.tm-aco .pt{min-height:112px;width:100%;display:flex;align-items:center;justify-content:center}.tm-aco svg{display:block;max-width:100%;height:auto;margin:0 auto}',
    '.tm-aco .pie{display:flex;justify-content:flex-end;margin-top:12px;scroll-margin:90px}.tm-aco .cmp{justify-content:center;margin-top:12px}',
    '.tm-aco .nota{text-align:center;font-size:1.15rem;margin:0 0 16px}.tm-aco .nota b{display:block;font-size:2.6rem;line-height:1.1;color:#8b6914}',
    '.tm-aco ul.res{list-style:none;padding:0;margin:0 0 16px;display:grid;gap:6px}.tm-aco ul.res li{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:0;padding:8px 12px;border-radius:8px;background:#faf8f3}',
    '.tm-aco .fin{justify-content:center;margin-bottom:18px}.tm-aco .conf{margin:0 0 8px}.tm-aco .cred{font-size:.8rem;color:#686868;margin:14px 0 0}',
    '.tm-aco.guia{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.tm-aco.guia .hoja p{margin:0 0 10px;font-size:.92rem;line-height:1.45;text-align:left}',
    '@media(max-width:700px){.tm-aco .ops.hecho button:not(.ok):not(.ko){display:none}.tm-aco .ops.hecho{grid-template-columns:repeat(2,minmax(0,1fr))}.tm-aco .chips.est,.tm-aco .ops.cuatro,.tm-aco .ops.tip{grid-template-columns:repeat(2,minmax(0,1fr))}}',
    '@media(max-width:480px){.tm-aco .tm-card{padding:16px 12px}.tm-aco .niv{grid-template-columns:1fr}.tm-aco .oir .pri,.tm-aco .pie .pri,.tm-aco .corr .pri{width:100%}.tm-aco .hoja{padding:8px 4px}.tm-aco.guia .hoja{padding:12px}.tm-aco.guia{grid-template-columns:1fr}.tm-aco .chips button,.tm-aco .ops button{font-size:.88rem}}',
    '@media(max-width:419px){.tm-aco .ops.tres:not(.hecho){grid-template-columns:repeat(2,minmax(0,1fr))}.tm-aco .ops.tres:not(.hecho) button:first-child{grid-column:1/-1}.tm-aco .chips{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:359px){.tm-aco .duo .sec{padding:8px;font-size:.86rem}}'
  ].join('\n');
  function css() { if (!document.getElementById('tm-aco-css')) { var s = document.createElement('style'); s.id = 'tm-aco-css'; s.textContent = CSS; document.head.appendChild(s); } }

  var nDib = 0;
  function dibujar(el, f, alt) {
    window.tmNotacion.listo().then(function () {
      window.tmNotacion.trasPintar(function () {
        if (el.isConnected) window.tmNotacion.dibujarAAncho(el, f, Math.max(110, Math.min(el.clientWidth, 260)), { escala: 1, id: 'aco' + (++nDib), alt: alt });
      });
    }).catch(function () { el.textContent = T('No se ha podido dibujar el pentagrama.', 'The staff could not be drawn.'); });
  }
  var FALLO = T('No se ha podido reproducir el sonido. Comprueba la conexión y vuelve a pulsar.', 'The sound could not be played. Check your connection and press again.');

  /* ---------- Ejercicio ---------- */
  function motor(contId) {
    var wrap = document.getElementById(contId); if (!wrap) return;
    css(); wrap.className = 'tm-aco';
    var mem = leer(), cfg = { tipos: ['PM', 'Pm'], est: [0] }, conf = {};   // conf: 'era>dijo': veces
    if (mem.cfg && Array.isArray(mem.cfg.tipos) && Array.isArray(mem.cfg.est)) {
      var c0 = { tipos: TIPOS.filter(function (x) { return mem.cfg.tipos.indexOf(x) > -1; }), est: [0, 1, 2, 3].filter(function (x) { return mem.cfg.est.indexOf(x) > -1; }) };
      if (!falta(c0)) cfg = c0;
    }
    if (mem.conf && typeof mem.conf === 'object') Object.keys(mem.conf).forEach(function (k) { if (typeof mem.conf[k] === 'number') conf[k] = mem.conf[k]; });
    var J = null, p = null, usadas = {};   // usadas: lo ya preguntado, también entre un test y el siguiente
    var q = function (s) { return wrap.querySelector(s); };
    function salvar() { guardar({ cfg: cfg, conf: conf }); }
    function aLaVista() { if (wrap.getBoundingClientRect().top < 85) wrap.scrollIntoView({ block: 'start', behavior: 'instant' }); }
    alPintar.push(pintarOir);

    function falta(c) {
      if (!c.tipos.length || !c.est.length) return T('Elige al menos dos acordes y un estado.', 'Choose at least two chords and one position.');
      if (c.tipos.some(function (t) { return !posibles([t], c.est).length; })) return T('La 3.ª inversión solo existe en los acordes de séptima: añade otro estado o quita las tríadas.', 'Only seventh chords have a 3rd inversion: add another position or remove the triads.');
      return posibles(c.tipos, c.est).length < 2 ? T('Elige al menos dos acordes, o uno en dos estados.', 'Choose at least two chords, or one chord in two positions.') : '';
    }
    function esNivel(n) { return n.tipos.join() === cfg.tipos.join() && n.est.join() === cfg.est.join(); }
    function inicio(foco) {
      parar(); J = p = null;
      wrap.innerHTML = '<div class="tm-card"><fieldset><legend>' + T('Elige un nivel', 'Choose a level') + '</legend><div class="niv">' +
        NIVELES.map(function (n, i) { return '<button type="button" data-niv="' + i + '">' + n.t + '<small>' + n.d + '</small></button>'; }).join('') + '</div></fieldset>' +
        '<details' + (NIVELES.some(esNivel) ? '' : ' open') + '><summary>' + T('O elige tú los acordes', 'Or choose the chords yourself') + '</summary><div class="chips tip" role="group" aria-label="' + T('Acordes', 'Chords') + '">' +
        AC.map(function (x) { return '<button type="button" data-tip="' + x.id + '">' + x.t + (x.sub ? '<small>' + x.sub + '</small>' : '') + '</button>'; }).join('') + '</div><div class="chips est" role="group" aria-label="' + T('Estados', 'Positions') + '">' +
        EST.map(function (x, i) { return '<button type="button" data-est="' + i + '">' + x + '</button>'; }).join('') + '</div><p>' + T('El aumentado y la 7.ª disminuida salen siempre en estado fundamental: sus inversiones suenan igual que otro acorde del mismo tipo.', 'Augmented and diminished 7th chords are always in root position: their inversions sound just like another chord of the same type.') + '</p></details>' +
        '<div class="fila"><button type="button" class="pri" data-go>' + T('Empezar', 'Start') + '</button></div><p class="aviso" role="status"></p></div>';
      pintarCfg();
      if (foco) { q('[data-go]').focus({ preventScroll: true }); aLaVista(); }
    }
    function pintarCfg() {
      wrap.querySelectorAll('[data-tip]').forEach(function (b) { b.setAttribute('aria-pressed', cfg.tipos.indexOf(b.dataset.tip) > -1); });
      wrap.querySelectorAll('[data-est]').forEach(function (b) { b.setAttribute('aria-pressed', cfg.est.indexOf(+b.dataset.est) > -1); });
      wrap.querySelectorAll('[data-niv]').forEach(function (b) { b.setAttribute('aria-pressed', esNivel(NIVELES[b.dataset.niv])); });
      var f = falta(cfg); q('.aviso').textContent = f; q('[data-go]').disabled = !!f;
      if (!f) salvar();
    }
    function alternar(l, x, orden) { var s = l.indexOf(x) > -1 ? l.filter(function (y) { return y !== x; }) : l.concat(x); return orden.filter(function (y) { return s.indexOf(y) > -1; }); }

    function empezar(its, repaso) {
      if (window.tmNotacion) window.tmNotacion.listo().catch(function () {});   // Verovio se va cargando mientras se escucha
      var orden = repartir(its), todos = posibles(cfg.tipos, cfg.est);
      // lo que más confundió en días anteriores entra seguro
      var par = Object.keys(conf).filter(function (k) { var x = k.split('>'); return conf[k] >= 1 && its.indexOf(x[0]) > -1 && its.indexOf(x[1]) > -1; }).sort(function (a, b) { return conf[b] - conf[a]; })[0];
      if (par && its.length > 2) par.split('>').forEach(function (x) { if (orden.indexOf(x) < 0) orden[2 + rnd(6)] = x; });
      var tipos = TIPOS.filter(function (t) { return its.some(function (x) { return tipoDe(x) === t; }); });
      var est = [0, 1, 2, 3].filter(function (e) { return its.some(function (x) { return estDe(x) === e && !POR_ID[tipoDe(x)].sim; }); });
      J = { its: its, tipos: tipos, est: est, pideEst: est.length > 1, pideTipo: tipos.length > 1, orden: orden, n: 0, ok: 0, por: {}, porE: {}, fallos: {}, pares: {}, fijas: {}, repaso: !!repaso, menos: its.length < todos.length };
      var dos = J.pideEst;   // hay que decir el estado: se elige y se pulsa «Corregir»
      wrap.innerHTML = '<div class="tm-card">' + (J.repaso ? '<p class="rep">' + T('Repaso de tus fallos', 'Reviewing your mistakes') + '</p>' : '') +
        '<div class="cab"><span class="cnt"></span><i><b></b></i><span class="pts"></span><button type="button" class="lnk" data-ini aria-label="' + T('Opciones: dejar el test y cambiarlas', 'Options: quit this test and change your settings') + '">' + T('Opciones', 'Options') + '</button></div>' +
        '<div class="oir"><button type="button" class="pri" data-son="oir"></button><p role="status"></p></div>' +
        (J.pideTipo ? (dos ? '<p class="rot">' + T('Tipo', 'Type') + '</p>' : '') + '<div class="ops tip' + (tipos.length === 2 || tipos.length === 4 ? ' dos' : '') + '" role="group" aria-label="' + T('¿Qué acorde es?', 'Which chord is it?') + '">' + tipos.map(function (id) { var x = POR_ID[id]; return '<button type="button" data-r="' + id + '">' + x.t + (x.sub ? '<small>' + x.sub + '</small>' : '') + '</button>'; }).join('') + '</div>' : '') +
        (dos ? '<p class="rot">' + T('Estado', 'Position') + '</p><div class="ops est' + (est.length === 4 ? ' cuatro' : est.length === 2 ? ' dos' : ' tres') + '" role="group" aria-label="' + T('¿En qué estado está?', 'Which position is it in?') + '">' + est.map(function (e) { return '<button type="button" data-e="' + e + '">' + EST[e] + '</button>'; }).join('') + '</div><div class="corr"><button type="button" class="pri" data-corr>' + T('Corregir', 'Check') + '</button><p class="aviso" role="status"></p></div>' : '') +
        '<div class="vivo" role="status"></div><div class="sol"></div><p class="cred">Piano: ' + T('muestras <em>Salamander Grand Piano</em>, de Alexander Holm', '<em>Salamander Grand Piano</em> samples by Alexander Holm') + ' (<a href="https://creativecommons.org/licenses/by/3.0/" rel="nofollow noopener">CC BY 3.0</a>).</p></div>';
      siguiente();
    }
    function siguiente() {
      parar();
      if (J.n >= TOTAL) return resultado();
      var it = J.orden[J.n++], t = tipoDe(it), e = estDe(it), libres = [], todas = [];
      for (var b = BAJO0; b <= BAJO1; b++) { var x = conBajo(t, e, b, J.tipos); if (!x) continue; todas.push(x); if (!usadas[it + b] && !(p && midi(p.ns[0]) === b)) libres.push(x); }
      if (!libres.length) { for (var k = BAJO0; k <= BAJO1; k++) delete usadas[it + k]; libres = todas; }
      var s = libres[rnd(libres.length)]; usadas[it + midi(s.ns[0])] = 1;
      p = { it: it, raiz: s.raiz, ns: s.ns, esc: 0, resp: null, t: J.pideTipo ? null : J.tipos[0], e: null };
      q('.cnt').textContent = T('Acorde ', 'Chord ') + J.n + T(' de ', ' of ') + TOTAL; q('.cab i b').style.width = (J.n - 1) / TOTAL * 100 + '%'; q('.pts').textContent = '✓ ' + J.ok;
      q('.vivo').innerHTML = q('.sol').innerHTML = '';
      wrap.querySelectorAll('.ops').forEach(function (o) { o.classList.remove('hecho'); });
      wrap.querySelectorAll('[data-r],[data-e]').forEach(function (x) { x.className = ''; x.disabled = false; });
      q('.oir').style.display = ''; if (q('.corr')) q('.corr').style.display = '';
      pintarElec(); q('.oir p').textContent = pregunta();
      boton('oir', escucha);
      q('[data-son=oir]').focus({ preventScroll: true }); aLaVista();
    }
    function escucha() {
      if (!p || p.resp || p.esc >= MAX_ESCUCHAS) return null;
      p.esc++;
      var suya = p;
      q('.oir p').textContent = pregunta();
      return { ev: evJunto(p.ns, 0), fin: LARGO + 0.3, fallo: function (deCero) { if (suya !== p || p.resp) return; if (deCero) p.esc--; q('.oir p').textContent = FALLO; } };
    }
    function pregunta() { return T('Suena un acorde', 'A chord is playing') + (!J.pideEst && J.est[0] && !J.tipos.some(function (t) { return POR_ID[t].sim; }) ? ' ' + EN_EST[J.est[0]] : '') + T('. ¿Cuál es?', '. Which one is it?'); }
    function pintarOir() {
      var b = q('[data-son=oir]'); if (!b || !p) return;
      var quedan = MAX_ESCUCHAS - p.esc, R = estadoDe('oir');
      rotulo(b, R, p.esc === 0 ? T('▶ Escuchar', '▶ Listen') : quedan > 0 ? T('▶ Otra vez (' + (quedan === 1 ? 'queda 1' : 'quedan ' + quedan) + ')', '▶ Again (' + quedan + ' left)') : T('Sin más escuchas', 'No listens left'));
      b.setAttribute('aria-disabled', !R && quedan <= 0);   // no «disabled»: con teclado se perdería el foco
    }
    function pintarElec() {
      if (!J.pideEst) return;
      var sim = p.t && POR_ID[p.t].sim; if (sim) p.e = null;
      wrap.querySelectorAll('[data-r]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.r === p.t); });
      wrap.querySelectorAll('[data-e]').forEach(function (b) { b.disabled = !!sim || (p.t && +b.dataset.e >= POR_ID[p.t].st.length); if (b.disabled && p.e === +b.dataset.e) p.e = null; b.setAttribute('aria-pressed', p.e === +b.dataset.e); });
      q('.corr .aviso').textContent = '';
    }
    /* Tras colocar los que vuelven, se baraja lo que queda para que no salga el mismo acorde más de dos veces seguidas. */
    function reordenar() {
      var hu = [], i, k; for (i = J.n; i < TOTAL; i++) if (!J.fijas[i]) hu.push(i);
      for (k = 0; k < 60; k++) {
        var mal = false; for (i = Math.max(2, J.n); i < TOTAL; i++) if (J.orden[i] === J.orden[i - 1] && J.orden[i] === J.orden[i - 2]) mal = true;
        if (!mal) return;
        mezclar(hu.map(function (h) { return J.orden[h]; })).forEach(function (v, j) { J.orden[hu[j]] = v; });
        if (k > 30 && hu.length) J.orden[hu[rnd(hu.length)]] = J.its[rnd(J.its.length)];
      }
    }
    function corregir() {
      var sim = p.t && POR_ID[p.t].sim;
      if (!p.t || (p.e === null && !sim)) { q('.corr .aviso').textContent = !p.t && p.e === null ? T('Te falta elegir el tipo y el estado.', 'Choose the type and the position first.') : !p.t ? T('Te falta elegir el tipo.', 'Choose the type first.') : T('Te falta elegir el estado.', 'Choose the position first.'); return; }
      responder(p.t + '_' + (sim ? 0 : p.e));
    }
    function diceEst(it) { return !POR_ID[tipoDe(it)].sim && (J.pideEst || estDe(it) > 0); }   // el estado se nombra si se pregunta o si está invertido
    function nombreIt(it) { return POR_ID[tipoDe(it)].t + (diceEst(it) ? ', ' + (estDe(it) ? EST[estDe(it)] : T('estado fundamental', 'root position')) : ''); }
    function largoIt(it) { return POR_ID[tipoDe(it)].de + (diceEst(it) ? ' ' + EN_EST[estDe(it)] : ''); }
    /* El otro acorde con la misma fundamental, en la octava que deja los dos bajos más cerca. */
    function otro(it, raiz, bajo) {
      var ns = acorde(tipoDe(it), estDe(it), raiz), d = midi(ns[0]) - bajo;
      return d > 6 ? octavar(ns, -1) : d < -6 ? octavar(ns, 1) : ns;
    }
    function hoja(cl, rot, it, ns) {
      return '<div class="hoja ' + cl + '">' + (rot ? '<span>' + rot + '</span>' : '') + '<strong>' + nombreIt(it) + '</strong><div class="pt"></div><span>' + lista(ns) + '</span><span>' + forma(tipoDe(it)) + (estDe(it) ? T(' desde ', ' above ') + nombre(ns.filter(function (y) { return y.g === 0; })[0]) : '') + '</span><button type="button" class="sec" data-son="' + cl + '" data-base="' + T('▶ Nota a nota', '▶ Note by note') + '" data-nom="' + nombreIt(it) + '">' + T('▶ Nota a nota', '▶ Note by note') + '</button></div>';
    }
    function sonSolo(ns, sel) { var ev = evNotas(ns, 0), u = ev[ev.length - 1]; return { ev: ev, fin: u.when + u.dur + 0.3, marcas: [{ t: 0, sel: sel }] }; }
    function sonPar(a, b, s1, s2) { var t = LARGO + 0.5; return { ev: evJunto(a, 0).concat(evJunto(b, t)), fin: t + LARGO + 0.3, marcas: [{ t: 0, sel: s1 }, { t: t, sel: s2 }] }; }
    function responder(it) {
      if (p.resp) return;
      parar(); p.resp = it;
      var ok = it === p.it, t = tipoDe(p.it), r = J.por[t] = J.por[t] || [0, 0], H = '#' + contId + ' .hoja.', vuelven = [], txt;
      r[1]++; if (ok) { r[0]++; J.ok++; }
      if (J.pideEst && !POR_ID[t].sim) { var re = J.porE[estDe(p.it)] = J.porE[estDe(p.it)] || [0, 0]; re[1]++; if (ok || (tipoDe(it) !== t && p.e === estDe(p.it))) re[0]++; }   // el estado cuenta aunque falle el tipo
      q('.pts').textContent = '✓ ' + J.ok; q('.cab i b').style.width = J.n / TOTAL * 100 + '%'; q('.oir').style.display = 'none'; if (q('.corr')) q('.corr').style.display = 'none';
      wrap.querySelectorAll('[data-r]').forEach(function (b) { b.disabled = true; b.className = b.dataset.r === t ? 'ok' : b.dataset.r === tipoDe(it) ? 'ko' : ''; });
      wrap.querySelectorAll('[data-e]').forEach(function (b) { b.disabled = true; var e = +b.dataset.e; b.className = POR_ID[t].sim ? '' : e === estDe(p.it) ? 'ok' : e === p.e ? 'ko' : ''; });
      if (ok) {
        Object.keys(conf).forEach(function (k) { if (k.indexOf(it + '>') === 0) { conf[k] -= 0.5; if (conf[k] <= 0) delete conf[k]; } });
        txt = T('<strong>✓ ¡Correcto!</strong> Es ', '<strong>✓ Correct!</strong> It is ') + un(largoIt(it)) + '.';
      } else {
        p.otro = otro(it, p.raiz, midi(p.ns[0]));
        var k = p.it + '>' + it; conf[k] = Math.min(6, (conf[k] || 0) + 1); J.pares[k] = (J.pares[k] || 0) + 1; J.fallos[k] = (J.fallos[k] || 0) + 1;
        // los dos que ha confundido vuelven a salir, desde otra nota (con solo dos acordes no hace falta: ya salen todo el rato)
        if (J.pares[k] === 1 && J.its.length > 2) [[J.n + 1, p.it], [J.n + 3, it]].forEach(function (x) {
          var h = x[0]; while (J.fijas[h]) h++;
          if (h < TOTAL && J.its.indexOf(x[1]) > -1) { J.orden[h] = x[1]; J.fijas[h] = 1; vuelven.push(x[1]); }
        });
        if (vuelven.length) reordenar();
        txt = T('<strong>✗ Era ', '<strong>✗ It was ') + un(largoIt(p.it)) + '.</strong> ' + porque(p.it, it, p.ns, p.otro) + (vuelven.length > 1 ? T(' Volverán a salir los dos.', ' Both will come up again.') : '');
      }
      salvar();
      q('.vivo').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'ko') + '">' + txt + '</div>';
      q('.sol').innerHTML = '<div class="pie"><button type="button" class="pri" data-sig>' + (J.n >= TOTAL ? T('Ver resultado →', 'See results →') : T('Siguiente →', 'Next →')) + '</button></div>' +
        (ok ? '' : '<div class="fila cmp"><button type="button" class="sec" data-son="comp" data-base="' + T('▶ Comparar los dos', '▶ Compare both') + '"></button></div>') +
        '<div class="duo' + (ok ? '' : ' dos') + '">' + hoja('era', ok ? '' : T('Sonaba', 'You heard'), p.it, p.ns) + (ok ? '' : hoja('dijo', T('Has dicho', 'You answered'), it, p.otro)) + '</div>';
      var hs = wrap.querySelectorAll('.pt'), clave = claveDe(ok ? p.ns : p.ns.concat(p.otro)), alt = T(' en el pentagrama', ' on the staff');
      dibujar(hs[0], fila(p.ns, clave, ok ? null : rojas(p.it, it, p.ns, p.otro)), lista(p.ns) + alt);
      p.son = { era: function () { return sonSolo(p.ns, H + 'era'); }, dijo: function () { return sonSolo(p.otro, H + 'dijo'); }, comp: function () { return sonPar(p.ns, p.otro, H + 'era', H + 'dijo'); } };
      wrap.querySelectorAll('.ops').forEach(function (o) { o.classList.add('hecho'); });
      if (!ok) { dibujar(hs[1], fila(p.otro, clave, rojas(it, p.it, p.otro, p.ns)), lista(p.otro) + alt); boton('comp', p.son.comp); }
      q('[data-sig]').focus({ preventScroll: true }); q('.pie').scrollIntoView({ block: 'nearest' });
    }
    function resultado() {
      parar(); p = null;
      var fallos = Object.keys(J.fallos).sort(function (a, b) { return J.fallos[b] - J.fallos[a]; }), malos = {};
      fallos.forEach(function (k) { k.split('>').forEach(function (x) { malos[x] = 1; }); });
      J.malos = J.its.filter(function (x) { return malos[x]; }); if (J.malos.length < 2) J.malos = J.its;
      var niv = NIVELES.findIndex(esNivel), sig = !J.menos && niv > -1 && niv < NIVELES.length - 1 && J.ok >= 9;
      wrap.innerHTML = '<div class="tm-card"><p class="nota" role="status"><b>' + J.ok + '/' + TOTAL + '</b>' + (sig ? T('Puedes pasar al nivel siguiente.', 'You can move on to the next level.') : fallos.length ? '' : T('¡Todos bien!', 'All correct!')) + '</p><div class="fila fin">' +
        (sig ? '<button type="button" class="pri" data-sube="' + (niv + 1) + '">' + T('Nivel ', 'Level ') + NIVELES[niv + 1].t + ' →</button>' : '') +
        (fallos.length && J.malos.length < J.its.length ? '<button type="button" class="' + (sig ? 'sec' : 'pri') + '" data-malos>' + T('Practicar solo mis fallos', 'Practice only my mistakes') + '</button>' : '') +
        (J.menos ? '<button type="button" class="sec" data-mis>' + T('Volver a todos los acordes', 'Back to all the chords') + '</button>' : '') +
        '<button type="button" class="sec" data-rep>' + T('Otros 10', 'Another 10') + '</button><button type="button" class="sec" data-ini>' + T('Cambiar de nivel', 'Change level') + '</button></div>' +
        (fallos.length ? '<p class="conf"><strong>' + T('Lo que has confundido', 'What you mixed up') + '.</strong> ' + T('Al comparar, suena primero el que era y después el que has dicho.', 'When you compare, the correct one plays first, then the one you answered.') + '</p><ul class="res">' + fallos.map(function (k) { var x = k.split('>'); return '<li><span>' + T('Era', 'Correct answer:') + ' <strong>' + min(nombreIt(x[0])) + '</strong> ' + T('y has dicho', '· you answered:') + ' <strong>' + min(nombreIt(x[1])) + '</strong>' + (J.fallos[k] > 1 ? ' (' + J.fallos[k] + T(' veces)', ' times)') : '') + '</span><button type="button" class="sec" data-son="par:' + k + '" data-base="' + T('▶ Comparar', '▶ Compare') + '" data-nom="' + nombreIt(x[0]) + T(' y ', ' and ') + min(nombreIt(x[1])) + '">' + T('▶ Comparar', '▶ Compare') + '</button></li>'; }).join('') + '</ul>' : '') +
        '<p><strong>' + T('Aciertos por acorde:', 'Correct answers by chord:') + '</strong> ' + J.tipos.filter(function (id) { return J.por[id]; }).map(function (id) { return min(POR_ID[id].t) + ' ' + J.por[id][0] + '/' + J.por[id][1]; }).join(' · ') + '</p>' + (J.pideEst ? '<p><strong>' + T('Estado acertado:', 'Position named correctly:') + '</strong> ' + J.est.filter(function (e) { return J.porE[e]; }).map(function (e) { return min(EST[e]) + ' ' + J.porE[e][0] + '/' + J.porE[e][1]; }).join(' · ') + '</p>' : '') + '</div>';
      (q('.fin .pri') || q('.fin button')).focus({ preventScroll: true }); aLaVista();
    }
    function sonParDe(k) {
      var x = k.split('>'), c = null; while (!c) c = conBajo(tipoDe(x[0]), estDe(x[0]), BAJO0 + rnd(BAJO1 - BAJO0 + 1), J.tipos);
      return sonPar(c.ns, otro(x[1], c.raiz, midi(c.ns[0])));
    }

    wrap.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
      var d = b.dataset;
      if (d.son) boton(d.son, d.son === 'oir' ? escucha : d.son.indexOf('par:') === 0 ? function () { return sonParDe(d.son.slice(4)); } : p.son[d.son]);
      else if ('niv' in d) { cfg = { tipos: NIVELES[d.niv].tipos.slice(), est: NIVELES[d.niv].est.slice() }; pintarCfg(); }
      else if (d.tip) { cfg.tipos = alternar(cfg.tipos, d.tip, TIPOS); pintarCfg(); }
      else if (d.est) { cfg.est = alternar(cfg.est, +d.est, [0, 1, 2, 3]); pintarCfg(); }
      else if ('go' in d) empezar(posibles(cfg.tipos, cfg.est));
      else if (d.r) { if (J.pideEst) { p.t = d.r; pintarElec(); } else responder(d.r + '_' + (POR_ID[d.r].sim ? 0 : J.est[0] || 0)); }
      else if (d.e) { p.e = +d.e; pintarElec(); }
      else if ('corr' in d) corregir();
      else if ('sig' in d) siguiente();
      else if ('malos' in d) empezar(J.malos, true);
      else if ('mis' in d) empezar(posibles(cfg.tipos, cfg.est));
      else if ('rep' in d) empezar(J.its, J.repaso);
      else if (d.sube) { cfg = { tipos: NIVELES[d.sube].tipos.slice(), est: NIVELES[d.sube].est.slice() }; salvar(); empezar(posibles(cfg.tipos, cfg.est)); }
      else if ('ini' in d) inicio(true);
    });
    inicio();
    return { estado: function () { return { J: J, p: p, rep: rep }; } };
  }

  /* ---------- Guía: los nueve acordes desde Do, con en qué fijarse ---------- */
  var PISTA = {
    PM: T('Estable y claro. Es el de la tónica en modo mayor.', 'Stable and bright. It is the tonic chord in a major key.'),
    Pm: T('También estable, pero más oscuro: la 3.ª está un semitono más baja.', 'Also stable, but darker: the 3rd is a half step lower.'),
    Dis: T('Tenso y encogido: entre la fundamental y la 5.ª hay un tritono.', 'Tense and narrow: there is a tritone between the root and the 5th.'),
    Aum: T('Tenso y abierto: dos 3.ª mayores seguidas. Ninguna de sus notas suena a reposo.', 'Tense and wide: two major 3rds in a row. None of its notes feels like a point of rest.'),
    V7: T('Un acorde mayor con una nota más, que pide resolver en la tónica.', 'A major chord with one extra note. The chord wants to resolve to the tonic.'),
    Sen: T('Una tríada disminuida con 7.ª menor: tenso, pero más suave que la 7.ª disminuida.', 'A diminished triad with a minor 7th: tense, but milder than the diminished 7th.'),
    Dis7: T('Solo 3.ª menores superpuestas: muy tenso y sin una nota que mande.', 'Nothing but stacked minor 3rds: very tense, with no note standing out as the root.'),
    m7: T('Un acorde menor con una 7.ª menor: oscuro y suave, sin tritono.', 'A minor chord with a minor 7th: dark and mellow, with no tritone.'),
    M7: T('Un acorde mayor con una 7.ª que roza la octava, a un semitono de ella.', 'A major chord with a 7th that sits a half step below the octave.')
  };
  function guia(contId) {
    var w = document.getElementById(contId); if (!w) return;
    css(); w.className = 'tm-aco guia';
    var DO = { l: 0, a: 0, o: 4 }, base = T('▶ Escuchar', '▶ Listen');
    w.innerHTML = AC.map(function (x) { return '<div class="hoja" id="aco-g-' + x.id + '"><strong>' + x.t + '</strong><div class="pt" data-t="' + x.id + '"></div><span>' + lista(acorde(x.id, 0, DO)) + '</span><span>' + forma(x.id) + '</span><p>' + PISTA[x.id] + '</p><button type="button" class="sec" data-son="g' + x.id + '" data-base="' + base + '" data-nom="' + x.t + '">' + base + '</button></div>'; }).join('');
    w.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return; var id = b.dataset.son.slice(1);
      boton(b.dataset.son, function () { var e = evJunto(acorde(id, 0, DO), 0).concat(evNotas(acorde(id, 0, DO), LARGO + 0.4)), u = e[e.length - 1]; return { ev: e, fin: u.when + u.dur + 0.3, marcas: [{ t: 0, sel: '#aco-g-' + id }] }; });
    });
    pintar();
    var pinta = function (el) { var ns = acorde(el.dataset.t, 0, DO); dibujar(el, fila(ns, 'sol'), lista(ns) + T(' en el pentagrama', ' on the staff')); }, els = w.querySelectorAll('.pt');
    if (!('IntersectionObserver' in window)) { els.forEach(pinta); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); pinta(e.target); } }); }, { rootMargin: '200px' });
    els.forEach(function (e) { io.observe(e); });
  }

  window.tmAudAcordesEngine = motor;
  window.tmAudAcordesGuia = guia;
  window.tmAudAcordes = { AC: AC, NIVELES: NIVELES, midi: midi, nombre: nombre, acorde: acorde, conBajo: conBajo, posibles: posibles, repartir: repartir, porque: porque, igualar: igualar, evJunto: evJunto };   // para las pruebas
})();
