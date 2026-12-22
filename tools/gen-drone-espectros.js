#!/usr/bin/env node
/* Mide los armónicos de las muestras reales (assets/audio/) y escribe assets/js/drone-espectros.js.
   El drone no repite la grabación en bucle: reconstruye el timbre con estos armónicos, así la altura es exacta y el sonido no tiene cortes.
   De cada nota salen dos espectros (dos momentos de la muestra) para que el timbre se mueva despacio sin que se mueva la afinación.
   Uso: node tools/gen-drone-espectros.js   (necesita ffmpeg) */
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SR = 44100, N = 16384, MAXH = 40;
const PC = { C: 0, Cs: 1, D: 2, Ds: 3, E: 4, F: 5, Fs: 6, G: 7, Gs: 8, A: 9, As: 10, B: 11 };
// carpeta de assets/audio/ → semitonos entre el nombre del archivo (nota escrita) y lo que suena, medidos en las muestras.
// Solo instrumentos de sonido mantenido: en los de cuerda pulsada, el piano y la percusión el sonido se apaga y no hay timbre estable que medir.
const INSTR = {
  violin: 0, viola: 0, violonchelo: 0, contrabajo: -12,
  flautin: 12, flauta: 0, oboe: 0, 'corno-ingles': -7, clarinete: -2, 'clarinete-alto': -9, 'clarinete-bajo': -14, 'clarinete-contrabajo': -26, fagot: 0, contrafagot: -12,
  'saxofon-soprano': -2, saxofon: -9, 'saxofon-tenor': -14,
  trompeta: -2, fliscorno: -2, trompa: -7, trombon: 0, 'trombon-bajo': 0, bombardino: 0, tuba: 0
};
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= n; len <<= 1) for (let i = 0; i < n; i += len) for (let k = 0; k < len / 2; k++) {
    const a = -2 * Math.PI * k / len, c = Math.cos(a), s = Math.sin(a), p = i + k, q = p + len / 2;
    const xr = re[q] * c - im[q] * s, xi = re[q] * s + im[q] * c;
    re[q] = re[p] - xr; im[q] = im[p] - xi; re[p] += xr; im[p] += xi;
  }
}
function espectro(pcm, ini, f0) {
  const re = new Float64Array(N), im = new Float64Array(N);
  for (let i = 0; i < N; i++) re[i] = (pcm[ini + i] || 0) * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / N));
  fft(re, im);
  const pot = k => re[k] * re[k] + im[k] * im[k], bin = SR / N;
  // fundamental real de la muestra: el máximo de la suma de armónicos a ±40 cents
  let mejor = f0, max = -1;
  for (let c = -40; c <= 40; c++) { const f = f0 * 2 ** (c / 1200); let s = 0; for (let h = 1; h <= 8; h++) s += Math.sqrt(pot(Math.round(h * f / bin))); if (s > max) { max = s; mejor = f; } }
  const out = [];
  for (let h = 1; h <= MAXH && h * mejor < 14000; h++) {
    const c = h * mejor / bin, w = Math.max(3, Math.min(c * 0.012, mejor / bin * 0.4)); let s = 0;
    for (let k = Math.ceil(c - w); k <= c + w; k++) s += pot(k);
    out.push(Math.sqrt(s));
  }
  const m = Math.max(...out);
  const r = out.map(x => +(x / m).toFixed(3));
  while (r.length > 1 && r[r.length - 1] < 0.004) r.pop();
  return { r, desvio: Math.round(1200 * Math.log2(mejor / f0)) };
}
const datos = {}; let peor = 0;
for (const [id, dif] of Object.entries(INSTR)) {
  const midiDe = f => { const [, l, o] = f.match(/^([A-G]s?)(\d)\.mp3$/); return PC[l] + 12 * (+o + 1) + dif; };
  const todas = fs.readdirSync(path.join(ROOT, 'assets/audio', id)).filter(f => /^[A-G]s?\d\.mp3$/.test(f)).map(f => [midiDe(f), f]).filter(x => x[0] <= 90).sort((a, b) => a[0] - b[0]);
  const n = Math.max(2, Math.round((todas[todas.length - 1][0] - todas[0][0]) / 5) + 1), usar = [...new Set(Array.from({ length: n }, (_, i) => todas[Math.round(i * (todas.length - 1) / (n - 1))]))];
  datos[id] = usar.map(([midi, f]) => {
    const f0 = 440 * 2 ** ((midi - 69) / 12);
    const b = execFileSync('ffmpeg', ['-v', 'error', '-i', path.join(ROOT, 'assets/audio', id, f), '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1e9 });
    const pcm = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~3)));
    const max = pcm.reduce((m, x) => Math.max(m, Math.abs(x)), 0), ini = pcm.findIndex(x => Math.abs(x) > max * 0.1); // algunas muestras empiezan con silencio
    let fin = pcm.length - 1; while (Math.abs(pcm[fin]) < max * 0.1) fin--;
    const hueco = Math.max(0, fin - ini - N), A = espectro(pcm, ini + Math.round(Math.min(SR * 0.2, hueco * 0.3)), f0), B = espectro(pcm, ini + Math.round(Math.min(SR * 0.7, hueco * 0.7)), f0);
    peor = Math.max(peor, Math.abs(A.desvio)); if (Math.abs(A.desvio) > 30) console.log('  revisar', id, f, 'desvío', A.desvio);
    return Math.abs(A.desvio) > 35 ? null : [midi, A.r, B.r]; // muestra desafinada o mal rotulada (fagot G5): fuera
  }).filter(Boolean);
  console.log(id.padEnd(21), datos[id].length, 'notas', datos[id][0][0] + '–' + datos[id][datos[id].length - 1][0]);
}
fs.writeFileSync(path.join(ROOT, 'assets/js/drone-espectros.js'),
  '/* Generado por tools/gen-drone-espectros.js: armónicos medidos en las muestras de assets/audio/. No editar a mano. */\nwindow.tmDroneEspectros=' + JSON.stringify(datos).replace(/\b0\./g, '.') + ';\n');
