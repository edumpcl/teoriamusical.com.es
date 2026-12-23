const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/instruments/violin-notes/',
  esPath: '/diccionario-musical/notas-del-violin/',
  title: 'Violin Notes: Open Strings, Positions and Fingering',
  description: 'Violin notes: the four strings (G3, D4, A4, E5) tuned in perfect 5ths, first-position fingering, positions, and why the violin has no frets.',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'Violin Notes',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Notes on the Instruments', '/diccionario-musical/notas-en-los-instrumentos/']],
  dateModified: '2026-12-22',
  scripts: ['tm-pent-nota', 'digitaciones-violin-engine'],
  body: `
<p>The <strong>violin</strong> is the high voice of the <strong>bowed strings</strong> and the most numerous instrument in the orchestra. Its notes have a peculiarity that almost no other instrument shares: they are <strong>not marked anywhere</strong>. There are no keys as on the <a href="/diccionario-musical/notas-del-piano/">piano</a>, no frets as on the guitar and no keys as on the <a href="/diccionario-musical/notas-de-la-flauta-travesera/">flute</a>: there are <strong>four strings</strong> and an ear. On this page you will find its notes, how it is tuned and where each note falls in first position.</p>

<div class="tm-instr-top">
<p><strong>Pick a note</strong> using the buttons below the instrument and the diagram shows on the violin <strong>where to press the string</strong> and at what point along its length, with its sound and its place on the staff. It runs from each open string up to its <strong>octave</strong> (more than two octaves in all, from G3 to E6), with every sharp and flat, and you can hear the notes <strong>bowed or pizzicato</strong>. Because the violin has no frets, <strong>one note lives in several places</strong>: the diagram lights up <strong>all of them</strong>, and the player chooses.</p>

<div id="tmviolin"></div>
<!--TM-SCRIPTS-->
<script>if(window.tmViolinEngine)tmViolinEngine("tmviolin");</script>
</div>

<figure style="margin:18px auto;max-width:230px;text-align:center;">
<picture><source type="image/webp" srcset="/assets/img/violin/instrumento.webp"><img src="/assets/img/violin/instrumento.jpg" width="569" height="935" loading="lazy" alt="A violin seen from the front and from the side: the sound box, the four strings, the fretless neck and the pegbox" style="max-width:100%;height:auto;border:1px solid #e8e0cc;border-radius:8px;background:#fff;padding:8px"></picture>
<figcaption style="font-size:.85rem;color:#686868;margin-top:6px">A violin, front and side. Photo by <a href="https://commons.wikimedia.org/wiki/File:Violin_VL100.jpg" rel="nofollow">Just plain Bill</a>, public domain, via Wikimedia Commons.</figcaption>
</figure>

<div class="tm-table-wrap"><table class="tm-table">
<caption style="caption-side:top;text-align:left;font-weight:600;padding:0 0 8px">The violin at a glance</caption>
<tbody>
<tr><th scope="row">Family</th><td>Bowed strings</td></tr>
<tr><th scope="row">Open strings</th><td>G3 · D4 · A4 · E5 (tuned in <strong>perfect 5ths</strong>)</td></tr>
<tr><th scope="row">Pitch</th><td>C (not a transposing instrument)</td></tr>
<tr><th scope="row">Transposition</th><td>None: it sounds as written</td></tr>
<tr><th scope="row">Range</th><td>G3 to about A6 (higher still with harmonics and in advanced playing)</td></tr>
<tr><th scope="row">Mechanism</th><td>No frets: the finger sets the pitch, guided by the ear</td></tr>
<tr><th scope="row">Clef</th><td>Treble</td></tr>
</tbody>
</table></div>

<h2>The four strings: G, D, A, E</h2>

<p>A violin has <strong>four strings</strong>, and these four "open" notes (not pressed by any finger) are the basis of everything else:</p>

<div class="tm-table-wrap"><table class="tm-table">
<thead><tr><th>String</th><th>Note</th><th>Frequency</th><th>Character</th></tr></thead>
<tbody>
<tr><td>4th (thickest)</td><td><strong>G3</strong></td><td>196 Hz</td><td>Low, dark, with body</td></tr>
<tr><td>3rd</td><td><strong>D4</strong></td><td>293.7 Hz</td><td>Warm, medium</td></tr>
<tr><td>2nd</td><td><strong>A4</strong></td><td><strong>440 Hz</strong></td><td>Clear, medium-high</td></tr>
<tr><td>1st (thinnest)</td><td><strong>E5</strong></td><td>659.3 Hz</td><td>Brilliant, piercing</td></tr>
</tbody>
</table></div>

<p>Notice the distance between them: from G to D, from D to A, from A to E, always a <strong>perfect 5th</strong>. The violin is tuned <strong>in 5ths</strong>, which sets it apart from <a href="/diccionario-musical/notas-de-la-guitarra/">the guitar</a>, which is tuned mostly in <a href="/diccionario-musical/intervalos/intervalos-musicales/">4ths</a>. The practical consequence is large: with four strings a 5th apart, the violin covers a very wide range without needing more strings, at the price that the hand has to stretch more between notes.</p>

<p>And one detail goes beyond the instrument: the second string, <strong>A4 at 440 Hz</strong>, is the note the <strong>whole orchestra tunes to</strong>. When the oboe gives the "A" before a concert, everyone compares it with this string.</p>

<p>That is also how the violin is <strong>tuned</strong>: you start from <strong>A4</strong> and set the other strings in <strong>perfect 5ths</strong>, comparing two neighboring strings at once (A-D, A-E, D-G) until they sound clean, with no beating. If you have no oboe or tuning fork, a <a href="/herramientas/afinador/violin/">chromatic tuner</a> gives you each string.</p>

<h2>Why the violin has no frets</h2>

<p>This is <em>the</em> difference. On a guitar the fret decides the note for you: you press between two frets and an exact C comes out however your finger lands. On the violin <strong>nothing gives it to you</strong>: the note is the exact point where your finger shortens the string, and a millimeter too much or too little is out of tune.</p>

<p>Put another way, on the violin the note is not <em>found</em>, it is <strong>built by ear</strong>. That is why the instrument is so hard at first, and also what gives it its superpowers:</p>

<ul>
  <li><strong><a href="/diccionario-musical/efectos-de-ejecucion/vibrato/">Vibrato</a></strong>: the finger oscillates on the string and the note "breathes". With fixed frets it would not work the same way.</li>
  <li><strong>Expressive intonation</strong>: a violinist can raise a leading tone slightly so that it "pulls" toward the tonic. A piano cannot.</li>
  <li><strong><a href="/diccionario-musical/efectos-de-ejecucion/glissando/">Glissando</a> and <a href="/diccionario-musical/efectos-de-ejecucion/portamento/">portamento</a></strong>: sliding between two notes with no steps.</li>
</ul>

<p>That is why beginners get <strong>stickers</strong> on the neck: a temporary crutch so that the finger memorizes the distance, not frets. They come off as soon as the ear takes over.</p>

<h2>First position: the notes that come without moving the hand</h2>

<p>The left hand does not stay in one place: it travels along the neck in <strong>positions</strong>. <strong>First position</strong> is the starting one and covers almost all of the beginner repertoire: the hand sits next to the nut and, with the four fingers, each string gives <strong>five notes</strong> (the open string plus four).</p>

<p>The natural pattern, the one the stickers mark, is this, and what matters is the gaps: between the 2nd and 3rd fingers there is a <strong>half step</strong> (UK: semitone; the fingers touch), and between the others a <strong>whole step</strong> (UK: tone; they spread apart).</p>

<div class="tm-table-wrap"><table class="tm-table">
<thead><tr><th>String</th><th>Open</th><th>1st finger</th><th>2nd finger</th><th>3rd finger</th><th>4th finger</th></tr></thead>
<tbody>
<tr><td><strong>G</strong></td><td>G3</td><td>A3</td><td>B3</td><td>C4</td><td>D4</td></tr>
<tr><td><strong>D</strong></td><td>D4</td><td>E4</td><td>F♯4</td><td>G4</td><td>A4</td></tr>
<tr><td><strong>A</strong></td><td>A4</td><td>B4</td><td>C♯5</td><td>D5</td><td>E5</td></tr>
<tr><td><strong>E</strong></td><td>E5</td><td>F♯5</td><td>G♯5</td><td>A5</td><td>B5</td></tr>
</tbody>
</table></div>

<p>This pattern is not a law: by moving the fingers you get whatever sharps and flats are missing (a "low" 2nd finger gives F♮ on the D string, a "low" 1st finger gives B♭ on the A string…). And to go higher you change position: in <strong>3rd position</strong> the hand moves up the neck and the 1st finger takes the place where the 3rd finger was before.</p>

<p>How many positions are there? In practice players use up to about <strong>seven</strong>, and higher ones exist. You do not need to master them to start (you can play a great deal in first position), but it is good to know they exist:</p>

<div class="tm-table-wrap"><table class="tm-table">
<thead><tr><th>Position</th><th>Where the hand goes</th></tr></thead>
<tbody>
<tr><td><strong>1st</strong></td><td>Next to the nut (the one on this page)</td></tr>
<tr><td><strong>2nd</strong></td><td>One step toward the bridge</td></tr>
<tr><td><strong>3rd</strong></td><td>The 1st finger takes the place of the 3rd in first position</td></tr>
<tr><td><strong>4th–7th</strong></td><td>Closer and closer to the bridge, for the high register</td></tr>
</tbody>
</table></div>

<p>You can find all of these notes in the <a href="#tmviolin">diagram at the top of the page</a>. To tune, use the <a href="/herramientas/afinador/violin/">violin tuner</a>.</p>

<h2>The same note in several places</h2>

<p>The <strong>D4</strong> can be played with the <strong>4th finger on the G string</strong> or with the <strong>open D string</strong>. The same goes for A4 and E5. They are the same note, the same pitch, and yet they <strong>do not sound the same</strong>:</p>

<ul>
  <li><strong>Open</strong>, the string vibrates freely: <strong>brighter and more powerful</strong>, but it allows no vibrato and "sings" differently from its neighbors.</li>
  <li><strong>Stopped</strong> (with a finger), it sounds <strong>warmer</strong> and more even with the neighboring notes, and it allows vibrato.</li>
</ul>

<p>So choosing where to play a note is not a whim: it is a <strong>musical decision</strong>. In a cantabile passage a violinist often avoids open strings so as not to break the color; in a brilliant passage, or to sound a chord, they look for them. This idea simply does not exist on the piano, where every note has one key and only one.</p>

<h2>Bow, pizzicato, double stops and harmonics</h2>

<p>The normal way to play the violin is <strong>with the bow</strong> (<em>arco</em>), drawing it across the string for a sustained, singing sound. But it is not the only way:</p>

<ul>
  <li><strong>Pizzicato</strong>: instead of bowing, the string is <strong>plucked</strong> with a finger. The sound is short and percussive.</li>
  <li><strong>Double stops</strong>: the bridge is curved, but the bow can play <strong>two strings at once</strong>, sounding two notes together. With three or four strings, <strong>chords</strong> are played, almost always "broken" (quickly, from low to high), because all four strings cannot be held at once.</li>
  <li><strong>Harmonics</strong>: lightly touching the string at certain points (instead of pressing it down) gives very high, flute-like sounds. They are the <a href="/diccionario-musical/serie-armonica/">harmonics of the series</a>: <strong>natural</strong> ones (on an open string) and <strong>artificial</strong> ones (pressing with one finger and touching with another).</li>
</ul>

<h2>The violin in the orchestra and its family</h2>

<p>The violin is the most numerous instrument of the orchestra: it is divided into <strong>first</strong> and <strong>second</strong> violins, two sections with different roles (the firsts usually carry the melody; the seconds, the harmony and countermelody). At the head is the <strong>concertmaster</strong> (UK: leader), the first desk of the first violins, who is the second musical authority after the conductor.</p>

<p>And it is not alone: the bowed strings are a very consistent family, because the <a href="/diccionario-musical/notas-de-la-viola/">viola</a> and the <a href="/diccionario-musical/notas-del-violonchelo/"><strong>cello</strong></a> are also tuned <strong>in 5ths</strong> (C-G-D-A for both, with the cello an octave lower than the viola). The odd one out is the <a href="/diccionario-musical/notas-del-contrabajo/"><strong>double bass</strong></a>, which is tuned <strong>in 4ths</strong>, because its size would make stretching a 5th impossible.</p>

<h2>Common mistakes when learning violin notes</h2>

<ul>
  <li><strong>Believing the stickers are frets.</strong> They are a temporary reference. The violin has no frets and the final note is always decided by the ear.</li>
  <li><strong>Thinking each note is in only one place.</strong> D4, A4 and E5 are in two places each, and they give a different color.</li>
  <li><strong>Looking for "the fingering" of the violin as if it were a wind instrument.</strong> There is no closed fingering chart: there are positions, and each passage asks for one.</li>
  <li><strong>Forgetting that the natural pattern is not fixed.</strong> The fingers move up and down to give sharps and flats; the 2nd finger in particular lives "high" or "low" depending on the key.</li>
</ul>

<h2>Summary</h2>

<ul>
  <li>The violin has <strong>four strings</strong>, G3, D4, A4 and E5, tuned in <strong>perfect 5ths</strong>. A4 (440 Hz) tunes the orchestra.</li>
  <li>It has <strong>no frets</strong>: the note is not found, it is built by ear. Hence vibrato and expressive intonation.</li>
  <li>In <strong>first position</strong> each string gives five notes (open + 4 fingers), with a <strong>half step between the 2nd and 3rd fingers</strong>.</li>
  <li>The <strong>same note</strong> can be in two places and they do not sound the same: open is brighter; with a finger, warmer.</li>
  <li>It does <strong>not transpose</strong> and is read in <a href="/diccionario-musical/claves-musicales/clave-de-sol/">treble clef</a>.</li>
</ul>

<aside class="tm-nombres">
  <h3>How it appears on the score</h3>
  <dl class="tm-nombres-lista">
    <div class="tm-nombres-par"><dt>Italian</dt><dd>violino</dd></div>
    <div class="tm-nombres-par"><dt>English</dt><dd>violin</dd></div>
    <div class="tm-nombres-par"><dt>German</dt><dd>Violine (Geige)</dd></div>
    <div class="tm-nombres-par"><dt>French</dt><dd>violon</dd></div>
    <div class="tm-nombres-par"><dt>Score abbreviation</dt><dd>Vln.</dd></div>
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
      <div class="tm-faq-q">What are the notes of the violin strings?</div>
      <div class="tm-faq-a">G3, D4, A4 and E5, from the thickest string to the thinnest. They are tuned in perfect 5ths: from one to the next there is always a 5th. The second string, A4 at 440 Hz, is the note the whole orchestra tunes to.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Why does the violin have no frets?</div>
      <div class="tm-faq-a">Because its intonation is free: the note is the exact point where the finger shortens the string, and the player's ear decides it, not a fret. That is what makes the instrument hard at first, but also what allows vibrato, glissando and expressive intonation (raising a leading tone slightly, for example), which a fixed-pitch instrument cannot do. The stickers beginners use are a temporary reference, not frets.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">What notes are in first position on the violin?</div>
      <div class="tm-faq-a">With the hand next to the nut, each string gives five notes: the open string plus the four fingers. In the natural pattern they are G3-A3-B3-C4-D4 on the G string; D4-E4-F♯4-G4-A4 on the D; A4-B4-C♯5-D5-E5 on the A; and E5-F♯5-G♯5-A5-B5 on the E. Between the second and third fingers there is a half step; between the others, a whole step.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Why can the same note be played in two places on the violin?</div>
      <div class="tm-faq-a">Because the strings overlap: D4 is the fourth finger on the G string and also the open D string. The same goes for A4 and E5. They do not sound the same: the open string vibrates freely and sounds brighter and more powerful, but allows no vibrato; with a finger it sounds warmer and more even with the neighboring notes. Choosing one or the other is a musical decision.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How many positions does the violin have?</div>
      <div class="tm-faq-a">There is no fixed number, but in practice players use up to about seven. First position, with the hand next to the nut, covers most of the beginner repertoire. When you "shift position" the hand slides toward the bridge to reach higher notes: in third position, for example, the first finger takes the place where the third was in first.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How do you tune the violin strings?</div>
      <div class="tm-faq-a">Start from A4 (440 Hz), the note the orchestra tunes to, and set the rest in perfect 5ths, comparing two neighboring strings at once (A-D, A-E and D-G) until they sound clean, with no beating. If you have no oboe or tuning fork, a chromatic tuner gives you each string separately.</div>
    </div>
  </div>
</div>
</div>
</section>
`,
});
