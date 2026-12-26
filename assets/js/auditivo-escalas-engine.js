/* Motor — Ejercicio auditivo «Reconocer escalas de oído».
   Seis niveles (mayor/menor, tres menores, tres mayores, las ocho mezcladas, modos griegos y otras) o las escalas que elija el alumno. Test de 10, 3 escuchas;
   subiendo y bajando, solo subiendo o solo bajando; dos velocidades; con la tónica en el bajo o sin ella. Todos los ▶ se pueden pausar y seguir.
   - Si falla, suenan seguidas la que era y la que ha dicho, desde la misma tónica (solo el trozo que cambia, si son parecidas), y se ven una debajo de otra
     con lo que cambia en rojo y un cursor en la nota que suena.
   - Las dos que ha confundido vuelven a salir en el mismo test (y lo que más confunde, en el siguiente: se guarda en el navegador).
   - Bajando, la melódica es la natural: con «solo bajando» no se puede preguntar.
   - Enlaces: ?nivel=1…6, o ?e=natural,armonica&d=1&v=1&b=1 (d: 0 subiendo y bajando, 1 subiendo, 2 bajando; v=1 despacio; b=1 tónica en el bajo).
   Depende de tm-piano-audio.js (piano) y de tm-mei.js + tm-notacion.js (la partitura). */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en', T = function (es, en) { return EN ? en : es; };
  var TOTAL = 10, MAX_ESCUCHAS = 3, CLAVE_LS = 'tm_escalas_v1', ROJO = '#c62828';

  /* ---------- Teoría ---------- */
  /* st: semitonos de cada grado sobre la tónica, subiendo; baja: los de la bajada, si son otros; pasos: letra de cada nota, si no hay una por grado;
     m: modo (M mayor, m menor); g: nombre en el nivel de los modos griegos. */
  var ESC = [
    { id: 'mayor', m: 'M', st: [0, 2, 4, 5, 7, 9, 11], t: T('Mayor natural', 'Major'), de: T('escala mayor natural', 'major scale'), g: T('Jónico', 'Ionian') },
    { id: 'natural', m: 'm', st: [0, 2, 3, 5, 7, 8, 10], t: T('Menor natural', 'Natural minor'), de: T('escala menor natural', 'natural minor scale'), g: T('Eólico', 'Aeolian') },
    { id: 'mixta-principal', m: 'M', st: [0, 2, 4, 5, 7, 8, 11], t: T('Mayor mixta principal', 'Harmonic major'), de: T('escala mayor mixta principal', 'harmonic major scale') },
    { id: 'armonica', m: 'm', st: [0, 2, 3, 5, 7, 8, 11], t: T('Menor armónica', 'Harmonic minor'), de: T('escala menor armónica', 'harmonic minor scale') },
    { id: 'mixta-secundaria', m: 'M', st: [0, 2, 4, 5, 7, 8, 10], t: T('Mayor mixta secundaria', 'Melodic major'), de: T('escala mayor mixta secundaria', 'melodic major scale') },
    { id: 'melodica', m: 'm', st: [0, 2, 3, 5, 7, 9, 11], baja: [0, 2, 3, 5, 7, 8, 10], t: T('Menor melódica', 'Melodic minor'), de: T('escala menor melódica', 'melodic minor scale') },
    { id: 'mixolidia', m: 'M', st: [0, 2, 4, 5, 7, 9, 10], t: T('Mayor mixolidia', 'Mixolydian'), de: T('escala mayor mixolidia', 'Mixolydian scale'), g: T('Mixolidio', 'Mixolydian') },
    { id: 'dorica', m: 'm', st: [0, 2, 3, 5, 7, 9, 10], t: T('Menor dórica', 'Dorian'), de: T('escala menor dórica', 'Dorian scale'), g: T('Dórico', 'Dorian') },
    { id: 'frigio', m: 'm', st: [0, 1, 3, 5, 7, 8, 10], t: T('Frigio', 'Phrygian'), de: T('modo frigio', 'Phrygian mode'), g: T('Frigio', 'Phrygian') },
    { id: 'lidio', m: 'M', st: [0, 2, 4, 6, 7, 9, 11], t: T('Lidio', 'Lydian'), de: T('modo lidio', 'Lydian mode'), g: T('Lidio', 'Lydian') },
    { id: 'locrio', m: 'm', st: [0, 1, 3, 5, 6, 8, 10], t: T('Locrio', 'Locrian'), de: T('modo locrio', 'Locrian mode'), g: T('Locrio', 'Locrian') },
    { id: 'pentatonica-mayor', st: [0, 2, 4, 7, 9], pasos: [0, 1, 2, 4, 5], t: T('Pentatónica mayor', 'Major pentatonic'), de: T('escala pentatónica mayor', 'major pentatonic scale') },
    { id: 'pentatonica-menor', st: [0, 3, 5, 7, 10], pasos: [0, 2, 3, 4, 6], t: T('Pentatónica menor', 'Minor pentatonic'), de: T('escala pentatónica menor', 'minor pentatonic scale') },
    { id: 'blues', st: [0, 3, 5, 6, 7, 10], pasos: [0, 2, 3, 4, 4, 6], t: T('Blues', 'Blues'), de: T('escala de blues', 'blues scale') },
    { id: 'tonos-enteros', st: [0, 2, 4, 6, 8, 10], t: T('Tonos enteros', 'Whole-tone'), sub: T('hexátona', ''), de: T('escala de tonos enteros', 'whole-tone scale') },
    { id: 'cromatica', st: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], t: T('Cromática', 'Chromatic'), de: T('escala cromática', 'chromatic scale') },
    { id: 'hispano-arabe', st: [0, 1, 4, 5, 7, 8, 10], t: T('Hispano-árabe', 'Phrygian dominant'), de: T('escala hispano-árabe', 'Phrygian dominant scale') },
    { id: 'oriental', st: [0, 2, 3, 6, 7, 8, 11], t: T('Oriental', 'Hungarian minor'), de: T('escala oriental', 'Hungarian minor scale') }
  ];
  var POR_ID = {}; ESC.forEach(function (x) { POR_ID[x.id] = x; });
  var TIPOS = ESC.map(function (x) { return x.id; });
  var NIVELES = [
    { t: T('1. Mayor o menor', '1. Major or minor'), d: T('la mayor natural y la menor natural', 'the major and natural minor scales'), tipos: ['mayor', 'natural'] },
    { t: T('2. Las tres menores', '2. The three minor scales'), d: T('natural, armónica y melódica', 'natural, harmonic and melodic'), tipos: ['natural', 'armonica', 'melodica'] },
    { t: T('3. Las tres mayores', '3. The three major scales'), d: T('natural, mixta principal y mixta secundaria', 'major, harmonic major and melodic major'), tipos: ['mayor', 'mixta-principal', 'mixta-secundaria'] },
    { t: T('4. Mayores y menores', '4. Major and minor types'), d: T('las tres mayores, las tres menores, la mixolidia y la dórica', 'three major, three minor, Mixolydian and Dorian'), tipos: TIPOS.slice(0, 8) },
    { t: T('5. Modos griegos', '5. The seven modes'), d: T('los siete, del jónico al locrio', 'from Ionian to Locrian'), tipos: ['mayor', 'natural', 'mixolidia', 'dorica', 'frigio', 'lidio', 'locrio'] },
    { t: T('6. Otras escalas', '6. Other scales'), d: T('pentatónicas, blues, tonos enteros y cromática', 'pentatonic, blues, whole-tone and chromatic'), tipos: ['pentatonica-mayor', 'pentatonica-menor', 'blues', 'tonos-enteros', 'cromatica'] }
  ];
  var GRUPOS = [
    { t: T('Mayores', 'Major'), l: ['mayor', 'mixta-principal', 'mixta-secundaria', 'mixolidia'] },
    { t: T('Menores', 'Minor'), l: ['natural', 'armonica', 'melodica', 'dorica'] },
    { t: T('Modos griegos', 'Modes'), l: ['mayor', 'dorica', 'frigio', 'lidio', 'mixolidia', 'natural', 'locrio'], g: 1 },
    { t: T('Otras', 'Others'), l: ['pentatonica-mayor', 'pentatonica-menor', 'blues', 'tonos-enteros', 'cromatica', 'hispano-arabe', 'oriental'] }
  ];
  var DIRS = [T('Subiendo y bajando', 'Up and down'), T('Solo subiendo', 'Up only'), T('Solo bajando', 'Down only')];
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
  function coste(ns) { return ns.reduce(function (s, y) { return s + Math.abs(y.a) + (Math.abs(y.a) > 1 ? 50 : 0) + ((y.a === 1 && (y.l === 2 || y.l === 6)) || (y.a === -1 && (y.l === 0 || y.l === 3)) ? 2 : 0); }, 0); }
  function costeTE(ns) { return coste(ns) + (ns[0].a < 0 ? 0 : 2 * ns.filter(function (y) { return y.a < 0; }).length); }   // con sostenidos, salvo desde un bemol
  /* Las notas de la escala de grave a aguda, con la tónica de arriba. bajando: la forma de la bajada (melódica natural, cromática con bemoles). */
  function notas(id, ton, bajando) {
    var E = POR_ID[id], st = (bajando && E.baja) || E.st, oct = mover(ton, 7, 12), ns, k;
    if (id === 'cromatica') {
      ns = st.map(function (s) {
        if (!s) return ton;
        for (var a = 0; ; a = bajando ? -1 : 1) for (var l = 0; l < 14; l++) { var y = { l: l % 7, o: ton.o + Math.floor(l / 7), a: a }; if (midi(y) === midi(ton) + s && !(a && (bajando ? l % 7 === 0 || l % 7 === 3 : l % 7 === 2 || l % 7 === 6))) return y; }
      });
    } else if (id === 'tonos-enteros') {   // seis notas y siete letras: se salta la que deja la escritura más sencilla
      for (k = 1; k < 7; k++) { var c = st.map(function (s, i) { return mover(ton, i < k ? i : i + 1, s); }); if (!ns || costeTE(c) < costeTE(ns)) ns = c; }
    } else ns = st.map(function (s, i) { return mover(ton, E.pasos ? E.pasos[i] : i, s); });
    return ns.concat([oct]);
  }
  /* Armadura con la que se escribe (quintas: + sostenidos, - bemoles): la de la mayor o la menor natural de esa tónica; la hispano-árabe, la de
     su frigio; tonos enteros y cromática, sin armadura. Lo que se aparta va junto a la nota. Igual que en escala-instrumentos.js. */
  function quintas(id, t) { var f = [0, 2, 4, -1, 1, 3, 5][t.l] + 7 * t.a, m = POR_ID[id].m; return id === 'tonos-enteros' || id === 'cromatica' ? 0 : id === 'hispano-arabe' ? f - 4 : m === 'm' || id === 'pentatonica-menor' || id === 'blues' || id === 'oriental' ? f - 3 : f; }
  function armadura(id, t) { return Math.max(-7, Math.min(7, quintas(id, t))); }
  function costeArm(id, t) {
    var f = Math.abs(quintas(id, t)), ns = notas(id, t);
    if (id === 'tonos-enteros' || id === 'cromatica') return coste(ns);
    return f + (f > 7 ? 30 : 0) + ns.reduce(function (c, y) { return c + (Math.abs(y.a) > 1 ? 1 : 0) + (y.a && NAT.indexOf(midi(y) % 12) > -1 ? 0.1 : 0); }, 0);
  }
  /* La tónica de ese MIDI que deja la escritura más sencilla, también para las otras con las que se compara. */
  function tonica(m, id, con) {
    var mejor = null, c0 = 1e9;
    for (var o = 2; o < 6; o++) for (var l = 0; l < 7; l++) for (var a = -1; a <= 1; a++) {
      var t = { l: l, a: a, o: o }; if (midi(t) !== m) continue;
      var c = costeArm(id, t) + coste([t]) / 100; (con || []).forEach(function (x) { c += costeArm(x, t); });
      if (c < c0) { c0 = c; mejor = t; }
    }
    return mejor;
  }
  var TON0 = 57, TON1 = 68;   // la tónica de abajo, de La3 a Sol♯4: las doce
  function siete(id) { return POR_ID[id].st.length === 7; }

  /* ---------- Sonido ---------- */
  /* Las muestras del piano no están grabadas al mismo volumen (hasta 12 dB); sin igualarlas, la 3.ª o la 5.ª pueden quedar tapadas.
     dB del primer segundo y medio, media de mono y estéreo; se llevan a -28. */
  var DB = { Fs2: -22.5, A2: -25, C3: -25.3, Ds3: -24.5, Fs3: -28, A3: -29.9, C4: -25.4, Ds4: -28, Fs4: -27.3, A4: -28.7, C5: -31.6, Ds5: -30.6, Fs5: -28.8, A5: -32.2, C6: -35.2 };
  function igualar(m) {
    var pc = m % 12, o = Math.floor(m / 12) - 1, k = pc === 11 ? 'C' + (o + 1) : ['C', 'C', 'Ds', 'Ds', 'Ds', 'Fs', 'Fs', 'Fs', 'A', 'A', 'A'][pc] + o;
    return k in DB ? Math.max(0.55, Math.min(1.6, Math.pow(10, (-28 - DB[k]) / 20))) : 1;
  }
  /* op: { dir, lento, bajo }. Da { ev, fin, marcas } y cada marca dice qué nota del dibujo suena: t segundo, h hoja, r pentagrama, i nota. */
  function dosFilas(ids, dir) { return dir === 0 && ids.some(function (x) { return x === 'melodica' || x === 'cromatica'; }); }
  function sonEscala(id, ton, op, t0, h, dos, tramo) {
    var up = notas(id, ton), dn = notas(id, ton, true).reverse(), n = up.length, seq = [], paso = (op.lento ? 0.68 : 0.44) * (id === 'cromatica' ? 0.7 : 1), ev = [], marcas = [], t = t0, i;
    if (tramo) for (i = tramo[0]; i <= tramo[1]; i++) seq.push(tramo[2] ? { x: dn[n - 1 - i], r: dos ? 1 : 0, i: dos || op.dir === 2 ? n - 1 - i : i } : { x: up[i], r: 0, i: i });
    else {
      if (op.dir !== 2) up.forEach(function (x, j) { seq.push({ x: x, r: 0, i: j }); });
      if (op.dir !== 1) dn.forEach(function (x, j) { if (j || op.dir === 2) seq.push({ x: x, r: dos ? 1 : 0, i: dos || op.dir === 2 ? j : n - 1 - j }); });
    }
    if (tramo && tramo[2]) seq.reverse();
    seq.forEach(function (s, j) {
      var fin = j === seq.length - 1, d = fin ? 1.3 : paso;
      ev.push({ midi: midi(s.x), when: t, dur: fin ? d : d + 0.05, vel: 0.72 * igualar(midi(s.x)) }); marcas.push({ t: t, h: h, r: s.r, i: s.i }); t += d;
    });
    if (op.bajo || tramo) {   // la tónica, una octava por debajo: al empezar y, si la escala va y vuelve, otra vez arriba
      var b = midi(ton) - 12, c = !tramo && op.dir === 0 ? t0 + (n - 1) * paso : 0;
      ev.push({ midi: b, when: t0, dur: (c || t) - t0, vel: 0.42 * igualar(b) }); if (c) ev.push({ midi: b, when: c, dur: t - c, vel: 0.42 * igualar(b) });
    }
    return { ev: ev, fin: t + 0.2, marcas: marcas };
  }
  function seguidas(a, b) { return { ev: a.ev.concat(b.ev), fin: b.fin, marcas: a.marcas.concat(b.marcas) }; }
  /* El trozo en el que se diferencian dos escalas de siete notas: [desde, hasta, bajando], con una nota a cada lado; null si es casi toda. */
  function tramoDe(a, b, dir) {
    if (!siete(a) || !siete(b)) return null;
    for (var baj = dir === 2 ? 1 : 0; baj < (dir === 1 ? 1 : 2); baj++) {
      var A = (baj && POR_ID[a].baja) || POR_ID[a].st, B = (baj && POR_ID[b].baja) || POR_ID[b].st, d = A.map(function (x, i) { return i; }).filter(function (i) { return A[i] !== B[i]; });
      if (d.length) { var r = [d[0] - 1, d[d.length - 1] + 1, !!baj]; return r[1] - r[0] < 6 ? r : null; }
    }
    return null;
  }
  /* rep: lo que suena o está en pausa { id del botón, ev, fin, des (segundo por el que va), run, marcas: [{ t, sel }] }. */
  var rep = null, gen = 0, reloj = [], alPintar = [], pendiente = null;
  function callar() { gen++; reloj.forEach(clearTimeout); reloj = []; if (window.tmPiano) window.tmPiano.stopAll(); }
  function luego(fn, s) { reloj.push(setTimeout(fn, s * 1000)); }
  function marcar(m) {
    document.querySelectorAll('.tm-esc .on').forEach(function (h) { h.classList.remove('on'); });
    var h = m && document.querySelector(m.h); if (!h) return;
    h.classList.add('on'); var pt = h.querySelectorAll('.pt')[m.r], n = pt && pt.querySelectorAll('g.note')[m.i]; if (n) n.classList.add('on');
  }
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
        if (m.t >= des) luego(function () { marcar(m); }, m.t - des + 0.06);
        else if (!l[i + 1] || l[i + 1].t > des) marcar(m);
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
    document.querySelectorAll('.tm-esc [data-son]').forEach(function (b) { if (b.dataset.son !== 'oir') rotulo(b, estadoDe(b.dataset.son), b.dataset.base); });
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
  function lista(ns) { return ns.map(nombre).join(T(' ', ' ')); }
  function min(t) { return EN ? t : t.charAt(0).toLowerCase() + t.slice(1); }
  function una(t) { return EN ? (/^[aeiou]/i.test(t) ? 'an ' : 'a ') + t : (t.indexOf('modo') === 0 ? 'el ' : 'una ') + t; }
  /* Tonos y semitonos entre notas seguidas. */
  function formula(ns) {
    return ns.slice(1).map(function (y, i) {
      var x = ns[i], d = Math.abs(midi(y) - midi(x)), g = Math.abs(y.o * 7 + y.l - x.o * 7 - x.l);
      return d === 1 ? T('St', 'H') : d === 2 ? T('T', 'W') : g === 1 ? T('2.ªA', 'A2') : T('3.ªm', 'm3');
    }).join(' · ');
  }
  var ORD = ['', T('2.ª', '2nd'), T('3.ª', '3rd'), T('4.ª', '4th'), T('5.ª', '5th'), T('6.ª', '6th'), T('7.ª', '7th')];
  function clase(i, s) { var d = s - NAT[i]; return i === 3 || i === 4 ? (d ? d > 0 ? T('aumentada', 'augmented') : T('disminuida', 'diminished') : T('justa', 'perfect')) : d ? T('menor', 'minor') : T('mayor', 'major'); }
  function enumera(l) { return l.join('; ').replace(/; ([^;]*)$/, T(', y ', '; and ') + '$1'); }
  function may(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  /* Lo que cambia entre dos formas de siete notas, medido desde la tónica. */
  function difs(A, B, ton) {
    var d = [2, 4, 1, 3, 5, 6].filter(function (i) { return A[i] !== B[i]; }), mas = d.length > 3; if (mas) d = d.slice(0, 2); d.sort();
    return enumera(d.map(function (i) { return EN ? 'the ' + ORD[i] + ' is ' + clase(i, A[i]) + ' (' + nombre(ton) + '–' + nombre(mover(ton, i, A[i])) + '), not ' + clase(i, B[i]) : 'la ' + ORD[i] + ' es ' + clase(i, A[i]) + ' (' + nombre(ton) + '-' + nombre(mover(ton, i, A[i])) + '), no ' + clase(i, B[i]); })) + (mas ? T(', entre otras diferencias', ', among other differences') : '');
  }
  var RASGO = {
    'pentatonica-mayor': T('tiene cinco notas, sin semitonos, y la 3.ª es mayor', 'has five notes, no half steps, and a major 3rd'),
    'pentatonica-menor': T('tiene cinco notas, sin semitonos, y la 3.ª es menor', 'has five notes, no half steps, and a minor 3rd'),
    blues: T('tiene seis notas y dos semitonos seguidos en el centro', 'has six notes, with two half steps in a row in the middle'),
    'tonos-enteros': T('tiene seis notas, todas a distancia de tono', 'has six notes, all a whole step apart'),
    cromatica: T('tiene doce notas, todas a distancia de semitono', 'has twelve notes, all a half step apart')
  };
  function rasgo(id) { return RASGO[id] || T('tiene siete notas, una por grado', 'has seven notes, one for each scale degree'); }
  /* Por qué era `a` y no `b`, desde la misma tónica. */
  function porque(a, b, ton, dir) {
    var A = POR_ID[a], B = POR_ID[b];
    if (!siete(a) || !siete(b)) return may(T('la que sonaba ', 'the scale you heard ')) + rasgo(a) + '. ' + T('La que has dicho ', 'The scale you answered ') + rasgo(b) + '.';
    var sube = A.st.join() !== B.st.join() ? difs(A.st, B.st, ton) : '', a2 = A.baja || A.st, b2 = B.baja || B.st, baja = a2.join() !== b2.join() ? difs(a2, b2, ton) : '';
    if (dir === 2) return may(T('desde la tónica, ', 'from the tonic, ')) + baja + '.';
    if (dir === 1 || sube === baja) return may(T('desde la tónica, ', 'from the tonic, ')) + sube + '.';
    return T('Subiendo, desde la tónica, ', 'Going up, from the tonic, ') + sube + '. ' + T('Bajando, ', 'Going down, ') + (baja || T('las dos son iguales', 'they are the same')) + '.';
  }
  /* Qué notas van en rojo (índices de grave a aguda): las que no están en la otra, si son pocas. */
  function rojas(a, b, ton, baj) {
    var ajenas = function (u, v) {
      var y = notas(v, ton, baj).map(function (n) { return midi(n) % 12; }), r = [];
      notas(u, ton, baj).forEach(function (n, i) { if (y.indexOf(midi(n) % 12) < 0) r.push(i); }); return r;
    }, r = ajenas(a, b);
    return (siete(a) && siete(b)) || Math.max(r.length, ajenas(b, a).length) <= 2 ? r : [];
  }

  var CSS = [
    '.tm-esc,.tm-esc *{box-sizing:border-box}.tm-esc{margin-bottom:1.5rem;scroll-margin-top:105px}',
    '.tm-esc .tm-card{background:#fff;border:1px solid #d8d0b8;border-top:4px solid #8b6914;border-radius:12px;padding:22px;box-shadow:0 10px 30px rgba(0,0,0,.05)}',
    '.tm-esc fieldset{border:0;padding:0;margin:0 0 18px;min-width:0}.tm-esc legend{font-weight:700;color:#1a1a2e;margin-bottom:8px;padding:0}',
    '.tm-esc button{font:inherit;cursor:pointer}.tm-esc button:focus-visible{outline:3px solid #1a5fb4;outline-offset:2px}',
    '.tm-esc .niv{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px}',
    '.tm-esc .niv button{padding:10px 12px;text-align:left;border:2px solid #d8d0b8;border-radius:10px;background:#faf8f3;color:#1a1a2e;font-weight:700;line-height:1.25}',
    '.tm-esc small{display:block;font-weight:400;color:#555;font-size:.82rem;margin-top:2px}',
    '.tm-esc details{margin:0 0 18px;border:1px solid #e8e0cc;border-radius:10px;background:#fdfcf9;padding:0 14px}.tm-esc summary{cursor:pointer;font-weight:700;color:#1a1a2e;padding:12px 0;min-height:44px}.tm-esc details p{margin:0 0 8px;font-size:.92rem;color:#555}',
    '.tm-esc .chips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:14px}.tm-esc .chips.est{grid-template-columns:repeat(4,minmax(0,1fr))}',
    '.tm-esc .chips button{min-height:44px;padding:6px 4px;border:2px solid #d8d0b8;border-radius:10px;background:#fff;color:#555;font-weight:600;font-size:.92rem;line-height:1.2}',
    '.tm-esc [aria-pressed=true]{border-color:#8b6914!important;background:#fdf3d9!important;color:#1a1a2e!important}',
    '.tm-esc .fila{display:flex;gap:10px;flex-wrap:wrap;align-items:center}',
    '.tm-esc .pri{padding:14px 28px;border:0;border-radius:999px;background:#8b6914;color:#fff;font-weight:800;min-height:50px}',
    '.tm-esc .sec{padding:11px 16px;border:1px solid #cbbf9c;border-radius:999px;background:#f8f4e8;color:#1a1a2e;font-weight:700;min-height:44px}',
    '.tm-esc button[disabled],.tm-esc button[aria-disabled=true]{cursor:default;opacity:.55}',
    '.tm-esc .aviso{color:#b71c1c;font-weight:600;min-height:1.5em;margin:0 0 8px;font-size:.92rem}',
    '.tm-esc .cab{display:flex;align-items:center;gap:12px;font-size:.9rem;color:#555;margin-bottom:14px}.tm-esc .cab i{flex:1;height:6px;border-radius:3px;background:#e4e9f2;overflow:hidden}.tm-esc .cab i b{display:block;height:100%;width:0;background:#8b6914;transition:width .3s}',
    '.tm-esc .cab .lnk{margin:-10px -6px -10px 0;padding:10px 6px;min-height:44px;border:0;background:none;color:#6b5010;text-decoration:underline;font-size:.9rem}.tm-esc .rep{margin:0 0 8px;font-weight:700;color:#1a1a2e}',
    '.tm-esc .oir{text-align:center;margin-bottom:14px}.tm-esc .oir p{margin:8px 0 0;color:#555;font-size:.92rem;min-height:1.5em}',
    '.tm-esc .ops{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:10px}.tm-esc .ops.dos{grid-template-columns:repeat(2,minmax(0,1fr))}.tm-esc .ops.cuatro{grid-template-columns:repeat(4,minmax(0,1fr))}',
    '.tm-esc .ops button{min-height:54px;padding:8px 4px;border:2px solid #d8d0b8;border-radius:10px;background:#faf8f3;color:#1a1a2e;font-weight:700;line-height:1.2}',
    '.tm-esc .ops button.ok{background:#2e7d32!important;border-color:#2e7d32!important;color:#fff!important;opacity:1}.tm-esc .ops button.ko{background:#c62828!important;border-color:#c62828!important;color:#fff!important;opacity:1}.tm-esc .ops .ok small,.tm-esc .ops .ko small{color:#fff}',
    '.tm-esc .rot{margin:0 0 6px;font-weight:700;color:#1a1a2e;font-size:.95rem}.tm-esc .corr{text-align:center;margin-top:4px}',
    '.tm-esc .fb{margin-top:14px;padding:12px 14px;border-radius:8px;line-height:1.5}.tm-esc .fb.ok{background:#e8f5e9;color:#1b5e20}.tm-esc .fb.ko{background:#ffebee;color:#8e1616}',
    '.tm-esc .duo{display:grid;grid-template-columns:1fr;gap:10px;margin-top:12px}.tm-esc .duo.dos{grid-template-columns:repeat(2,minmax(0,1fr))}',
    '.tm-esc .hoja{border:2px solid #e8e0cc;border-radius:10px;background:#fdfcf9;padding:10px;text-align:center;min-width:0;display:flex;flex-direction:column;align-items:center}.tm-esc .hoja.on{border-color:#8b6914;background:#fdf3d9}',
    '.tm-esc .hoja strong{display:block;line-height:1.3}.tm-esc .hoja span{font-size:.88rem;color:#555}.tm-esc .hoja .sec{margin-top:auto}.tm-esc .hoja span:last-of-type{margin-bottom:8px}',
    '.tm-esc .pt{min-height:112px;width:100%;display:flex;align-items:center;justify-content:center}.tm-esc svg{display:block;max-width:100%;height:auto;margin:0 auto}',
    '.tm-esc .pie{display:flex;justify-content:flex-end;margin-top:12px;scroll-margin:90px}.tm-esc .cmp{justify-content:center;margin-top:12px}',
    '.tm-esc .nota{text-align:center;font-size:1.15rem;margin:0 0 16px}.tm-esc .nota b{display:block;font-size:2.6rem;line-height:1.1;color:#8b6914}',
    '.tm-esc ul.res{list-style:none;padding:0;margin:0 0 16px;display:grid;gap:6px}.tm-esc ul.res li{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:0;padding:8px 12px;border-radius:8px;background:#faf8f3}',
    '.tm-esc .fin{justify-content:center;margin-bottom:18px}.tm-esc .conf{margin:0 0 8px}.tm-esc .cred{font-size:.8rem;color:#686868;margin:14px 0 0}',
    '.tm-esc.guia{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.tm-esc.guia .hoja p{margin:0 0 10px;font-size:.92rem;line-height:1.45;text-align:left}',
    '@media(max-width:700px){.tm-esc .ops.hecho button:not(.ok):not(.ko){display:none}.tm-esc .ops.hecho{grid-template-columns:repeat(2,minmax(0,1fr))}.tm-esc .chips.est,.tm-esc .ops.cuatro,.tm-esc .ops.tip{grid-template-columns:repeat(2,minmax(0,1fr))}}',
    '@media(max-width:480px){.tm-esc .tm-card{padding:16px 12px}.tm-esc .niv{grid-template-columns:1fr}.tm-esc .oir .pri,.tm-esc .pie .pri,.tm-esc .corr .pri{width:100%}.tm-esc .hoja{padding:8px 4px}.tm-esc.guia .hoja{padding:12px}.tm-esc.guia{grid-template-columns:1fr}.tm-esc .chips button,.tm-esc .ops button{font-size:.88rem}}',
    '@media(max-width:419px){.tm-esc .ops.tres:not(.hecho){grid-template-columns:repeat(2,minmax(0,1fr))}.tm-esc .ops.tres:not(.hecho) button:first-child{grid-column:1/-1}.tm-esc .chips{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:359px){.tm-esc .duo .sec{padding:8px;font-size:.86rem}}',
    '.tm-esc .duo{gap:12px}.tm-esc .hoja .tit span{margin-right:8px}.tm-esc .hoja .tit strong{display:inline}.tm-esc .hoja .ns{color:#1a1a2e;font-size:.95rem}.tm-esc .hoja .ns b{color:#c62828}.tm-esc .hoja .dr{font-weight:700;color:#6b5010;margin:4px 0 0}',
    '.tm-esc .hoja .pt{min-height:96px}.tm-esc g.note.on,.tm-esc g.note.on *{fill:#1565c0;color:#1565c0}.tm-esc .hoja .sec{margin-top:8px}.tm-esc .cmp{gap:8px}',
    '.tm-esc .aviso.bien{color:#1b5e20}.tm-esc .aviso input{width:100%;margin-top:6px;padding:10px;border:1px solid #cbbf9c;border-radius:8px;font:inherit;font-size:1rem}',
    '.tm-esc .chips.dos{grid-template-columns:repeat(2,minmax(0,1fr))}.tm-esc .rs{font-weight:400;color:#555}.tm-esc .chips.cua{grid-template-columns:repeat(4,minmax(0,1fr))}',
    '.tm-esc .ops.n2,.tm-esc .ops.n4,.tm-esc .ops.n8{grid-template-columns:repeat(2,minmax(0,1fr))}',
    '.tm-esc.guia{display:block}.tm-esc.guia .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}.tm-esc.guia .hoja p{margin:4px 0 6px;text-align:center}.tm-esc.guia .hoja small{display:inline}.tm-esc.guia .hoja .sec{margin-top:auto}.tm-esc.guia .hoja span:last-of-type{margin-bottom:10px}',
    '@media(max-width:520px){.tm-esc .ops:not(.hecho){grid-template-columns:repeat(2,minmax(0,1fr))}.tm-esc .ops.n3:not(.hecho){grid-template-columns:1fr}.tm-esc .ops:not(.hecho) button:last-child:nth-child(odd):not(:only-child){grid-column:1/-1}.tm-esc .chips.tres{grid-template-columns:1fr}.tm-esc .chips.cua{grid-template-columns:repeat(2,minmax(0,1fr))}.tm-esc.guia .gr{grid-template-columns:1fr}.tm-esc .fila .pri[data-go],.tm-esc .fila .sec[data-enl]{width:100%}.tm-esc .cmp .sec{flex:1 1 130px;padding:10px 8px;font-size:.92rem}}'
  ].join('\n');
  function css() { if (!document.getElementById('tm-esc-css')) { var s = document.createElement('style'); s.id = 'tm-esc-css'; s.textContent = CSS; document.head.appendChild(s); } }

  var nDib = 0;
  function dibujar(el, ns, rojo, alt, arm) {
    var fila = { clave: 'sol', armadura: arm, compases: [ns.map(function (x, i) { return { key: key(x), d: 'w', color: rojo.indexOf(i) > -1 ? ROJO : undefined }; })] };
    window.tmNotacion.listo().then(function () {
      window.tmNotacion.trasPintar(function () {
        if (el.isConnected) window.tmNotacion.dibujarAAncho(el, fila, Math.max(200, Math.min(el.clientWidth, 620)), { escala: 0.95, id: 'esc' + (++nDib), alt: alt });
      });
    }).catch(function () { el.textContent = T('No se ha podido dibujar el pentagrama.', 'The staff could not be drawn.'); });
  }
  /* Los pentagramas de una escala: uno, o dos si la bajada se escribe distinta. `otra`: con la que se compara. */
  function filas(id, ton, dir, dos, otra) {
    return (dos ? [0, 1] : [dir === 2 ? 1 : 0]).map(function (baj) {
      var ns = notas(id, ton, !!baj), r = otra ? rojas(id, otra, ton, !!baj) : [], n = ns.length;
      if (baj) { ns = ns.slice().reverse(); r = r.map(function (i) { return n - 1 - i; }); }
      return { ns: ns, rojo: r, arm: armadura(id, ton), rot: dos ? (baj ? T('Bajando', 'Going down') : T('Subiendo', 'Going up')) : '' };
    });
  }
  function htmlFilas(fs) {
    return fs.map(function (f) { return (f.rot ? '<span class="dr">' + f.rot + '</span>' : '') + '<div class="pt"></div><span class="ns">' + f.ns.map(function (x, i) { return f.rojo.indexOf(i) > -1 ? '<b>' + nombre(x) + '</b>' : nombre(x); }).join(' ') + '</span><span>' + formula(f.ns) + '</span>'; }).join('');
  }
  function pintaFilas(caja, fs) { caja.querySelectorAll('.pt').forEach(function (el, i) { dibujar(el, fs[i].ns, fs[i].rojo, lista(fs[i].ns) + T(' en el pentagrama', ' on the staff'), fs[i].arm); }); }
  var FALLO = T('No se ha podido reproducir el sonido. Comprueba la conexión y vuelve a pulsar.', 'The sound could not be played. Check your connection and press again.');

  /* ---------- Ejercicio ---------- */
  function motor(contId) {
    var wrap = document.getElementById(contId); if (!wrap) return;
    css(); wrap.className = 'tm-esc';
    var mem = leer(), cfg = { tipos: ['mayor', 'natural'], dir: 0, lento: false, bajo: false }, conf = {};   // conf: 'era>dijo': veces
    function valida(l) { return TIPOS.filter(function (x) { return l.indexOf(x) > -1; }); }
    function toma(c) { var x = { tipos: valida(c.tipos), dir: [0, 1, 2].indexOf(+c.dir) > -1 ? +c.dir : 0, lento: !!c.lento, bajo: !!c.bajo }; if (!falta(x)) cfg = x; }
    if (mem.cfg && Array.isArray(mem.cfg.tipos)) toma(mem.cfg);
    var url = new URLSearchParams(location.search), deUrl = false;
    var pide = NIVELES[url.get('nivel') - 1] ? NIVELES[url.get('nivel') - 1].tipos : url.get('e') ? url.get('e').split(',') : null;
    if (pide) { deUrl = true; toma({ tipos: pide, dir: url.get('d') === '2' && pide.indexOf('melodica') > -1 ? 0 : url.get('d') || 0, lento: url.get('v') === '1', bajo: url.get('b') === '1' }); }
    if (mem.conf && typeof mem.conf === 'object') Object.keys(mem.conf).forEach(function (k) { if (typeof mem.conf[k] === 'number' && k.split('>').every(function (x) { return POR_ID[x]; })) conf[k] = mem.conf[k]; });
    var J = null, p = null, usadas = {};   // usadas: lo ya preguntado, también entre un test y el siguiente
    var q = function (s) { return wrap.querySelector(s); };
    function salvar() { guardar({ cfg: cfg, conf: conf }); }
    function aLaVista() { if (wrap.getBoundingClientRect().top < 85) wrap.scrollIntoView({ block: 'start', behavior: 'instant' }); }
    alPintar.push(pintarOir);

    function falta(c) {
      if (c.tipos.length < 2) return T('Elige al menos dos escalas.', 'Choose at least two scales.');
      return c.dir === 2 && c.tipos.indexOf('melodica') > -1 ? T('Bajando, la menor melódica es igual que la natural y no se puede reconocer: elige otra dirección o quita la melódica.', 'Going down, the melodic minor is the same as the natural minor, so it cannot be recognized: choose another direction or remove the melodic minor.') : '';
    }
    function esNivel(n) { return n.tipos.slice().sort().join() === cfg.tipos.slice().sort().join(); }
    /* Con los modos griegos se usan sus nombres: el jónico es la escala mayor y el eólico, la menor natural. */
    function modal(l) { return l.every(function (x) { return POR_ID[x].g; }) && l.some(function (x) { return x === 'frigio' || x === 'lidio' || x === 'locrio'; }); }
    function nom(id) { return J && J.modal ? POR_ID[id].g : POR_ID[id].t; }
    function largo(id) { return J && J.modal ? T('modo ' + min(POR_ID[id].g), POR_ID[id].g + ' mode') : POR_ID[id].de; }
    function radios(a, l) { return l.map(function (x, i) { return '<button type="button" data-' + a + '="' + i + '">' + x + '</button>'; }).join(''); }
    function inicio(foco) {
      parar(); J = p = null;
      wrap.innerHTML = '<div class="tm-card"><fieldset><legend>' + T('Elige un nivel', 'Choose a level') + '</legend><div class="niv">' +
        NIVELES.map(function (n, i) { return '<button type="button" data-niv="' + i + '">' + n.t + '<small>' + n.d + '</small></button>'; }).join('') + '</div></fieldset>' +
        '<details class="el"' + (NIVELES.some(esNivel) ? '' : ' open') + '><summary>' + T('O elige tú las escalas', 'Or choose the scales yourself') + '</summary>' +
        GRUPOS.map(function (g) { var t = g.g ? T('Otros modos griegos', 'Other modes') : g.t, l = g.g ? ['frigio', 'lidio', 'locrio'] : g.l; return '<p class="rot">' + t + '</p><div class="chips tip" role="group" aria-label="' + t + '">' + l.map(function (id) { var x = POR_ID[id], s = x.sub || (x.g && x.g !== x.t ? min(x.g) : ''); return '<button type="button" data-tip="' + x.id + '">' + x.t + (s ? '<small>' + s + '</small>' : '') + '</button>'; }).join('') + '</div>'; }).join('') + '</details>' +
        '<details class="op"><summary>' + T('Cómo suena', 'How it plays') + ': <span class="rs"></span></summary>' +
        '<p class="rot">' + T('Dirección', 'Direction') + '</p><div class="chips tres" role="group" aria-label="' + T('Dirección', 'Direction') + '">' + radios('dir', DIRS) + '</div>' +
        '<p class="rot">' + T('Velocidad', 'Speed') + '</p><div class="chips dos" role="group" aria-label="' + T('Velocidad', 'Speed') + '">' + radios('vel', [T('Normal', 'Normal'), T('Despacio', 'Slow')]) + '</div>' +
        '<p class="rot">' + T('Tónica en el bajo', 'Tonic in the bass') + '</p><div class="chips dos" role="group" aria-label="' + T('Tónica en el bajo', 'Tonic in the bass') + '">' + radios('baj', [T('No', 'No'), T('Sí', 'Yes')]) + '</div><p>' + T('Con la tónica en el bajo se oye mejor la distancia de cada nota a ella. Ayuda mucho en los modos.', 'With the tonic in the bass it is easier to hear how far each note is from it. It helps a lot with the modes.') + '</p></details>' +
        '<p class="aviso" role="status"></p><div class="fila"><button type="button" class="pri" data-go>' + T('Empezar', 'Start') + '</button><button type="button" class="sec" data-enl>' + T('Copiar enlace para la clase', 'Copy link for your class') + '</button></div></div>';
      pintarCfg();
      if (foco) { q('[data-go]').focus({ preventScroll: true }); aLaVista(); }
    }
    function pintarCfg() {
      var pr = function (a, f) { wrap.querySelectorAll('[data-' + a + ']').forEach(function (b) { b.setAttribute('aria-pressed', f(b.dataset[a])); }); };
      pr('tip', function (x) { return cfg.tipos.indexOf(x) > -1; }); pr('niv', function (x) { return esNivel(NIVELES[x]); });
      pr('dir', function (x) { return +x === cfg.dir; }); pr('vel', function (x) { return !!+x === cfg.lento; }); pr('baj', function (x) { return !!+x === cfg.bajo; });
      q('.rs').textContent = min(DIRS[cfg.dir]) + (cfg.lento ? T(', despacio', ', slow') : '') + (cfg.bajo ? T(', con la tónica en el bajo', ', with the tonic in the bass') : '');
      var f = falta(cfg); q('.aviso').className = 'aviso'; q('.aviso').textContent = f; q('[data-go]').disabled = q('[data-enl]').disabled = !!f;
      if (!f) salvar();
    }
    function enlace() {
      var n = NIVELES.findIndex(esNivel), u = location.origin + location.pathname + '?' + (n > -1 ? 'nivel=' + (n + 1) : 'e=' + cfg.tipos.join(',')) + (cfg.dir ? '&d=' + cfg.dir : '') + (cfg.lento ? '&v=1' : '') + (cfg.bajo ? '&b=1' : ''), a = q('.aviso');
      a.className = 'aviso bien';
      var mano = function () { a.innerHTML = T('Copia este enlace:', 'Copy this link:') + ' <input readonly aria-label="' + T('Enlace', 'Link') + '">'; var i = a.querySelector('input'); i.value = u; i.focus({ preventScroll: true }); i.select(); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(u).then(function () { a.textContent = T('Enlace copiado. Abre el ejercicio con estas mismas opciones.', 'Link copied. It opens the exercise with these same settings.'); }, mano); else mano();
    }

    function empezar(its, repaso) {
      if (window.tmNotacion) window.tmNotacion.listo().catch(function () {});   // Verovio se va cargando mientras se escucha
      var orden = repartir(its);
      // lo que más confundió en días anteriores entra seguro
      var par = Object.keys(conf).filter(function (k) { var x = k.split('>'); return conf[k] >= 1 && its.indexOf(x[0]) > -1 && its.indexOf(x[1]) > -1; }).sort(function (a, b) { return conf[b] - conf[a]; })[0];
      if (par && its.length > 2) par.split('>').forEach(function (x) { if (orden.indexOf(x) < 0) orden[2 + rnd(6)] = x; });
      var ms = its.map(function (x) { return POR_ID[x].m; });
      J = { its: its, modal: modal(cfg.tipos), mixto: ms.indexOf('M') > -1 && ms.indexOf('m') > -1 && ms.indexOf(undefined) < 0 && its.length > 2, orden: orden, n: 0, ok: 0, okM: 0, por: {}, fallos: {}, pares: {}, fijas: {}, repaso: !!repaso, menos: its.length < cfg.tipos.length };
      wrap.innerHTML = '<div class="tm-card">' + (J.repaso ? '<p class="rep">' + T('Repaso de tus fallos', 'Reviewing your mistakes') + '</p>' : '') +
        '<div class="cab"><span class="cnt"></span><i><b></b></i><span class="pts"></span><button type="button" class="lnk" data-ini aria-label="' + T('Opciones: dejar el test y cambiarlas', 'Options: quit this test and change your settings') + '">' + T('Opciones', 'Options') + '</button></div>' +
        '<div class="oir"><button type="button" class="pri" data-son="oir"></button><p role="status"></p></div>' +
        '<div class="ops n' + its.length + '" role="group" aria-label="' + T('¿Qué escala es?', 'Which scale is it?') + '">' + its.map(function (id) { var x = POR_ID[id]; return '<button type="button" data-r="' + id + '">' + nom(id) + (x.sub ? '<small>' + x.sub + '</small>' : '') + '</button>'; }).join('') + '</div>' +
        '<div class="vivo" role="status"></div><div class="sol"></div><p class="cred">Piano: ' + T('muestras <em>Salamander Grand Piano</em>, de Alexander Holm', '<em>Salamander Grand Piano</em> samples by Alexander Holm') + ' (<a href="https://creativecommons.org/licenses/by/3.0/" rel="nofollow noopener">CC BY 3.0</a>).</p></div>';
      siguiente();
    }
    function siguiente() {
      parar();
      if (J.n >= TOTAL) return resultado();
      var it = J.orden[J.n++], libres = [], todas = [];
      for (var m = TON0; m <= TON1; m++) { if (p && midi(p.ton) === m) continue; todas.push(m); if (!usadas[it + m]) libres.push(m); }
      if (!libres.length) { for (var k = TON0; k <= TON1; k++) delete usadas[it + k]; libres = todas; }
      var s = libres[rnd(libres.length)]; usadas[it + s] = 1;
      p = { it: it, ton: tonica(s, it), esc: 0, resp: null };
      q('.cnt').textContent = (J.modal ? T('Modo ', 'Mode ') : T('Escala ', 'Scale ')) + J.n + T(' de ', ' of ') + TOTAL; q('.cab i b').style.width = (J.n - 1) / TOTAL * 100 + '%'; q('.pts').textContent = '✓ ' + J.ok;
      q('.vivo').innerHTML = q('.sol').innerHTML = '';
      q('.ops').classList.remove('hecho');
      wrap.querySelectorAll('[data-r]').forEach(function (x) { x.className = ''; x.disabled = false; });
      q('.oir').style.display = ''; q('.oir p').textContent = pregunta();
      boton('oir', escucha);
      q('[data-son=oir]').focus({ preventScroll: true }); aLaVista();
    }
    function escucha() {
      if (!p || p.resp || p.esc >= MAX_ESCUCHAS) return null;
      p.esc++;
      var suya = p, s = sonEscala(p.it, p.ton, cfg, 0, '#nada', false);
      q('.oir p').textContent = pregunta(); s.marcas = [];
      s.fallo = function (deCero) { if (suya !== p || p.resp) return; if (deCero) p.esc--; q('.oir p').textContent = FALLO; };
      return s;
    }
    function pregunta() { return J.modal ? T('Suena un modo ', 'A mode is playing ') + ['subiendo y bajando', 'subiendo', 'bajando'].map(function (x, i) { return T(x, ['up and down', 'upward', 'downward'][i]); })[cfg.dir] + T('. ¿Cuál es?', '. Which one is it?') : T('Suena una escala ', 'A scale is playing ') + [T('subiendo y bajando', 'up and down'), T('subiendo', 'upward'), T('bajando', 'downward')][cfg.dir] + T('. ¿Cuál es?', '. Which one is it?'); }
    function pintarOir() {
      var b = q('[data-son=oir]'); if (!b || !p) return;
      var quedan = MAX_ESCUCHAS - p.esc, R = estadoDe('oir');
      rotulo(b, R, p.esc === 0 ? T('▶ Escuchar', '▶ Listen') : quedan > 0 ? T('▶ Otra vez (' + (quedan === 1 ? 'queda 1' : 'quedan ' + quedan) + ')', '▶ Again (' + quedan + ' left)') : T('Sin más escuchas', 'No plays left'));
      b.setAttribute('aria-disabled', !R && quedan <= 0);   // no «disabled»: con teclado se perdería el foco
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
    function hoja(cl, rot, id, fs) {
      return '<div class="hoja ' + cl + '"><div class="tit">' + (rot ? '<span>' + rot + '</span>' : '') + '<strong>' + nombre(p.ton) + ' · ' + min(nom(id)) + '</strong></div>' + htmlFilas(fs) + '<button type="button" class="sec" data-son="' + cl + '" data-base="' + T('▶ Escuchar', '▶ Listen') + '" data-nom="' + nom(id) + '">' + T('▶ Escuchar', '▶ Listen') + '</button></div>';
    }
    function responder(it) {
      if (p.resp) return;
      parar(); p.resp = it;
      var ok = it === p.it, t = p.it, ton = p.ton = ok ? p.ton : tonica(midi(p.ton), t, [it]), r = J.por[t] = J.por[t] || [0, 0], H = '#' + contId + ' .hoja.', vuelven = [], txt, mismo = POR_ID[it].m === POR_ID[t].m;
      r[1]++; if (ok) { r[0]++; J.ok++; } if (mismo) J.okM++;
      q('.pts').textContent = '✓ ' + J.ok; q('.cab i b').style.width = J.n / TOTAL * 100 + '%'; q('.oir').style.display = 'none';
      wrap.querySelectorAll('[data-r]').forEach(function (b) { b.disabled = true; b.className = b.dataset.r === t ? 'ok' : b.dataset.r === it ? 'ko' : ''; });
      if (ok) {
        Object.keys(conf).forEach(function (k) { if (k.indexOf(it + '>') === 0) { conf[k] -= 0.5; if (conf[k] <= 0) delete conf[k]; } });
        txt = T('<strong>✓ ¡Correcto!</strong> Es ', '<strong>✓ Correct!</strong> It is ') + una(largo(it)) + '.';
      } else {
        var k = t + '>' + it; conf[k] = Math.min(6, (conf[k] || 0) + 1); J.pares[k] = (J.pares[k] || 0) + 1; J.fallos[k] = (J.fallos[k] || 0) + 1;
        // las dos que ha confundido vuelven a salir, desde otra nota (con solo dos escalas no hace falta: ya salen todo el rato)
        if (J.pares[k] === 1 && J.its.length > 2) [[J.n + 1, t], [J.n + 3, it]].forEach(function (x) {
          var h = x[0]; while (J.fijas[h]) h++;
          if (h < TOTAL) { J.orden[h] = x[1]; J.fijas[h] = 1; vuelven.push(x[1]); }
        });
        if (vuelven.length) reordenar();
        txt = T('<strong>✗ Era ', '<strong>✗ It was ') + una(largo(t)) + '.</strong> ' + (J.mixto && mismo ? (POR_ID[t].m === 'M' ? T('La 3.ª mayor sí la has oído bien. ', 'You did hear the major 3rd correctly. ') : T('La 3.ª menor sí la has oído bien. ', 'You did hear the minor 3rd correctly. ')) : '') + porque(t, it, ton, cfg.dir) + (vuelven.length > 1 ? T(' Volverán a salir las dos.', ' Both will come up again.') : '');
        if (J.modal) txt = txt.replace('salir las dos', 'salir los dos').replace('las dos son iguales', 'los dos son iguales');
      }
      salvar();
      var dos = dosFilas(ok ? [t] : [t, it], cfg.dir), fa = filas(t, ton, cfg.dir, dos, ok ? null : it), fb = ok ? null : filas(it, ton, cfg.dir, dos, t), tr = ok ? null : tramoDe(t, it, cfg.dir);
      var btn = function (id, tx) { return '<button type="button" class="sec" data-son="' + id + '" data-base="' + tx + '"></button>'; };
      q('.vivo').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'ko') + '">' + txt + '</div>';
      q('.sol').innerHTML = '<div class="pie"><button type="button" class="pri" data-sig>' + (J.n >= TOTAL ? T('Ver resultado →', 'See results →') : T('Siguiente →', 'Next →')) + '</button></div>' +
        (ok ? '' : '<div class="fila cmp">' + (tr ? btn('cambia', T('▶ Solo lo que cambia', '▶ Only what changes')) : '') + btn('comp', T('▶ Comparar enteras', '▶ Compare in full')) + '</div>') +
        '<div class="duo">' + hoja('era', ok ? '' : T('Sonaba', 'You heard'), t, fa) + (ok ? '' : hoja('dijo', T('Has dicho', 'You answered'), it, fb)) + '</div>';
      if (J.modal && q('[data-son=comp]')) q('[data-son=comp]').dataset.base = T('▶ Comparar enteros', '▶ Compare in full');
      p.son = {
        era: function () { return sonEscala(t, ton, cfg, 0, H + 'era', dos); }, dijo: function () { return sonEscala(it, ton, cfg, 0, H + 'dijo', dos); },
        comp: function () { var a = sonEscala(t, ton, cfg, 0, H + 'era', dos); return seguidas(a, sonEscala(it, ton, cfg, a.fin + 0.3, H + 'dijo', dos)); },
        cambia: function () { var a = sonEscala(t, ton, cfg, 0, H + 'era', dos, tr); return seguidas(a, sonEscala(it, ton, cfg, a.fin + 0.3, H + 'dijo', dos, tr)); }
      };
      q('.ops').classList.add('hecho');
      pintaFilas(q('.hoja.era'), fa); if (!ok) { pintaFilas(q('.hoja.dijo'), fb); boton(tr ? 'cambia' : 'comp', p.son[tr ? 'cambia' : 'comp']); } else pintar();
      q('[data-sig]').focus({ preventScroll: true }); q('.pie').scrollIntoView({ block: 'nearest' });
    }
    function resultado() {
      parar(); p = null;
      var fallos = Object.keys(J.fallos).sort(function (a, b) { return J.fallos[b] - J.fallos[a]; }), malos = {};
      fallos.forEach(function (k) { k.split('>').forEach(function (x) { malos[x] = 1; }); });
      J.malos = J.its.filter(function (x) { return malos[x]; }); if (J.malos.length < 2) J.malos = J.its;
      var niv = NIVELES.findIndex(esNivel), sig = !J.menos && niv > -1 && niv < NIVELES.length - 1 && J.ok >= 9 && !(cfg.dir === 2 && NIVELES[niv + 1].tipos.indexOf('melodica') > -1);
      wrap.innerHTML = '<div class="tm-card"><p class="nota" role="status"><b>' + J.ok + '/' + TOTAL + '</b>' + (sig ? T('Puedes pasar al nivel siguiente.', 'You can move on to the next level.') : fallos.length ? '' : T('¡Todas bien!', 'All correct!')) + '</p><div class="fila fin">' +
        (sig ? '<button type="button" class="pri" data-sube="' + (niv + 1) + '">' + T('Nivel ', 'Level ') + NIVELES[niv + 1].t + ' →</button>' : '') +
        (fallos.length && J.malos.length < J.its.length ? '<button type="button" class="' + (sig ? 'sec' : 'pri') + '" data-malos>' + T('Practicar solo mis fallos', 'Practice only my mistakes') + '</button>' : '') +
        (J.menos ? '<button type="button" class="sec" data-mis>' + T('Volver a todas las escalas', 'Back to all the scales') + '</button>' : '') +
        '<button type="button" class="sec" data-rep>' + T('Otras 10', 'Another 10') + '</button><button type="button" class="sec" data-ini>' + T('Cambiar de nivel', 'Change level') + '</button></div>' +
        (fallos.length ? '<p class="conf"><strong>' + T('Lo que has confundido', 'What you mixed up') + '.</strong> ' + T('Al comparar, suena primero la que era y después la que has dicho.', 'When you compare, the correct one plays first, then the one you answered.') + '</p><ul class="res">' + fallos.map(function (k) { var x = k.split('>'); return '<li><span>' + T('Era', 'Correct answer:') + ' <strong>' + min(nom(x[0])) + '</strong> ' + T('y has dicho', '· you answered:') + ' <strong>' + min(nom(x[1])) + '</strong>' + (J.fallos[k] > 1 ? ' (' + J.fallos[k] + T(' veces)', ' times)') : '') + '</span><button type="button" class="sec" data-son="par:' + k + '" data-base="' + T('▶ Comparar', '▶ Compare') + '" data-nom="' + nom(x[0]) + T(' y ', ' and ') + min(nom(x[1])) + '">' + T('▶ Comparar', '▶ Compare') + '</button></li>'; }).join('') + '</ul>' : '') +
        '<p><strong>' + T('Aciertos por escala:', 'Correct answers by scale:') + '</strong> ' + J.its.filter(function (id) { return J.por[id]; }).map(function (id) { return min(nom(id)) + ' ' + J.por[id][0] + '/' + J.por[id][1]; }).join(' · ') + '</p>' + (J.mixto && J.ok < TOTAL ? '<p><strong>' + T('3.ª mayor o menor bien oída:', 'Major or minor 3rd heard correctly:') + '</strong> ' + J.okM + '/' + TOTAL + '</p>' : '') + '</div>';
      (q('.fin .pri') || q('.fin button')).focus({ preventScroll: true }); aLaVista();
    }
    function sonParDe(k) {
      var x = k.split('>'), ton = tonica(TON0 + rnd(12), x[0], x), o = { dir: cfg.dir === 2 ? 2 : 1, lento: cfg.lento, bajo: cfg.bajo }, a = sonEscala(x[0], ton, o, 0, '#nada'), b = sonEscala(x[1], ton, o, a.fin + 0.3, '#nada'), s = seguidas(a, b);
      s.marcas = []; return s;
    }

    wrap.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
      var d = b.dataset;
      if (d.son) boton(d.son, d.son === 'oir' ? escucha : d.son.indexOf('par:') === 0 ? function () { return sonParDe(d.son.slice(4)); } : p.son[d.son]);
      else if (d.niv) { cfg.tipos = valida(NIVELES[d.niv].tipos); pintarCfg(); }
      else if (d.tip) { cfg.tipos = TIPOS.filter(function (y) { return (cfg.tipos.indexOf(y) > -1) !== (y === d.tip); }); pintarCfg(); }
      else if (d.dir) { cfg.dir = +d.dir; pintarCfg(); }
      else if (d.vel) { cfg.lento = d.vel === '1'; pintarCfg(); }
      else if (d.baj) { cfg.bajo = d.baj === '1'; pintarCfg(); }
      else if ('enl' in d) enlace();
      else if ('go' in d || 'mis' in d) empezar(orden(cfg.tipos));
      else if (d.r) responder(d.r);
      else if ('sig' in d) siguiente();
      else if ('malos' in d) empezar(J.malos, true);
      else if ('rep' in d) empezar(J.its, J.repaso);
      else if (d.sube) { cfg.tipos = valida(NIVELES[d.sube].tipos); salvar(); empezar(orden(cfg.tipos)); }
      else if ('ini' in d) inicio(true);
    });
    /* Los modos se enseñan en su orden: jónico, dórico, frigio… */
    function orden(l) { return modal(l) ? GRUPOS[2].l.filter(function (x) { return l.indexOf(x) > -1; }) : l; }
    inicio();
    if (deUrl) { var c = q('.niv [aria-pressed=true]') || q('details.el'); if (c && c.tagName === 'DETAILS') c.open = true; }
    return { estado: function () { return { J: J, p: p, rep: rep, cfg: cfg }; } };
  }

  /* ---------- Guía: todas las escalas desde Do, por grupos, con en qué fijarse ---------- */
  var PISTA = {
    mayor: T('La referencia: 3.ª, 6.ª y 7.ª mayores. La 7.ª empuja hacia la tónica.', 'The reference: major 3rd, 6th and 7th. The 7th pushes up to the tonic.'),
    'mixta-principal': T('Empieza como la mayor, pero con la 6.ª menor: entre la 6.ª y la 7.ª hay una 2.ª aumentada.', 'It starts like the major scale, but the 6th is minor: there is an augmented 2nd between the 6th and the 7th.'),
    'mixta-secundaria': T('Empieza como la mayor y termina como la menor natural.', 'It starts like the major scale and ends like the natural minor.'),
    mixolidia: T('La mayor con la 7.ª menor: no hay sensible y el final queda más suave.', 'The major scale with a minor 7th: there is no leading tone, so the ending is softer.'),
    natural: T('3.ª, 6.ª y 7.ª menores. Al final hay un tono, sin sensible.', 'Minor 3rd, 6th and 7th. It ends with a whole step: no leading tone.'),
    armonica: T('Lleva sensible y, justo antes, una 2.ª aumentada: es lo que más se oye.', 'It has a leading tone and, just before it, an augmented 2nd: that is what stands out most.'),
    melodica: T('Sube con la 3.ª menor y termina como la mayor; baja como la natural.', 'It goes up with a minor 3rd and ends like the major scale; it comes down like the natural minor.'),
    dorica: T('La menor natural con la 6.ª mayor: suena menor, pero menos oscura.', 'The natural minor with a major 6th: it sounds minor, but less dark.'),
    frigio: T('Empieza con un semitono: es menor con la 2.ª menor.', 'It starts with a half step: a minor mode with a minor 2nd.'),
    lidio: T('Tres tonos seguidos al empezar: es mayor con la 4.ª aumentada.', 'Three whole steps in a row at the start: a major mode with an augmented 4th.'),
    locrio: T('Empieza con un semitono, como el frigio, pero su 5.ª es disminuida y la tónica no llega a reposar.', 'It starts with a half step, like Phrygian, but its 5th is diminished and the tonic never quite settles.'),
    'pentatonica-mayor': T('Cinco notas, sin semitonos. Es la mayor sin la 4.ª ni la 7.ª.', 'Five notes, no half steps. It is the major scale without the 4th and 7th.'),
    'pentatonica-menor': T('Cinco notas, sin semitonos, y un salto de 3.ª menor al empezar.', 'Five notes, no half steps, with a leap of a minor 3rd at the start.'),
    blues: T('La pentatónica menor con una nota más, la blue note: dos semitonos seguidos en el centro.', 'The minor pentatonic with one extra note, the blue note: two half steps in a row in the middle.'),
    'tonos-enteros': T('Todo tonos: no hay semitonos ni una nota que suene a reposo.', 'All whole steps: there are no half steps and no note feels like home.'),
    cromatica: T('Todo semitonos: son las doce notas seguidas.', 'All half steps: the twelve notes in a row.'),
    'hispano-arabe': T('Empieza con un semitono y, después, una 2.ª aumentada: el color de la música andaluza.', 'It starts with a half step followed by an augmented 2nd: the color of Andalusian music.'),
    oriental: T('Menor con dos 2.ª aumentadas, una en cada mitad.', 'A minor scale with two augmented 2nds, one in each half.')
  };
  function guia(contId) {
    var w = document.getElementById(contId); if (!w) return;
    css(); w.className = 'tm-esc guia';
    var DO = { l: 0, a: 0, o: 4 }, base = T('▶ Escuchar', '▶ Listen'), op = { dir: 0 }, io = null;
    w.innerHTML = '<div class="chips cua" role="group" aria-label="' + T('Tipo de escala', 'Type of scale') + '">' + GRUPOS.map(function (g, i) { return '<button type="button" data-gr="' + i + '">' + g.t + '</button>'; }).join('') + '</div><div class="gr"></div>';
    function pon(i) {
      if (rep && rep.id.charAt(0) === ':') parar();
      var g = GRUPOS[i], caja = w.querySelector('.gr');
      w.querySelectorAll('[data-gr]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.gr === i); });
      caja.innerHTML = g.l.map(function (id) {
        var x = POR_ID[id], n = g.g ? x.g : x.t;
        return '<div class="hoja" id="esc-g-' + id + '"><strong>' + n + (g.g && x.g !== x.t ? ' <small>' + min(x.de) + '</small>' : '') + '</strong><p>' + PISTA[id] + '</p>' + htmlFilas(filas(id, DO, 0, dosFilas([id], 0))) + '<button type="button" class="sec" data-son=":' + id + '" data-base="' + base + '" data-nom="' + n + '">' + base + '</button></div>';
      }).join('');
      pintar();
      var pinta = function (h) { var id = h.id.slice(6); pintaFilas(h, filas(id, DO, 0, dosFilas([id], 0))); };
      if (io) io.disconnect();
      if (!('IntersectionObserver' in window)) { caja.querySelectorAll('.hoja').forEach(pinta); return; }
      io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); pinta(e.target); } }); }, { rootMargin: '200px' });
      caja.querySelectorAll('.hoja').forEach(function (h) { io.observe(h); });
    }
    w.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.gr) return pon(+b.dataset.gr);
      var id = b.dataset.son.slice(1); boton(b.dataset.son, function () { return sonEscala(id, DO, op, 0, '#esc-g-' + id, dosFilas([id], 0)); });
    });
    pon(0);
  }

  window.tmAudEscalasEngine = motor;
  window.tmAudEscalasGuia = guia;
  window.tmAudEscalas = { ESC: ESC, NIVELES: NIVELES, midi: midi, nombre: nombre, notas: notas, tonica: tonica, porque: porque, rojas: rojas, armadura: armadura, tramoDe: tramoDe, sonEscala: sonEscala, repartir: repartir, formula: formula, lista: lista };   // para las pruebas
})();
