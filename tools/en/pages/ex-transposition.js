const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
module.exports = dictionaryPage({
  path: '/en/exercises/transposition/',
  esPath: '/ejercicios/transporte/',
  title: 'Transposition Exercises: Move a Melody to Another Key',
  description: 'Transposition exercises with feedback: transpose melodies, write parts for B♭ clarinet, F horn or alto sax from concert pitch, and find the new key.',
  h1: 'Transposition Exercises',
  crumbs: [['Music Exercises', '/ejercicios/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-12', dateModified: '2026-12-12',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'ejercicio-transporte'],
  body: `<p><strong>Transposition</strong> means writing or playing a piece of music in another key, higher or lower, without changing anything else: every note moves by the same interval. It is used to fit a song to a singer’s voice and, above all, to write parts for <a href="/diccionario-musical/instrumentos-transpositores/">transposing instruments</a> such as the clarinet, trumpet, horn or saxophone. Here are three exercises with instant feedback and audio.</p>

<h2>Transpose the melody</h2>
<p>A short melody in one key and an instruction: transpose it up or down a second, a third, a fourth or a fifth. The new key signature is already on the staff (UK: stave) below: write the notes one by one. Drag to the pitch and release (the magnifier shows the note before you place it); with “As in the key signature” the note gets the accidental the key gives it, and with ♯, ♭ or ♮ you give it another one.</p>
<div class="tm-tp" data-nivel="melodia"></div>

<h2>Transposing instruments</h2>
<p>A B♭ clarinet reads a C and sounds a B♭: the written note and the sounding pitch are different. In this exercise you go from concert pitch to what the instrument reads (what goes in its part) or the other way round, with the B♭ and A clarinets, the B♭ trumpet and flugelhorn, the F horn and English horn, the alto saxophone and the E♭ clarinet. If you don’t remember how far each one transposes, press “Hint.”</p>
<div class="tm-tp" data-nivel="instrumento"></div>

<h2>What key is it in now?</h2>
<p>Before writing a single note you need to know the new key and its key signature. Choose the answer: sometimes it is a melody transposed by an interval, sometimes the part for a transposing instrument.</p>
<div class="tm-tp" data-nivel="tonalidad"></div>

<h2>How to transpose a melody</h2>
<ol>
  <li><strong>Find the new key.</strong> Move the tonic by the interval you are asked for, with its exact quality: D major up a minor 3rd gives F major (not F♯). Write its <a href="/diccionario-musical/tonalidades/tonalidades-y-armaduras/">key signature</a>. The mode does not change: a minor key stays minor.</li>
  <li><strong>Move every note by the same number of letters.</strong> If you transpose by a 3rd, each note moves two letters up or down: D becomes F, E becomes G, A becomes C. The new key signature takes care of almost all the accidentals.</li>
  <li><strong>Transpose the accidentals too.</strong> An altered note stays altered relative to its key: the leading tone (UK: leading note) of A minor (G♯) becomes B♮ in C minor, even though the key signature of C minor has B♭. That is why a sharp sometimes becomes a natural, or a natural becomes a flat.</li>
  <li><strong>Check a couple of intervals.</strong> Between two consecutive notes there must be the same interval in the original melody and in the transposed one.</li>
</ol>
<p>Conservatories also teach transposing <em>at sight</em>: you imagine a different clef and key signature so you can play a part written in another key directly. Here you practice written transposition, which is the foundation for it.</p>
<p>For transposing instruments the rule is always the same: the instrument sounds an interval lower (or higher) than written, so its part is written the same interval in the opposite direction. In many Classical and Romantic orchestral scores, horns (and sometimes trumpets) are written without a key signature, with accidentals next to each note; here the key signature is used, as in modern editions and band music. The full table of how far each instrument transposes is on the <a href="/diccionario-musical/instrumentos-transpositores/">transposing instruments</a> page, which also has a converter from written to concert pitch.</p>
${faq([
  ['How do you transpose a part for B♭ clarinet?', 'The B♭ clarinet sounds a major 2nd lower than written, so its part is written a major 2nd higher than concert pitch. The key signature changes accordingly: two more sharps (or two fewer flats). A piece in F major is written in G major for the B♭ clarinet.'],
  ['What key signature does the alto sax have if the piece is in C major?', 'That of A major, with three sharps. The E♭ alto saxophone sounds a major 6th lower than written, so its part is written a major 6th higher: from C to A.'],
  ['Does the mode change when you transpose?', 'No. A melody in major stays in major and one in minor stays in minor: only the pitch changes. That is why you transpose by the exact interval (counting letters is not enough): if the tonic goes up a major 2nd, every note goes up a major 2nd.']
])}`,
});
