const dictionaryPage = require('../dictionary-page');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/instruments/crotales-notes/',
  esPath: '/diccionario-musical/notas-de-los-crotalos/',
  title: 'Crotales Notes: Range and Transposition',
  description: 'Notes of the tuned crotales (antique cymbals): 13 discs per octave, sounding two octaves above written (C4–C6 written, C6–C8 sounding).',
  articleClass: 'tm-article tm-article--herramienta',
  h1: 'Crotales Notes',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Notes on the Instruments', '/diccionario-musical/notas-en-los-instrumentos/']],
  scripts: ['laminas-engine'],
  body: `
<p><strong>Crotales</strong> are thick bronze discs, each tuned to a pitch and mounted on a stand. They sound like a crystalline little bell, and the note keeps ringing for a very long time. They are not small cymbals: they are an instrument of <strong>definite pitch</strong>, with their own chromatic scale.</p>

<p>And they come with the same trap as <a href="/diccionario-musical/notas-del-glockenspiel/">the glockenspiel</a>: they <strong>sound two octaves above what is written</strong>.</p>

<h2>Which note really sounds</h2>

<p>Pick a written note and the disc to strike lights up, with the sound that actually comes out.</p>

<div id="tmcrot"></div>
<script>document.addEventListener("DOMContentLoaded",function(){if(window.tmLaminas)tmLaminas("tmcrot",{"nombre":"crotales","art":"The","pieza":"the disc","audio":"/assets/audio/crotalos/","escrito":[60,84],"trans":24,"inicial":72,"alt":"A two-octave set of crotales on its stand, with the low discs on the left","foto":{"base":"/assets/img/crotalos/juego-de-dos-octavas","w":2561,"h":310,"ventanas":[[0,1484],[1077,1484]]},"marcas":{"60":{"cx":106.0,"cy":209.5,"rx":70.0,"ry":49.5},"62":{"cx":328.5,"cy":206.5,"rx":78.5,"ry":51.5},"64":{"cx":534.5,"cy":203.5,"rx":81.5,"ry":50.5},"65":{"cx":717.0,"cy":203.5,"rx":67.0,"ry":47.5},"67":{"cx":904.5,"cy":200.0,"rx":79.5,"ry":45.0},"69":{"cx":1083.0,"cy":198.0,"rx":69.0,"ry":46.0},"71":{"cx":1269.5,"cy":194.5,"rx":69.5,"ry":44.5},"72":{"cx":1454.0,"cy":195.0,"rx":72.0,"ry":43.0},"74":{"cx":1612.0,"cy":195.0,"rx":76.0,"ry":41.0},"76":{"cx":1764.0,"cy":189.5,"rx":67.0,"ry":35.5},"77":{"cx":1916.0,"cy":191.0,"rx":66.0,"ry":40.0},"79":{"cx":2056.5,"cy":187.5,"rx":64.5,"ry":42.5},"81":{"cx":2186.0,"cy":187.5,"rx":65.0,"ry":42.5},"83":{"cx":2341.0,"cy":187.0,"rx":63.0,"ry":40.0},"84":{"cx":2482.0,"cy":189.5,"rx":70.0,"ry":42.5},"61":{"cx":254.0,"cy":92.0,"rx":62.0,"ry":45.0},"63":{"cx":455.0,"cy":89.0,"rx":64.0,"ry":46.0},"66":{"cx":822.5,"cy":83.0,"rx":58.5,"ry":42.0},"68":{"cx":1000.5,"cy":79.0,"rx":57.5,"ry":42.0},"70":{"cx":1172.0,"cy":77.0,"rx":60.0,"ry":41.0},"73":{"cx":1507.5,"cy":76.0,"rx":57.5,"ry":36.0},"75":{"cx":1657.0,"cy":74.5,"rx":52.0,"ry":34.5},"78":{"cx":1942.5,"cy":71.0,"rx":48.5,"ry":35.0},"80":{"cx":2079.5,"cy":71.0,"rx":49.5,"ry":35.0},"82":{"cx":2216.5,"cy":69.5,"rx":47.5,"ry":33.5}}});});</script>

<p class="tm-embed-cap" style="font-size:.9rem;color:#686868">A two-octave set of crotales. Photo by <a href="https://commons.wikimedia.org/wiki/File:Crotales_-_Paiste_brand.jpg" rel="nofollow">Xylosmygame</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" rel="nofollow">CC BY-SA 3.0</a>, via Wikimedia Commons. Sound generated with MuseScore.</p>

<h2>Range and sets</h2>

<p>Each set of crotales is one <strong>chromatic octave: thirteen discs</strong>, from C to C. And here is what confuses people most when buying or renting: manufacturers sell the <strong>low octave</strong> and the <strong>high octave</strong> separately. The two-octave set in the photo is simply the two sets mounted on the same bar.</p>

<div class="tm-table-wrap">
<table class="tm-table">
  <thead>
    <tr>
      <th>Set</th>
      <th>Discs</th>
      <th>Written</th>
      <th>Sounds</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Low octave</td><td>13</td><td><span class="tm-nb">C4–C5</span></td><td><span class="tm-nb">C6–C7</span></td></tr>
    <tr><td>High octave</td><td>13</td><td><span class="tm-nb">C5–C6</span></td><td><span class="tm-nb">C7–C8</span></td></tr>
    <tr><td>Two octaves (both sets)</td><td>25</td><td><span class="tm-nb">C4–C6</span></td><td><span class="tm-nb">C6–C8</span></td></tr>
  </tbody>
</table>
</div>

<p>That sounding C8 is the highest note of a piano. That is why crotales are heard even when the whole orchestra plays: they do not compete in power, they compete in register.</p>

<h2>Watch the octave in the catalog</h2>

<p>If you compare catalogs you will see the same set advertised with different octaves: one calls it <span class="tm-nb">C4–C5</span> and another <span class="tm-nb">C3–C4</span>. Neither is wrong: two ways of numbering octaves coexist. In <strong>scientific pitch notation</strong> middle C is C4; in the <strong>Franco-Belgian</strong> system, the one usually used in Spain, that same middle C is C3. There is exactly one octave between them, hence the mix-up (<a href="/diccionario-musical/indice-acustico/">how octave numbering works</a>).</p>

<p>This page uses scientific pitch notation. When renting crotales for a concert, the practical thing is not to trust the number, but to ask directly whether you need <strong>the low set or the high set</strong>, which is how everyone names them.</p>

<h2>They are not small cymbals</h2>

<p>The confusion is constant, and understandable: in English they are called <em>antique cymbals</em> and in shops they appear next to cymbals. But a cymbal and a crotale are different things:</p>

<ul>
  <li><strong>Thickness.</strong> A crotale is solid compared with a cymbal: much thicker in proportion to its diameter, which is why it gives a clear note instead of a crash.</li>
  <li><strong>Pitch.</strong> Each disc is tuned to a specific note. A cymbal, on the other hand, spreads its energy over so many closely spaced partials that the ear picks out no note from them: that is why it is classed as an instrument of <strong>indefinite pitch</strong>.</li>
  <li><strong>How they are played.</strong> They are not clashed together like band cymbals: they are struck one at a time, mounted on their stand.</li>
</ul>

<h2>How they are played</h2>

<p>They are played with <strong>the same mallets as the <a href="/diccionario-musical/notas-del-glockenspiel/">glockenspiel</a></strong>: hard ones, made of plastic, nylon or brass, striking the edge of the disc. On bronze, the harder the mallet, the more glassy and bright the sound.</p>

<p>But the technique that makes crotales special is the <strong>bow</strong>: drawing a bow across the edge of the disc gives a very long sound with no attack, which appears out of nothing. The score does not usually say <em>which</em> bow: in practice it is a <strong>double bass or cello bow</strong>, whichever the ensemble has. It is called for in Impressionist music and in much contemporary repertoire.</p>

<p>And one thing to plan for: they <strong>ring for a very long time</strong>. A struck disc keeps sounding for quite a few seconds, so in a passage with changing harmonies you have to damp them with the hand or against the body, because a set of crotales has no pedal.</p>

<h2>Where you hear them</h2>

<p>Their role is almost always the same: a <strong>glint</strong> that lights up a chord or an ending. Berlioz was among the first to bring them into the orchestra, in the Queen Mab scherzo of <em>Roméo et Juliette</em>. Debussy asks for them in <em>Prélude à l'après-midi d'un faune</em>, where they appear at the end as a suspended shimmer, and Ravel uses them in <em>Daphnis et Chloé</em>.</p>

<p>In the <strong>wind band</strong> they are seen mostly in contest pieces and modern repertoire, often bowed to sustain a color. It is not an instrument with a fixed place in the ensemble: it is rented or borrowed when the work requires it.</p>

<h2>Crotales and glockenspiel: how they differ</h2>

<p>They share the transposition (both sound two octaves above what is written) and both are high-pitched metal, so they are easy to confuse on a recording. They differ in something else:</p>

<ul>
  <li>The <a href="/diccionario-musical/notas-del-glockenspiel/"><strong>glockenspiel</strong></a> has rectangular steel bars and a drier, more percussive sound.</li>
  <li><strong>Crotales</strong> are bronze discs and their sound has more body and a much longer tail, almost bell-like.</li>
</ul>

<p>If the sound keeps vibrating and shining after the strike, they are crotales. If it dies away sooner, it is the glockenspiel.</p>

<h2>When writing for crotales</h2>

<ul>
  <li><strong>Remember the two octaves.</strong> Write in treble clef, inside the staff (UK: stave); it sounds two octaves higher (15ma). Writing them where they sound fills the part with ledger lines.</li>
  <li><strong>Check which set you have.</strong> If the work calls for notes of both octaves and only one of the two sets is available, half of the notes do not exist.</li>
  <li><strong>Say if they are bowed.</strong> Mallet and bow are two different instruments, and the player needs to know in advance to prepare the bow.</li>
  <li><strong>Leave room.</strong> The resonance is very long: fast passages blur and harmonies pile up.</li>
</ul>

<aside class="tm-nombres">
  <h3>How it appears on the score</h3>
  <dl class="tm-nombres-lista">
    <div class="tm-nombres-par"><dt>Italian</dt><dd>crotali</dd></div>
    <div class="tm-nombres-par"><dt>English</dt><dd>crotales (antique cymbals)</dd></div>
    <div class="tm-nombres-par"><dt>German</dt><dd>Antike Zimbeln</dd></div>
    <div class="tm-nombres-par"><dt>French</dt><dd>crotales (cymbales antiques)</dd></div>
  </dl>
  <p class="tm-nombres-pie">All of them, with their false friends, are in <a href="/diccionario-musical/nombres-de-los-instrumentos-en-otros-idiomas/">instrument names in other languages</a>.</p>
</aside>

<p class="tm-embed-cap" style="font-size:.95rem">This instrument is one of the seven <a href="/diccionario-musical/instrumentos-de-percusion-afinada/"><strong>pitched percussion</strong></a> instruments, where you can compare it with the rest: range, material and transposition of all of them in one table.</p>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
    <div class="tm-faq-item">
      <div class="tm-faq-q">How much do crotales transpose?</div>
      <div class="tm-faq-a">Two octaves: they sound a 15th (two octaves) above what is written, like the glockenspiel. A two-octave set is written from C4 to C6 and sounds from C6 to C8, which is the highest note of a piano.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">How many crotales are in a set?</div>
      <div class="tm-faq-a">Thirteen discs, one chromatic octave from C to C. Manufacturers sell the low and the high octave separately, so a two-octave set is really both sets mounted together: 25 discs.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Are crotales small cymbals?</div>
      <div class="tm-faq-a">No, although in English they are called antique cymbals. A crotale is much thicker in proportion to its diameter and is tuned to a definite note, while a cymbal has no definite pitch. They are not clashed together either: they are struck one at a time on their stand.</div>
    </div>
    <div class="tm-faq-item">
      <div class="tm-faq-q">Can crotales be played with a bow?</div>
      <div class="tm-faq-a">Yes, and it is one of their characteristic techniques. Drawing a double bass bow across the edge of the disc gives a very long sound with no attack. It should be marked in the score, because the player needs to prepare the bow.</div>
    </div>
  </div>
</div>
</div>
</section>
`,
});
