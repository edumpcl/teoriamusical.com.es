const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/instruments/bass-clarinet-notes/',
  esPath: '/diccionario-musical/notas-del-clarinete-bajo/',
  title: 'Bass Clarinet Notes: Range, Transposition, Fingerings',
  description: 'Bass clarinet notes: pitched in B♭, it sounds a major 9th below written. Range (written E♭3–A6), the four registers and the Boehm fingerings it shares.',
  h1: 'Bass Clarinet Notes',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Notes on the Instruments', '/diccionario-musical/notas-en-los-instrumentos/']],
  dateModified: '2026-12-22',
  scripts: ['tm-pent-nota', 'digitaciones-clarinete-bajo-engine'],
  body: `
<p>The <strong>bass clarinet</strong> is the low voice of the clarinet family: a tube twice as long as the clarinet's, with a metal <strong>curved neck</strong> and an <strong>upturned metal bell</strong> that give it its unmistakable "wooden saxophone" silhouette. It is still an instrument <strong>in B♭</strong>, but it sounds a <strong>major 9th below</strong> the written note (an octave plus a whole step; UK: tone). This page gives its notes, its registers and what it shares with the clarinet. Its fingerings are the clarinet's.</p>

<div class="tm-instr-top">
<p><strong>Choose a note</strong> using the buttons below the instrument and you will see its fingering, the note on the staff and a <strong>real bass clarinet sound</strong>.</p>

<div id="tmcbajo"></div>
<!--TM-SCRIPTS-->
<script>if(window.tmClarineteBajoEngine)tmClarineteBajoEngine("tmcbajo");</script>

<p class="tm-embed-cap" style="font-size:.9rem;color:#686868">Boehm-system fingerings (the same as the clarinet, from the official Yamaha chart) plus the low E♭ key. Sound: samples from the <a href="https://philharmonia.co.uk/resources/sound-samples/" rel="nofollow">Philharmonia Orchestra</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/" rel="nofollow">CC BY-SA 3.0</a>). Want to tune up? Use the <a href="/herramientas/afinador/clarinete-bajo/">bass clarinet tuner</a>.</p>
</div>

<figure style="margin:18px auto;text-align:center;">
<picture><source type="image/webp" srcset="/assets/img/clarinete-bajo/instrumento.webp"><img src="/assets/img/clarinete-bajo/instrumento.jpg" width="93" height="380" loading="lazy" alt="A bass clarinet with a curved neck and an upturned metal bell" style="max-width:100%;height:auto;border:1px solid #e8e0cc;border-radius:8px;background:#fff;padding:8px"></picture>
<figcaption style="font-size:.85rem;color:#686868;margin-top:6px">A bass clarinet: curved neck and metal bell. Photo by <a href="https://commons.wikimedia.org/wiki/File:Yamaha_Bass_Clarinet_YCL-622II.jpg" rel="nofollow">Yamaha Corporation</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="nofollow">CC BY-SA 4.0</a>, via Wikimedia Commons.</figcaption>
</figure>

<div class="tm-table-wrap"><table class="tm-table">
<caption style="caption-side:top;text-align:left;font-weight:600;padding:0 0 8px">The bass clarinet at a glance</caption>
<tbody>
<tr><th scope="row">Family</th><td>Woodwind (single reed)</td></tr>
<tr><th scope="row">Pitch</th><td>B♭</td></tr>
<tr><th scope="row">Transposition</th><td>Yes: sounds a major 9th below written</td></tr>
<tr><th scope="row">Range</th><td>Written E♭3–A6 (sounding C♯2–G5); low-C models reach written C3 (sounding B♭1)</td></tr>
<tr><th scope="row">Mechanism</th><td>Keys (Boehm system)</td></tr>
<tr><th scope="row">Clef</th><td>Treble (bass clef in some older scores)</td></tr>
</tbody>
</table></div>

<h2>Does the bass clarinet transpose? The major 9th</h2>

<p>Yes, and it is the most striking case in the family. It is <strong>in B♭</strong> like the ordinary clarinet, but because the tube is twice as long it sounds <strong>an octave</strong> lower than the usual clarinet transposition: in total, a <strong>major 9th below</strong> the written note. A written <strong>C4</strong> sounds <strong>B♭2</strong>. In the usual notation (the "French" one, also used in Spain and in most of the English-speaking world) it is written in <a href="/diccionario-musical/claves-musicales/clave-de-sol/">treble clef</a>, like the clarinet, so the clarinetist <strong>reads and fingers exactly the same</strong> on both instruments, and the tube takes care of the rest. All the notes on this page are <strong>written notes</strong> unless it says "sounding".</p>
<p>To see <strong>all the transposing instruments</strong> side by side and try the converter from written to sounding pitch, see the table of <a href="/diccionario-musical/instrumentos-transpositores/">transposing instruments</a>.</p>

<p>Some older scores, especially German ones (Wagner, for example), write the bass clarinet in <a href="/diccionario-musical/claves-musicales/clave-de-fa/">bass clef</a>, where it sounds a <strong>major 2nd</strong> below the written note. If you see a bass-clef part, check which convention the score uses before transposing.</p>

<div class="tm-table-wrap"><table class="tm-table">
<thead><tr><th>Instrument</th><th>A written C4 sounds…</th></tr></thead>
<tbody>
<tr><td><a href="/diccionario-musical/notas-del-clarinete/">B♭ clarinet</a></td><td>B♭3 (a whole step down)</td></tr>
<tr><td><strong>B♭ bass clarinet</strong></td><td><strong>B♭2 (major 9th down)</strong></td></tr>
</tbody>
</table></div>

<h2>Range and registers</h2>

<p>The standard written range runs from <strong>E♭3</strong> to <strong>A6</strong>. In sounding pitch that is <strong>C♯2 to G5</strong>. Its low end is almost as low as the cello's lowest string (the C♯2 is a half step above the cello's C2; only the low-C models go lower). Note one detail: the bass clarinet has a low note that the B♭ clarinet does not have, the <strong>written E♭3</strong>, with a key of its own. That E♭ is the usual limit of <strong>student models</strong>; <strong>professional</strong> long-bell instruments go down to the <strong>written C3</strong> (sounding B♭1). It keeps the named registers of the family. The notes below are <strong>written</strong>:</p>

<div class="tm-tesitura-row" style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin:18px 0;">
  <figure class="tm-staff" style="margin:0;text-align:center;"><img src="/assets/img/notacion/tesituras/clarinete-bajo-tesitura-chalumeau.svg" width="191" height="199" alt="Chalumeau register of the bass clarinet: written E♭3 to F♯4" loading="lazy" decoding="async"><figcaption>Chalumeau (E♭3–F♯4)</figcaption></figure>
  <figure class="tm-staff" style="margin:0;text-align:center;"><img src="/assets/img/notacion/tesituras/clarinete-bajo-tesitura-garganta.svg" width="176" height="199" alt="Throat register of the bass clarinet: written G4 to B♭4" loading="lazy" decoding="async"><figcaption>Throat (G4–B♭4)</figcaption></figure>
  <figure class="tm-staff" style="margin:0;text-align:center;"><img src="/assets/img/notacion/tesituras/clarinete-bajo-tesitura-clarin.svg" width="176" height="199" alt="Clarion register of the bass clarinet: written B4 to C6" loading="lazy" decoding="async"><figcaption>Clarion (B4–C6)</figcaption></figure>
  <figure class="tm-staff" style="margin:0;text-align:center;"><img src="/assets/img/notacion/tesituras/clarinete-bajo-tesitura-sobreagudo.svg" width="193" height="199" alt="Altissimo register of the bass clarinet: written C♯6 to A6" loading="lazy" decoding="async"><figcaption>Altissimo (C♯6–A6)</figcaption></figure>
</div>

<p>Pitches use scientific pitch notation (C4 is middle C). Its natural territory is the <strong>chalumeau</strong> register, deep and velvety. Composers from Wagner to Stravinsky have written for it in the orchestra, and since the mid-20th century it also has a voice of its own in <strong>jazz</strong> and contemporary music (Eric Dolphy made it a solo instrument). Counting the accidentals, it produces <strong>43 different pitches</strong> in its standard range.</p>

<h2>Is the bass clarinet played like the clarinet?</h2>

<p>Yes: the same <strong>Boehm system</strong>, the same fingerings and the same treble-clef reading. Any clarinetist can double on it, just as a flutist doubles on piccolo or an oboist on English horn. The differences are physical: the mouthpiece sits on a metal <strong>curved neck</strong>, the body (usually grenadilla wood) is much longer, the <strong>metal bell</strong> turns upward and forward, it is played <strong>seated or on a floor peg</strong>, and it adds the key for the <strong>low E♭</strong> beside the right little finger. The reed, as on the whole family, is a <strong>single reed</strong>, but much larger than the one for the B♭ clarinet.</p>

<h3>Bass clarinet fingerings</h3>

<p>You can try the fingerings in the <a href="#tmcbajo">diagram at the top of the page</a>.</p>

<p>The fingerings are those of the B♭ clarinet (Boehm system) plus the key for the low E♭.</p>

<h2>Common mistakes when learning bass clarinet notes</h2>

<ul>
  <li><strong>Counting the transposition wrong.</strong> It is not a whole step as on the B♭ clarinet: it is an octave plus a whole step. To sound in unison with a piano you must read a major 9th above the piano's pitch.</li>
  <li><strong>Attacking the chalumeau as on the clarinet.</strong> The long tube needs more air and a more relaxed embouchure; squeezing chokes exactly the register that is the instrument's reason for being.</li>
  <li><strong>Forgetting the low E♭ key.</strong> It is the one fingering that does not exist on the B♭ clarinet: like E3 but adding the extra key under the right little finger.</li>
  <li><strong>The "break" gets wider.</strong> The jump from the throat register (B♭4) to the clarion register (B4) is the same as on the clarinet, but with more tube to fill, so it needs even slower practice.</li>
</ul>

<h2>Summary</h2>

<ul>
  <li>The bass clarinet is <strong>in B♭</strong> and sounds a <strong>major 9th below</strong> the written note (written C4 → sounding B♭2). It is read in <strong>treble clef</strong>.</li>
  <li>Written range <strong>E♭3–A6</strong> (sounding C♯2–G5), about <strong>43 pitches</strong>; professional models go down to the written C3.</li>
  <li><strong>The same Boehm fingerings as the clarinet</strong>, plus the <strong>low E♭</strong> key.</li>
  <li>Its trademarks: the <strong>curved neck</strong>, the upturned <strong>metal bell</strong> and the deepest chalumeau of the woodwinds.</li>
</ul>

<aside class="tm-nombres">
  <h3>How it appears on the score</h3>
  <dl class="tm-nombres-lista">
    <div class="tm-nombres-par"><dt>Italian</dt><dd>clarinetto basso</dd></div>
    <div class="tm-nombres-par"><dt>English</dt><dd>bass clarinet</dd></div>
    <div class="tm-nombres-par"><dt>German</dt><dd>Bassklarinette</dd></div>
    <div class="tm-nombres-par"><dt>French</dt><dd>clarinette basse</dd></div>
    <div class="tm-nombres-par"><dt>On the score</dt><dd>B. Cl.</dd></div>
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
      <div class="tm-faq-q">Is the bass clarinet a transposing instrument?</div>
      <div class="tm-faq-a">Yes: it is in B♭ and sounds a major 9th (an octave plus a whole step) below the written note. A written C4 sounds B♭2. In the usual notation it is written in treble clef, so that the player reads and fingers exactly as on the clarinet.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Does the bass clarinet have the same fingerings as the clarinet?</div>
      <div class="tm-faq-a">Yes: it uses the same Boehm system and the same finger map, which is why clarinetists play it themselves. It only adds keys for the low register, such as the one for the written E♭3 (and down to C3 on professional long-bell models).</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What is the range of the bass clarinet?</div>
      <div class="tm-faq-a">Written, from E♭3 to A6; in sounding pitch, from C♯2 to G5. Professional low-C models go down to the written C3, which sounds B♭1. Its most characteristic register is the chalumeau, deep and velvety.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Why does the bass clarinet look like a saxophone?</div>
      <div class="tm-faq-a">Because of the curved metal neck and the upturned metal bell, practical solutions for handling a tube twice as long as the clarinet's. But it is a clarinet in every way: a cylindrical wooden tube, a single reed, and it overblows at the twelfth like the rest of its family. (Adolphe Sax, before inventing the saxophone, worked on improving the bass clarinet.)</div>
    </div>
  </div>
</div>
</div>
</section>
`,
});
