const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { H, F, howTo, crumbs, table, scripts } = require('../ncts');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/non-chord-tones/appoggiatura/',
  esPath: '/diccionario-musical/notas-extranas/apoyatura/',
  title: 'Appoggiatura in Harmony: the Accented Non-Chord Tone',
  description: 'An appoggiatura is an unprepared accented non-chord tone that resolves by step. Upper, lower and double appoggiatura (the cadential six-four), with audio.',
  h1: 'Appoggiatura (Non-Chord Tone)',
  crumbs,
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-09', dateModified: '2026-12-09',
  scripts,
  body: `<p>An <strong>appoggiatura</strong> is a <a href="${H}">non-chord tone</a> that sounds <strong>on the strong beat, together with the chord</strong>, without having sounded before, and <strong>resolves by step</strong> to a chord tone. It takes the place of the note the ear expects and makes it wait a little: that is why it is one of the most expressive non-chord tones.</p>

${F('ap-superior', 'C major: over the final chord, the soprano leaps from B to D, which does not belong to the chord, and resolves down to C. D is an upper appoggiatura.', 'ap')}

<h2>How to recognize an appoggiatura</h2>
<ul>
  <li>It falls on the <strong>strong beat</strong>: it sounds together with the chord.</li>
  <li>It is <strong>not prepared</strong>: the note was not sounding in the previous chord (if it were, it would be a <a href="${H}retardo/">suspension</a>).</li>
  <li>It can be approached <strong>by leap</strong> or <strong>by step</strong>.</li>
  <li>It <strong>resolves by step</strong>, almost always downward, to the chord tone it replaced.</li>
</ul>
<p>Some American textbooks reserve the word appoggiatura for the note approached <strong>by leap</strong> and resolved by step, and call the one approached by step an accented passing or neighbor tone. The description above is the broader, traditional one.</p>

<h2>Appoggiatura and suspension</h2>
<p>Both are accented dissonances that resolve by step, and they sound almost the same. The only difference lies in <strong>what happens before</strong>: a suspension is a note of the previous chord that is held (it is <strong>prepared</strong>); an appoggiatura comes in fresh. That is why an appoggiatura is often described as an unprepared suspension.</p>

<h2>Types of appoggiatura</h2>

<h3>Upper and lower</h3>
<p>The upper appoggiatura, above the chord tone, is the most common and resolves downward, as in the example above. The lower one resolves upward, often by half step, like a leading tone: here, B over the IV chord resolves to C.</p>
${F('ap-inferior', 'C major: over the IV chord, the soprano leaps to B, which does not belong to the chord, and resolves up to C. B is a lower appoggiatura.')}

<h3>Double appoggiatura: the cadential six-four</h3>
<p>When two voices have appoggiaturas at the same time we speak of a <strong>double appoggiatura</strong>. The most famous case is found at cadences: over the dominant in the bass (G), C and E sound, forming a fourth and a sixth with it, and then move down to B and D, the chord tones of V. This is the <strong>cadential six-four</strong>.</p>
${F('ap-doble', 'C major: over the bass G, the soprano and alto attack E and C (a sixth and a fourth above the bass) and resolve to D and B: the cadential six-four, I 6/4 – V.', 'ap')}
<p>In analysis it is labeled <strong>I 6/4</strong>: a tonic chord in second inversion (with the fifth in the bass) that moves to V. But the C and E do not stay: they move down by step to the B and D of the V chord, like two appoggiaturas. That is why many textbooks also explain it as the <strong>dominant with a double appoggiatura</strong> (often written V<sup>6–5</sup><sub>4–3</sub>), and why in the example those two notes are marked as appoggiaturas even though the label is I 6/4: the chord does not sound like a tonic, but like a dominant that has not quite arrived yet.</p>

${howTo}

<h2>The appoggiatura as an ornament</h2>
<p>The word appoggiatura also names an <a href="/diccionario-musical/ornamentos-musicales/">ornament</a>: the small note written before the main one that takes away part of its duration. Except for the short appoggiatura (acciaccatura), which is a quick ornament, they are not two different things but two ways of writing the same thing. In the Baroque and Classical periods the appoggiatura was often written as a small note, so that the score showed which note was the real chord tone. It was played on the beat and took from the main note the value shown by the small note (usually half, or two thirds if the main note is dotted), exactly like a harmonic appoggiatura. In Mozart's music, for example, it appears constantly at the ends of phrases.</p>

<h2>Practice: find the appoggiaturas</h2>
<p>The <a href="/ejercicios/notas-extranas/apoyatura/">appoggiatura exercise</a> gives you four-part chorales in many keys: mark the ones you find, check, and each note explains why it is a chord tone or a non-chord tone. Once you have mastered them all, try the <a href="/ejercicios/notas-extranas/todas/">exercise with all of them mixed</a>.</p>

<h2>Compared with the other non-chord tones</h2>
${table('apoyatura')}

${faq([
  ['What is an appoggiatura in harmony?', 'It is a non-chord tone that sounds on the strong beat, together with the chord, without being prepared, and resolves by step to a chord tone.'],
  ['What is the difference between an appoggiatura and a suspension?', 'A suspension is a note of the previous chord held into the next one (it is prepared). An appoggiatura arrives unprepared, by leap or by step. Both resolve by step.'],
  ['What is a double appoggiatura?', 'Two appoggiaturas at once in two voices. The best known is the cadential six-four chord: over the dominant in the bass, the fourth and sixth resolve to the third and fifth of the V chord.'],
  ['Is the ornament appoggiatura the same as the harmonic appoggiatura?', 'It is the same idea written in two ways. The ornament is a small note played on the beat that takes duration from the main note; it sounds the same as an appoggiatura written in normal notes.'],
])}`,
});
