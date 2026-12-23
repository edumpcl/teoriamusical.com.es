const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/instruments/viola-notes/',
  esPath: '/diccionario-musical/notas-de-la-viola/',
  title: 'Viola Notes: Open Strings, Alto Clef and First Position',
  description: 'Viola notes: the four strings (C3, G3, D4, A4) tuned in 5ths, why it reads alto clef, first-position notes and why one note has several places.',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'Viola Notes',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Notes on the Instruments', '/diccionario-musical/notas-en-los-instrumentos/']],
  dateModified: '2026-12-22',
  scripts: ['tm-pent-nota', 'digitaciones-viola-engine'],
  body: `
<p>The <strong>viola</strong> is the alto voice of the bowed strings: like a slightly larger <a href="/diccionario-musical/notas-del-violin/">violin</a> pitched a <strong>perfect 5th lower</strong>, with a darker, more velvety tone. It shares the essentials with the violin (<strong>four strings</strong>, no frets, played with a bow) but has two features of its own: a <strong>low C string</strong> that the violin does not have and, above all, its <strong>alto clef</strong>, which hardly any other orchestral instrument reads every day. On this page you will find its notes, how it is tuned and where each note falls on the fingerboard.</p>

<div class="tm-instr-top">
<p><strong>Pick a note</strong> using the buttons below the instrument and the diagram shows on the viola <strong>where to press the string</strong> and at what point along its length, with its sound and its place on the staff (in alto clef). It runs from each open string up to its <strong>octave</strong> (from C3 to A5), with every sharp and flat, and you can hear it <strong>bowed or pizzicato</strong>. Because it has no frets, <strong>one note lives in several places</strong>: the diagram lights up <strong>all of them</strong>, and the player chooses.</p>

<div id="tmviola"></div>
<!--TM-SCRIPTS-->
<script>if(window.tmViolaEngine)tmViolaEngine("tmviola");</script>
</div>

<figure style="margin:18px auto;max-width:240px;text-align:center;">
<picture><source type="image/webp" srcset="/assets/img/viola/instrumento.webp"><img src="/assets/img/viola/instrumento.jpg" width="687" height="1094" loading="lazy" alt="A viola seen from the front and from the side: body, four strings, fretless neck and pegbox" style="max-width:100%;height:auto;border:1px solid #e8e0cc;border-radius:8px;background:#fff;padding:8px"></picture>
<figcaption style="font-size:.85rem;color:#686868;margin-top:6px">A viola, front and side. Photo by <a href="https://commons.wikimedia.org/wiki/File:Bratsche.jpg" rel="nofollow">Just plain Bill</a>, public domain, via Wikimedia Commons.</figcaption>
</figure>

<div class="tm-table-wrap"><table class="tm-table">
<caption style="caption-side:top;text-align:left;font-weight:600;padding:0 0 8px">The viola at a glance</caption>
<tbody>
<tr><th scope="row">Family</th><td>Bowed strings</td></tr>
<tr><th scope="row">Open strings</th><td>C3 · G3 · D4 · A4 (tuned in <strong>perfect 5ths</strong>)</td></tr>
<tr><th scope="row">Pitch</th><td>C (not a transposing instrument)</td></tr>
<tr><th scope="row">Transposition</th><td>None: it sounds as written</td></tr>
<tr><th scope="row">Range</th><td>C3 to about E6 (higher in the upper positions)</td></tr>
<tr><th scope="row">Mechanism</th><td>No frets: the finger sets the pitch, guided by the ear</td></tr>
<tr><th scope="row">Clef</th><td><strong>Alto clef</strong> (C clef on the 3rd line); treble clef for high passages</td></tr>
</tbody>
</table></div>

<h2>The four strings: C, G, D, A</h2>

<p>The viola has <strong>four strings</strong>, and these four open notes are the basis of everything:</p>

<div class="tm-table-wrap"><table class="tm-table">
<thead><tr><th>String</th><th>Note</th><th>Frequency</th><th>Character</th></tr></thead>
<tbody>
<tr><td>4th (thickest)</td><td><strong>C3</strong></td><td>130.8 Hz</td><td>Low and dark: the viola's own voice</td></tr>
<tr><td>3rd</td><td><strong>G3</strong></td><td>196 Hz</td><td>Warm, with body</td></tr>
<tr><td>2nd</td><td><strong>D4</strong></td><td>293.7 Hz</td><td>Middle, singing</td></tr>
<tr><td>1st (thinnest)</td><td><strong>A4</strong></td><td>440 Hz</td><td>Clear, the brightest</td></tr>
</tbody>
</table></div>

<p>Like the violin, the viola is tuned in <strong>perfect 5ths</strong>: from C to G, from G to D, from D to A. In fact its three upper strings (<strong>G, D, A</strong>) are the three lower strings of the violin; the difference is at the ends: the viola <strong>gains</strong> a low string, the <strong>C</strong>, and <strong>loses</strong> the violin's highest string, the E. That is why it sounds a 5th lower and darker.</p>

<p>That <strong>low C</strong> is its trademark: it is a note no violin can play, and it gives the viola its unmistakable color in the middle of the harmony. To tune, start from <strong>A4 (440 Hz)</strong> and set the other strings in 5ths; you can check yourself with the <a href="/herramientas/afinador/viola/">viola tuner</a>.</p>

<h2>Alto clef: why the viola reads differently</h2>

<p>If one thing defines the viola on paper, it is its clef. Most music is written in <a href="/diccionario-musical/claves-musicales/clave-de-sol/">treble clef</a> (high instruments) or <a href="/diccionario-musical/claves-musicales/clave-de-fa/">bass clef</a> (low ones). The viola sits right in the middle, so it uses a third one: the <a href="/diccionario-musical/claves-musicales/clave-de-do/"><strong>C clef on the 3rd line</strong></a>, also called the <strong>alto clef</strong>. Middle C (C4) sits on the middle line.</p>

<p>The reason is practical: the viola's range falls between the two common clefs, and writing it in treble or bass would fill the part with <strong>ledger lines</strong>. The alto clef puts its central register comfortably on the staff (UK: stave). It is practically the only modern instrument that regularly uses this C clef on the 3rd line (cellos, bassoons and trombones only turn to the C clef on the 4th line, the tenor clef, for their high passages), to the point that this clef is associated with the viola. When the viola goes very high, the part switches briefly to <strong>treble clef</strong> to avoid piling up ledger lines above the staff.</p>

<h2>Why the viola has no frets</h2>

<p>Like the violin, the viola has <strong>no frets</strong>: the note is the exact point where the finger shortens the string, and that is decided by the <strong>ear</strong>, not by a metal bar. The note is not <em>found</em>, it is <strong>built</strong>. That gives it its expressive tools:</p>

<ul>
  <li><strong><a href="/diccionario-musical/efectos-de-ejecucion/vibrato/">Vibrato</a></strong>: the finger oscillates and the note "breathes".</li>
  <li><strong>Expressive intonation</strong>: a note can be adjusted to its context, impossible on a fixed-pitch instrument.</li>
  <li><strong><a href="/diccionario-musical/efectos-de-ejecucion/glissando/">Glissando</a></strong>: sliding between two notes with no steps.</li>
</ul>

<p>As on the violin, beginners are given reference <strong>stickers</strong> on the neck, which are removed when the ear takes over.</p>

<h2>First position: the notes that come without moving the hand</h2>

<p>The left hand travels along the neck in <strong>positions</strong>. In <strong>first position</strong> the hand sits next to the nut and each string gives <strong>five notes</strong> (the open string plus four fingers). The natural pattern is the one below, with a <strong>half step</strong> between the 2nd and 3rd fingers on every string and a <strong>whole step</strong> between the other neighboring fingers:</p>

<div class="tm-table-wrap"><table class="tm-table">
<thead><tr><th>String</th><th>Open</th><th>1st finger</th><th>2nd finger</th><th>3rd finger</th><th>4th finger</th></tr></thead>
<tbody>
<tr><td><strong>C</strong></td><td>C3</td><td>D3</td><td>E3</td><td>F3</td><td>G3</td></tr>
<tr><td><strong>G</strong></td><td>G3</td><td>A3</td><td>B3</td><td>C4</td><td>D4</td></tr>
<tr><td><strong>D</strong></td><td>D4</td><td>E4</td><td>F♯4</td><td>G4</td><td>A4</td></tr>
<tr><td><strong>A</strong></td><td>A4</td><td>B4</td><td>C♯5</td><td>D5</td><td>E5</td></tr>
</tbody>
</table></div>

<p>This is not a law: by moving the fingers you get whatever sharps and flats are missing, and to go higher you <strong>change position</strong> (the hand moves up toward the bridge). The octave of each open string falls exactly at the <strong>middle of the vibrating string</strong>, a point that can be located with certainty (the octave of A4 is A5). Above that, in the upper positions, the notes get so close together that the hand must be very precise.</p>

<p>You can find all of these notes in the <a href="#tmviola">diagram at the top of the page</a>.</p>

<h2>The same note in several places</h2>

<p>Because the strings overlap, <strong>G3</strong> can be played on the <strong>open G string</strong> or with the <strong>4th finger on the C string</strong>; the same goes for D4 and A4. It is the same pitch, but it <strong>does not sound the same</strong>:</p>

<ul>
  <li><strong>Open</strong>, the string vibrates freely: <strong>brighter and more powerful</strong>, but with no vibrato.</li>
  <li><strong>Stopped</strong> (pressed by a finger): <strong>warmer</strong>, more even with the neighboring notes, and it allows vibrato.</li>
</ul>

<p>So choosing where to play a note is a <strong>musical decision</strong>, not a whim: the player picks whichever the passage asks for.</p>

<h2>Bow, pizzicato, double stops and harmonics</h2>

<p>The normal way to play is <strong>with the bow</strong> (<em>arco</em>), drawing it across the string for a sustained sound. But it is not the only way:</p>

<ul>
  <li><strong>Pizzicato</strong>: the string is <strong>plucked</strong> with a finger; the sound is short and percussive.</li>
  <li><strong>Double stops</strong>: the bow can sound <strong>two strings at once</strong>; with three or four, "broken" chords are played.</li>
  <li><strong>Harmonics</strong>: touching the string very lightly gives high, flute-like sounds, the <a href="/diccionario-musical/serie-armonica/">harmonics of the series</a>.</li>
</ul>

<h2>The viola in the orchestra and its family</h2>

<p>The viola is the <strong>inner voice</strong> par excellence: in the orchestra and the <strong>string quartet</strong> it rarely carries the main melody, but it <strong>fills in the harmony</strong> and gives the group body and warmth, between the violins (high) and the <strong>cellos</strong> (low). Without it the strings sound hollow in the middle.</p>

<p>It belongs to the bowed-string family, which is very consistent because almost all of its members are tuned in <strong>5ths</strong>: the <a href="/diccionario-musical/notas-del-violin/">violin</a> (the highest), the <strong>viola</strong> (a 5th lower), the <a href="/diccionario-musical/notas-del-violonchelo/"><strong>cello</strong></a> (an octave below the viola, also C–G–D–A) and, as the exception, the <a href="/diccionario-musical/notas-del-contrabajo/"><strong>double bass</strong></a>, tuned in <strong>4ths</strong>. The viola and the cello play the same four open notes (C·G·D·A), an octave apart. In the <strong>concert band</strong> the viola hardly appears; of the bowed strings, the ones with a place in the band are the <a href="/diccionario-musical/notas-del-violonchelo/">cello</a> (in symphonic bands) and above all the <strong>double bass</strong>.</p>

<p>Its role explains its character: while the violin <strong>cuts</strong> over the orchestra, the viola <strong>fills the middle register</strong>, with a warm, slightly veiled color that is often noticed more when it is missing than when it is there. A curious note: many violists <strong>started on the violin</strong> and switched later, because the basic technique is the same and alto clef is learned along the way.</p>

<h2>The parts of the viola</h2>

<p>Although this page is about the notes, it helps to know the names of the parts, because they come up constantly when talking about the instrument:</p>

<figure style="margin:16px auto;max-width:320px;text-align:center;">
<picture><source type="image/webp" srcset="/assets/img/viola/partes.webp"><img src="/assets/img/viola/partes.jpg" width="853" height="1069" loading="lazy" alt="Diagram of a viola with its parts labeled: scroll, pegbox, nut, neck, fingerboard, f-holes, bridge, tailpiece and chinrest" style="max-width:100%;height:auto"></picture>
<figcaption style="font-size:.85rem;color:#686868;margin-top:6px">The parts of the viola. Photo by <a href="https://commons.wikimedia.org/wiki/File:Bratsche.jpg" rel="nofollow">Just plain Bill</a>, public domain.</figcaption>
</figure>

<ul>
  <li><strong>Scroll and pegbox:</strong> the top end; the pegbox holds the <strong>pegs</strong>, which tighten the strings to tune them.</li>
  <li><strong>Nut:</strong> the small grooved piece where the strings start: it marks the beginning of the vibrating length.</li>
  <li><strong>Neck and fingerboard:</strong> the neck is the handle; on top of it is the <strong>fingerboard</strong>, the dark, fretless board where the notes are stopped.</li>
  <li><strong>F-holes:</strong> the two "f"-shaped openings that let the sound out of the body.</li>
  <li><strong>Bridge:</strong> the small piece that holds the strings above the top plate and passes their vibration to the body; it marks the end of the vibrating length.</li>
  <li><strong>Tailpiece and chinrest:</strong> the tailpiece anchors the strings at the bottom; the chinrest is where the player rests the chin.</li>
</ul>

<h2>What size is a viola?</h2>

<p>Violin and viola work <strong>differently</strong> here. The violin has <strong>standardized sizes</strong>: the adult size is <strong>4/4</strong> ("full size", body about 35.5 cm or 14 in) and, for children, there are ever smaller fractions (<strong>3/4, 1/2, 1/4, 1/8, 1/16</strong>) chosen by arm length. All of them are "the same violin" at a different scale.</p>

<p>The viola <strong>has no 4/4</strong>. Its size <em>is</em> the length of its <strong>body</strong>, measured in <strong>inches</strong>. Shops list them from about <strong>12"</strong> (for children) to <strong>16½"</strong>, with 12½", 13", 14", 15", 15½", <strong>15¾"</strong> and 16" in between: the steps are so fine (there is even a 15¾") that it is clear there is no single size.</p>

<div class="tm-table-wrap"><table class="tm-table">
<thead><tr><th>Instrument</th><th>How size is measured</th><th>Adult size</th></tr></thead>
<tbody>
<tr><td>Violin</td><td>Fractions: 1/16 · 1/8 · 1/4 · 1/2 · 3/4 · <strong>4/4</strong></td><td>4/4 ≈ 35.5 cm (14 in) body</td></tr>
<tr><td><strong>Viola</strong></td><td>Body length, in <strong>inches</strong> (12" – 16½")</td><td>Adult: <strong>15½"–16½"</strong> (≈ 39–42 cm)</td></tr>
</tbody>
</table></div>

<p>Why does the viola have no fixed size? <strong>Physics</strong>. To sound as full as a violin a 5th lower, it would have to be almost <strong>50% larger</strong> (a body of about 50 cm), but then it would be <strong>impossible to play under the chin</strong>. So every viola is a <strong>compromise</strong> between sound and comfort: the larger it is, the lower and rounder it sounds, but the harder it is to handle. The player chooses according to arm length and the sound wanted, and small violas for children are measured the same way, in inches.</p>

<h2>Common mistakes when learning viola notes</h2>

<ul>
  <li><strong>Reading it in treble clef.</strong> The viola uses the <a href="/diccionario-musical/claves-musicales/clave-de-do/">alto clef</a>; reading it like a violin throws every note off.</li>
  <li><strong>Thinking the stickers are frets.</strong> They are a temporary reference; the ear decides the note.</li>
  <li><strong>Treating it as just a big violin.</strong> It shares the technique, but its C string, its size and its clef make it an instrument of its own.</li>
  <li><strong>Thinking each note is in only one place.</strong> G3, D4 and A4 are in two places each, and they sound different depending on where they are played.</li>
</ul>

<h2>In short</h2>

<ul>
  <li>The viola has <strong>four strings</strong> (C3, G3, D4, A4) in <strong>perfect 5ths</strong>: like the violin but a 5th lower, with C instead of E.</li>
  <li>Its <strong>C string</strong> and its <strong>alto clef</strong> are its trademarks.</li>
  <li>It has <strong>no frets</strong>: the note is built by ear (hence the vibrato).</li>
  <li>The <strong>same note</strong> can be played in two places, and the player chooses.</li>
  <li>It does <strong>not transpose</strong> and is the <strong>inner voice</strong> of the strings.</li>
</ul>

<aside class="tm-nombres">
  <h3>How it appears on the score</h3>
  <dl class="tm-nombres-lista">
    <div class="tm-nombres-par"><dt>Italian</dt><dd>viola</dd></div>
    <div class="tm-nombres-par"><dt>English</dt><dd>viola</dd></div>
    <div class="tm-nombres-par"><dt>German</dt><dd>Bratsche</dd></div>
    <div class="tm-nombres-par"><dt>French</dt><dd>alto</dd></div>
    <div class="tm-nombres-par"><dt>Score abbreviation</dt><dd>Vla.</dd></div>
  </dl>
  <p class="tm-nombres-pie">In French the viola is <em>alto</em>. If you read <em>alto</em> between the violin and the cello in a French score, it is the viola.</p>
  <p class="tm-nombres-pie">All of them, with their false friends, are in <a href="/diccionario-musical/nombres-de-los-instrumentos-en-otros-idiomas/">instrument names in other languages</a>.</p>
</aside>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
    <div class="tm-faq-item">
      <div class="tm-faq-q">What are the notes of the viola strings?</div>
      <div class="tm-faq-a">C3, G3, D4 and A4, from the thickest string to the thinnest, tuned in perfect 5ths. They are the same as the cello's (an octave higher) and three of them (G, D, A) are shared with the violin; the difference is that the viola has the low C string and lacks the violin's high E.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Why does the viola use alto clef?</div>
      <div class="tm-faq-a">Because its range falls right between treble clef (high) and bass clef (low), and writing it in either would fill it with ledger lines. The C clef on the 3rd line (alto clef) puts its central register on the staff. The viola is practically the only modern instrument that regularly uses this C clef on the 3rd line (cellos, bassoons and trombones only turn to the C clef on the 4th line); when it goes very high, the part switches briefly to treble clef.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What is the difference between the viola and the violin?</div>
      <div class="tm-faq-a">The viola is somewhat larger and sounds a 5th lower. It shares three strings with the violin (G, D, A) but adds a low C string and does not reach the violin's high E. It is also read in alto clef, not treble clef, and its tone is darker and more velvety. The technique is the same: four strings in 5ths, no frets, played with a bow.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Why can the same note be played in several places on the viola?</div>
      <div class="tm-faq-a">Because the strings overlap: G3 is the open G string and also the 4th finger on the C string; the same goes for D4 and A4. They do not sound the same: the open string is brighter but has no vibrato; stopped, it sounds warmer. The player chooses the one the passage asks for.</div>
    </div>
  </div>
</div>
</div>
</section>
`,
});
