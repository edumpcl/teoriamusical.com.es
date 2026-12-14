const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const fig = (id, txt) => `<figure class="tm-ea-ej" data-ej="${id}"><figcaption>${txt}</figcaption></figure>`;
module.exports = dictionaryPage({
  path: '/en/music-dictionary/voice-leading/',
  esPath: '/diccionario-musical/enlace-de-acordes/',
  title: 'Four-Part Voice Leading: Rules and Examples',
  description: 'How to connect chords in four parts: voice ranges, spacing, doubling, common tones, parallel and hidden fifths and octaves, leading tone and seventh.',
  h1: 'Four-Part Voice Leading',
  crumbs: [['Music Dictionary', '/diccionario-musical/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-12', dateModified: '2026-12-12',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'enlace-acordes'],
  body: `<p><strong>Voice leading</strong> is the way you move from one chord to the next, taking care of what each voice does. Harmony exercises are written in <strong>four parts</strong> (soprano, alto, tenor and bass, like a choir), and you usually start from a given bass with its figures: the job is to write the other three voices so that every chord is complete and every voice sings well. The rules on this page are those of tonal harmony as it is taught in conservatories and colleges; under each example you can see what the checker of the <a href="/ejercicios/enlace-de-acordes/">voice-leading exercise</a> says about it.</p>

<h2>The four voices and their ranges</h2>
<p>On a grand staff (UK: great stave), soprano and alto are written in the treble clef and tenor and bass in the bass clef. Each voice has its <strong>range</strong>, where it sings comfortably (C4 is middle C):</p>
<ul>
  <li><strong>Soprano:</strong> C4 to G5.</li>
  <li><strong>Alto:</strong> G3 to C5.</li>
  <li><strong>Tenor:</strong> C3 to G4.</li>
  <li><strong>Bass:</strong> E2 to C4.</li>
</ul>
<p>Voices do not cross (the alto does not go above the soprano, nor the tenor above the alto), and there is no more than an octave between two adjacent upper voices. Between tenor and bass there can be more.</p>

<h2>Close and open spacing</h2>
<p><strong>Spacing</strong> is how the notes of the chord are shared among the voices. In <strong>close spacing</strong> (close position) the three upper voices are as close together as possible: no other chord tone fits between soprano and tenor. In <strong>open spacing</strong> one does fit: the voices spread out and the chord sounds wider. Both are correct, and you can move from one to the other in the same exercise.</p>
<p>The <strong>position</strong> of a chord in the soprano is something else: it depends on the note the soprano has. With the root on top, the chord is in octave position; with the third, in third position; with the fifth, in fifth position.</p>
${fig('disposicion', 'The C major chord in close and in open spacing, both with the root in the soprano.')}

<h2>Which note to double</h2>
<p>A triad has three notes and there are four voices: one note is <strong>doubled</strong>.</p>
<ul>
  <li><strong>Root position:</strong> normally double the root; the fifth is also fine. In major chords it is better not to double the third; in minor chords (ii, iii and vi in a major key) you may. In a deceptive cadence (V–vi) the third of vi is doubled, so that the leading tone can rise without parallel fifths or octaves.</li>
  <li><strong>Diminished triads</strong> (vii°, and ii° in minor): double the third (in ii°6, the bass) and never the diminished fifth, which tends to fall.</li>
  <li><strong>First inversion (6):</strong> any note except the leading tone (UK: leading note). In ii6 the bass is usually doubled.</li>
  <li><strong>Second inversion (6/4):</strong> double the bass.</li>
  <li><strong>Dominant seventh:</strong> complete, with all four notes, or without the fifth and with the root doubled.</li>
  <li><strong>Never double</strong> the leading tone or the seventh: both have a fixed resolution and, doubled, they would produce parallel octaves.</li>
</ul>
<p>The tonic chord after the dominant seventh may leave out the fifth, with a tripled root: that is what happens when the leading tone rises and the seventh falls. In any other case the tonic is complete.</p>

<h2>How the voices move: the common tone</h2>
<p>Two voices can move in three ways: <strong>similar</strong> motion (both up or both down), <strong>contrary</strong> motion (one up, the other down) and <strong>oblique</strong> motion (one stays while the other moves). The golden rule of voice leading is to move as little as possible:</p>
<ol>
  <li>If the two chords share a <strong>common tone</strong>, keep it in the same voice.</li>
  <li>Move the other voices to the nearest note of the next chord, preferably by step.</li>
  <li>If there is no common tone (for example, from IV to V), move the three upper voices in <strong>contrary motion</strong> to the bass.</li>
</ol>
${fig('nota-comun', 'I – IV – V – I in C major: C stays in the soprano from I to IV, and G stays in the tenor from V to I. From IV to V there is no common tone: the bass rises and the three upper voices fall.')}
<p>The blog’s harmony worksheets (in Spanish) practice these two cases: <a href="/blog/practica-no-4-b/">connection with a common tone</a> and <a href="/blog/practica-no-5-a/">connection without a common tone</a>.</p>

<h2>Parallel fifths and octaves</h2>
<p>There are <strong>parallel fifths</strong> (also called <strong>consecutive fifths</strong>) when two voices a perfect fifth apart move to another perfect fifth. The same goes for <strong>parallel octaves</strong> and unisons. They are forbidden between any pair of voices because the two voices stop sounding independent: the harmony loses a voice and the ear notices. Fifths and octaves <strong>by contrary motion</strong> (from a fifth to a twelfth, or from an octave to a unison) are also avoided; some textbooks tolerate them between inner voices, but in an exam it is safer not to write them. A diminished fifth followed by a perfect fifth with the bass (<strong>unequal fifths</strong>) is not an error, but it sounds thin and is usually avoided.</p>
${fig('paralelas-mal', 'IV – V with every voice rising: parallel fifths between tenor and bass and parallel octaves between soprano and bass.')}
${fig('paralelas-bien', 'The same progression done well: the bass rises and the three upper voices fall.')}

<h2>Hidden (direct) fifths and octaves</h2>
<p>A <strong>hidden</strong> (or <strong>direct</strong>) <strong>fifth or octave</strong> happens when two voices reach a fifth or an octave in similar motion. Between the outer voices (soprano and bass) it is avoided when the soprano arrives by <strong>leap</strong>; if the soprano arrives by step, it is allowed. Between other voices it is not a concern.</p>
${fig('directas-mal', 'I – V: bass and soprano both rise and the soprano leaps to an octave with the bass: a hidden octave.')}
${fig('directas-bien', 'The same progression with bass and soprano in contrary motion: correct.')}

<h2>Crossing and spacing between voices</h2>
<p>A voice should not go above the voice that sits over it (<strong>voice crossing</strong>), and there should be no more than an octave between soprano and alto, or between alto and tenor. It is also best that a voice does not move past the note the neighboring voice has just left (<strong>overlapping</strong>).</p>
${fig('cruce-mal', 'Voice crossing: the tenor (E) is above the alto (C).')}
${fig('distancia-mal', 'More than an octave between soprano and alto.')}

<h2>The leading tone and the seventh</h2>
<p>Two notes have a fixed path when the dominant moves to the tonic:</p>
<ul>
  <li>The <strong>leading tone</strong> rises to the tonic. In the soprano this is compulsory; in an inner voice it may, as a license, fall to the fifth of a root-position tonic chord to complete it.</li>
  <li>The <strong>seventh</strong> of the dominant seventh falls by step (to the third of the tonic). Some textbooks allow it to rise, as a license, from V4/3 to I6 when the bass rises; the checker lets it pass with a warning.</li>
</ul>
${fig('sensible-bien', 'V7 – I: the leading tone (B) rises to C in the soprano and the seventh (F) falls to E in the tenor. The tonic has no fifth.')}
${fig('sensible-mal', 'The soprano’s leading tone leaps to G instead of rising to the tonic.')}
${fig('septima-mal', 'The seventh (F) rises to G in the soprano instead of falling to E.')}

<h2>The cadential six-four</h2>
<p>The tonic chord in second inversion (I6/4) before the dominant is the <strong>cadential six-four</strong>: it sounds over the bass of the dominant and actually delays it. Double the bass, and move the two upper notes down by step: the sixth to the fifth and the fourth to the third of V (the leading tone). (In American textbooks it is often labeled V6/4–5/3; this site writes I6/4.)</p>
${fig('cadencial', 'ii6 – I6/4 – V – I in C major: E falls to D and C falls to B over the bass G, which stays put.')}

<h2>In a minor key</h2>
<p>In minor you use the harmonic minor scale: the leading tone has an accidental that is not in the key signature (B♮ in C minor, G♯ in A minor). Watch out for the <strong>augmented second</strong> between the sixth scale degree and the leading tone (A♭–B♮ in C minor): no voice should make that leap.</p>
${fig('menor', 'i – iv – V – i in C minor, with the B♮ of the leading tone.')}

<h2>How to write a progression, step by step</h2>
<ol>
  <li>Read the figures and work out the notes of the chord over each bass note (the <a href="/ejercicios/cifrado-romano/">Roman numeral</a> gives the degree and the figures the inversion).</li>
  <li>Write the first chord complete, in close or open spacing, and decide which note to double.</li>
  <li>For each following chord, find the common tones and keep them; move the other voices to the nearest note.</li>
  <li>Resolve the leading tone and the seventh.</li>
  <li>Check every pair of voices for parallel fifths and octaves, and soprano against bass for hidden ones.</li>
</ol>
<p>To practice with automatic feedback, go to the <a href="/ejercicios/enlace-de-acordes/">voice-leading exercise</a>. When the bass comes only with numbers, without the Roman numeral, it is a <a href="/diccionario-musical/bajo-cifrado/">figured bass</a>.</p>
${faq([
  ['What are parallel fifths?', 'Two voices a perfect fifth apart that both move to another perfect fifth. They are also called consecutive fifths. In four-part harmony they are forbidden between any pair of voices, just like parallel octaves, because the two voices stop sounding independent.'],
  ['When are hidden octaves allowed?', 'Hidden (direct) fifths and octaves are only checked between the outer voices, soprano and bass. They are allowed when the soprano reaches the octave or fifth by step, and avoided when it arrives by leap.'],
  ['Which note is doubled in a root-position chord?', 'Normally the root; the fifth can also be doubled. In major chords it is better not to double the third, and the leading tone is never doubled.'],
  ['What is the difference between spacing and position?', 'Spacing tells how close the three upper voices are: close if no other chord tone fits between soprano and tenor, open if one does. Position tells which chord tone the soprano has: the root (octave position), the third or the fifth.']
])}`,
});
