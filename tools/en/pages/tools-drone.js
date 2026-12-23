// /en/tools/drone/ — English edition of /herramientas/drone/ (widget: assets/js/drone.js, spectra: assets/js/drone-espectros.js)
const dictionaryPage = require('../dictionary-page');
const V = require('crypto').createHash('sha1').update(require('fs').readFileSync(require('path').join(__dirname, '../../../assets/js/drone-espectros.js'))).digest('hex').slice(0, 8);
const faq = (q, a) => `<div class="tm-faq-item">\n<div class="tm-faq-q">${q}</div>\n<div class="tm-faq-a">${a}</div>\n</div>`;

module.exports = dictionaryPage({
  path: '/en/tools/drone/',
  esPath: '/herramientas/drone/',
  title: 'Online Tuning Drone for Transposing Instruments',
  description: 'Free online tuning drone: pick your instrument and the note you read, and it plays the concert pitch. 26 sounds, added fifth or third, and a mic pitch check.',
  h1: 'Tuning Drone',
  crumbs: [['Tools', '/herramientas/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-22',
  dateModified: '2026-12-23',
  scripts: ['drone'],
  body: `
<p class="tm-lead">A note that never ends, for tuning by ear as you play over it. Pick your instrument and the note you read, and it plays the concert pitch.</p>

<div class="tm-dr"></div>
<script src="/assets/js/drone-espectros.js?v=${V}" defer></script>
<!--TM-SCRIPTS-->

<h2 id="como-estudiar">How to practice with a drone</h2>
<ol>
<li><strong>Start with the unison.</strong> Choose a comfortable note on your instrument and play it as a long tone, without vibrato. If the sound wavers, you are out of tune; adjust until the sound is steady.</li>
<li><strong>Move on to the octave and the fifth.</strong> These are the intervals you can hear lock in most clearly. Find them yourself first, then add the <em>Fifth</em> to check. To hear beats in fifths and thirds, choose a sound with harmonics, such as Organ or Cello; with Pure you can barely hear them.</li>
<li><strong>Play the scale slowly</strong>, with the drone on the tonic and two or three seconds per note. Listen closely to the third, the sixth and the leading tone (UK: leading note), which tend to drift the most.</li>
<li><strong>Change key without putting your instrument down.</strong> With <em>Cycle through all twelve notes</em>, the drone moves on by itself every 15 seconds, 30 seconds, one or two minutes: by fourths, by fifths, by half steps (UK: semitones) or at random.</li>
<li><strong>Check at the end, not at the beginning.</strong> Tune by ear first, then turn on the microphone: it tells you which interval you are playing and how many cents sharp or flat you are.</li>
</ol>
<p>For a difficult passage, set the drone to its tonic, or to the dominant if the music leans on it, and play it slowly, stopping on the notes you are unsure of.</p>
<p>Under <em>Sound</em> you can choose your own instrument, to blend with it, or a different one, to hear yourself better. There are 24 bowed string and wind instruments, plus Pure and Organ. Guitar, piano and percussion are not included because their sound dies away, so it does not work as a sustained note.</p>

<h2 id="batidos">Hear the beats</h2>
<p>When two sounds almost match, their sum gets louder and softer: these are <strong>beats</strong>. The closer you are to being in tune, the slower they get, and when you arrive they disappear. Move the slider and listen to them slow down. The drawing shows two seconds of sound.</p>
<div class="tm-dr-bat"></div>
<p>In a unison, the notes themselves beat. In a fifth or a third, their <a href="/diccionario-musical/serie-armonica/">harmonics</a> do: the third harmonic of the lower note against the second of the fifth, and the fifth harmonic of the lower note against the fourth of the third.</p>

<h2 id="justa-o-temperada">Why the third is not the piano’s third</h2>
<p>The piano divides the octave into twelve equal half steps (<strong>equal temperament</strong>). A <strong>just</strong> interval follows a simple ratio between frequencies instead, and sounds without beats. The fifth hardly changes; thirds and sixths change quite a lot:</p>
<div class="tm-table-wrap">
<table class="tm-table">
<thead><tr><th>Interval</th><th>Ratio</th><th>Just, compared with the piano</th></tr></thead>
<tbody>
<tr><td>Perfect 5th</td><td>3:2</td><td>2 cents higher</td></tr>
<tr><td>Perfect 4th</td><td>4:3</td><td>2 cents lower</td></tr>
<tr><td>Major 3rd</td><td>5:4</td><td>14 cents lower</td></tr>
<tr><td>Minor 3rd</td><td>6:5</td><td>16 cents higher</td></tr>
<tr><td>Major 6th</td><td>5:3</td><td>16 cents lower</td></tr>
<tr><td>Minor 6th</td><td>8:5</td><td>14 cents higher</td></tr>
</tbody>
</table>
</div>
<p>That is why, in a sustained chord in a band, a choir or a quartet, whoever has the major third usually lowers it a little. If you are playing with a piano, the piano decides. In a melody things change too: many musicians place the leading tone closer to the tonic and play it higher. The drone’s fifth and third are <em>Just</em> by default; under <em>Tuning</em> you can switch them to <em>Equal-tempered</em>.</p>
<p>Seconds, the tritone and sevenths have no single reference ratio, so for those the pitch check always compares you with equal temperament.</p>

<h2 id="transpositores">What to read to sound the tuning note</h2>
<p>The tool works it out for you, but it is worth knowing in rehearsal:</p>
<div class="tm-table-wrap">
<table class="tm-table">
<thead><tr><th>Instrument</th><th>Read C and it sounds</th><th>To sound A, read</th><th>To sound B♭, read</th></tr></thead>
<tbody>
<tr><td>Flute, oboe, bassoon, trombone, tuba, strings</td><td>C</td><td>A</td><td>B♭</td></tr>
<tr><td>Clarinet, trumpet, flugelhorn, soprano and tenor saxophone (in B♭)</td><td>B♭</td><td>B</td><td>C</td></tr>
<tr><td>E♭ clarinet, alto and baritone saxophone (in E♭)</td><td>E♭</td><td>F♯</td><td>G</td></tr>
<tr><td>French horn and English horn (UK: cor anglais), in F</td><td>F</td><td>E</td><td>F</td></tr>
<tr><td>Clarinet in A</td><td>A</td><td>C</td><td>D♭</td></tr>
</tbody>
</table>
</div>
<p>The table leaves out octaves: the piccolo sounds an octave higher than written; the double bass and the guitar, an octave lower. The euphonium depends on the part: there are parts in C (concert pitch), in bass clef, and parts in B♭, in bass or treble clef. Choose the one in front of you. There is more on this in <a href="/diccionario-musical/instrumentos-transpositores/">transposing instruments</a>.</p>

<h2 id="drone-y-nota-pedal">Drone or pedal point?</h2>
<p>A <strong>drone</strong> is the fixed sound that accompanies the melody on instruments such as the bagpipes or the hurdy-gurdy. A <a href="/diccionario-musical/notas-extranas/nota-pedal/">pedal point</a> is related, but not the same: it is a note held within a piece while the chords change around it.</p>
<p>To tune your instrument before you play, use the <a href="/herramientas/afinador/">tuner</a>, and for games that use your voice, try the <a href="/juegos/entonacion/">singing games</a>.</p>
<p class="tm-embed-cap">The sounds are not looped recordings: they are rebuilt from the harmonics measured in real samples. <strong>MuseScore / Muse Sounds</strong>: strings, euphonium, alto clarinet and contrabass clarinet. <strong><a href="https://philharmonia.co.uk/resources/sound-samples/" target="_blank" rel="nofollow noopener">Philharmonia Orchestra</a></strong> (CC BY-SA 3.0): flute, oboe, English horn, clarinet, bass clarinet, bassoon, contrabassoon, alto saxophone, trombone and the upper range of the bass trombone. <strong>Sonatina Symphonic Orchestra</strong> (CC Sampling Plus): piccolo, tuba and the low range of the bass trombone. <strong>FluidR3 GM</strong> by Frank Wen, in the <em>MuseScore_General</em> adaptation by S. Christian Collins (MIT): trumpet and French horn. <strong>University of Iowa</strong>: soprano saxophone. <strong>Versilian Community Sample Library</strong> (CC0): tenor saxophone. <strong>Dusty Flugelhorn</strong> by Chris Cook: flugelhorn.</p>

<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
${faq('What is a drone in music?', 'A note that is held while you play or sing over it, like the drone of the bagpipes. It gives you a fixed reference: if what you play does not fit with it, you hear beats, a wavering in the volume.')}
${faq('What is the difference between a drone and a tuner?', 'A tuner shows you on a screen how far off you are; a drone lets you hear it. With a tuner you check a single note; with a drone you learn to place every note in relation to a tonic, which is what happens when you play with other people.')}
${faq('Which note do I choose if I play a transposing instrument?', 'Choose your instrument and press the note you read in your part. If you play the B♭ clarinet and choose C, the drone plays B♭, which is what your instrument sounds when you read C.')}
${faq('Do I need headphones?', 'No. To check your pitch, the page takes a couple of seconds to learn how the drone sounds in your room and subtracts it from what the microphone hears. Wait without playing until it tells you to start. If you play or sing softly, turn the drone down or use headphones. They also help with very low notes, which a phone speaker can barely reproduce.')}
${faq('What frequency is the A tuned to?', 'It starts at 440 Hz, or at the reference you have set in the tuner. You can change it from 415 Hz, the Baroque pitch most used today, to 466 Hz.')}
</div>
</div>
</div>
</section>
`,
});
