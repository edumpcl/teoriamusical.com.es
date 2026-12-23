const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/instruments/piccolo-notes/',
  esPath: '/diccionario-musical/notas-del-flautin/',
  title: 'Piccolo Notes: Range, Octave Transposition, Fingerings',
  description: 'Piccolo notes: it sounds an octave higher than written (D4–C7 written, D5–C8 sounding), its registers and the flute fingerings it shares, no foot joint.',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'Piccolo Notes',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Notes on the Instruments', '/diccionario-musical/notas-en-los-instrumentos/']],
  dateModified: '2026-12-22',
  scripts: ['tm-pent-nota', 'digitaciones-flautin-engine'],
  body: `
<p>The <strong>piccolo</strong> is the highest voice of the whole orchestra: a flute of half the size that <strong>sounds an octave higher than written</strong>. Its fingerings are the same as the concert flute's, with one important difference: the piccolo <strong>has no foot joint</strong>. Below you will find its written and sounding range, its registers and how it compares with the flute.</p>

<div class="tm-instr-top">
<p><strong>Choose a note</strong> using the buttons below the instrument and you will see its fingering, the note on the staff and a <strong>real piccolo sound</strong> (an octave above written).</p>

<div id="tmflautin"></div>
<!--TM-SCRIPTS-->
<script>if(window.tmFlautinEngine)tmFlautinEngine("tmflautin");</script>

<p class="tm-embed-cap" style="font-size:.9rem;color:#686868">Boehm-system fingerings (the same as the flute). Sound: samples from the <a href="https://github.com/peastman/sso" rel="nofollow">Sonatina Symphonic Orchestra</a> (CC Sampling Plus). Want to tune up? Use the <a href="/herramientas/afinador/flautin/">piccolo tuner</a>.</p>
</div>

<figure style="margin:18px auto;text-align:center;">
<picture><source type="image/webp" srcset="/assets/img/flautin/instrumento.webp"><img src="/assets/img/flautin/instrumento.jpg" width="600" height="88" loading="lazy" alt="A piccolo with a grenadilla wood body and silver keys" style="max-width:100%;height:auto;border:1px solid #e8e0cc;border-radius:8px;background:#fff;padding:8px"></picture>
<figcaption style="font-size:.85rem;color:#686868;margin-top:6px">A piccolo with a grenadilla wood body. Photo by <a href="https://commons.wikimedia.org/wiki/File:Yamaha_Piccolo_YPC-81.png" rel="nofollow">Yamaha Corporation</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="nofollow">CC BY-SA 4.0</a>, via Wikimedia Commons.</figcaption>
</figure>

<div class="tm-table-wrap"><table class="tm-table">
<caption style="caption-side:top;text-align:left;font-weight:600;padding:0 0 8px">The piccolo at a glance</caption>
<tbody>
<tr><th scope="row">Family</th><td>Woodwind (edge-blown, no reed)</td></tr>
<tr><th scope="row">Pitch</th><td>C (octave transposing instrument)</td></tr>
<tr><th scope="row">Transposition</th><td>Yes: sounds an octave higher than written</td></tr>
<tr><th scope="row">Range</th><td>D4–C7 written (sounds D5–C8)</td></tr>
<tr><th scope="row">Mechanism</th><td>Keys (Boehm system), no foot joint</td></tr>
<tr><th scope="row">Clef</th><td>Treble</td></tr>
<tr><th scope="row">Also called</th><td>Flauto piccolo, ottavino (Italian)</td></tr>
</tbody>
</table></div>

<h2>Does the piccolo transpose?</h2>

<p>Yes, in the simplest possible way: <strong>by an octave</strong>. It is pitched in C, so a written C sounds as a C, only <strong>one octave higher</strong>. It is written this way to save ledger lines: if its part were written at sounding pitch, it would live permanently above the staff (UK: stave). It reads in <a href="/diccionario-musical/claves-musicales/clave-de-sol/">treble clef</a>, and it is the exact mirror image of the contrabassoon, which sounds an octave <em>below</em> what is written (see the <a href="/diccionario-musical/notas-del-fagot/">bassoon</a> page).</p>
<p>To see <strong>all the transposing instruments</strong> side by side and try the converter from written to sounding pitch, see the table of <a href="/diccionario-musical/instrumentos-transpositores/">transposing instruments</a>.</p>

<h2>Range and registers</h2>

<p>The standard written range runs from <strong>D4</strong> to <strong>C7</strong>, which at sounding pitch is <strong>D5–C8</strong>, reaching the top of the piano keyboard. It is divided into three registers:</p>

<div class="tm-tesitura-row" style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin:18px 0;">
  <figure class="tm-staff" style="margin:0;text-align:center;"><img src="/assets/img/notacion/tesituras/flautin-tesitura-grave.svg" width="176" height="195" alt="Low register of the piccolo: written D4 to B4" loading="lazy" decoding="async"><figcaption>Low (D4–B4)</figcaption></figure>
  <figure class="tm-staff" style="margin:0;text-align:center;"><img src="/assets/img/notacion/tesituras/flautin-tesitura-medio.svg" width="176" height="195" alt="Middle register of the piccolo: written C5 to B5" loading="lazy" decoding="async"><figcaption>Middle (C5–B5)</figcaption></figure>
  <figure class="tm-staff" style="margin:0;text-align:center;"><img src="/assets/img/notacion/tesituras/flautin-tesitura-agudo.svg" width="176" height="196" alt="High register of the piccolo: written C6 to C7" loading="lazy" decoding="async"><figcaption>High (C6–C7)</figcaption></figure>
</div>

<div class="tm-table-wrap"><table class="tm-table">
<thead><tr><th>Register</th><th>Written</th><th>Sounds (an octave higher)</th></tr></thead>
<tbody>
<tr><td>Low</td><td>D4–B4</td><td>D5–B5 · pale and sweet</td></tr>
<tr><td>Middle</td><td>C5–B5</td><td>C6–B6 · clear and bright</td></tr>
<tr><td>High</td><td>C6–C7</td><td>C7–C8 · piercing, heard over the whole tutti</td></tr>
</tbody>
</table></div>

<p>Octaves are in <a href="/diccionario-musical/indice-acustico/">scientific pitch notation</a> (C4 is middle C). The written D4 is the real lowest note: with no foot joint, the flute's C4 and C♯4 do not exist on the piccolo.</p>

<h2>Is the piccolo played like the flute?</h2>

<p>Yes: it uses the <strong>same Boehm system</strong> and <strong>the same fingerings</strong>, which is why flutists can double on piccolo without relearning the map of the fingers. There are two real differences:</p>

<ul>
  <li><strong>It has no foot joint.</strong> On the flute, the foot joint adds the C and C♯ keys for the right little finger; the piccolo's body ends after the right ring finger. That is why its lowest written note is <strong>D4</strong>.</li>
  <li><strong>The embouchure hole is much smaller</strong> and the bore is conical (the reverse of the flute's mostly cylindrical body): control of the air and the intonation is more demanding, especially in the high register. Orchestral piccolos are usually made of <strong>grenadilla wood</strong>; for bands and outdoor use there are plastic or metal models.</li>
</ul>

<div class="tm-table-wrap"><table class="tm-table">
<thead><tr><th>Instrument</th><th>What is written…</th></tr></thead>
<tbody>
<tr><td><a href="/diccionario-musical/notas-de-la-flauta-travesera/">Concert flute</a></td><td>…sounds as written (no transposition)</td></tr>
<tr><td><strong>Piccolo</strong></td><td>…sounds <strong>an octave higher</strong></td></tr>
</tbody>
</table></div>

<p>Counting accidentals, the piccolo produces <strong>35 different pitches</strong> in its standard range (the 37 of the <a href="/diccionario-musical/notas-de-la-flauta-travesera/">flute</a> minus the two of the foot joint).</p>

<h2>Piccolo fingerings</h2>

<p>The keys have the same names as on the flute: index, middle and ring fingers of each hand, the <strong>G♯</strong> lever, the <strong>E♭</strong> key and the two <strong>trill</strong> keys between the hands, plus the two left-thumb keys (B and B♭).</p>

<p>You can try the fingerings in the <a href="#tmflautin">diagram at the top of the page</a>.</p>

<h2>Common mistakes when learning piccolo notes</h2>

<ul>
  <li><strong>Treating it as "an easy flute".</strong> The finger map is the same, but the small embouchure forgives much less: the same note demands more precision of air than on the flute.</li>
  <li><strong>Forcing the high register.</strong> From written G6 upward the pitch easily goes sharp; fix it with air speed and angle, not by blowing harder.</li>
  <li><strong>Looking for the low C4.</strong> It is not there: with no foot joint, the piccolo ends at written D4. If a flute part goes below D4, that note cannot be played on piccolo.</li>
  <li><strong>Forgetting the octave when reading.</strong> A written A4 sounds A5: when you tune with the group or check against the piano, you must count the extra octave.</li>
</ul>

<h2>In short</h2>

<ul>
  <li>The piccolo is in <strong>C</strong> and transposes <strong>by an octave</strong>: it sounds an octave higher than written. It reads in <strong>treble clef</strong>.</li>
  <li>Written range <strong>D4–C7</strong> (sounding D5–C8): the highest voice of the orchestra, about <strong>35 pitches</strong>.</li>
  <li>It uses the <strong>same Boehm fingerings as the flute</strong>, but <strong>without a foot joint</strong>: no C4 or C♯4.</li>
  <li>Its challenge is not the fingers but the <strong>embouchure and intonation</strong>.</li>
</ul>

<aside class="tm-nombres">
  <h3>How it appears on the score</h3>
  <dl class="tm-nombres-lista">
    <div class="tm-nombres-par"><dt>Italian</dt><dd>ottavino (flauto piccolo)</dd></div>
    <div class="tm-nombres-par"><dt>English</dt><dd>piccolo</dd></div>
    <div class="tm-nombres-par"><dt>German</dt><dd>Piccoloflöte (kleine Flöte)</dd></div>
    <div class="tm-nombres-par"><dt>French</dt><dd>petite flûte</dd></div>
    <div class="tm-nombres-par"><dt>Score abbreviation</dt><dd>Picc. (Ott. in Italian scores)</dd></div>
  </dl>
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
      <div class="tm-faq-q">Is the piccolo a transposing instrument?</div>
      <div class="tm-faq-a">Yes, by an octave: it is in C and sounds an octave higher than written. It is written this way to avoid too many ledger lines, because at sounding pitch it would always live above the staff.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Why is it called piccolo?</div>
      <div class="tm-faq-a">Piccolo means "small" in Italian: the instrument began as the flauto piccolo, the little flute. In Italian scores it appears as ottavino, because it sounds an octave higher; in English it is simply the piccolo.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Does the piccolo have the same fingerings as the flute?</div>
      <div class="tm-faq-a">Yes: it uses the same Boehm system and the same finger map, so flutists double on piccolo without relearning anything. The difference is that it has no foot joint, so it lacks the C and C♯ keys of the right little finger: its lowest written note is D4.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What is the range of the piccolo?</div>
      <div class="tm-faq-a">Written, from D4 to C7; at sounding pitch, from D5 to C8, very close to the top of the piano. It is the highest instrument of the orchestra.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Why does the piccolo have no foot joint?</div>
      <div class="tm-faq-a">A foot joint would add very little (only the written C and C♯ below D) to an instrument designed to shine in the high register. The body ends after the right ring finger's key.</div>
    </div>
  </div>
</div>
</div>
</section>
`,
});
