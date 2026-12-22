// /en/tools/tuner/ — English edition of /herramientas/afinador/.
// The tool panel comes from the Spanish page at build time and is translated with PANEL.
// afinador.js switches to letter names (C D E…) and English texts when <html lang="en">.
const fs = require('fs');
const INSTRUMENTS = require('../instruments');
const path = require('path');

const ES = fs.readFileSync(path.resolve(__dirname, '..', '..', '..', 'herramientas', 'afinador', 'index.html'), 'utf8');
const cut = (a, b, from = 0) => { const i = ES.indexOf(a, from), j = ES.indexOf(b, i); if (i < 0 || j < 0) throw new Error('tuner: marker not found ' + a); return ES.slice(i, j); };

let panel = cut('<div class="tm-afinador-wrap afin-general">', '</div><!-- /wrap -->') + '</div><!-- /wrap -->';
const PANEL = [
  ['<div class="afin-title">Afinador</div>', '<div class="afin-title">Tuner</div>'],
  ['title="Pantalla completa" aria-label="Pantalla completa"', 'title="Fullscreen" aria-label="Fullscreen"'],
  ['<span class="afin-fs-label">Pantalla completa</span>', '<span class="afin-fs-label">Fullscreen</span>'],
  ['<div class="box-label">Afinación</div>', '<div class="box-label">Tuning</div>'],
  ['<div class="note-col-label">Nota real</div>', '<div class="note-col-label">Sounding note</div>'],
  ['<div class="note-col-label">Nota escrita</div>', '<div class="note-col-label">Written note</div>'],
  ['<span id="mic-label">Activar</span>', '<span id="mic-label">Start</span>'],
  ['<span class="afin-conf-lbl">Señal</span>', '<span class="afin-conf-lbl">Signal</span>'],
  ['<span class="afin-conf-lbl">Confianza</span>', '<span class="afin-conf-lbl">Confidence</span>'],
  ['<div class="box-label">Referencia A4</div>', '<div class="box-label">A4 reference</div>'],
  ['<span class="ref-label">La4 =</span>', '<span class="ref-label">A4 =</span>'],
  ['id="ref-value">442 Hz</span>', 'id="ref-value">440 Hz</span>'],
  ['<div class="box-label">Transposición a mano</div>', '<div class="box-label">Manual transposition</div>'],
  ['<label class="afin-instr-lbl" for="afin-instr">Instrumento</label>', '<label class="afin-instr-lbl" for="afin-instr">Instrument</label>'],
  ['<option value="">Cromático (todos)</option>', '<option value="">Chromatic (all)</option>'],
  ['<div class="box-label">Notas de referencia — pulsa para escuchar</div>', '<div class="box-label">Reference notes — tap to listen</div>'],
  ['<div class="box-label">Información</div>', '<div class="box-label">Info</div>'],
  ['<span class="stat-lbl">Nota</span>', '<span class="stat-lbl">Note</span>'],
  ['<div class="box-label">Análisis de afinación</div>', '<div class="box-label">Tuning analysis</div>'],
  ['aria-label="Histórico de desviación en cents"', 'aria-label="History of the deviation in cents"'],
  ['>Desviación (¢) en los últimos segundos · la línea central es la afinación correcta<', '>Deviation (¢) over the last few seconds · the center line is perfect tuning<'],
  ['>Modo estroboscópico</span>', '>Strobe mode</span>'],
  ['>Afina hasta que las bandas se <strong>detengan</strong> y se pongan <strong>verdes</strong>. Si se mueven a la derecha, la nota está alta; a la izquierda, baja. Cuanto más cerca de afinar, más despacio van.<',
   '>Tune until the bands <strong>stop</strong> and turn <strong>green</strong>. If they drift to the right, the note is sharp; to the left, flat. The closer you get, the slower they move.<'],
  ['<div class="box-label">Modo conservatorio</div>', '<div class="box-label">Note explainer</div>'],
  ['>Explicar la nota</span>', '>Explain the note</span>'],
  ['>Toca o canta una nota: aquí se explicará su nombre, frecuencia, alteración y octava.<', '>Play or sing a note: its name, frequency, accidental and octave will be explained here.<'],
];
for (const [a, b] of PANEL) {
  if (!panel.includes(a)) throw new Error('tuner panel: not found: ' + a);
  panel = panel.split(a).join(b);
}
const left = panel.replace(/<[^>]+>/g, ' ').match(/\S*[áéíóúñ¿¡]\S*/gi);
if (left) throw new Error('tuner panel: Spanish text left: ' + left.join(', '));
const attrs = [...panel.matchAll(/(?:title|aria-label)="([^"]*)"/g)].map(m => m[1]).filter(t => /[áéíóúñ¿¡]|\b(de|del|la|el|los|las|para)\b/i.test(t));
if (attrs.length) throw new Error('tuner panel: Spanish attribute: ' + attrs.join(' | '));

const STYLE = cut('<style>', '</style>', ES.indexOf('<article class="tm-article">')) + '</style>';
const A = ES.match(/afinador\.js\?v=([0-9a-f]+)/)[1];

const FAQ = [
  ['How does the online tuner work?',
    'Press the microphone button and allow audio access in your browser. When you play a note, the tuner detects the musical note (C, D, E…) and how many cents it is from perfect tuning. Adjust the tension until the meter is centered at 0¢.'],
  ['Is this tuner free?',
    'Yes, it is 100% free. There are no subscriptions, payments or downloads, and no limit on use. It runs in your browser, on a phone or a computer.'],
  ['Which instruments can I tune?',
    'Any instrument that produces a tone with a clear fundamental: guitar, bass, violin, viola, cello, ukulele, mandolin, flute, oboe, trumpet, clarinet and more. For transposing instruments (B♭ clarinet, E♭ alto saxophone…) choose yours from the menu to see the written note and the sounding note at the same time.'],
  ['What are cents, and what are they for?',
    'A cent is one hundredth of a half step (semitone). The tuner shows how many cents the note is from perfect tuning, on a scale from −50¢ to +50¢. A negative value means the note is flat, so tighten the string. A positive value means it is sharp, so loosen it. Perfect tuning is 0¢.'],
  ['Can I change the reference A?',
    'Yes. Above the needle you can tap 440 or 442, or set A4 in steps of 1 Hz. The tuner starts at 440 Hz and remembers your choice. Most ensembles use a value between 435 Hz and 450 Hz: the international standard is 440 Hz, but many orchestras use 442 Hz or 443 Hz. The tuner also goes down to 390 Hz and up to 480 Hz, which covers Baroque pitch (about 415 Hz). Change the value before you start tuning.'],
  ['Does it work on a phone?',
    'Yes. It works in Chrome, Safari, Edge and Firefox on Android, iPhone, Windows and Mac. The browser only needs access to the device’s microphone.'],
];
const faqHtml = FAQ.map(([q, a]) => `        <div class="tm-faq-item">
          <div class="tm-faq-q">${q}</div>
          <div class="tm-faq-a">${a}</div>
        </div>`).join('\n');
const stripTags = s => s.replace(/<[^>]+>/g, '');

const TITLE = 'Free Online Chromatic Tuner — Guitar, Violin, Ukulele & More';
const DESC = 'Free online chromatic tuner for guitar, bass, violin, ukulele, winds and more. Uses your microphone, shows cents and handles transposing instruments. No install, no sign-up.';

module.exports = {
  path: '/en/tools/tuner/',
  esPath: '/herramientas/afinador/',
  lastmod: '2026-12-22',
  styles: ['/assets/tools/tools.css'],
  title: TITLE,
  description: DESC,
  ogImage: '/assets/img/og-pages/og-en-tuner.png',
  jsonld: [
    {
      '@context': 'https://schema.org', '@type': 'SoftwareApplication',
      name: 'Online Tuner', description: 'Free online chromatic tuner: tune with your device’s microphone or listen to reference tones. No sign-up and no installation.',
      url: 'https://www.teoriamusical.com.es/en/tools/tuner/', applicationCategory: 'MusicApplication', operatingSystem: 'Web', inLanguage: 'en',
      isAccessibleForFree: true, datePublished: '2026-11-05', dateModified: '2026-12-22',
      featureList: [
        'Real-time automatic note detection with the YIN algorithm', 'Cents meter from −50¢ to +50¢', 'Adjustable A4 reference (usually 435–450 Hz; technically 390–480 Hz)',
        'Transposing instruments (clarinet, trumpet, saxophone…) with written and sounding notes', 'Reference tones for tuning by ear without a microphone',
        'Note names as letters (C D E F G A B)', 'Strobe mode and a stability history', 'Free, no installation'],
      author: { '@type': 'Person', name: 'Eduardo Escrig Zomeño', url: 'https://www.teoriamusical.com.es/en/about/' },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.teoriamusical.com.es/en/' },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.teoriamusical.com.es/en/tools/' },
        { '@type': 'ListItem', position: 3, name: 'Online Tuner', item: 'https://www.teoriamusical.com.es/en/tools/tuner/' },
      ],
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: stripTags(a) } })),
    },
  ],
  main: `
  <nav class="tm-breadcrumb" aria-label="Breadcrumb">
    <div class="tm-container">
      <a href="/en/">Home</a><span class="tm-crumb-sep">›</span><a href="/en/tools/">Tools</a><span class="tm-crumb-sep">›</span><span aria-current="page">Online Tuner</span>
    </div>
  </nav>

<header class="tm-page-header"><div class="tm-container"><h1>Free Online Tuner</h1></div></header>
<div class="tm-container tm-article-wrap">
  <article class="tm-article">
${STYLE}

${panel}
<script src="/assets/tools/afinador.js?v=${A}" defer></script>

<h2>A tuner for every instrument</h2>
<p>Choose your instrument from the menu at the top. For string instruments you see the open strings, and the one you are playing lights up. For transposing instruments you see the note that sounds and the note you read on the page at the same time. Each instrument also has its own page, with its tuning explained:</p>
<ul>
${INSTRUMENTS.map(i => `  <li><a href="/en/tools/tuner/${i.slug}/">${i.label}</a> — ${i.desc}</li>`).join('\n')}
</ul>

<section class="tm-seccion">
  <div class="tm-seccion-inner">
    <div class="tm-seccion-cabecera">
      <h2 class="tm-seccion-titulo">How does this <span>tuner</span> work?</h2>
    </div>

    <ol>
      <li><strong>Press “Start microphone”</strong> and accept the permission your browser asks for. The sound never leaves your device.</li>
      <li><strong>Play one long, clear note.</strong> You will see its name, its octave and how many cents off it is.</li>
      <li><strong>Adjust until you reach the green zone.</strong> Needle to the left: you are flat (tighten the string or shorten the tube). Needle to the right: you are sharp (loosen the string or lengthen the tube).</li>
    </ol>
  </div>
</section>

<section class="tm-seccion">
  <div class="tm-seccion-inner">
    <div class="tm-seccion-cabecera">
      <h2 class="tm-seccion-titulo">Understanding <span>tuning</span></h2>
    </div>
    <div class="tm-article">
      <h3>What is a cent?</h3>
      <p>The <strong>cent</strong> is the unit used to measure how far a note is from perfect tuning. A half step (semitone) is divided into <strong>100 cents</strong>, so an octave has 1,200. Most listeners can hardly hear differences smaller than about 5 cents, so this tuner calls a note “in tune” when it is within <strong>±5¢</strong>. The meter runs from −50¢ (half a half step flat) to +50¢ (half a half step sharp).</p>

      <h3>Frequency, hertz and pitch</h3>
      <p>The <strong>pitch</strong> of a sound depends on its <strong>frequency</strong>, measured in hertz (Hz): the more vibrations per second, the higher the sound. Every note has a specific frequency, and each octave up <strong>doubles</strong> it (A4 is 440 Hz; A5 is 880 Hz). The tuner converts the detected frequency into a note name and its deviation in cents. Octave numbers follow scientific pitch notation, in which middle C is C4.</p>

      <h3>A = 440 and calibration</h3>
      <p>The international standard sets <strong>A4 at 440 Hz</strong>, but it is not universal: many orchestras tune to 442 or 443 Hz to sound “brighter”, and early-music groups often use a <strong>Baroque pitch of 415 Hz</strong>. That is why the tuner lets you <strong>calibrate the A4 reference</strong>: set it before you begin so that it matches your ensemble.</p>

      <h3>Harmonics: why the fundamental matters</h3>
      <p>A real sound is not a single pure frequency. It is a <strong>fundamental</strong> (the one that gives the note its name) plus a series of higher <strong>harmonics</strong> that define the tone color. Simple tuners sometimes “jump” to a harmonic and show the wrong note. This tuner uses the <strong>YIN</strong> algorithm, which is robust against harmonics, to follow the fundamental even in rich or low sounds.</p>

      <h3>About accuracy</h3>
      <p>The real accuracy of any <em>microphone</em> tuner depends on the quality of the microphone, the background noise and how clean the sound is. Tested with exact tones, the detection engine (YIN) finds the frequency with an error of <strong>under about 1 cent across the musical range</strong> in clean-signal conditions; in real use, your microphone sets the limit. That is why there is a <strong>confidence indicator</strong>: if the signal is weak or noisy, the reading is not reliable, so move closer to the microphone and play a clear, sustained note. The <strong>stability history</strong> shows whether you hold the pitch or waver, which is very useful for voice and strings.</p>
      <p>To learn to play in tune without watching the needle, practice with the <a href="/en/tools/drone/">tuning drone</a>: a sustained note you play over, so you can hear whether you are in tune with it.</p>
    </div>
  </div>
</section>

<section class="tm-seccion">
  <div class="tm-seccion-inner">
    <h2>Open-string notes on the guitar</h2>
    <p>With A4 at 440 Hz, these are the notes and frequencies of the open strings. To find them on the fretboard, see the <a href="/en/music-dictionary/instruments/guitar-notes/">guitar notes</a>.</p>
    <div class="tm-table-wrap"><table class="tm-table">
      <thead><tr><th>String</th><th>Note</th><th>Frequency</th></tr></thead>
      <tbody>
        <tr><td>6th</td><td>E2</td><td>82.4 Hz</td></tr>
        <tr><td>5th</td><td>A2</td><td>110.0 Hz</td></tr>
        <tr><td>4th</td><td>D3</td><td>146.8 Hz</td></tr>
        <tr><td>3rd</td><td>G3</td><td>196.0 Hz</td></tr>
        <tr><td>2nd</td><td>B3</td><td>246.9 Hz</td></tr>
        <tr><td>1st</td><td>E4</td><td>329.6 Hz</td></tr>
      </tbody>
    </table></div>
  </div>
</section>

<section class="tm-seccion">
  <div class="tm-seccion-inner">
    <div class="tm-seccion-cabecera">
      <h2 class="tm-seccion-titulo">Alternate <span>guitar tunings</span></h2>
    </div>
    <p style="text-align:center; max-width:680px; margin: 1rem auto 2rem auto;">The tuner detects any note chromatically, so it works with all of these tunings without changing any setting.</p>
    <div class="tm-table-wrap">
      <table class="tm-table">
        <thead>
          <tr><th>Tuning</th><th>6th–5th–4th–3rd–2nd–1st</th><th>Common use</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Standard</strong></td><td><code>E–A–D–G–B–E</code></td><td>Every style</td></tr>
          <tr><td><strong>Drop D</strong></td><td><code>D–A–D–G–B–E</code></td><td>Rock, metal, folk</td></tr>
          <tr><td><strong>Half step down</strong></td><td><code>E♭–A♭–D♭–G♭–B♭–E♭</code></td><td>Hendrix, Guns N' Roses</td></tr>
          <tr><td><strong>Open G</strong></td><td><code>D–G–D–G–B–D</code></td><td>Blues, slide, Keith Richards</td></tr>
          <tr><td><strong>DADGAD</strong></td><td><code>D–A–D–G–A–D</code></td><td>Celtic, folk, fingerstyle</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="tm-seccion">
  <div class="tm-seccion-inner">
    <div class="tm-seccion-cabecera">
      <h2 class="tm-seccion-titulo">Frequently <span>asked questions</span></h2>
    </div>
    <div>
      <div class="tm-faq-list">
${faqHtml}
      </div>
    </div>
  </div>
</section>

<p>Once your instrument is in tune, practice with a steady tempo using the <a href="/en/tools/metronome/">online metronome</a>. Good tuning and a firm tempo are the basis of any serious musical practice.</p>

</article>

</div>`,
};
