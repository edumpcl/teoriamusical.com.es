const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const fig = (id, cap) => `<figure class="tm-cp-ej" data-ej="${id}"><figcaption>${cap}</figcaption></figure>`;
module.exports = dictionaryPage({
  path: '/en/music-dictionary/counterpoint/species-counterpoint/',
  esPath: '/diccionario-musical/contrapunto/especies/',
  title: 'Species Counterpoint: Fux’s Five Species Explained',
  description: 'Fux’s five species of counterpoint: note against note, two and four notes against one, suspensions and florid counterpoint. Rules and audio examples.',
  h1: 'Species Counterpoint',
  crumbs: [['Music Dictionary', '/diccionario-musical/'], ['Counterpoint', '/diccionario-musical/contrapunto/']],
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-11', dateModified: '2026-12-11',
  scripts: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'contrapunto'],
  body: `<p><strong>Species counterpoint</strong> is the method for learning <a href="/diccionario-musical/contrapunto/">counterpoint</a> that Johann Joseph Fux published in his <em>Gradus ad Parnassum</em> (Vienna, 1725). It takes Renaissance vocal polyphony as its model and splits it into five steps, the <strong>species</strong>, which add one difficulty at a time: first intervals only, then passing tones, then suspensions, and finally everything together.</p>
<p>All of them work the same way: you are given a melody in long notes, the <strong>cantus firmus</strong>, and you write another voice above or below it. The examples on this page use Fux’s own cantus firmus in D Dorian (D, F, E, D, G, F, A, G, F, E, D), always on the lower staff (UK: stave). The numbers under the staff are the intervals on each strong beat, and dissonances are shown in gold.</p>

<h2>Rules shared by all the species</h2>
<ul>
  <li>Begin with a perfect consonance (unison, fifth or octave; with the counterpoint below, only a unison or an octave) and end on a unison or an octave.</li>
  <li>No parallel fifths or octaves, and perfect consonances are approached in contrary or oblique motion.</li>
  <li>The perfect fourth is a dissonance in two voices.</li>
  <li>The counterpoint is a singable melody: mostly stepwise, no augmented, diminished or seventh leaps, and a change of direction after large leaps.</li>
  <li>The cadence reaches the final by step in contrary motion, with the leading tone (UK: leading note), except in Phrygian. In Dorian, Mixolydian and Aeolian the note below the final is a whole step (UK: tone) away and is raised to a leading tone (in D Dorian, C♯). In Phrygian it is not altered: the half step (UK: semitone) already comes from the other voice, which falls from F to E. In Lydian and Ionian the leading tone is already a half step below.</li>
</ul>

<h2>First species: note against note</h2>
<p>Each whole note (UK: semibreve) of the cantus firmus gets one whole note in the counterpoint. This is the species of intervals: all of them must be <strong>consonances</strong>, and the task is to choose them well.</p>
<ul>
  <li>More imperfect consonances (thirds and sixths) than perfect ones.</li>
  <li>The unison only at the beginning and at the end.</li>
  <li>No more than three parallel thirds or sixths in a row.</li>
  <li>Cadence: a major sixth opening to the octave (counterpoint above) or a minor third closing to the unison (counterpoint below).</li>
</ul>
${fig('primera', 'First species, counterpoint above. It begins on an octave, the line rises to F, descends by step to A and closes with the major sixth E–C♯ opening to the octave.')}
${fig('primeraAbajo', 'First species, counterpoint below (bass clef). The cadence is a minor third (C♯–E) closing to the unison.')}
<p>You can write your own counterpoints, from first to fourth species and over Fux’s six cantus firmi, with the <a href="/ejercicios/contrapunto/especies/">species counterpoint checker</a>: it tells you what is wrong in each note and why.</p>

<h2>Second species: two notes against one</h2>
<p>Against each whole note of the cantus firmus you write two half notes (UK: minims). The first dissonance appears: the <strong>passing tone</strong>.</p>
<ul>
  <li>The note on the <strong>strong beat</strong> is always consonant.</li>
  <li>The note on the <strong>weak beat</strong> can be consonant or dissonant; if it is dissonant, it must be a <a href="/diccionario-musical/notas-extranas/nota-de-paso/">passing tone</a>: approached by step and left by step in the same direction.</li>
  <li>It usually begins with a half rest, and the last measure is a whole note.</li>
  <li>Fifths or octaves on consecutive strong beats are also avoided, even with a note between them.</li>
</ul>
${fig('segunda', 'Second species. The notes in gold are passing dissonances on the weak beat: C against D (a seventh), C against G (a fourth) and E against F (a seventh), each between two notes a step away. It closes with B–C♯ (fifth and sixth) over the E of the cantus firmus.')}

<h2>Third species: four notes against one</h2>
<p>Against each whole note, four quarter notes (UK: crotchets). The line becomes more fluid and more dissonances appear, always treated.</p>
<ul>
  <li>The first quarter note of each measure is consonant.</li>
  <li>The others can be passing dissonances or <a href="/diccionario-musical/notas-extranas/floreo/">neighbor tones</a> (the note steps up or down and comes back).</li>
  <li>Fux also allows a figure of his own, the <strong>cambiata</strong> (nota cambiata): a dissonance on the second quarter note, approached by step from above, which leaps down a third and then rises by step.</li>
</ul>
${fig('tercera', 'Third species. The first quarter note of each measure is always consonant; the dissonances (in gold) are all passing tones, approached and left by step in the same direction.')}

<h2>Fourth species: syncopation and suspensions</h2>
<p>The counterpoint moves in displaced half notes: each note begins on the weak beat and is tied over to the strong beat of the next measure. This gives the <a href="/diccionario-musical/notas-extranas/retardo/">suspension</a>, the most expressive dissonance of the style, in three stages:</p>
<ol>
  <li><strong>Preparation:</strong> the note sounds as a consonance on the weak beat.</li>
  <li><strong>Dissonance:</strong> the cantus firmus changes note and the tied note becomes dissonant on the strong beat.</li>
  <li><strong>Resolution:</strong> the note moves down by step to a consonance on the weak beat.</li>
</ol>
<p>With the counterpoint above, the usual suspensions are <strong>7-6</strong> and <strong>4-3</strong> (and, less often, 9-8); with the counterpoint below, mainly <strong>2-3</strong>. If the tied note is already consonant on the strong beat, it is a consonant syncopation and the voice may move freely.</p>
${fig('cuarta', 'Fourth species. In gold, the sevenths that resolve to the sixth: 7-6 suspensions in measures 3 and 4 and a chain of three in measures 8 to 10, ending in the cadence D–C♯–D, the most typical way to close in this species. In measures 5 to 7 the syncopations are consonant.')}

<h2>Fifth species: florid counterpoint</h2>
<p>The fifth species mixes everything above: whole notes, half notes, quarter notes, syncopations and the occasional pair of eighth notes (UK: quavers), with all their rules. It is the one that sounds most like real music, which is why it comes last: you have to know when to change note values so that the line breathes, without losing the clarity of the earlier species.</p>
<p>You can practice the first four species in the <a href="/ejercicios/contrapunto/especies/">species counterpoint exercises</a>, with a checker that explains every mistake.</p>

<h2>After the species</h2>
<p>Fux repeats the five species in three and four voices, where not every voice can move in contrary motion at once and chords come into play. From there you move on to free counterpoint, to <a href="/diccionario-musical/contrapunto/imitacion-y-canon/">imitation and canon</a>, and to forms such as the <a href="/diccionario-musical/formas-musicales/invencion/">invention</a> and the <a href="/diccionario-musical/formas-musicales/fuga/">fugue</a>.</p>
${faq([
  ['What are the five species of counterpoint?', 'First, note against note; second, two notes against one; third, four notes against one; fourth, syncopated notes with suspensions; and fifth, florid counterpoint, which mixes all the others.'],
  ['Who invented species counterpoint?', 'Johann Joseph Fux set it out in the Gradus ad Parnassum, published in Vienna in 1725. Fux took Palestrina’s polyphony as his model and ordered its techniques into five species of growing difficulty.'],
  ['Which intervals are used in first species?', 'Only consonances: the unison (at the beginning and the end), thirds, fifths, sixths and octaves. The perfect fourth is a dissonance in two voices. There should be more thirds and sixths than fifths and octaves.'],
  ['What is a 7-6 suspension?', 'It is the typical fourth-species suspension with the counterpoint above: a note prepared as a consonance is tied over, becomes a seventh when the lower voice changes, and resolves down by step to the sixth.']
])}`,
});
