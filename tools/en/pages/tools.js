const INSTRUMENTS = require('../instruments');
// /en/tools/ — hub. Lists only tools that have an English page.
module.exports = {
  path: '/en/tools/',
  esPath: '/herramientas/',
  lastmod: '2026-12-18',
  ogImage: '/assets/img/og-pages/og-en-tools.png',
  title: 'Free Music Tools: Metronome, Tuner, Chord & Scale Finder',
  description: 'Free online music tools that run in your browser: a metronome, a chromatic tuner, a tuning drone, and chord and scale finders. No install, no sign-up.',
  jsonld: [
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.teoriamusical.com.es/en/' },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.teoriamusical.com.es/en/tools/' },
      ],
    },
  ],
  main: `
  <nav class="tm-breadcrumb" aria-label="Breadcrumb">
    <div class="tm-container">
      <a href="/en/">Home</a><span class="tm-crumb-sep">›</span><span aria-current="page">Tools</span>
    </div>
  </nav>

<header class="tm-page-header"><div class="tm-container"><h1>Free Online Music Tools</h1><p class="tm-page-header-sub">They run in your browser. No install, no sign-up.</p></div></header>
<div class="tm-container tm-article-wrap">
  <article class="tm-article">

<div class="tm-grid-diccionario">
  <a href="/en/tools/metronome/" class="tm-card-dic">
    <div class="tm-card-dic-icono">♩</div>
    <div class="tm-card-dic-titulo">Online Metronome</div>
    <div class="tm-card-dic-desc">A free metronome with a drum machine, tap tempo, odd meters such as 7/8 and a speed trainer. It works on your phone.</div>
  </a>
  <a href="/en/tools/tuner/" class="tm-card-dic">
    <div class="tm-card-dic-icono">🎵</div>
    <div class="tm-card-dic-titulo">Online Tuner</div>
    <div class="tm-card-dic-desc">A free chromatic tuner for guitar, violin, ukulele, winds and more. It uses your microphone and handles transposing instruments.</div>
  </a>
  <a href="/en/tools/chord-finder/" class="tm-card-dic">
    <div class="tm-card-dic-icono" style="font-weight:700">C7</div>
    <div class="tm-card-dic-titulo">Chord Finder</div>
    <div class="tm-card-dic-desc">Pick the chord type, root and inversion and see it on the staff, the piano and the guitar, with its chord symbol and figured bass. Triads and seventh chords.</div>
  </a>
  <a href="/en/tools/scale-finder/" class="tm-card-dic">
    <div class="tm-card-dic-icono">𝄞</div>
    <div class="tm-card-dic-titulo">Scale Finder</div>
    <div class="tm-card-dic-desc">Fifteen scales on any tonic, from major and the four minor types to blues and Phrygian dominant, written on the staff with their key signature and shown on the piano and the guitar.</div>
  </a>
  <a href="/en/tools/drone/" class="tm-card-dic">
    <div class="tm-card-dic-icono">〰</div>
    <div class="tm-card-dic-titulo">Tuning Drone</div>
    <div class="tm-card-dic-desc">A sustained note for tuning by ear, alone or with a fifth and a third. Pick your instrument and the note you read, and it plays the concert pitch.</div>
  </a>
</div>

<h2>Tuners by instrument</h2>
<div class="tm-grid-diccionario">
${INSTRUMENTS.map(i => `  <a href="/en/tools/tuner/${i.slug}/" class="tm-card-dic"><div class="tm-card-dic-titulo">${i.label}</div><div class="tm-card-dic-desc">${i.desc}.</div></a>`).join('\n')}
</div>

  </article>
</div>`,
};
