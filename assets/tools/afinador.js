/* teoriamusical-herramientas — afinador.js */
(function() {
  // Idioma: la página inglesa (<html lang="en">) muestra letras (C D E…) y textos en inglés;
  // la española no cambia nada. T(es, en) devuelve el texto según el idioma.
  const EN = document.documentElement.lang === 'en';
  const T = (es, en) => EN ? en : es;
  // ── ESTADO ──────────────────────────────────────────────────────────────────
  let audioCtx = null;
  let analyser = null;
  let mediaStream = null;
  let rafId = null;
  let isActive = false;
  let wakeLock = null;
  // En banda y orquesta españolas se afina a 442; guitarra, bajo, ukelele, banjo y mandolina, a 440
  const A4_DEF = EN ? 440 : 442;
  const POPULAR = /\/afinador\/(guitarra|bajo|ukelele|banjo|mandolina)\//.test(location.pathname);
  let a4Ref = POPULAR ? 440 : A4_DEF;
  let a4User = false; // true cuando lo ha elegido la persona
  let smoothFreq = 0;
  let lastNoteData = null;
  let lastSignalTime = 0;
  const HOLD_MS = 800; // ms que la nota se mantiene visible tras perder señal
  let transpSemitones = 0; // positivo = instrumento en Sib (sube 2st), etc.
  let refCtx = null;
  let refOsc = null;
  let refGain = null;
  let playingRefBtn = null;
  let AFIN_STRINGS = window.AFIN_STRINGS || null;
  const strItems = [];
  // Features avanzadas
  let lastClarity = -1;
  const MAX_CLARITY = 0.35; // por encima, la señal no tiene altura clara
  let jumpFreq = 0, jumpTime = 0;
  let strobeOn = false, strobeOffset = 0, strobeLastT = 0, conservOn = false, lastConservKey = '';
  const HIST_LEN = 180;
  const histBuf = [];

  async function acquireWakeLock() {
    if (!('wakeLock' in navigator)) return;
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } catch (e) {}
  }

  function releaseWakeLock() {
    if (wakeLock) { wakeLock.release(); wakeLock = null; }
  }

  // Notas en español
  const NOTE_NAMES = EN ? ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
                        : ['Do','Do#','Re','Re#','Mi','Fa','Fa#','Sol','Sol#','La','La#','Si'];
  const NOTE_NAMES_DISPLAY = EN ? ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B']
                                : ['Do','Do♯','Re','Re♯','Mi','Fa','Fa♯','Sol','Sol♯','La','La♯','Si'];

  // Instrumentos transpositores: nombre, semitonos que sube la nota escrita respecto a la real
  // Si un Sib suena Do cuando lee Re → escrita = real + 2
  const INSTRUMENTS = EN ? [
    { name: 'C (concert)', st: 0 },
    { name: 'B♭ (Bb)',     st: 2 },
    { name: 'A',           st: 3 },
    { name: 'E♭ (Eb)',     st: -3 },
    { name: 'F',           st: -5 },
    { name: 'G',           st: -7 },
    { name: 'D',           st: -2 },
  ] : [
    { name: 'C (Concert)', st: 0 },
    { name: 'Sib (Bb)',    st: 2 },
    { name: 'La (A)',      st: 3 },
    { name: 'Mib (Eb)',    st: -3 },
    { name: 'Fa (F)',      st: -5 },
    { name: 'Sol (G)',     st: -7 },
    { name: 'Re (D)',      st: -2 },
  ];

  // Notas de referencia: Do4–Si4 + Do5–Sol5 (12 notas)
  const REF_NOTES = (EN ? ['C','D','E','F','G','A','B','C','D','E','F','G']
                        : ['Do','Re','Mi','Fa','Sol','La','Si','Do','Re','Mi','Fa','Sol'])
    .map((name, i) => ({ name, oct: i < 7 ? 4 : 5 }));

  // ── DOM ──────────────────────────────────────────────────────────────────────
  const domNoteName    = document.getElementById('note-name');
  const domNoteOctave  = document.getElementById('note-octave');
  const domNoteFreq    = document.getElementById('note-freq');
  const domNoteWritten = document.getElementById('note-written');
  const domNoteWritOct = document.getElementById('note-written-oct');
  const domWritFlat    = document.createElement('div'); // enarmónico de la nota escrita
  domWritFlat.className = 'note-freq';
  domNoteWritOct.after(domWritFlat);
  const domNoteDisplay = document.getElementById('note-display');
  const domCents       = document.getElementById('cents-display');
  const domNeedle      = document.getElementById('gauge-needle');
  const domDot         = document.getElementById('gauge-dot');
  const domFill        = document.getElementById('gauge-fill');
  const domBtnMic      = document.getElementById('btn-mic');
  const domMicLabel    = document.getElementById('mic-label');
  if (domMicLabel) domMicLabel.textContent = T('Activar micrófono', 'Start microphone');
  const domStatNote    = document.getElementById('stat-note');
  const domStatFreq    = document.getElementById('stat-freq');
  const domStatCents   = document.getElementById('stat-cents');
  const domConf         = document.getElementById('afin-conf');
  const domSignalFill   = document.getElementById('afin-signal');
  const domConfVal      = document.getElementById('afin-conf-val');
  const domHistory      = document.getElementById('afin-history');
  const histCtx         = domHistory ? domHistory.getContext('2d') : null;
  const domStrobe       = document.getElementById('afin-strobe');
  const domStrobeStrip  = document.getElementById('afin-strobe-strip');
  const domStrobeToggle = document.getElementById('afin-strobe-toggle');
  const domConserv      = document.getElementById('afin-conserv');
  const domConservEmpty = document.getElementById('afin-conserv-empty');
  const domConservBody  = document.getElementById('afin-conserv-body');
  const domConservToggle= document.getElementById('afin-conserv-toggle');

  // ── FRECUENCIA → NOTA ────────────────────────────────────────────────────────
  function freqToNote(freq) {
    if (freq <= 0) return null;
    const semitones = 12 * Math.log2(freq / a4Ref) + 69; // MIDI note
    const midi = Math.round(semitones);
    const cents = Math.round((semitones - midi) * 100);
    const noteIdx = ((midi % 12) + 12) % 12;
    const octave = Math.floor(midi / 12) - 1;
    return { name: NOTE_NAMES_DISPLAY[noteIdx], octave, cents, freq };
  }

  function noteToFreq(noteIdx, octave) {
    const midi = noteIdx + (octave + 1) * 12;
    return a4Ref * Math.pow(2, (midi - 69) / 12);
  }

  // Las interfaces de audio a 88-192 kHz se reducen a 44-48: si no, en la ventana no caben las notas graves
  function decimation(sampleRate) { let q = 1; while (sampleRate / q > 50000) q *= 2; return q; }
  function reduce(buffer, sampleRate) {
    const q = decimation(sampleRate);
    if (q === 1) return buffer;
    const out = new Float32Array(Math.floor(buffer.length / q));
    for (let i = 0; i < out.length; i++) { let s = 0; for (let j = 0; j < q; j++) s += buffer[i * q + j]; out[i] = s / q; }
    return out;
  }

  // ── YIN PITCH DETECTION ──────────────────────────────────────────────────────
  function yin(buffer, sampleRate) {
    const bufLen = buffer.length;
    const half = Math.floor(bufLen / 2);
    const tauMin = Math.max(2, Math.ceil(sampleRate / 4700));
    const tauMax = Math.min(half - 1, Math.floor(sampleRate / 40));
    const diff = new Float32Array(tauMax + 1);

    // Difference function (only up to tauMax — covers 40–4200 Hz)
    diff[0] = 0;
    for (let tau = 1; tau <= tauMax; tau++) {
      let s = 0;
      for (let i = 0; i < half; i++) {
        const d = buffer[i] - buffer[i + tau];
        s += d * d;
      }
      diff[tau] = s;
    }

    // Cumulative mean normalized difference
    const cmnd = new Float32Array(tauMax + 1);
    cmnd[0] = 1;
    let runSum = 0;
    for (let tau = 1; tau <= tauMax; tau++) {
      runSum += diff[tau];
      cmnd[tau] = runSum === 0 ? 0 : diff[tau] * tau / runSum;
    }

    // Un umbral fijo (0,15) toma por buena la mitad del período si la nota tiene mucho 2.º armónico
    // (tuba, fagot, contrabajo…) y la lee una octava alta. Se elige el primer mínimo casi tan bueno
    // como el mejor de todos, ya interpolado; en los agudos, donde el período son pocas muestras, con más margen.
    const taus = [], vals = [];
    let best = MAX_CLARITY;
    for (let tau = tauMin; tau < tauMax; tau++) {
      const a = cmnd[tau - 1], b = cmnd[tau], c = cmnd[tau + 1];
      if (b > a || b >= c) continue;
      const shift = (a - c) / (2 * (a - 2 * b + c));
      const val = b - (a - c) * shift / 4;
      taus.push(tau + shift); vals.push(val);
      if (val < best) best = val;
    }
    const k = best < MAX_CLARITY ? vals.findIndex((v, i) => v <= best + 0.03 + 12 / (taus[i] * taus[i])) : -1;
    if (k < 0) { lastClarity = -1; return -1; }
    lastClarity = Math.max(0, vals[k]);
    return sampleRate / refineTau(diff, taus[k], tauMax);
  }

  // Medida fina: el mismo mínimo, buscado 2, 4, 8… períodos más allá, reparte el error de medida entre todos ellos
  function refineTau(diff, tau0, tauMax) {
    for (let k = 1, t = tau0; ; k *= 2) {
      let j = Math.round(t * k);
      if (j + 2 > tauMax) return t;
      if (diff[j - 1] < diff[j]) j--; else if (diff[j + 1] < diff[j]) j++;
      const den = diff[j - 1] - 2 * diff[j] + diff[j + 1];
      const shift = den > 0 ? (diff[j - 1] - diff[j + 1]) / (2 * den) : 9;
      if (Math.abs(shift) > 1 || Math.abs((j + shift) / k / t - 1) > 0.02) return t;
      t = (j + shift) / k;
    }
  }

  // ── RMS ──────────────────────────────────────────────────────────────────────
  function rms(buffer) {
    let sum = 0;
    for (let i = 0; i < buffer.length; i++) sum += buffer[i] * buffer[i];
    return Math.sqrt(sum / buffer.length);
  }

  // ── GAUGE ────────────────────────────────────────────────────────────────────
  // Arc: pivot at (150,110), radius 120, from -90° (top) swinging ±90° for ±50¢
  function centsToAngle(cents) {
    return Math.max(-90, Math.min(90, cents / 50 * 90));
  }

  function polarToXY(angleDeg, radius, cx, cy) {
    const rad = (angleDeg - 90) * Math.PI / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  }

  function updateGauge(cents, state) {
    const angle = centsToAngle(cents || 0);
    domNeedle.style.transform = `rotate(${angle}deg)`;
    domNeedle.style.transformOrigin = '150px 150px';
    domDot.style.transformOrigin   = '150px 150px';

    let color;
    if (state === 'in-tune') color = 'var(--green)';
    else if (state === 'flat') color = 'var(--red)';
    else if (state === 'sharp') color = 'var(--red)';
    else color = '#b9a98a';

    domNeedle.style.stroke = color;
    domDot.style.fill = color;

    const cx = 150, cy = 150, r = 110;
    const startPt = polarToXY(0, r, cx, cy);
    const endPt   = polarToXY(angle, r, cx, cy);
    const largeArc = Math.abs(angle) > 180 ? 1 : 0;
    const sweep = angle >= 0 ? 1 : 0;

    if (state === 'silent') {
      domFill.setAttribute('d', `M ${cx} ${cy}`);
    } else {
      domFill.setAttribute('d',
        `M ${startPt.x} ${startPt.y} A ${r} ${r} 0 ${largeArc} ${sweep} ${endPt.x} ${endPt.y}`
      );
      domFill.style.stroke = color;
      domFill.style.opacity = '0.5';
    }
  }

  // ── DISPLAY UPDATE ───────────────────────────────────────────────────────────
  function writtenNote(realMidi) {
    // Nota escrita = nota real + semitonos de transposición
    const writtenMidi = realMidi + transpSemitones;
    const noteIdx = ((writtenMidi % 12) + 12) % 12;
    const octave = Math.floor(writtenMidi / 12) - 1;
    return { name: NOTE_NAMES_DISPLAY[noteIdx], octave };
  }

  function setDisplay(noteData) {
    const hasTransp = transpSemitones !== 0;
    domNoteDisplay.classList.toggle('no-transp', !hasTransp);

    if (!noteData) {
      domNoteName.className = 'note-name silent';
      domNoteName.textContent = '—';
      domNoteOctave.textContent = '';
      domNoteFreq.textContent = '';
      domNoteWritten.className = 'note-name written silent';
      domNoteWritten.textContent = '—';
      domNoteWritOct.textContent = '';
      domWritFlat.textContent = '';
      domCents.className = 'cents-display';
      domCents.textContent = '— ¢';
      domStatNote.textContent = '—';
      domStatFreq.textContent = '—';
      domStatCents.textContent = '—';
      updateGauge(0, 'silent');
      if (AFIN_STRINGS) resetStringPanel();
      return;
    }

    const { name, octave, cents, freq } = noteData;
    let state;
    if (Math.abs(cents) <= 5) state = 'in-tune';
    else if (cents < 0)        state = 'flat';
    else                       state = 'sharp';

    // Nota real
    domNoteName.className = `note-name ${state}`;
    domNoteName.textContent = name;
    domNoteOctave.textContent = octave;
    // El nombre sale con sostenido; debajo, su enarmónico (La♯ = Si♭)
    const flat = n => ENHARM[n] ? '= ' + ENHARM[n] : '';
    domNoteFreq.textContent = [flat(name), freq.toFixed(1) + ' Hz'].filter(Boolean).join(' · ');

    // Nota escrita (transpositores)
    if (hasTransp) {
      const semitones = 12 * Math.log2(freq / a4Ref) + 69;
      const midi = Math.round(semitones);
      const w = writtenNote(midi);
      domNoteWritten.className = `note-name written ${state}`;
      domNoteWritten.textContent = w.name;
      domNoteWritOct.textContent = w.octave;
      domWritFlat.textContent = flat(w.name);
    } else {
      domWritFlat.textContent = '';
      domNoteWritten.className = 'note-name written';
      domNoteWritten.textContent = '—';
      domNoteWritOct.textContent = '';
    }

    domCents.className = `cents-display ${state}`;
    const sign = cents > 0 ? '+' : '';
    // Desviación también en Hz respecto a la nota objetivo
    const semisH = 12 * Math.log2(freq / a4Ref) + 69;
    const midiH = Math.round(semisH);
    const targetF = a4Ref * Math.pow(2, (midiH - 69) / 12);
    const hzDev = freq - targetF;
    const hzSign = Math.abs(hzDev) < 0.05 ? '' : hzDev > 0 ? '+' : '−';
    domCents.innerHTML = `${sign}${cents} ¢ <span class="cents-hz">(${hzSign}${Math.abs(hzDev).toFixed(1)} Hz)</span>`;

    domStatNote.textContent = name + octave;
    domStatFreq.textContent = freq.toFixed(1);
    domStatCents.textContent = `${sign}${cents}`;
    domStatCents.style.color = state === 'in-tune' ? 'var(--green)' : 'var(--red)';

    updateGauge(cents, state);
    if (AFIN_STRINGS) { const mf = 12 * Math.log2(freq / a4Ref) + 69; updateStringPanel(mf); }
  }

  // ── FEATURES: confianza, histórico, estroboscópico, conservatorio ────────────
  function afinUpdateExtras(noteData, amplitude, clarity, valid) {
    // Confianza / nivel de señal
    if (domConf && !domConf.hidden) {
      const sig = Math.min(1, amplitude / 0.08);
      const clr = (valid && clarity >= 0) ? Math.max(0, Math.min(1, 1 - clarity / MAX_CLARITY)) : 0;
      if (domSignalFill) {
        domSignalFill.style.width = Math.round(sig * 100) + '%';
        domSignalFill.style.background = sig < 0.15 ? 'var(--red)' : sig < 0.4 ? 'var(--rust)' : 'var(--green)';
      }
      if (domConfVal) {
        let txt, col;
        if (!valid || amplitude < 0.01) { txt = '—'; col = 'var(--muted)'; }
        else if (clr > 0.66) { txt = T('Alta','High'); col = 'var(--green)'; }
        else if (clr > 0.33) { txt = T('Media','Medium'); col = 'var(--rust)'; }
        else { txt = T('Baja (ruido)','Low (noise)'); col = 'var(--red)'; }
        domConfVal.textContent = txt; domConfVal.style.color = col;
      }
    }
    // Histórico de estabilidad
    histBuf.push(valid ? noteData.cents : null);
    while (histBuf.length > HIST_LEN) histBuf.shift();
    drawHistory();
    // Estroboscópico (se mueve proporcional a la desviación; quieto = afinado)
    if (strobeOn && domStrobeStrip) {
      if (valid) {
        // Estroboscopio real: las bandas se desplazan a la velocidad del BATIDO
        // (diferencia con la nota objetivo). Afinado exacto → batido 0 → quietas.
        const semis = 12 * Math.log2(noteData.freq / a4Ref) + 69;
        const midi = Math.round(semis);
        const targetF = a4Ref * Math.pow(2, (midi - 69) / 12);
        const df = noteData.freq - targetF; // Hz de batido (0 = afinado)
        const tnow = performance.now();
        let dt = (tnow - strobeLastT) / 1000;
        if (!(dt > 0) || dt > 0.1) dt = 0.016;
        strobeLastT = tnow;
        strobeOffset += df * 32 * dt; // una banda (32px) por Hz de batido y segundo
        domStrobeStrip.style.backgroundPositionX = strobeOffset.toFixed(1) + 'px';
        domStrobeStrip.classList.toggle('in-tune', Math.abs(noteData.cents) <= 3);
      } else {
        strobeLastT = performance.now();
        domStrobeStrip.classList.remove('in-tune');
      }
    }
    // Modo conservatorio
    if (conservOn) updateConserv(valid ? noteData : null);
  }

  function drawHistory() {
    if (!histCtx) return;
    const W = domHistory.width, H = domHistory.height, mid = H / 2, span = mid - 8;
    histCtx.clearRect(0, 0, W, H);
    histCtx.lineWidth = 1; histCtx.strokeStyle = 'rgba(120,90,20,0.12)';
    [-50, -25, 25, 50].forEach(c => { const y = mid - c / 50 * span; histCtx.beginPath(); histCtx.moveTo(0, y); histCtx.lineTo(W, y); histCtx.stroke(); });
    histCtx.strokeStyle = 'rgba(80,60,10,0.4)'; histCtx.beginPath(); histCtx.moveTo(0, mid); histCtx.lineTo(W, mid); histCtx.stroke();
    const n = histBuf.length; if (n < 2) return;
    const dx = W / (HIST_LEN - 1);
    histCtx.lineWidth = 2; histCtx.strokeStyle = '#8b6914'; histCtx.lineJoin = 'round';
    histCtx.beginPath(); let started = false;
    for (let i = 0; i < n; i++) {
      const v = histBuf[i];
      if (v === null) { started = false; continue; }
      const x = i * dx, cc = Math.max(-50, Math.min(50, v)), y = mid - cc / 50 * span;
      if (!started) { histCtx.moveTo(x, y); started = true; } else histCtx.lineTo(x, y);
    }
    histCtx.stroke();
  }

  const ENHARM = EN ? { 'C♯': 'D♭', 'D♯': 'E♭', 'F♯': 'G♭', 'G♯': 'A♭', 'A♯': 'B♭' }
                    : { 'Do♯': 'Re♭', 'Re♯': 'Mi♭', 'Fa♯': 'Sol♭', 'Sol♯': 'La♭', 'La♯': 'Si♭' };
  function updateConserv(noteData) {
    if (!domConserv || domConserv.hidden) return;
    if (!noteData || !noteData.name) { lastConservKey = ''; domConservEmpty.hidden = false; domConservBody.hidden = true; return; }
    const { name, octave, freq } = noteData;
    const key = name + octave;
    domConservEmpty.hidden = true; domConservBody.hidden = false;
    if (key !== lastConservKey) { // solo reconstruye al cambiar de nota
      lastConservKey = key;
      const isSharp = name.indexOf('♯') >= 0;
      const altLine = isSharp ? `${name} = ${ENHARM[name]} ${T('(enarmónicas, mismo sonido)', '(enharmonic: same pitch)')}` : `${name} natural`;
      const fbOct = octave - 1;
      domConservBody.innerHTML =
        `<div class="acv-note">${name}<sub>${octave}</sub></div>` +
        '<dl>' +
        `<dt>${T('Frecuencia', 'Frequency')}</dt><dd id="acv-freq">—</dd>` +
        `<dt>${T('Alteración', 'Accidental')}</dt><dd>${altLine}</dd>` +
        (EN
          ? `<dt>Octave number</dt><dd>${name}${octave} (scientific pitch notation) · ${name}${fbOct} (French-Belgian system)</dd></dl>`
          : `<dt>Índice acústico</dt><dd>${name}${octave} (internacional) · ${name}${fbOct} (<a href="/diccionario-musical/indice-acustico/">franco-belga</a>)</dd>` +
            '</dl>' +
            '<p style="margin:.4rem 0 0;font-size:13px;color:var(--muted)">Más en <a href="/diccionario-musical/claves-musicales/">claves</a> y <a href="/diccionario-musical/nombres-de-las-notas-musicales/">notas musicales</a>.</p>');
    }
    const fq = document.getElementById('acv-freq');
    if (fq) fq.textContent = freq.toFixed(1) + ' Hz';
  }

  function resetExtras() {
    histBuf.length = 0; drawHistory();
    if (domSignalFill) domSignalFill.style.width = '0%';
    if (domConfVal) { domConfVal.textContent = '—'; domConfVal.style.color = 'var(--muted)'; }
    lastConservKey = '';
    if (conservOn) updateConserv(null);
  }

  // ── ANÁLISIS ─────────────────────────────────────────────────────────────────
  function analyse() {
    if (!isActive || !analyser) return;
    const bufLen = analyser.fftSize;
    const buffer = new Float32Array(bufLen);
    analyser.getFloatTimeDomainData(buffer);

    const now = performance.now();
    const amplitude = rms(buffer);

    if (amplitude < 0.01) {
      // Sin señal: mantener nota visible durante HOLD_MS
      if (lastNoteData && (now - lastSignalTime) > HOLD_MS) {
        setDisplay(null);
        lastNoteData = null;
        smoothFreq = 0;
      }
      afinUpdateExtras(null, amplitude, -1, false);
      rafId = requestAnimationFrame(analyse);
      return;
    }

    const freq = yin(reduce(buffer, audioCtx.sampleRate), audioCtx.sampleRate / decimation(audioCtx.sampleRate));
    if (freq < 40 || freq > 4400) {
      // Frecuencia fuera de rango: mismo tratamiento que sin señal
      if (lastNoteData && (now - lastSignalTime) > HOLD_MS) {
        setDisplay(null);
        lastNoteData = null;
        smoothFreq = 0;
      }
      afinUpdateExtras(null, amplitude, -1, false);
      rafId = requestAnimationFrame(analyse);
      return;
    }

    // Señal válida — actualizar timestamp y suavizado
    lastSignalTime = now;
    // Un salto de más de medio semitono es otra nota (o una lectura suelta equivocada): se espera a que
    // dure 90 ms y se pasa a ella de golpe, sin promediar, para no enseñar las notas intermedias.
    const isJump = (a, b) => Math.abs(Math.log2(a / b)) > 1 / 24;
    if (smoothFreq !== 0 && isJump(freq, smoothFreq)) {
      if (!jumpFreq || isJump(freq, jumpFreq)) { jumpFreq = freq; jumpTime = now; }
      if (now - jumpTime < 90) { rafId = requestAnimationFrame(analyse); return; }
      smoothFreq = freq;
    } else {
      smoothFreq = smoothFreq === 0 ? freq : smoothFreq * 0.75 + freq * 0.25;
    }
    jumpFreq = 0;
    const noteData = freqToNote(smoothFreq);
    if (noteData) {
      lastNoteData = noteData;
      setDisplay(noteData);
    }
    afinUpdateExtras(noteData, amplitude, lastClarity, !!noteData);

    rafId = requestAnimationFrame(analyse);
  }

  // ── MIC ──────────────────────────────────────────────────────────────────────
  const domMicError = document.getElementById('mic-error');
  function showMicError(msg) {
    domMicError.textContent = msg;
    domMicError.style.display = 'block';
  }
  function clearMicError() { domMicError.style.display = 'none'; }

  async function startMic() {
    clearMicError();
    domBtnMic.style.background = 'var(--gold)';
    domBtnMic.style.borderColor = 'var(--gold)';
    domBtnMic.style.color = '#fff';
    domMicLabel.textContent = '...';

    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
        video: false
      });

      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') await audioCtx.resume();

      const source = audioCtx.createMediaStreamSource(mediaStream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 4096 * decimation(audioCtx.sampleRate);
      analyser.smoothingTimeConstant = 0;
      source.connect(analyser);

      isActive = true;
      acquireWakeLock();
      smoothFreq = 0;
      lastNoteData = null;
      lastSignalTime = 0;

      domBtnMic.classList.add('active');
      domBtnMic.style.background = '';
      domBtnMic.style.borderColor = '';
      domBtnMic.style.color = '';
      domMicLabel.textContent = T('Micrófono activo', 'Listening');
      if (domConf) domConf.hidden = false;
      // Si la aguja queda fuera de la pantalla, se baja hasta el afinador
      const box = domNoteDisplay && domNoteDisplay.parentElement;
      if (box && domCents.getBoundingClientRect().bottom > window.innerHeight) {
        box.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }

      rafId = requestAnimationFrame(analyse);

    } catch (err) {
      domBtnMic.style.background = '';
      domBtnMic.style.borderColor = '';
      domBtnMic.style.color = '';
      domMicLabel.textContent = T('Activar micrófono', 'Start microphone');
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        showMicError(T('Permiso de micrófono denegado. Haz clic en el icono del candado en la barra de direcciones y permite el acceso al micrófono.', 'Microphone permission denied. Click the lock icon in the address bar and allow microphone access.'));
      } else if (err.name === 'NotFoundError') {
        showMicError(T('No se detectó ningún micrófono. Conecta un micrófono e inténtalo de nuevo.', 'No microphone found. Connect a microphone and try again.'));
      } else {
        showMicError(T('No se pudo acceder al micrófono (' + err.name + '). Comprueba que ninguna otra aplicación lo esté usando.', 'Could not access the microphone (' + err.name + '). Check that no other app is using it.'));
      }
      stopMic();
    }
  }

  function stopRefNote() {
    if (refOsc && refCtx) {
      const now = refCtx.currentTime;
      refGain.gain.cancelScheduledValues(now);
      refGain.gain.setValueAtTime(refGain.gain.value, now);
      refGain.gain.linearRampToValueAtTime(0, now + 0.05);
      try { refOsc.stop(now + 0.06); } catch(e) {}
      refOsc = null;
    }
    if (playingRefBtn) {
      playingRefBtn.classList.remove('playing');
      playingRefBtn = null;
    }
  }

  function stopMic() {
    isActive = false;
    releaseWakeLock();
    stopRefNote();
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    if (mediaStream) { mediaStream.getTracks().forEach(t => t.stop()); mediaStream = null; }
    if (audioCtx) { audioCtx.close(); audioCtx = null; }
    analyser = null;
    smoothFreq = 0;
    lastNoteData = null;
    lastSignalTime = 0;
    domBtnMic.classList.remove('active');
    domBtnMic.style.background = '';
    domBtnMic.style.borderColor = '';
    domBtnMic.style.color = '';
    domMicLabel.textContent = T('Activar micrófono', 'Start microphone');
    if (domConf) domConf.hidden = true;
    resetExtras();
    setDisplay(null);
  }

  domBtnMic.addEventListener('click', () => {
    if (isActive) stopMic(); else startMic();
  });

  // Limpiar micrófono al cambiar de pestaña
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && isActive) stopMic();
  });

  // ── REFERENCIA A4 ─────────────────────────────────────────────────────────────
  const domRefValue = document.getElementById('ref-value');
  const a4Pills = [440, 442].map(v => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'afin-a4-pill'; b.textContent = v;
    b.setAttribute('aria-label', T('La4 a ', 'A4 at ') + v + ' Hz');
    b.addEventListener('click', () => changeRef(v - a4Ref));
    return b;
  });
  const domA4Pills = document.createElement('span');
  domA4Pills.className = 'afin-a4-pills';
  domA4Pills.append(...a4Pills);
  domRefValue.parentElement.appendChild(domA4Pills);
  function updateRefDisplay() {
    domRefValue.textContent = a4Ref + ' Hz';
    a4Pills.forEach(b => { const on = +b.textContent === a4Ref; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); });
  }

  function changeRef(delta) {
    a4Ref = Math.max(390, Math.min(480, a4Ref + delta));
    a4User = true;
    updateRefDisplay();
    saveAfin();
  }

  function setupRefBtn(btn, delta) {
    let interval = null, timeout = null;
    const start = () => {
      stop();
      changeRef(delta);
      timeout = setTimeout(() => {
        interval = setInterval(() => changeRef(delta), 80);
      }, 400);
    };
    const stop = () => { clearTimeout(timeout); clearInterval(interval); timeout = null; interval = null; };
    btn.addEventListener('mousedown', start);
    btn.addEventListener('mouseup', stop);
    btn.addEventListener('mouseleave', stop);
    btn.addEventListener('touchstart', e => { e.preventDefault(); start(); });
    btn.addEventListener('touchend', e => { e.preventDefault(); stop(); });
    btn.addEventListener('touchcancel', stop);
    window.addEventListener('mouseup', stop);
    window.addEventListener('touchend', stop);
    btn.addEventListener('click', e => { if (e.detail === 0) { start(); stop(); } }); // teclado y lectores de pantalla
  }

  [['ref-minus', T('Bajar el La4', 'Lower A4')], ['ref-plus', T('Subir el La4', 'Raise A4')],
   ['transp-minus', T('Bajar un semitono', 'Down a half step')], ['transp-plus', T('Subir un semitono', 'Up a half step')]]
    .forEach(([id, t]) => document.getElementById(id).setAttribute('aria-label', t));
  setupRefBtn(document.getElementById('ref-minus'), -1);
  setupRefBtn(document.getElementById('ref-plus'),  +1);

  // ── NOTAS DE REFERENCIA ───────────────────────────────────────────────────────
  function buildRefNotes() {
    const grid = document.getElementById('ref-notes-grid');
    grid.innerHTML = '';
    REF_NOTES.forEach(({name, oct}) => {
      const noteIdx = NOTE_NAMES.indexOf(name.replace('♯','#'));
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ref-note-btn';
      btn.innerHTML = `
        <span class="ref-note-name">${name}</span>
        <span class="ref-note-oct">${oct}</span>
      `;
      btn.addEventListener('click', () => playRefNote(noteIdx, oct, btn));
      grid.appendChild(btn);
    });
  }

  function playRefNote(noteIdx, octave, btn) {
    // Si era el mismo botón, solo detener
    const same = btn === playingRefBtn;
    stopRefNote();
    if (same) return;

    if (!refCtx) refCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (refCtx.state === 'suspended') refCtx.resume();

    const freq = noteToFreq(noteIdx, octave);
    refOsc  = refCtx.createOscillator();
    refGain = refCtx.createGain();
    refOsc.type = 'sine';
    refOsc.frequency.value = freq;
    refOsc.connect(refGain);
    refGain.connect(refCtx.destination);

    const now = refCtx.currentTime;
    refGain.gain.setValueAtTime(0, now);
    refGain.gain.linearRampToValueAtTime(0.5, now + 0.01);
    refGain.gain.setValueAtTime(0.5, now + 2.7);
    refGain.gain.linearRampToValueAtTime(0, now + 3);

    refOsc.start(now);
    refOsc.stop(now + 3.1);

    btn.classList.add('playing');
    playingRefBtn = btn;

    // El final de una nota anterior no debe tocar a la que suena ahora
    const osc = refOsc;
    osc.onended = () => {
      if (refOsc !== osc) return;
      btn.classList.remove('playing');
      playingRefBtn = null;
      refOsc = null;
    };
  }

  // ── TRANSPOSICIÓN ─────────────────────────────────────────────────────────────
  const domTranspVal = document.getElementById('transp-val');

  function updateTranspDisplay() {
    const sign = transpSemitones > 0 ? '+' : '';
    domTranspVal.textContent = `${sign}${transpSemitones} st`;
    domTranspVal.style.color = transpSemitones === 0 ? 'var(--muted)' : 'var(--rust)';
  }

  function setTransp(st) {
    transpSemitones = Math.max(-24, Math.min(24, st));
    updateTranspDisplay();
    // Deselect all pills if manual
    document.querySelectorAll('.transp-pill').forEach(p => {
      p.classList.toggle('active', parseInt(p.dataset.st) === transpSemitones);
    });
    saveAfin();
  }

  // Al tocar la transposición a mano, el selector vuelve a «Cromático»
  function manualTransp(st) { if (domInstr && domInstr.value) pickInstr(''); setTransp(st); }

  // ── SELECTOR DE INSTRUMENTO (solo afinador general) ───────────────────────────
  // st: nota escrita = nota real + st. str: cuerdas al aire (MIDI). pop: arranca en 440.
  const domInstr = document.getElementById('afin-instr');
  const CATALOG = [
    [T('Cuerda', 'Strings'), [
      ['guitarra', T('Guitarra', 'Guitar'), { str: [40, 45, 50, 55, 59, 64], pop: 1 }],
      ['bajo', T('Bajo eléctrico', 'Bass guitar'), { str: [28, 33, 38, 43], pop: 1 }],
      ['ukelele', T('Ukelele', 'Ukulele'), { str: [67, 60, 64, 69], pop: 1 }],
      ['violin', T('Violín', 'Violin'), { str: [55, 62, 69, 76] }],
      ['viola', 'Viola', { str: [48, 55, 62, 69] }],
      ['violonchelo', T('Violonchelo', 'Cello'), { str: [36, 43, 50, 57] }],
      ['contrabajo', T('Contrabajo', 'Double bass'), { str: [28, 33, 38, 43] }],
      ['mandolina', T('Mandolina', 'Mandolin'), { str: [55, 62, 69, 76], pop: 1 }],
      ['banjo', 'Banjo', { str: [67, 50, 55, 59, 62], pop: 1 }]]],
    [T('Viento madera', 'Woodwinds'), [
      ['flauta', T('Flauta', 'Flute'), {}],
      ['flautin', T('Flautín', 'Piccolo'), { st: -12 }],
      ['oboe', 'Oboe', {}],
      ['corno-ingles', T('Corno inglés', 'English horn'), { st: 7 }],
      ['clarinete', T('Clarinete en Si♭', 'B♭ clarinet'), { st: 2 }],
      ['clarinete-la', T('Clarinete en La', 'A clarinet'), { st: 3 }],
      ['requinto', T('Requinto (Mi♭)', 'E♭ clarinet'), { st: -3 }],
      ['clarinete-bajo', T('Clarinete bajo', 'Bass clarinet'), { st: 14 }],
      ['fagot', T('Fagot', 'Bassoon'), {}],
      ['contrafagot', T('Contrafagot', 'Contrabassoon'), { st: 12 }],
      ['saxofon-soprano', T('Saxo soprano (Si♭)', 'Soprano sax (B♭)'), { st: 2 }],
      ['saxofon-alto', T('Saxo alto (Mi♭)', 'Alto sax (E♭)'), { st: 9 }],
      ['saxofon-tenor', T('Saxo tenor (Si♭)', 'Tenor sax (B♭)'), { st: 14 }],
      ['saxofon-baritono', T('Saxo barítono (Mi♭)', 'Baritone sax (E♭)'), { st: 21 }]]],
    [T('Viento metal', 'Brass'), [
      ['trompeta', T('Trompeta en Si♭', 'B♭ trumpet'), { st: 2 }],
      ['fliscorno', T('Fliscorno (Si♭)', 'Flugelhorn (B♭)'), { st: 2 }],
      ['trompa', T('Trompa en Fa', 'Horn in F'), { st: 7 }],
      ['trombon', T('Trombón', 'Trombone'), {}],
      ['bombardino-fa', T('Bombardino (papel en Do)', 'Euphonium (concert pitch, bass clef)'), {}],
      ['bombardino-fa-sib', T('Bombardino (papel en Si♭, clave de Fa)', 'Euphonium (B♭ part, bass clef)'), { st: 2 }],
      ['bombardino-sol', T('Bombardino (papel en Si♭, clave de Sol)', 'Euphonium (B♭ part, treble clef)'), { st: 14 }],
      ['tuba', 'Tuba', {}]]],
    [T('Otros', 'Other'), [
      ['timbales', T('Timbales', 'Timpani'), {}],
      ['arpa', T('Arpa', 'Harp'), {}],
      ['voz', T('Voz', 'Voice'), {}]]]
  ];
  let instrId = '';
  function pickInstr(id) {
    let cfg = {};
    CATALOG.forEach(g => g[1].forEach(i => { if (i[0] === id) cfg = i[2]; }));
    instrId = id;
    domInstr.value = id;
    const old = document.getElementById('afin-strings-panel');
    if (old) old.remove();
    strItems.length = 0;
    AFIN_STRINGS = cfg.str ? cfg.str.map(m => ({ name: NOTE_NAMES[m % 12], oct: Math.floor(m / 12) - 1, midi: m })) : null;
    if (AFIN_STRINGS) initStringPanel();
    if (!a4User) { a4Ref = cfg.pop ? 440 : A4_DEF; updateRefDisplay(); }
    setTransp(cfg.st || 0);
    if (lastNoteData) setDisplay(lastNoteData);
  }
  function buildInstrSelect() {
    if (!domInstr) return;
    domInstr.innerHTML = '';
    domInstr.add(new Option(T('Cromático (todos)', 'Chromatic (all)'), ''));
    CATALOG.forEach(([label, list]) => {
      const g = document.createElement('optgroup');
      g.label = label;
      list.forEach(i => g.appendChild(new Option(i[1], i[0])));
      domInstr.add(g);
    });
    domInstr.addEventListener('change', () => pickInstr(domInstr.value));
  }

  // ── ESCALA DE LA AGUJA ────────────────────────────────────────────────────────
  // Marcas donde apunta de verdad la aguja (±50 ¢ = ±90°), zona afinada de ±5 ¢ y cifras junto al arco
  (function drawScale() {
    const g = document.querySelector('.tm-afinador-wrap .gauge-svg g');
    if (!g) return;
    const at = (c, r) => { const p = polarToXY(centsToAngle(c), r, 150, 150); return p.x.toFixed(1) + ' ' + p.y.toFixed(1); };
    let h = `<path d="M ${at(-5, 110)} A 110 110 0 0 1 ${at(5, 110)}" class="gauge-ok"/>`;
    [-50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50].forEach(c => {
      h += `<path d="M ${at(c, 103)} L ${at(c, c % 50 ? 97 : 92)}" class="gauge-tick"/>`;
    });
    [-50, -20, 0, 20, 50].forEach(c => {
      const p = polarToXY(centsToAngle(c), 126, 150, 150);
      h += `<text x="${p.x.toFixed(1)}" y="${(p.y + (Math.abs(c) === 50 ? 14 : 4)).toFixed(1)}" class="gauge-num">${c > 0 ? '+' : c < 0 ? '−' : ''}${Math.abs(c)}</text>`;
    });
    g.removeAttribute('stroke'); g.removeAttribute('opacity');
    g.innerHTML = h;
  })();

  function buildTranspInstruments() {
    const container = document.getElementById('transp-instruments');
    if (domInstr) { container.remove(); return; } // en el general manda el selector
    // En la página de un instrumento, el botón de su tonalidad lleva también su octava (saxo tenor: Si♭ = +14)
    const own = window.AFIN_TRANSP;
    if (own) INSTRUMENTS.forEach(i => { if (i.st && (i.st - own) % 12 === 0) i.st = own; });
    INSTRUMENTS.forEach(inst => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'transp-pill' + (inst.st === 0 ? ' active' : '');
      pill.dataset.st = inst.st;
      pill.textContent = inst.name;
      pill.addEventListener('click', () => manualTransp(inst.st));
      container.appendChild(pill);
    });
  }

  function setupTranspBtn(btn, delta) {
    let interval = null, timeout = null;
    const start = () => {
      stop();
      manualTransp(transpSemitones + delta);
      timeout = setTimeout(() => {
        interval = setInterval(() => manualTransp(transpSemitones + delta), 120);
      }, 400);
    };
    const stop = () => { clearTimeout(timeout); clearInterval(interval); timeout = null; interval = null; };
    btn.addEventListener('mousedown', start);
    btn.addEventListener('mouseup', stop);
    btn.addEventListener('mouseleave', stop);
    btn.addEventListener('touchstart', e => { e.preventDefault(); start(); });
    btn.addEventListener('touchend', e => { e.preventDefault(); stop(); });
    btn.addEventListener('touchcancel', stop);
    window.addEventListener('mouseup', stop);
    window.addEventListener('touchend', stop);
    btn.addEventListener('click', e => { if (e.detail === 0) { start(); stop(); } }); // teclado y lectores de pantalla
  }

  setupTranspBtn(document.getElementById('transp-minus'), -1);
  setupTranspBtn(document.getElementById('transp-plus'),  +1);

  // ── INIT ──────────────────────────────────────────────────────────────────────
  // Persistencia: referencia A4 y transposición (esta última solo en el afinador general)
  function saveAfin() {
    try {
      let data = {};
      try { data = JSON.parse(localStorage.getItem('tm_afin_v1')) || {}; } catch (e) {}
      if (a4User) { data.a4 = a4Ref; data.a4User = true; }
      if (domInstr) { data.transp = transpSemitones; data.instr = instrId; }
      localStorage.setItem('tm_afin_v1', JSON.stringify(data));
    } catch (e) {}
  }
  (function loadAfin() {
    let s; try { s = JSON.parse(localStorage.getItem('tm_afin_v1') || '{}'); } catch (e) { return; }
    if (!s || typeof s !== 'object') return;
    // Antes se guardaba el valor de salida aunque nadie lo tocara: solo cuenta si es distinto o si consta que se eligió
    if (typeof s.a4 === 'number' && s.a4 >= 390 && s.a4 <= 480 && (s.a4User || s.a4 !== 442)) { a4Ref = s.a4; a4User = true; }
    if (domInstr && typeof s.transp === 'number' && s.transp >= -24 && s.transp <= 24) transpSemitones = s.transp;
    if (domInstr && typeof s.instr === 'string') instrId = s.instr;
  })();

  buildRefNotes();
  buildTranspInstruments();
  buildInstrSelect();
  if (instrId && [...domInstr.options].some(o => o.value === instrId)) pickInstr(instrId);
  else if (window.AFIN_TRANSP) setTransp(window.AFIN_TRANSP);
  else setTransp(transpSemitones);
  setDisplay(null);
  updateGauge(0, 'silent');
  updateRefDisplay();

  // ── Toggles de features avanzadas ──
  if (domStrobeToggle) domStrobeToggle.addEventListener('click', () => {
    strobeOn = !strobeOn;
    domStrobeToggle.classList.toggle('active', strobeOn);
    if (domStrobe) domStrobe.hidden = !strobeOn;
  });
  if (domConservToggle) domConservToggle.addEventListener('click', () => {
    conservOn = !conservOn;
    domConservToggle.classList.toggle('active', conservOn);
    if (domConserv) domConserv.hidden = !conservOn;
    if (conservOn) updateConserv(lastNoteData);
  });
  drawHistory();

  // ── CUERDAS ──────────────────────────────────────────────────────────────────
  function wireThick(midi) {
    if (midi <= 30) return 5;
    if (midi <= 42) return 4;
    if (midi <= 52) return 3;
    if (midi <= 62) return 2;
    return 1;
  }

  function initStringPanel() {
    const aWrap = document.querySelector('.tm-afinador-wrap');
    const acBox = aWrap.querySelector('.ctrl-box.accent-box');
    const panel = document.createElement('div');
    panel.className = 'ctrl-box';
    panel.id = 'afin-strings-panel';
    const lbl = document.createElement('div');
    lbl.className = 'box-label';
    lbl.textContent = T('Cuerdas', 'Strings');
    const grid = document.createElement('div');
    grid.className = 'afin-strings';
    AFIN_STRINGS.forEach(s => {
      const item = document.createElement('div');
      item.className = 'afin-string-item';
      const wire = document.createElement('div');
      wire.className = 'afin-string-wire';
      wire.style.height = wireThick(s.midi) + 'px';
      const lname = document.createElement('div');
      lname.className = 'afin-string-name';
      lname.innerHTML = s.name + '<span class="afin-string-oct">' + s.oct + '</span>';
      const cEl = document.createElement('div');
      cEl.className = 'afin-string-cents';
      item.append(wire, lname, cEl);
      grid.appendChild(item);
      strItems.push(item);
    });
    panel.append(lbl, grid);
    acBox.insertAdjacentElement('afterend', panel);
  }

  function updateStringPanel(midiFloat) {
    let bIdx = 0, bDist = Infinity;
    for (let i = 0; i < AFIN_STRINGS.length; i++) {
      const d = Math.abs(midiFloat - AFIN_STRINGS[i].midi);
      if (d < bDist) { bDist = d; bIdx = i; }
    }
    strItems.forEach((item, i) => {
      const cEl = item.querySelector('.afin-string-cents');
      if (i === bIdx) {
        const c = Math.round((midiFloat - AFIN_STRINGS[i].midi) * 100);
        item.className = 'afin-string-item ' + (Math.abs(c) <= 5 ? 's-intune' : c < 0 ? 's-flat' : 's-sharp');
        cEl.textContent = (c > 0 ? '+' : '') + c + '¢';
      } else {
        item.className = 'afin-string-item';
        cEl.textContent = '';
      }
    });
  }

  function resetStringPanel() {
    strItems.forEach(item => {
      item.className = 'afin-string-item';
      item.querySelector('.afin-string-cents').textContent = '';
    });
  }

  if (AFIN_STRINGS && !strItems.length) initStringPanel();

  // ── FULLSCREEN ────────────────────────────────────────────────────────────────
  const afinWrap = document.querySelector('.tm-afinador-wrap');
  const fsBtn    = document.getElementById('afin-btn-fullscreen');
  const fsIcon   = document.getElementById('afin-fs-icon');
  const fsLabel  = fsBtn ? fsBtn.querySelector('.afin-fs-label') : null;
  let _isFullscreen = false;
  const FS_ENTER = '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>';
  const FS_EXIT  = '<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="10" y1="14" x2="3" y2="21"/><line x1="21" y1="3" x2="14" y2="10"/>';

  function setAfinFullscreen(on) {
    _isFullscreen = on;
    afinWrap.classList.toggle('is-fullscreen', on);
    document.body.classList.toggle('has-fullscreen', on);
    if (fsIcon)  fsIcon.innerHTML = on ? FS_EXIT : FS_ENTER;
    if (fsLabel) fsLabel.textContent = on ? T('Salir', 'Exit') : T('Pantalla completa', 'Fullscreen');
    if (fsBtn)   fsBtn.title = on ? T('Salir de pantalla completa', 'Exit fullscreen') : T('Pantalla completa', 'Fullscreen');
  }

  if (fsBtn) fsBtn.addEventListener('click', () => setAfinFullscreen(!_isFullscreen));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && _isFullscreen) setAfinFullscreen(false);
  });

})();
