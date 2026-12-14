const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const fig = (id, cap) => `<figure class="tm-cp-ej" data-ej="${id}"><figcaption>${cap}</figcaption></figure>`;
module.exports = dictionaryPage({
  path: '/en/music-dictionary/counterpoint/',
  esPath: '/diccionario-musical/contrapunto/',
  title: 'Counterpoint: Types of Motion, Rules and Species',
  description: 'What counterpoint is: types of motion between voices, consonance and dissonance, parallel fifths, the species, canon and fugue. With audio examples.',
  h1: 'Counterpoint',
  crumbs: [['Music Dictionary', '/diccionario-musical/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-11', dateModified: '2026-12-11',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'contrapunto'],
  body: `<p><strong>Counterpoint</strong> is the art of combining several independent melodies that sound at the same time. The name comes from the Latin <em>punctus contra punctum</em>, “note against note”: for each note in one voice, you write a note in the voice next to it. Each voice has to work on its own (as a melody, horizontally) and, at the same time, work with the others (as intervals and chords, vertically).</p>
<p><a href="/diccionario-musical/armonia-avanzada/">Harmony</a> looks mainly at chords and how they connect; counterpoint looks at the lines and how they move against each other. They are two sides of the same music: a Bach fugue is counterpoint, but its voices form chords; a harmonized chorale is harmony, but each voice is written as a melody.</p>

<h2>The four types of motion between two voices</h2>
<p>When two voices move from one note to the next, they can move in four ways. The numbers under the staff (UK: stave) are the intervals between the two voices.</p>
${fig('movContrario', '<strong>Contrary motion:</strong> one voice goes up and the other goes down (from a third to a sixth). It gives the voices the most independence.')}
${fig('movDirecto', '<strong>Similar motion:</strong> both voices move in the same direction, here from a third to a sixth.')}
${fig('movParalelo', '<strong>Parallel motion:</strong> both voices move in the same direction and keep the same interval (a third and a third). It is a special case of similar motion.')}
${fig('movOblicuo', '<strong>Oblique motion:</strong> one voice stays on the same note while the other moves.')}
<p>Some textbooks count only three types (similar, contrary and oblique) and treat parallel motion as a kind of similar motion. It is worth keeping it apart, because the best-known rules of counterpoint are about parallel motion.</p>

<h2>Consonance and dissonance</h2>
<p>In classical counterpoint, the <a href="/diccionario-musical/intervalos/intervalos-consonantes-y-disonantes/">intervals</a> between the voices fall into three groups:</p>
<ul>
  <li><strong>Perfect consonances:</strong> unison, perfect fifth and octave (and their compounds, such as the twelfth).</li>
  <li><strong>Imperfect consonances:</strong> major and minor thirds and sixths (and tenths, thirteenths…).</li>
  <li><strong>Dissonances:</strong> seconds, sevenths, augmented and diminished intervals and, in two voices, the <strong>perfect fourth</strong> too.</li>
</ul>
<p>Imperfect consonances are what bring counterpoint to life: several can follow one another. Perfect consonances sound open and stable, so they are kept for the beginning and the end and approached with care. Dissonances only appear when they are treated: as <a href="/diccionario-musical/notas-extranas/nota-de-paso/">passing tones</a>, <a href="/diccionario-musical/notas-extranas/floreo/">neighbor tones</a> or <a href="/diccionario-musical/notas-extranas/retardo/">suspensions</a>, and they always resolve.</p>

<h2>The rules that keep the voices independent</h2>
<p>Almost all the rules of counterpoint serve the same purpose: to stop the voices from merging into one. If two voices move in parallel fifths or octaves, the ear hears them as one doubled voice, not as two melodies.</p>
${fig('quintasParalelas', '<strong>Parallel fifths</strong> (in red): C–G and D–A. Two equal perfect consonances in a row, with both voices moving.')}
${fig('octavaDirecta', '<strong>Direct (hidden) octave:</strong> an octave reached with both voices moving in the same direction. Strict two-voice counterpoint avoids it: perfect consonances are approached in contrary or oblique motion.')}
<p>These are the basic rules for two voices:</p>
<ol>
  <li>Begin and end with a perfect consonance, and end on a unison or an octave.</li>
  <li>No parallel fifths or octaves (and no consecutive unisons).</li>
  <li>Approach perfect consonances in contrary or oblique motion.</li>
  <li>Prefer contrary motion, and do not use more than three parallel thirds or sixths in a row.</li>
  <li>Write each voice as a singable melody: mostly stepwise, with no augmented leaps and no leaps of a seventh, and a change of direction after a large leap.</li>
  <li>Close with a cadence in which the voices reach the final by step in contrary motion, with the <a href="/diccionario-musical/nombres-de-los-grados-de-la-escala/">leading tone (UK: leading note)</a> rising to the tonic (in the Phrygian mode, the half step (UK: semitone) comes from the voice that falls from F to E).</li>
</ol>

<h2>Species counterpoint</h2>
<p>The classic way to learn counterpoint is the method of <strong>Johann Joseph Fux</strong>, who published the <em>Gradus ad Parnassum</em> in Vienna in 1725. Over a given melody in long notes, the <strong>cantus firmus</strong>, the student writes another voice in five steps of growing difficulty, the <strong>species</strong>:</p>
<ol>
  <li><strong>First species:</strong> note against note.</li>
  <li><strong>Second species:</strong> two notes against one.</li>
  <li><strong>Third species:</strong> four notes against one.</li>
  <li><strong>Fourth species:</strong> syncopated notes, with suspensions.</li>
  <li><strong>Fifth species</strong>, or florid counterpoint: everything combined.</li>
</ol>
<p>Each species, with its rules and an example to listen to, is explained in <a href="/diccionario-musical/contrapunto/especies/">species counterpoint</a>. For practice, see the <a href="/ejercicios/contrapunto/">counterpoint exercises</a>: motion between voices and the rule of fifths and octaves, a <a href="/ejercicios/contrapunto/especies/">species checker</a> from first to fourth species, and imitation exercises. The same rule of fifths and octaves, applied to chords, is practiced in <a href="/diccionario-musical/enlace-de-acordes/">four-part voice leading</a>.</p>
${fig('primera', '<strong>First species</strong> over Fux’s cantus firmus in D Dorian (lower staff). The numbers are the intervals: it begins and ends on an octave, most intervals are thirds and sixths (10 is a tenth, a compound third), and the cadence moves from a major sixth (E–C♯) to the octave.')}

<h2>Imitation, canon and fugue</h2>
<p>When one voice repeats what another has just sung, there is <strong>imitation</strong>. If the imitation is exact and lasts the whole piece, it is a <strong>canon</strong>. Both are explained, with the types of canon, in <a href="/diccionario-musical/contrapunto/imitacion-y-canon/">imitation and canon</a>.</p>
<p>The great contrapuntal forms are built on imitation: the two-voice <a href="/diccionario-musical/formas-musicales/invencion/">invention</a> and the <a href="/diccionario-musical/formas-musicales/fuga/">fugue</a>, in which a subject enters in every voice in turn.</p>

<h2>Invertible counterpoint</h2>
<p><strong>Invertible</strong> (or double) <strong>counterpoint</strong> still works when the voices swap places: the upper voice moves below and the lower one above. In invertible counterpoint at the octave, thirds become sixths and sixths become thirds, but the fifth becomes a fourth, which is a dissonance in two voices, so the fifth is used very carefully. Bach’s inventions and fugues are full of invertible counterpoint: the subject and the countersubject appear sometimes above and sometimes below.</p>

<h2>A little history</h2>
<p>Counterpoint was born with medieval polyphony, when a second voice was added to a plainchant melody (organum, from the 9th century). It reached maturity in the Renaissance, with the vocal polyphony of <strong>Palestrina</strong> and, in Spain, of <strong>Cristóbal de Morales</strong>, <strong>Francisco Guerrero</strong> and <strong>Tomás Luis de Victoria</strong>. In the Baroque, <strong>Johann Sebastian Bach</strong> brought it into instrumental music with his inventions, fugues and canons.</p>
<p>Fux’s <em>Gradus ad Parnassum</em>, written as a dialogue between a teacher and his student, became the standard textbook: Haydn, Mozart and Beethoven studied with it, and conservatories still use it today.</p>
${faq([
  ['What is counterpoint in music?', 'It is the technique of combining several independent melodies that sound at the same time. Each voice has to be a good melody on its own and, at the same time, form good intervals with the others. The name comes from the Latin punctus contra punctum, note against note.'],
  ['What is the difference between harmony and counterpoint?', 'Harmony studies chords and how they connect; counterpoint studies melodic lines and how they move against each other. All music in several voices has both, but counterpoint puts the stress on the independence of each voice.'],
  ['Why are parallel fifths and octaves forbidden?', 'Because two voices moving in parallel fifths or octaves blend together, and the ear hears them as a single doubled voice. Since counterpoint aims for independent voices, those progressions are avoided.'],
  ['What are the types of motion in counterpoint?', 'Contrary (one voice goes up and the other down), similar (both in the same direction), parallel (in the same direction and at the same interval, a kind of similar motion) and oblique (one voice stays on the same note while the other moves).'],
  ['What is a cantus firmus?', 'It is the given melody, usually in long, equal notes, over or under which the counterpoint is written. Fux’s method uses short cantus firmi in the different modes, and the student writes another voice above or below.']
])}`,
});
