/* Motor — «Dictado melódico»: solo la altura (notas iguales, sin compás ni figuras). El ritmicomelódico es otro ejercicio (Eduardo, 23-12-2026).
   Suena el La4 y después la serie; algunas notas ya están escritas y el alumno coloca las demás en el pentagrama (con lupa).
   - Antes de la serie suena solo el La, sin acorde de tónica (Eduardo, 23-12-2026). Hasta 3 escuchas del dictado (4 en los niveles 4 y 5); lo que uno ha escrito se puede oír siempre.
   - Al corregir: cada nota en verde o en rojo; debajo, lo correcto, con las falladas en dorado, y las dos versiones se oyen seguidas.
   - Se puede tocar de do6 a sol3, más registro del que sale: hay que poder equivocarse.
   Depende de tm-piano-audio.js y de tm-mei.js + tm-notacion.js. */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en', T = function (es, en) { return EN ? en : es; };
  var LA4 = 69, PAUSA = 1.9, PASO = 1.3, CLAVE_LS = 'tm_dictado_melodico_v1';
  var ROJO = '#c62828', VERDE = '#2e7d32', DORADO = '#8b6914', NADA = 'transparent';
  var LET = ['c', 'd', 'e', 'f', 'g', 'a', 'b'], NAT = [0, 2, 4, 5, 7, 9, 11];
  var NOM = EN ? ['C', 'D', 'E', 'F', 'G', 'A', 'B'] : ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  var ALTA = -2, BAJA = 6.5;   // registro que se puede tocar, en líneas desde la superior: do6 … sol3

  /* ---------- Notas: { d: octava*7 + letra, a: alteración } ---------- */
  var letra = function (d) { return ((d % 7) + 7) % 7; }, oct = function (d) { return Math.floor(d / 7); };
  function midi(x) { return 12 * (oct(x.d) + 1) + NAT[letra(x.d)] + x.a; }
  function clave(x) { return LET[letra(x.d)] + (x.a > 0 ? '#' : x.a < 0 ? 'b' : '') + '/' + oct(x.d); }
  function nombre(x) { return NOM[letra(x.d)] + (x.a > 0 ? '♯' : x.a < 0 ? '♭' : ''); }
  function igual(x, y) { return !!x && !!y && x.d === y.d && x.a === y.a; }
  function altArm(arm, l) { return arm > 0 && [3, 0, 4, 1, 5, 2, 6].slice(0, arm).indexOf(l) > -1 ? 1 : arm < 0 && [6, 2, 5, 1, 4, 0, 3].slice(0, -arm).indexOf(l) > -1 ? -1 : 0; }

  /* Tonalidades: tónica (d) y armadura. t: 'M' mayor, 'm' menor (armónica: 7.º grado subido). */
  var TON = {
    do: { d: 28, arm: 0, t: 'M' }, sol: { d: 32, arm: 1, t: 'M' }, fa: { d: 31, arm: -1, t: 'M' }, re: { d: 29, arm: 2, t: 'M' }, sib: { d: 27, arm: -2, t: 'M' },
    la: { d: 33, arm: 3, t: 'M' }, mib: { d: 30, arm: -3, t: 'M' },
    lam: { d: 33, arm: 0, t: 'm' }, mim: { d: 30, arm: 1, t: 'm' }, rem: { d: 29, arm: -1, t: 'm' }, sim: { d: 27, arm: 2, t: 'm' }, solm: { d: 32, arm: -2, t: 'm' }, dom: { d: 28, arm: -3, t: 'm' }
  };
  function nombreTon(k) { var t = TON[k], x = { d: t.d, a: altArm(t.arm, letra(t.d)) }; return nombre(x) + ' ' + (t.t === 'M' ? T('mayor', 'major') : T('menor', 'minor')); }
  /* grado x (0 = tónica) → nota */
  function grado(t, x) { var d = t.d + x; return { d: d, a: altArm(t.arm, letra(d)) + (t.t === 'm' && ((x % 7) + 7) % 7 === 6 ? 1 : 0) }; }

  /* n: notas; salto: el mayor intervalo, en grados (1 = 2.ª, 2 = 3.ª…); lo, hi: registro (d); test: dictados por test */
  var NIVELES = [
    { n: 4, tons: ['do'], salto: 1, esc: 3, lo: 27, hi: 38, test: 10, ayuda: 2, t: T('4 notas por grados conjuntos', '4 notes by step'), s: T('Do mayor', 'C major') },
    { n: 4, tons: ['do'], salto: 2, esc: 3, min: 1, lo: 28, hi: 35, test: 10, ayuda: 2, t: T('4 notas con terceras', '4 notes with 3rds'), s: T('Do mayor', 'C major') },
    { n: 5, tons: ['do', 'sol', 'fa'], salto: 4, esc: 3, min: 1, lo: 27, hi: 37, test: 10, ayuda: 1, t: T('5 notas con saltos', '5 notes with leaps'), s: T('hasta la 5.ª · Do, Sol y Fa mayor', 'up to a 5th · C, G and F major') },
    { n: 6, tons: ['do', 'sol', 'fa', 're', 'sib', 'la', 'mib'], salto: 5, esc: 4, min: 2, lo: 26, hi: 38, test: 5, ayuda: 1, t: T('6 notas', '6 notes'), s: T('hasta la 6.ª · mayores, hasta 3 alteraciones', 'up to a 6th · major keys, up to 3 sharps or flats') },
    { n: 8, tons: ['lam', 'mim', 'rem', 'sim', 'solm', 'dom', 'do', 'sol', 'fa', 're', 'sib'], salto: 7, esc: 4, min: 2, lo: 26, hi: 38, test: 5, ayuda: 1, alt: true, t: T('8 notas', '8 notes'), s: T('hasta la 8.ª · mayores y menores', 'up to an octave · major and minor keys') }
  ];
  var rnd = function (n) { return Math.floor(Math.random() * n); };
  var AC = [[0, 2, 4], [4, 6, 1], [3, 5, 0]];   // I, V y IV: los saltos mayores que la 3.ª van entre notas de un mismo acorde
  function saltoOk(t, x, y) {
    var g = Math.abs(y - x), a = grado(t, x), b = grado(t, y), st = Math.abs(midi(a) - midi(b));
    if (!g) return false;
    if (g === 1) return st <= 2;                                   // sin 2.ª aumentada
    if (g === 2) return st === 3 || st === 4;
    var p = ((x % 7) + 7) % 7, q = ((y % 7) + 7) % 7;
    return [0, 0, 0, 5, 7, [8, 9], 0, 12][g] === st || (g === 5 && (st === 8 || st === 9)) ? AC.some(function (c) { return c.indexOf(p) > -1 && c.indexOf(q) > -1; }) : false;   // sin tritonos ni séptimas
  }
  /* Una serie: empieza en una nota del acorde de tónica, acaba en la tónica o la 3.ª (desde 5 notas; nunca en la sensible), la sensible sube a la tónica, tras un salto
     de 4.ª o más se cambia de sentido, y no hay dos notas iguales seguidas ni un va y viene entre las mismas dos. */
  function intentar(nv, kt) {
    var t = TON[kt], xs = [], saltos = 0, i, x;
    var ini = [-3, 0, 2, 4, 7, 9].filter(function (g) { return t.d + g >= nv.lo && t.d + g <= nv.hi; });
    xs.push(ini[rnd(ini.length)]);
    for (i = 1; i < nv.n; i++) {
      var p = xs[i - 1], ant = xs[i - 2], ops = [];
      for (x = p - nv.salto; x <= p + nv.salto; x++) {
        if (t.d + x < nv.lo || t.d + x > nv.hi || !saltoOk(t, p, x)) continue;
        if (((p % 7) + 7) % 7 === 6 && nv.n > 4 && x !== p + 1 && !(t.t === 'M' && ant === p + 1 && x === p - 1)) continue;   // en mayor puede bajar por la escala: Do-Si-La
        if (ant !== undefined && Math.abs(p - ant) >= 3 && ((x - p) * (p - ant) > 0 || Math.abs(x - p) >= 3)) continue;
        if (xs[i - 3] !== undefined && x === ant && p === xs[i - 3]) continue;
        ops.push(x); if (Math.abs(x - p) === 1) ops.push(x);        // los grados conjuntos salen algo más
      }
      if (!ops.length) return null;
      x = ops[rnd(ops.length)]; if (Math.abs(x - p) > 1) saltos++; xs.push(x);
    }
    if (saltos < (nv.min || 0)) return null;
    var f = ((xs[nv.n - 1] % 7) + 7) % 7;
    if (f === 6 || (nv.n > 4 && f !== 0 && f !== 2)) return null;
    /* Con saltos de 4.ª o más: siempre alguno y dos como mucho; una sola 8.ª, y no se acaba con salto de 6.ª u 8.ª. */
    var gr = xs.map(function (y, j) { return j ? Math.abs(y - xs[j - 1]) : 0; }), g4 = gr.filter(function (z) { return z >= 3; }).length;
    if (nv.salto > 2 && (!g4 || g4 > 2 || gr.filter(function (z) { return z === 7; }).length > 1 || gr[nv.n - 1] >= 5)) return null;
    if (nv.n > 5 && t.t === 'm' && !xs.some(function (y) { return ((y % 7) + 7) % 7 === 6; })) return null;   // en menor, que salga la sensible
    return { ton: kt, notas: xs.map(function (y) { return grado(t, y); }) };
  }
  /* usados: las que ya han salido; enTest: las de este test. Agotadas todas, se vuelve a empezar sin repetir nunca dentro del mismo test. */
  function generar(nv, usados, kt, enTest) {
    enTest = enTest || {};
    for (var i = 0, r; i < 900; i++) { if (i === 600) Object.keys(usados).forEach(function (k) { if (!enTest[k]) delete usados[k]; }); r = intentar(nv, kt || nv.tons[rnd(nv.tons.length)]); if (r) { r.id = r.ton + r.notas.map(clave).join(); if (!usados[r.id]) { usados[r.id] = enTest[r.id] = 1; return r; } } }
    return r;
  }
  /* Qué notas se dan escritas: la primera siempre; con más ayuda, además, la mitad (repartidas al azar entre las demás). */
  function dadas(n, ayuda) {
    var out = { 0: 1 }, resto = []; for (var i = 1; i < n; i++) resto.push(i);
    for (var k = ayuda === 2 ? Math.floor(n / 2) - 1 : 0; k > 0; k--) out[resto.splice(rnd(resto.length), 1)[0]] = 1;
    return out;
  }
  function nombreIntervalo(a, b) {
    var g = Math.abs(a.d - b.d), st = Math.abs(midi(a) - midi(b)), ref = [0, 2, 4, 5, 7, 9, 11, 12][g];
    if (g > 7) return null;
    if (!g) return T('la misma nota', 'the same note');
    var justa = g === 3 || g === 4 || g === 7, dif = st - ref;
    var c = justa ? { 0: T('justa', 'perfect'), 1: T('aumentada', 'augmented'), '-1': T('disminuida', 'diminished') }[dif] : { 0: T('mayor', 'major'), '-1': T('menor', 'minor'), 1: T('aumentada', 'augmented'), '-2': T('disminuida', 'diminished') }[dif];
    if (!c) return null;
    var dir = b.d > a.d ? T('ascendente', 'ascending') : T('descendente', 'descending');
    return EN ? (b.d > a.d ? 'an ' : 'a ') + dir + ' ' + c + ' ' + ['', '2nd', '3rd', '4th', '5th', '6th', '7th', 'octave'][g] : (g + 1) + '.ª ' + c + ' ' + dir;
  }

  var CSS = [
    '.tm-dm,.tm-dm *{box-sizing:border-box}.tm-dm{margin-bottom:1.5rem;scroll-margin-top:105px}',
    '.tm-dm .tm-card{background:#fff;border:1px solid #d8d0b8;border-top:4px solid #8b6914;border-radius:12px;padding:22px;box-shadow:0 10px 30px rgba(0,0,0,.05)}',
    '.tm-dm button{font:inherit;cursor:pointer}.tm-dm button:focus-visible,.tm-dm .pent:focus-visible{outline:3px solid #1a5fb4;outline-offset:2px}',
    '.tm-dm fieldset{border:0;padding:0;margin:0 0 18px;min-width:0}.tm-dm legend{font-weight:700;color:#1a1a2e;margin-bottom:8px;padding:0}',
    '.tm-dm .niv{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px}',
    '.tm-dm .niv button,.tm-dm .ay button{padding:10px 12px;text-align:left;border:2px solid #d8d0b8;border-radius:10px;background:#faf8f3;color:#1a1a2e;font-weight:700;line-height:1.25;min-height:44px}',
    '.tm-dm .niv small{display:block;font-weight:400;color:#555;font-size:.84rem;margin-top:2px}',
    '.tm-dm .ay{display:flex;flex-wrap:wrap;gap:8px}',
    '.tm-dm [aria-pressed=true]{border-color:#8b6914!important;background:#fdf3d9!important}',
    '.tm-dm .pri{padding:13px 26px;border:0;border-radius:999px;background:#8b6914;color:#fff;font-weight:800;min-height:50px}',
    '.tm-dm .sec{padding:10px 16px;border:1px solid #cbbf9c;border-radius:999px;background:#f8f4e8;color:#1a1a2e;font-weight:700;min-height:44px}',
    '.tm-dm button[disabled],.tm-dm button[aria-disabled=true]{cursor:default;opacity:.55}',
    '.tm-dm .cab{display:flex;align-items:center;gap:12px;font-size:.9rem;color:#555;margin-bottom:12px}',
    '.tm-dm .cab i{flex:1;height:6px;border-radius:3px;background:#e4e9f2;overflow:hidden}.tm-dm .cab i b{display:block;height:100%;width:0;background:#8b6914;transition:width .3s}',
    '.tm-dm .lnk{margin:-10px -6px -10px 0;padding:10px 6px;min-height:44px;border:0;background:none;color:#6b5010;text-decoration:underline;font-size:.9rem}',
    '.tm-dm .oir{text-align:center}.tm-dm .oir p{margin:6px 0 8px;color:#555;font-size:.92rem;min-height:1.5em}',
    '.tm-dm .pent{position:relative;background:#fdfcf9;border:1px solid #e8e0cc;border-radius:10px;overflow:hidden;touch-action:none;cursor:crosshair;user-select:none;-webkit-user-select:none}',
    '.tm-dm .pent.fin{cursor:default;touch-action:auto}.tm-dm .hue{position:absolute;border:2px dashed #94875f;border-radius:8px;pointer-events:none}.tm-dm .hue.sel{border:2px solid #8b6914;background:rgba(139,105,20,.1)}.tm-dm .hue.lleno:not(.sel){border-color:transparent}',
    '.tm-dm .raya{position:absolute;height:2px;background:rgba(139,105,20,.6);pointer-events:none;display:none}',
    '.tm-dm .lupa{position:fixed;display:none;width:max-content;pointer-events:none;z-index:9999;background:#fdfcf9;border:2px solid #333;border-radius:12px;padding:4px 8px 6px;box-shadow:0 8px 28px rgba(0,0,0,.35);transform:translate(-50%,calc(-100% - 22px));overflow:hidden}.tm-dm .lupa div{display:flow-root;line-height:0;overflow:hidden}.tm-dm .lupa svg{max-width:none!important}',
    '.tm-dm .herr{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.tm-dm .herr .sec{min-width:44px;padding:8px 14px}',
    '.tm-dm .acc{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:12px}',
    '.tm-dm .fb{margin-top:12px;padding:12px 14px;border-radius:8px;line-height:1.5}.tm-dm .fb.ok{background:#e8f5e9;color:#1b5e20}.tm-dm .fb.ko{background:#ffebee;color:#8e1616}',
    '.tm-dm .rot{margin:12px 0 4px;font-weight:700;color:#1a1a2e;font-size:.95rem}',
    '.tm-dm .cur{position:absolute;display:none;pointer-events:none;border-radius:8px;background:rgba(26,95,180,.1)}.tm-dm .cur.suena{background:rgba(26,95,180,.24)}.tm-dm .bien{position:relative;background:#fdfcf9;border:1px solid #e8e0cc;border-radius:10px;overflow:hidden}',
    '.tm-dm .nota{text-align:center;font-size:1.1rem;margin:0 0 14px}.tm-dm .nota b{display:block;font-size:2.6rem;line-height:1.1;color:#8b6914}',
    '@media(max-width:480px){.tm-dm .tm-card{padding:16px 12px}.tm-dm .oir .pri,.tm-dm .acc .pri{width:100%}}'
  ].join('\n');
  function css() { if (!document.getElementById('tm-dm-css')) { var s = document.createElement('style'); s.id = 'tm-dm-css'; s.textContent = CSS; document.head.appendChild(s); } }

  function motor(contId) {
    var wrap = document.getElementById(contId); if (!wrap) return;
    css(); wrap.className = 'tm-dm';
    var N = window.tmNotacion, cfg = { nivel: 0, ayuda: 2 }, J = null, p = null, reloj = [], gen = 0, rep = null, nDib = 0;
    try { var g0 = JSON.parse(localStorage.getItem(CLAVE_LS)); if (g0 && NIVELES[g0.nivel] && (g0.ayuda === 1 || g0.ayuda === 2)) cfg = { nivel: g0.nivel, ayuda: g0.ayuda }; } catch (e) {}
    var usados = {}, q = function (s) { return wrap.querySelector(s); };
    function guardar() { try { localStorage.setItem(CLAVE_LS, JSON.stringify(cfg)); } catch (e) {} }
    function aLaVista() { var r = wrap.getBoundingClientRect(); if (r.top < 85 || r.bottom > innerHeight) wrap.scrollIntoView({ block: 'start', behavior: 'instant' }); }

    /* ---- sonido ----
       rep: lo que suena o está en pausa { id del botón, ev, fin, des (segundo por el que va), run, cur }. Todos los botones ▶ se pueden pausar y seguir;
       al seguir se repite entera la nota en la que se paró. El dictado en pausa se guarda (p.pend) si entretanto se oye lo escrito. */
    function callar() { gen++; reloj.forEach(clearTimeout); reloj = []; if (window.tmPiano) window.tmPiano.stopAll(); var av = q('.av'); if (av) av.textContent = ''; }
    function parar() { callar(); rep = null; if (p) p.pend = null; cursor(); }
    function luego(fn, s) { reloj.push(setTimeout(fn, s * 1000)); }
    function serie(notas, t0, parte) { return notas.map(function (x, i) { return x ? { midi: midi(x), when: t0 + i * PASO, dur: i === notas.length - 1 ? 1.9 : PASO, i: i, parte: parte } : null; }).filter(Boolean); }
    var largo = function (n) { return (n - 1) * PASO + 2; };
    var FALLO = T('No se ha podido reproducir el sonido. Comprueba la conexión y vuelve a pulsar.', 'The sound could not be played. Check your connection and press again.');
    function estado(t) { var e = q('.oir p'); if (e) e.textContent = t; }
    function sonar(id, ev, fin) { if (rep && rep.id === 'oir') p.pend = rep; callar(); rep = { id: id, ev: ev, fin: fin, des: 0 }; seguir(); }
    function seguir() {
      callar(); var R = rep, g = gen, des = R.des; R.run = true; R.t = 0; pintarOir();
      if (R.id === 'oir') estado(des < PAUSA ? T('Suena el La…', 'The A is playing…') : T('Suena el dictado…', 'The dictation is playing…'));
      window.tmPiano.playEvents(R.ev.filter(function (e) { return e.when >= des - 1e-6; }).map(function (e) { return { midi: e.midi, when: e.when - des, dur: e.dur }; })).then(function (d) {
        if (g !== gen) return;
        if (!d) {
          R.run = false; if (R.id === 'oir') { estado(FALLO); if (!des) { p.esc--; rep = null; } } else { var a = q('.av'); if (a) a.textContent = FALLO; if (!des) rep = null; }
          return pintarOir();
        }
        R.t = performance.now() + 60;
        R.ev.forEach(function (e) { if (e.i !== undefined && e.when >= des - 1e-6) luego(function () { R.cur = e; cursor(); }, e.when - des + 0.06); });
        if (R.id === 'oir' && des < PAUSA) luego(function () { estado(T('Suena el dictado…', 'The dictation is playing…')); }, PAUSA - des);
        luego(function () {
          rep = null; cursor(); pintarOir();
          if (R.id === 'oir') estado(p.esc < J.nv.esc ? T('Coloca las notas que faltan.', 'Place the missing notes.') : T('Ya no quedan escuchas. Termina y corrige.', 'No listens left. Finish and check your answer.'));
        }, R.fin - des);
      });
    }
    function pausar() {
      var R = rep, t = R.t ? R.des + Math.max(0, performance.now() - R.t) / 1000 : R.des;
      callar(); R.run = false;
      R.ev.forEach(function (e) { if (e.when <= t && t < e.when + e.dur) t = e.when; });
      R.des = Math.min(t, R.ev[R.ev.length - 1].when); pintarOir(); if (R.id === 'oir') estado(T('En pausa.', 'Paused.'));
    }
    /* Pulsar un botón ▶: pausa lo suyo, lo sigue o empieza. */
    function boton(id) {
      if (rep && rep.id === id) return rep.run ? pausar() : seguir();
      if (id === 'oir') {
        if (p.pend) { callar(); rep = p.pend; p.pend = null; return seguir(); }
        if (p.hecho || p.esc >= J.nv.esc) return;
        p.esc++; return sonar(id, [{ midi: LA4, when: 0, dur: 1.1 }].concat(serie(p.notas, PAUSA)), PAUSA + largo(p.notas.length));
      }
      var n = largo(p.notas.length);
      if (id === 'comp') sonar(id, serie(p.mias, 0, 'tuyo').concat(serie(p.notas, n + 0.5, 'bien')), 2 * n + 0.5);
      else sonar(id, serie(id === 'bien' ? p.notas : p.mias, 0, id), n);
    }
    var ROT = { mio: T('Oír lo que llevo', 'Hear what I have'), tuyo: T('Lo tuyo', 'Yours'), bien: T('Lo correcto', 'Correct'), comp: T('Los dos seguidos', 'Both, back to back') };
    function pintarOir() {
      wrap.querySelectorAll('[data-son]').forEach(function (b) {
        var id = b.dataset.son, R = rep && rep.id === id ? rep : id === 'oir' ? p.pend : null, quedan = J.nv.esc - p.esc, n = ROT[id] || T('Escuchar', 'Listen');
        if (id === 'bien' && !q('.bien')) n = T('Oírlo otra vez', 'Hear it again');
        var t = R ? (R.run ? T('❚❚ Pausar', '❚❚ Pause') : T('▶ Seguir', '▶ Resume')) : id !== 'oir' || !p.esc ? '▶ ' + n : quedan > 0 ? T('▶ Otra vez (' + (quedan === 1 ? 'queda 1' : 'quedan ' + quedan) + ')', '▶ Again (' + quedan + ' left)') : T('Sin más escuchas', 'No listens left');
        if (b.textContent !== t) { if (R && b.offsetWidth) b.style.minWidth = b.offsetWidth + 'px'; b.textContent = t; }   // al cambiar el rótulo, el botón no encoge
        if (R) b.setAttribute('aria-label', t.replace(/^\S+ /, '') + ': ' + n); else b.removeAttribute('aria-label');
        b.setAttribute('aria-disabled', id === 'oir' ? !R && quedan <= 0 : id === 'mio' ? !hayMias() || !!(rep && rep.id === 'oir' && rep.run) : false);
      });
      var m = q('[data-bor]'); if (m) m.setAttribute('aria-disabled', !hayMias());
    }
    /* Corregido el dictado, el cursor va por la misma nota en los dos pentagramas; más marcado en el que suena. */
    function cursor() {
      var e = p && p.hecho && rep && rep.cur;
      [['.pent', 'tuyo', p && p.geo], ['.bien', 'bien', p && p.geoB]].forEach(function (z) {
        var c = q(z[0]), k = c && c.querySelector('.cur'); if (!c) return;
        if (!e || !z[2]) { if (k) k.style.display = 'none'; return; }
        if (!k) { k = document.createElement('div'); k.className = 'cur'; c.appendChild(k); }
        var a = ancho(e.i, z[2]);
        k.classList.toggle('suena', e.parte === z[1]); k.style.cssText = 'display:block;left:' + (z[2].xs[e.i] - a / 2) + 'px;width:' + a + 'px;top:' + (z[2].l0 - 2.4 * z[2].sp) + 'px;height:' + 9.2 * z[2].sp + 'px';
      });
    }
    function hayMias() { return p.mias.some(function (x, i) { return x && !p.dadas[i]; }); }

    /* ---- pentagrama ---- */
    function filaDe(notas, colores) {
      var arm = TON[p.ton].arm, visto = {};
      return { clave: 'sol', armadura: arm, sinBarraFinal: true, compases: [notas.map(function (x, i) {
        if (!x) return { key: arm < 0 ? 'bb/4' : 'b/4', d: 'w', color: NADA, mostrar: false };   // hueco: ocupa su sitio sin verse
        var fuera = x.a !== altArm(arm, letra(x.d)), r = { key: clave(x), d: 'w', color: colores[i], mostrar: fuera || !!visto[x.d] };   // sin compases: el signo vale solo para su nota
        visto[x.d] = fuera; return r;
      })] };
    }
    var medidas = {};
    function geo(caja, svg) {
      var g = N.geometria(svg), s = svg.getBoundingClientRect(), r = caja.getBoundingClientRect(), dx = s.left - r.left - caja.clientLeft, dy = s.top - r.top - caja.clientTop;
      return { l0: g.lineas[0] + dy, sp: (g.lineas[4] - g.lineas[0]) / 4, xs: g.cabezas.map(function (c) { return c.x + c.ancho / 2 + dx; }) };
    }
    /* La mayor escala que cabe en el ancho, con el pentagrama siempre a la misma altura. */
    function pintarEn(el, notas, colores, alto) {
      var fila = filaDe(notas, colores), w = el.clientWidth - 12, op = { id: contId + 'd' + (++nDib), alt: '' }, esc = w > 520 ? 1.35 : 1.15, sep = 1, a = 0.05, b = 1, m;
      var k = w + '|' + fila.armadura + '|' + notas.length + '|' + fila.compases[0].map(function (x) { return x.mostrar ? x.key : ''; }).join(), hecho = medidas[k];
      var cabe = function (sep) { return N.svgSync(fila, { escala: esc, separacion: sep }).ancho <= w; };
      if (hecho) { esc = hecho[0]; sep = hecho[1]; }
      else {   // primero se juntan las notas; solo si ni así caben se reduce el tamaño
        while (!cabe(a) && esc > 0.6) esc = Math.round((esc - 0.05) * 100) / 100;
        if (!cabe(b)) { for (var i = 0; i < 5; i++) { m = (a + b) / 2; if (cabe(m)) a = m; else b = m; } sep = a; }
        medidas[k] = [esc, sep];
      }
      var L = N.lupaDe(esc, alto ? alto[0] : ALTA - 0.5, alto ? alto[1] : BAJA + 0.5);
      op.escala = esc; op.separacion = sep; op.top = L.top; el.style.height = L.alto + 'px';
      return N.dibujarAlineado(el, fila, op).elemento;
    }
    function pintar() {
      var pent = q('.pent'); if (!pent) return;
      var svg = pintarEn(q('.dib'), p.mias, p.mias.map(function (x, i) { return p.dadas[i] ? '#1a1a1a' : !p.hecho ? DORADO : igual(x, p.notas[i]) ? VERDE : ROJO; }));
      p.geo = geo(pent, svg);
      pent.querySelectorAll('.hue').forEach(function (h) { h.remove(); });
      if (!p.hecho) p.geo.xs.forEach(function (x, i) {
        if (p.dadas[i]) return;
        var a = ancho(i), h = document.createElement('div'); h.className = 'hue' + (i === p.sel ? ' sel' : '') + (p.mias[i] ? ' lleno' : '');
        h.style.left = x - a / 2 + 'px'; h.style.width = a + 'px'; h.style.top = p.geo.l0 - 2.4 * p.geo.sp + 'px'; h.style.height = 9.2 * p.geo.sp + 'px'; pent.appendChild(h);
      });
      var faltan = p.mias.filter(function (x) { return !x; }).length, c = q('[data-corr]');
      if (c) c.setAttribute('aria-disabled', faltan > 0);
      if (!p.hecho) { q('.cuenta').textContent = faltan ? (hayMias() ? '' : T('Toca un hueco, arrastra y suelta. ', 'Tap a box, drag and let go. ')) + T('Falta' + (faltan > 1 ? 'n ' : ' ') + faltan + (faltan > 1 ? ' notas.' : ' nota.'), faltan + (faltan > 1 ? ' notes to go.' : ' note to go.')) : T('Ya puedes corregir.', 'You can check your answer now.'); }
      pintarOir();
    }
    function ancho(i, g) { var xs = (g || p.geo).xs, d = 60; if (i) d = Math.min(d, xs[i] - xs[i - 1]); if (i < xs.length - 1) d = Math.min(d, xs[i + 1] - xs[i]); return Math.max(20, d - 6); }
    var repintar = function () { if (rep && rep.id === 'mio' && !rep.run) rep = null; N.trasPintar(function () { if (q('.dib')) { pintar(); pintarBien(); } }); };
    function pintarBien() { var b = q('.bien'); if (b && p.hecho) p.geoB = geo(b, pintarEn(b.firstChild, p.notas, p.notas.map(function (x, i) { return p.dadas[i] || igual(x, p.mias[i]) ? '#1a1a1a' : DORADO; }))); cursor(); }
    /* Para lectores de pantalla: qué hay en la nota elegida. */
    function decir(i) { var v = q('.lee'), x = p.mias[i]; if (v) v.textContent = T('Nota ', 'Note ') + (i + 1) + ': ' + (x ? nombre(x).replace('♯', T(' sostenido', ' sharp')).replace('♭', T(' bemol', ' flat')) + ' ' + oct(x.d) : T('vacía', 'empty')); }

    function poner(i, x) {
      if (p.hecho || p.dadas[i]) return;
      p.mias[i] = x; p.ult = i; p.sel = i;
      if (!J.nv.alt) for (var k = 1; k <= p.mias.length; k++) { var c = (i + k) % p.mias.length; if (!p.mias[c]) { p.sel = c; break; } }
      repintar();
    }
    function huecoEn(cx) {
      var x = cx - q('.pent').getBoundingClientRect().left, m = -1, dist = 1e9;
      p.geo.xs.forEach(function (y, i) { if (Math.abs(y - x) < dist) { dist = Math.abs(y - x); m = i; } });
      return p.dadas[m] || dist > Math.max(26, ancho(m) / 2 + 10) ? -1 : m;   // sobre una nota dada o la clave no se escribe nada
    }
    function alturaEn(cy) {
      var L = Math.round(((cy - q('.pent').getBoundingClientRect().top) - p.geo.l0) / p.geo.sp * 2) / 2;
      L = Math.max(ALTA, Math.min(BAJA, L)); var d = 38 - 2 * L;
      return { L: L, x: { d: d, a: altArm(TON[p.ton].arm, letra(d)) } };
    }
    /* Deslizar rápido con el dedo mueve la página, aunque se empiece sobre el pentagrama; mantener y arrastrar coloca la nota. */
    var LENTO = 180, TIRON = 24, FUERA = 30, inercia = 0, freno = false;
    document.addEventListener('pointerdown', function () { freno = !!inercia; cancelAnimationFrame(inercia); inercia = 0; }, true);   // tocar mientras la página se desliza solo la frena
    function impulso(v) { cancelAnimationFrame(inercia); var t = performance.now(); (function paso(a) { var dt = Math.min(40, Math.max(0, a - t)); t = a; window.scrollBy({ top: v * dt, behavior: 'instant' }); v *= Math.pow(0.997, dt); inercia = Math.abs(v) > 0.06 ? requestAnimationFrame(paso) : 0; })(t); }
    function conectar() {
      var pent = q('.pent'), raya = q('.raya'), lupa = q('.lupa'), dib = lupa.firstChild, arr = null, ult = null;
      function ver(e) {
        var h = alturaEn(e.clientY), i = arr ? arr.i : huecoEn(e.clientX), a = i < 0 ? 0 : ancho(i);
        if (i < 0) { quitar(); return h; }
        raya.style.display = 'block'; raya.style.left = p.geo.xs[i] - a / 2 + 'px'; raya.style.width = a + 'px'; raya.style.top = p.geo.l0 + h.L * p.geo.sp - 1 + 'px';
        if (arr) {
          lupa.style.display = 'block'; lupa.style.transform = ''; lupa.style.left = e.clientX + 'px'; lupa.style.top = e.clientY + 'px';
          if (ult !== h.L) {
            ult = h.L; var G = N.lupaGeom(1.15, ALTA, BAJA); dib.style.height = G.alto + 'px';
            N.dibujarAlineado(dib, { clave: 'sol', armadura: 0, sinBarraFinal: true, compases: [[{ key: clave({ d: h.x.d, a: 0 }), d: 'w', color: DORADO }]] }, { escala: G.escala, separacion: 0.2, top: G.top, id: contId + 'l', alt: '' }).elemento.style.maxWidth = 'none';
          }
          var r = lupa.getBoundingClientRect();
          if (r.left < 8) lupa.style.left = e.clientX - r.left + 8 + 'px'; else if (r.right > innerWidth - 8) lupa.style.left = e.clientX - (r.right - innerWidth + 8) + 'px';
          if (r.top < 8) lupa.style.transform = 'translate(-50%,28px)';
        }
        return h;
      }
      function quitar() { raya.style.display = lupa.style.display = 'none'; ult = null; }
      pent.addEventListener('pointerdown', function (e) {
        if (p.hecho || arr || !p.geo || e.button || !e.isPrimary) return; e.preventDefault(); pent.focus({ preventScroll: true });
        arr = { id: e.pointerId, i: freno ? -1 : huecoEn(e.clientX), x: e.clientX, y: e.clientY, t: performance.now(), dedo: e.pointerType !== 'mouse' }; try { pent.setPointerCapture(e.pointerId); } catch (x) {} if (arr.i > -1) arr.h = ver(e);
      });
      pent.addEventListener('pointermove', function (e) {
        if (p.hecho || !p.geo || !e.isPrimary || arr && e.pointerId !== arr.id) return;
        if (!arr) { if (e.pointerType === 'mouse') ver(e); return; }
        var ahora = performance.now(), dy = e.clientY - arr.y;
        if (!arr.pag && arr.dedo && (arr.i < 0 || ahora - arr.t < LENTO) && Math.abs(dy) > TIRON && Math.abs(dy) > Math.abs(e.clientX - arr.x)) { arr.pag = { y: arr.y, t: arr.t, v: 0 }; quitar(); }
        if (arr.pag) { var P = arr.pag, d = P.y - e.clientY, dt = ahora - P.t; if (dt > 0) P.v = 0.6 * d / dt + 0.4 * P.v; P.y = e.clientY; P.t = ahora; window.scrollBy({ top: d, behavior: 'instant' }); return; }
        if (arr.i < 0) return;
        var r = pent.getBoundingClientRect(); arr.fuera = e.clientY < r.top - FUERA || e.clientY > r.bottom + FUERA; if (arr.fuera) quitar(); else arr.h = ver(e);
      });
      pent.addEventListener('pointerup', function (e) {
        if (!arr || e.pointerId !== arr.id) return; var a = arr; arr = null; quitar();
        if (a.pag) { if (performance.now() - a.pag.t < 60 && Math.abs(a.pag.v) > 0.15) impulso(Math.max(-4, Math.min(4, a.pag.v))); return; }
        if (a.i > -1 && !a.fuera) poner(a.i, a.h.x);
      });
      pent.addEventListener('pointercancel', function (e) { if (arr && e.pointerId !== arr.id) return; arr = null; quitar(); });
      pent.addEventListener('pointerleave', function () { if (!arr) quitar(); });
      pent.addEventListener('keydown', function (e) {
        if (p.hecho) return;
        var k = e.key, n = p.mias.length, i = p.sel;
        if (k === 'ArrowLeft' || k === 'ArrowRight') { do { i = (i + (k === 'ArrowLeft' ? n - 1 : 1)) % n; } while (p.dadas[i]); p.sel = i; p.ult = null; decir(i); repintar(); }
        else if (k === 'ArrowUp' || k === 'ArrowDown') {
          var v = p.mias[i], b = v || p.mias[i - 1] || p.mias[0], d = v ? v.d + (k === 'ArrowUp' ? 1 : -1) : b.d; d = Math.max(25, Math.min(42, d));
          p.mias[i] = { d: d, a: altArm(TON[p.ton].arm, letra(d)) }; p.ult = i; decir(i); repintar();
        } else if (k === 'Delete' || k === 'Backspace') { p.mias[i] = null; decir(i); repintar(); } else return;
        e.preventDefault();
      });
    }
    /* Borra la nota elegida o la última puesta; si no, la última que quede. */
    function borrar() {
      var i = p.mias[p.sel] && !p.dadas[p.sel] ? p.sel : p.ult != null && p.mias[p.ult] ? p.ult : -1;
      if (i < 0) p.mias.forEach(function (x, k) { if (x && !p.dadas[k]) i = k; });
      if (i < 0) return; p.mias[i] = null; p.sel = i; p.ult = null; decir(i); repintar();
    }
    function alterar(a) { var i = p.ult != null && p.mias[p.ult] ? p.ult : p.sel; if (!p.mias[i] || p.dadas[i]) return; p.mias[i] = { d: p.mias[i].d, a: a }; decir(i); repintar(); }

    /* ---- pantallas ---- */
    function inicio(foco) {
      parar(); J = p = null;
      wrap.innerHTML = '<div class="tm-card"><fieldset><legend>' + T('1. Elige el nivel', '1. Choose a level') + '</legend><div class="niv">' + NIVELES.map(function (n, i) { return '<button type="button" data-niv="' + i + '">' + (i + 1) + '. ' + n.t + '<small>' + n.s + '</small></button>'; }).join('') + '</div></fieldset>' +
        '<fieldset><legend>' + T('2. ¿Qué notas te damos escritas?', '2. Which notes should be written in for you?') + '</legend><div class="ay"><button type="button" data-ay="2">' + T('La mitad', 'Half of them') + '</button><button type="button" data-ay="1">' + T('Solo la primera', 'Only the first one') + '</button></div></fieldset>' +
        '<button type="button" class="pri" data-go>' + T('Empezar', 'Start') + '</button></div>';
      pintarCfg(); if (foco) { q('[data-go]').focus({ preventScroll: true }); aLaVista(); }
    }
    function pintarCfg() {
      wrap.querySelectorAll('[data-niv]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.niv === cfg.nivel); });
      wrap.querySelectorAll('[data-ay]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.ay === cfg.ayuda); }); guardar();
    }
    function empezar() {
      N.listo().catch(function () { var c = q('.cuenta'); if (c) c.textContent = T('No se ha podido cargar el pentagrama. Comprueba la conexión y recarga la página.', 'The staff could not be loaded. Check your connection and reload the page.'); });
      var nv = NIVELES[cfg.nivel], tons = []; while (tons.length < nv.test) tons = tons.concat(nv.tons.slice().sort(function () { return Math.random() - 0.5; }));   // tonalidades repartidas
      J = { nv: nv, tons: tons, vistos: {}, n: 0, total: nv.test, bien: 0, ok: 0, de: 0 }; siguiente();
    }
    function siguiente() {
      parar(); if (J.n >= J.total) return resultado();
      var r = generar(J.nv, usados, J.tons[J.n], J.vistos); J.n++;
      p = { ton: r.ton, notas: r.notas, dadas: dadas(r.notas.length, cfg.ayuda), esc: 0, hecho: false, ult: null };
      p.mias = r.notas.map(function (x, i) { return p.dadas[i] ? x : null; }); p.sel = p.mias.indexOf(null);
      wrap.innerHTML = '<div class="tm-card"><div class="cab"><span>' + T('Dictado ', 'Dictation ') + J.n + T(' de ', ' of ') + J.total + '</span><i><b style="width:' + (J.n - 1) / J.total * 100 + '%"></b></i><span>✓ ' + J.bien + '<span class="sr-only"> ' + T('dictados perfectos', 'perfect dictations') + '</span></span><button type="button" class="lnk" data-ini aria-label="' + T('Opciones: dejar el test y cambiarlas', 'Options: quit this test and change the settings') + '">' + T('Opciones', 'Options') + '</button></div>' +
        '<div class="oir"><button type="button" class="pri" data-son="oir"></button><p role="status">' + T('Primero suena el La y después el dictado.', 'First you hear the A, then the dictation.') + '</p></div>' +
        '<p class="rot">' + nombreTon(p.ton) + ' · ' + T(p.notas.length + ' notas', p.notas.length + ' notes') + '</p>' +
        '<div class="pent" tabindex="0" role="application" aria-label="' + T('Pentagrama. Flechas izquierda y derecha: elegir la nota; arriba y abajo: su altura; Supr: borrar.', 'Staff. Left and right arrows: choose the note; up and down arrows: change its pitch; Delete: erase it.') + '"><div class="dib" style="height:' + N.lupaDe(wrap.clientWidth > 560 ? 1.35 : 1.15, ALTA - 0.5, BAJA + 0.5).alto + 'px"></div><div class="raya"></div></div><div class="lupa" aria-hidden="true"><div></div></div>' +
        '<div class="mod"><div class="herr">' + (J.nv.alt ? [[1, '♯', T('Sostenido', 'Sharp')], [-1, '♭', T('Bemol', 'Flat')], [0, '♮', T('Becuadro', 'Natural')]].map(function (x) { return '<button type="button" class="sec" data-alt="' + x[0] + '" aria-label="' + x[2] + '">' + x[1] + '</button>'; }).join('') : '') +
        '<button type="button" class="sec" data-bor>' + T('Borrar', 'Erase') + '</button><button type="button" class="sec" data-son="mio"></button></div><p class="cuenta" style="text-align:center;color:#555;font-size:.92rem;margin:0" aria-live="polite"></p><span class="sr-only lee" aria-live="polite"></span>' +
        '<div class="acc"><button type="button" class="pri" data-corr aria-disabled="true">' + T('Corregir', 'Check') + '</button></div></div><div class="vivo" role="status"></div><div class="sol"></div><p class="av" role="status" style="text-align:center;color:#8e1616;font-size:.92rem;margin:8px 0 0"></p></div>';
      pintarOir(); conectar(); repintar(); q('[data-son=oir]').focus({ preventScroll: true }); aLaVista();
    }
    function corregir() {
      if (p.hecho || p.mias.indexOf(null) > -1) return;
      parar(); p.hecho = true;
      var ok = 0, de = 0, mal = -1; p.notas.forEach(function (x, i) { if (p.dadas[i]) return; de++; if (igual(x, p.mias[i])) ok++; else if (mal < 0) mal = i; });
      J.ok += ok; J.de += de; if (ok === de) J.bien++;
      var txt = '<strong>' + (ok === de ? T('✓ ¡Dictado perfecto!', '✓ Perfect dictation!') : T('Has acertado ' + ok + ' de ' + de + '.', 'You got ' + ok + ' of ' + de + '.')) + '</strong>';
      if (mal > -1) {
        var a = p.notas[mal - 1], iv = nombreIntervalo(a, p.notas[mal]), x = p.mias[mal], oc = x.d !== p.notas[mal].d && letra(x.d) === letra(p.notas[mal].d) && x.a === p.notas[mal].a;
        txt += ' ' + T('El primer fallo está en la nota ' + (mal + 1) + ': era <strong>' + nombre(p.notas[mal]) + '</strong>' + (oc ? ', pero en otra octava' : ' y has puesto ' + nombre(x)) + '. De ' + nombre(a) + ' a ' + nombre(p.notas[mal]) + ' hay una ' + iv + '.',
          'The first mistake is note ' + (mal + 1) + ': it was <strong>' + nombre(p.notas[mal]) + '</strong>' + (oc ? ', but you wrote it in the wrong octave' : ' and you wrote ' + nombre(x)) + '. From ' + nombre(a) + ' to ' + nombre(p.notas[mal]) + ' is ' + iv + '.');
      }
      if (mal > -1 && midi(p.mias[mal]) === midi(p.notas[mal])) txt += ' ' + T('Suena igual, pero en esta tonalidad se escribe ', 'It sounds the same, but in this key it is written ') + nombre(p.notas[mal]) + '.';
      q('.oir').style.display = 'none'; q('.mod').innerHTML = ''; q('.pent').classList.add('fin'); q('.pent').removeAttribute('tabindex');
      q('.vivo').innerHTML = '<div class="fb ' + (ok === de ? 'ok' : 'ko') + '">' + txt + '</div>';
      q('.sol').innerHTML = '<div class="acc"><button type="button" class="pri" data-sig>' + (J.n >= J.total ? T('Ver resultado →', 'See results →') : T('Siguiente →', 'Next →')) + '</button></div>' +
        (ok === de ? '<div class="acc"><button type="button" class="sec" data-son="bien"></button></div>' : '<p class="rot">' + T('Lo correcto', 'Correct answer') + '</p><div class="bien"><div></div></div><div class="acc"><button type="button" class="sec" data-son="tuyo"></button><button type="button" class="sec" data-son="bien"></button><button type="button" class="sec" data-son="comp"></button></div>');
      pintarOir(); q('[data-sig]').focus({ preventScroll: true }); q('[data-sig]').scrollIntoView({ block: 'nearest' });
      N.trasPintar(function () {
        if (!p || !p.hecho || !q('.dib')) return; pintar(); pintarBien();
      });
    }
    function resultado() {
      var sube = J.bien >= J.total * 0.8 && (cfg.ayuda === 2 || NIVELES[cfg.nivel + 1]);
      wrap.innerHTML = '<div class="tm-card"><p class="nota" role="status"><b>' + J.bien + '/' + J.total + '</b>' + T('dictados perfectos', 'perfect dictations') + ' · ' + J.ok + T(' de ', ' of ') + J.de + T(' notas bien', ' notes right') + '</p>' +
        '<div class="acc">' + (sube ? '<button type="button" class="pri" data-sube>' + (cfg.ayuda === 2 ? T('Lo mismo, solo con la primera nota', 'Same level, only the first note given') : T('Pasar al nivel ', 'Go to level ') + (cfg.nivel + 2)) + '</button>' : '') +
        '<button type="button" class="' + (sube ? 'sec' : 'pri') + '" data-go>' + T('Repetir el nivel', 'Repeat the level') + '</button><button type="button" class="sec" data-ini>' + T('Cambiar opciones', 'Change options') + '</button></div></div>';
      p = null; q('.pri').focus({ preventScroll: true }); aLaVista();
    }

    wrap.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
      var d = b.dataset;
      if (d.niv) { cfg.nivel = +d.niv; cfg.ayuda = NIVELES[cfg.nivel].ayuda; pintarCfg(); }
      else if (d.ay) { cfg.ayuda = +d.ay; pintarCfg(); }
      else if ('go' in d) empezar();
      else if (d.son) boton(d.son);
      else if (d.alt) alterar(+d.alt);
      else if ('bor' in d) borrar();
      else if ('corr' in d) corregir();
      else if ('sig' in d) siguiente();
      else if ('sube' in d) { if (cfg.ayuda === 2) cfg.ayuda = 1; else { cfg.nivel++; cfg.ayuda = NIVELES[cfg.nivel].ayuda; } guardar(); empezar(); }
      else if ('ini' in d) inicio(true);
    });
    var tam; window.addEventListener('resize', function () { clearTimeout(tam); tam = setTimeout(function () { if (p) repintar(); }, 200); });
    inicio();
    return { estado: function () { return { J: J, p: p, cfg: cfg }; } };
  }

  window.tmDictadoMelodico = motor;
  window.tmDictadoMelodicoDatos = { NIVELES: NIVELES, TON: TON, generar: generar, dadas: dadas, midi: midi, clave: clave, nombreIntervalo: nombreIntervalo };   // para las pruebas
})();
