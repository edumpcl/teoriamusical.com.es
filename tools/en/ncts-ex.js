// English non-chord-tone exercises (/en/exercises/non-chord-tones/…), twins of /ejercicios/notas-extranas/….
// Each tools/en/pages/ex-non-chord-tones*.js calls page(type). The widget (assets/js/ejercicio-notas-extranas.js) reads
// <html lang="en"> and loads the English scores and explanations (/assets/img/en/ejercicios/…, *.en.json) that
// tools/notas-extranas/banco.js generates.
const dictionaryPage = require('./dictionary-page');
const faq = require('./faq-html');

const T = '/diccionario-musical/notas-extranas/';
const E = '/ejercicios/notas-extranas/';
const DATE = '2026-12-10';
const scripts = ['tm-piano-audio', 'notas-extranas', 'ejercicio-notas-extranas'];
const crumbs = [['Music Exercises', '/ejercicios/'], ['Non-Chord Tones', E]];

const howItWorks = (without, tap) => `<h2>How the exercise works</h2>
<ul>
  <li><strong>▶ Listen</strong> plays the chorale on the piano; you can hear it as many times as you like before answering.</li>
  <li><strong>${tap}</strong>: they turn yellow. If you change your mind, tap the note again to unmark it.</li>
  <li><strong>Check</strong> shows the answer in color, with the name of each non-chord tone above it. Your wrong picks turn gray.</li>
  <li>Then <strong>tap any note</strong> to read why it is a chord tone or a non-chord tone, and play the chorale <strong>${without}</strong> to compare.</li>
  <li><strong>Next score</strong> brings another one. Scores are not repeated until you have seen them all.</li>
</ul>
<p>The scores are four-part chorales written for this exercise following the rules of classical harmony, in major and minor keys with up to three sharps or flats. Each chord has its Roman numeral below it, because to know whether a note is a non-chord tone you first need to know which chord is sounding.</p>`;

const pitchNote = '<p class="tm-nee-indice">Notes are named with <a href="/diccionario-musical/indice-acustico/">scientific pitch notation</a>: C4 is middle C, and F5 is the F on the top line of the treble staff.</p>';

const TYPES = {
  np: {
    slug: 'passing-tones', es: 'nota-de-paso', theory: 'nota-de-paso/', name: 'passing tones', theoryName: 'the passing tone',
    title: 'Passing Tones Exercise: Find Them in a Chorale',
    description: 'Find the passing tones in four-part chorales: mark them, check, and read why each note is a chord tone or a passing tone. With audio and Roman numerals.',
    h1: 'Exercise: Find the Passing Tones',
    intro: 'Each score is a four-part chorale with <strong>one to three passing tones</strong>. Find them, mark them and press “Check”.',
    recognize: `<ul>
  <li>It connects <strong>two different chord tones by step</strong>, moving in the <strong>same direction</strong>: C – D – E.</li>
  <li>It is <strong>unaccented</strong>: it comes after the chord has sounded.</li>
  <li>It usually fills the gap of a <strong>third</strong>; a gap of a fourth needs two in a row (in eighth notes).</li>
  <li>It can be in <strong>any voice</strong>, the bass included: look at all four.</li>
</ul>`,
    mistakes: `<ul>
  <li><strong>Mistaking it for a neighbor tone</strong>: if the voice goes back to the note it left, it is a neighbor tone, not a passing tone.</li>
  <li><strong>Marking the chord tone that follows</strong>: the non-chord tone is the one in the middle, the one that is not in the chord.</li>
  <li><strong>Forgetting the inner voices</strong>: the alto and the tenor have passing tones too.</li>
</ul>`,
    faq: [
      ['What is a passing tone?', 'A non-chord tone that connects two different chord tones by step and in the same direction, like the D between C and E over a C major chord. It is unaccented.'],
      ['What is the difference between a passing tone and a neighbor tone?', 'Where it goes next: a passing tone keeps going in the same direction to another note (C, D, E); a neighbor tone returns to the note it left (C, D, C).'],
      ['Are the scores taken from real pieces?', 'No: they are chorales written for the exercise following the rules of harmony, in many keys. To see passing tones in a Bach chorale, go to the passing tone theory page.'],
    ],
  },
  fl: {
    slug: 'neighbor-tones', es: 'floreo', theory: 'floreo/', name: 'neighbor tones', theoryName: 'the neighbor tone',
    title: 'Neighbor Tones Exercise: Find Them in a Chorale',
    description: 'Find the neighbor tones in four-part chorales: mark them, check, and read why each note is a chord tone or a neighbor tone. With audio and Roman numerals.',
    h1: 'Exercise: Find the Neighbor Tones',
    intro: 'Each score is a four-part chorale with <strong>one or two neighbor tones</strong> (also called auxiliary tones). Find them, mark them and press “Check”.',
    recognize: `<ul>
  <li>It leaves a chord tone <strong>by step</strong> and <strong>returns to the same note</strong>: E – F – E or C – B – C.</li>
  <li>It is <strong>unaccented</strong>.</li>
  <li>It can be an <strong>upper</strong> or a <strong>lower</strong> neighbor; the lower one is often a half step below, with an accidental.</li>
</ul>`,
    mistakes: `<ul>
  <li><strong>Mistaking it for a passing tone</strong>: if the voice keeps going in the same direction, it is a passing tone.</li>
  <li><strong>Being thrown by the accidental</strong>: a sharp that is not in the key signature is often a chromatic lower neighbor.</li>
</ul>`,
    faq: [
      ['What is a neighbor tone?', 'A non-chord tone that leaves a chord tone by step and returns to the same note, like the F in E, F, E over a C major chord. It is also called an auxiliary tone.'],
      ['Is a neighbor tone the same as an auxiliary tone?', 'Yes, they are two names for the same non-chord tone. In the US, neighbor tone is the usual name.'],
      ['Why does the neighbor tone sometimes have a sharp that is not in the key signature?', 'Because the lower neighbor is often placed a half step below the note it decorates, so that it sounds like a leading tone returning to it.'],
    ],
  },
  ap: {
    slug: 'appoggiaturas', es: 'apoyatura', theory: 'apoyatura/', name: 'appoggiaturas', theoryName: 'the appoggiatura',
    title: 'Appoggiatura Exercise: Find Them in a Chorale',
    description: 'Find the appoggiaturas in four-part chorales: accented, unprepared non-chord tones that resolve by step. Check your answers, with audio and Roman numerals.',
    h1: 'Exercise: Find the Appoggiaturas',
    intro: 'Each score is a four-part chorale with <strong>one or two appoggiaturas</strong>. Find them, mark them and press “Check”.',
    recognize: `<ul>
  <li>It falls on the <strong>strong beat, together with the chord</strong>.</li>
  <li>It is <strong>not prepared</strong>: that note was not sounding in the previous chord (if it were, it would be a suspension).</li>
  <li>It can be approached <strong>by leap or by step</strong>, and it <strong>resolves by step</strong> to the chord tone it replaces.</li>
</ul>`,
    mistakes: `<ul>
  <li><strong>Mistaking it for a suspension</strong>: check whether the note was tied or repeated from the previous chord. If it was, it is a suspension.</li>
  <li><strong>Marking the resolution</strong>: the non-chord tone is the one that sounds with the chord; the note after it is the chord tone.</li>
</ul>`,
    faq: [
      ['What is an appoggiatura in harmony?', 'A non-chord tone that sounds on the strong beat, together with the chord, without being prepared, and resolves by step to a chord tone.'],
      ['What is the difference between an appoggiatura and a suspension?', 'A suspension is prepared: the note was already sounding in the previous chord and is held. An appoggiatura arrives unprepared. Both fall on the strong beat and resolve by step.'],
      ['What about the cadential six-four?', 'It is labeled I 6/4, and its fourth and sixth behave like a double appoggiatura over the dominant. It is not part of this exercise; it is explained on the appoggiatura theory page.'],
    ],
  },
  ret: {
    slug: 'suspensions', es: 'retardo', theory: 'retardo/', name: 'suspensions', theoryName: 'the suspension',
    title: 'Suspension Exercise: Find Them in a Chorale (4-3, 9-8)',
    description: 'Find the suspensions in four-part chorales: preparation, suspension and resolution. Check your answers and see their figures (4-3, 9-8, 7-6). With audio.',
    h1: 'Exercise: Find the Suspensions',
    intro: 'Each score is a four-part chorale with <strong>one or two suspensions</strong>. Find them, mark them and press “Check”: the answer also shows their figures (4-3, 9-8, 7-6…).',
    recognize: `<ul>
  <li><strong>Preparation</strong>: the note sounds as a chord tone of one chord.</li>
  <li><strong>Suspension</strong>: the next chord arrives and the note is held (tied), although it no longer belongs to the chord. That is the non-chord tone.</li>
  <li><strong>Resolution</strong>: it moves down by step to the chord tone; only the leading tone may move up to the tonic (a rising 7-8 suspension).</li>
</ul>`,
    mistakes: `<ul>
  <li><strong>Marking the preparation</strong>: the first note of the tie is a chord tone; the non-chord tone is the one after the bar line or the chord change.</li>
  <li><strong>Ignoring the ties</strong>: almost every suspension shows up as a tie across the chord change.</li>
</ul>`,
    faq: [
      ['What is a suspension?', 'A non-chord tone created when a voice holds a note from the previous chord while the next chord arrives, to which it does not belong, and then resolves by step to the chord tone.'],
      ['What does 4-3 suspension mean?', 'That the suspended note is a fourth above the bass and, when it resolves, a third. It is one of the most common suspensions, very typical of cadences over the dominant.'],
      ['Which of the two tied notes is the non-chord tone?', 'The second one: the first is the preparation, a chord tone of the previous chord; the second is the suspension, which no longer fits the new chord.'],
    ],
  },
  ant: {
    slug: 'anticipations', es: 'anticipacion', theory: 'anticipacion/', name: 'anticipations', theoryName: 'the anticipation',
    title: 'Anticipation Exercise: Find Them in a Chorale',
    description: 'Find the anticipations in four-part chorales: a note of the next chord that arrives early. Mark them and check your answers, with audio and Roman numerals.',
    h1: 'Exercise: Find the Anticipations',
    intro: 'Each score is a four-part chorale with <strong>one or two anticipations</strong>. Find them, mark them and press “Check”.',
    recognize: `<ul>
  <li>It is <strong>unaccented</strong>, just before the chord change.</li>
  <li>It <strong>does not belong to the chord</strong> that is sounding, but it <strong>does belong to the next one</strong>.</li>
  <li>It <strong>is repeated</strong>: the next note in that voice is the same.</li>
</ul>`,
    mistakes: `<ul>
  <li><strong>Marking the repetition</strong>: the non-chord tone is the first one, the one that arrives early; the second is already a chord tone.</li>
  <li><strong>Mistaking it for a passing tone</strong>: an anticipation does not move on to another note; it stays on the same one.</li>
</ul>`,
    faq: [
      ['What is an anticipation in music?', 'A non-chord tone that sounds a note of the next chord early: it is unaccented, over the previous chord, to which it does not belong, and it is repeated when the new chord arrives.'],
      ['Which of the two equal notes is the anticipation?', 'The first one, which sounds before the chord change. The second already belongs to the new chord and is a chord tone.'],
      ['What is the difference between an anticipation and a suspension?', 'They are opposites: an anticipation sounds a note of the next chord early; a suspension holds a note of the previous chord.'],
    ],
  },
  esc: {
    slug: 'escape-tones', es: 'escapada', theory: 'escapada/', name: 'escape tones', theoryName: 'the escape tone',
    title: 'Escape Tone Exercise: Find Them in a Chorale',
    description: 'Find the escape tones in four-part chorales: approached by step and left by leap in the opposite direction. Mark them and check your answers, with audio.',
    h1: 'Exercise: Find the Escape Tones',
    intro: 'Each score is a four-part chorale with <strong>one or two escape tones</strong>. Find them, mark them and press “Check”.',
    recognize: `<ul>
  <li>It is approached <strong>by step</strong> from a chord tone.</li>
  <li>It is left <strong>by leap</strong> (almost always a third) <strong>in the opposite direction</strong>.</li>
  <li>It is <strong>unaccented</strong>.</li>
</ul>
<p>This is the most widespread definition. Some textbooks use the name for the reverse figure (approached by leap and resolved by step); we explain it on the theory page.</p>`,
    mistakes: `<ul>
  <li><strong>Mistaking it for a neighbor tone</strong>: a neighbor tone returns by step to the same note; an escape tone leaps away to another one.</li>
  <li><strong>Marking the note the leap lands on</strong>: that is already a chord tone of the next chord.</li>
</ul>`,
    faq: [
      ['What is an escape tone in music?', 'An unaccented non-chord tone approached by step from a chord tone and left by leap, almost always a third, in the opposite direction.'],
      ['What is the difference between an escape tone and a neighbor tone?', 'A neighbor tone returns by step to the note it left; an escape tone leaps away in the opposite direction to another note.'],
      ['Do all textbooks define the escape tone the same way?', 'No. The definition used here is the most widespread; some books use the name for the reverse figure, approached by leap and resolved by step.'],
    ],
  },
  ped: {
    slug: 'pedal-point', es: 'nota-pedal', theory: 'nota-pedal/', name: 'pedal points', theoryName: 'the pedal point',
    title: 'Pedal Point Exercise: Find It in a Chorale',
    description: 'Find the pedal point in four-part chorales: in the bass, on the tonic or the dominant, or in the soprano (inverted pedal). Check it, with audio.',
    h1: 'Exercise: Find the Pedal Point',
    intro: 'Each score is a four-part chorale with <strong>one pedal point</strong>: in the bass, on the tonic or the dominant, or in the soprano (an inverted pedal). Find it, mark it and press “Check”. Then see which chords it clashes with.',
    recognize: `<ul>
  <li>It is a <strong>long or repeated note</strong> that lasts <strong>several chords</strong>.</li>
  <li>It <strong>clashes</strong> with at least one of them, which does not contain it.</li>
  <li>It <strong>starts and ends as a chord tone</strong>.</li>
  <li>It is almost always the <strong>tonic</strong> or the <strong>dominant</strong>.</li>
</ul>`,
    mistakes: `<ul>
  <li><strong>Looking for it only in the bass</strong>: in the soprano it is called an inverted pedal.</li>
  <li><strong>Labeling the chords with the pedal</strong>: the Roman numerals below are read as if the pedal were not there. Over a dominant pedal, the tonic chord is labeled I even though it sounds as a 6/4 (second-inversion) chord.</li>
</ul>`,
    faq: [
      ['What is a pedal point?', 'A note that is held, long or repeated, while the chords change above it (or below it). It starts and ends as a chord tone and clashes with the chords that do not contain it.'],
      ['What is an inverted pedal?', 'A pedal point in the highest voice instead of the bass.'],
      ['How are the chords over a pedal point labeled?', 'As if the pedal were not there: you analyze the harmony of the moving voices and mark the pedal separately. So over a dominant pedal, the tonic chord is labeled I even though it sounds as a 6/4.'],
    ],
  },
  todos: {
    slug: 'mixed', es: 'todas', theory: '', name: 'non-chord tones',
    title: 'Non-Chord Tones Exercise: All Types Mixed in a Chorale',
    description: 'Find the non-chord tones in a four-part chorale and name each one: passing tone, neighbor tone, appoggiatura, suspension, anticipation or escape tone.',
    h1: 'Exercise: All the Non-Chord Tones',
    intro: 'Now, all mixed together. Each score is a four-part chorale with <strong>three to five non-chord tones of different types</strong>. Tap each one, choose what it is (<strong>passing tone, neighbor tone, appoggiatura, suspension, anticipation or escape tone</strong>) and press “Check”. A note you find but label with the wrong type counts as wrong.',
    recognize: `<p>First look at when the note falls, then at how it is approached and left:</p>
<div class="tm-table-wrap"><table class="tm-table">
<thead><tr><th>Falls…</th><th>Approached and left</th><th>It is a…</th></tr></thead>
<tbody>
<tr><td>Unaccented</td><td>By step, and continues by step in the same direction</td><td><a href="${T}nota-de-paso/">Passing tone</a></td></tr>
<tr><td>Unaccented</td><td>By step, and returns by step to the same note</td><td><a href="${T}floreo/">Neighbor tone</a></td></tr>
<tr><td>Unaccented</td><td>By step, and leaps away in the opposite direction</td><td><a href="${T}escapada/">Escape tone</a></td></tr>
<tr><td>Unaccented</td><td>It is a note of the next chord, which is repeated</td><td><a href="${T}anticipacion/">Anticipation</a></td></tr>
<tr><td>With the chord</td><td>Tied (or repeated) from the previous chord, resolves by step</td><td><a href="${T}retardo/">Suspension</a></td></tr>
<tr><td>With the chord</td><td>Unprepared, resolves by step</td><td><a href="${T}apoyatura/">Appoggiatura</a></td></tr>
</tbody></table></div>`,
    mistakes: `<ul>
  <li><strong>Suspension or appoggiatura</strong>: both fall with the chord and resolve by step; the only difference is whether the note came from the previous chord.</li>
  <li><strong>Passing tone or neighbor tone</strong>: look at where the voice goes next.</li>
  <li><strong>Anticipation or escape tone</strong>: an anticipation is repeated; an escape tone leaps.</li>
</ul>`,
    faq: [
      ['Which non-chord tones are in this exercise?', 'Passing tone, neighbor tone, appoggiatura, suspension, anticipation and escape tone. The pedal point has its own exercise.'],
      ['How do you tell one non-chord tone from another?', 'By two things: whether it falls on the strong beat (with the chord) or is unaccented, and how it is approached and left (by step, by leap, repeating the note or tying it from the previous chord).'],
      ['What happens if I find the note but choose the wrong type?', 'It counts as wrong, and the note turns gray with the answer. Tap it to read why it is the type it is.'],
    ],
  },
};

function page(tipo) {
  const x = TYPES[tipo];
  const theoryLink = tipo === 'todos'
    ? `Each type is explained, with examples you can hear and excerpts from Bach, in <a href="${T}">non-chord tones</a>.`
    : `The full explanation, with examples you can hear, is in <a href="${T}${x.theory}">${x.theoryName}</a>.`;
  const more = tipo === 'todos'
    ? `<p>Keep practicing with the <a href="${E}">exercise for each type</a>, the <a href="/ejercicios/cadencias/">cadences exercise</a> and <a href="/ejercicios/cifrado-romano/">Roman numerals</a>.</p>`
    : `<p>When you can find them all, try the <a href="${E}todas/">exercise with all the non-chord tones mixed</a>, or go back to <a href="${E}">all the non-chord tone exercises</a>.</p>`;
  return dictionaryPage({
    path: `/en/exercises/non-chord-tones/${x.slug}/`,
    esPath: `${E}${x.es}/`,
    title: x.title,
    description: x.description,
    h1: x.h1,
    crumbs,
    datePublished: DATE, dateModified: DATE,
    scripts,
    body: `<p>${x.intro} You will see the answer in color and, when you tap each note, why it is a chord tone or a non-chord tone.</p>

<div class="tm-nee" data-tipo="${tipo}"></div>
${pitchNote}

<h2>${tipo === 'todos' ? 'How to tell the non-chord tones apart' : `How to recognize ${x.name}`}</h2>
${x.recognize}
<p>${theoryLink}</p>

<h2>Common mistakes</h2>
${x.mistakes}

${howItWorks(tipo === 'ped' ? 'without the pedal' : 'without non-chord tones', tipo === 'ped' ? 'Tap the note you think is the pedal point' : 'Tap the notes you think are non-chord tones')}
${more}

${faq(x.faq)}`,
  });
}

const CARDS = [
  ['nota-de-paso', 'np', '#1565c0', 'Passing Tones', 'Find one to three passing tones: they connect two chord tones by step, in the same direction.'],
  ['floreo', 'fl', '#2e7d32', 'Neighbor Tones', 'Find the neighbor tones: they leave a note by step and return to it.'],
  ['apoyatura', 'ap', '#c62828', 'Appoggiaturas', 'Accented, unprepared non-chord tones that resolve by step.'],
  ['retardo', 'ret', '#6a1b9a', 'Suspensions', 'Preparation, suspension and resolution. The answer shows their figures: 4-3, 9-8, 7-6…'],
  ['anticipacion', 'ant', '#bf4300', 'Anticipations', 'A note of the next chord that arrives early and is repeated.'],
  ['escapada', 'esc', '#006b76', 'Escape Tones', 'Approached by step and left by leap in the opposite direction.'],
  ['nota-pedal', 'ped', '#5d4037', 'Pedal Point', 'In the bass, on the tonic or the dominant, or in the soprano: find it and see which chords it clashes with.'],
  ['todas', 'todos', '#1a1a1a', 'All Mixed', 'Three to five non-chord tones of different types: find them and name each one.'],
];
const ABBR = { np: 'PT', fl: 'NT', ap: 'APP', ret: 'SUS', ant: 'ANT', esc: 'ET', ped: 'Ped.', todos: 'All' };

function hub() {
  return dictionaryPage({
    path: '/en/exercises/non-chord-tones/',
    esPath: E,
    title: 'Non-Chord Tone Exercises: Find Them in the Score',
    description: 'Interactive non-chord tone exercises: passing tones, neighbor tones, appoggiaturas, suspensions, anticipations, escape tones and pedal points, with audio.',
    h1: 'Non-Chord Tone Exercises',
    crumbs: [['Music Exercises', '/ejercicios/']],
    datePublished: DATE, dateModified: DATE,
    body: `<p>Exercises to recognize <a href="${T}">non-chord tones</a> in the score, as in harmony and analysis classes: a four-part chorale with the Roman numerals of its chords, and you find the notes that do not belong to the chord. There is one for each type and a final one with all of them mixed. They are corrected instantly, and each note explains why it is a chord tone or a non-chord tone.</p>

<h2>The exercises</h2>

<style>
.ej-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 22px; margin: 20px 0 36px; }
.ej-card { background: white; border-radius: 15px; padding: 26px; border: 1px solid #e8e0cc; box-shadow: 0 4px 6px rgba(0,0,0,0.02); display: flex; flex-direction: column; }
.ej-card h3 { margin: 0 0 10px; font-size: 1.2rem; }
.ej-card p { color: #555; font-size: 0.95rem; margin: 0 0 22px; }
.ej-card-icon { width: 50px; height: 50px; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin-bottom: 18px; color: #fff; font-weight: 800; font-size: 1rem; font-family: Arial, Helvetica, sans-serif; font-style: italic; }
.ej-btn { display: inline-block; margin-top: auto; align-self: flex-start; padding: 12px 24px; color: white; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 0.9rem; }
@media (max-width: 600px) {
  .ej-cards { grid-template-columns: 1fr; gap: 16px; }
  .ej-card { padding: 20px; }
  .ej-btn { display: block; text-align: center; align-self: stretch; }
}
</style>

<section class="ej-cards">
${CARDS.map(([slug, tipo, col, tit, txt]) => `  <div class="ej-card">
    <div class="ej-card-icon" style="background:${col}${tipo === 'todos' ? ';font-size:.8rem;font-style:normal' : ''}" aria-hidden="true">${ABBR[tipo]}</div>
    <h3><a href="${E + slug}/" style="color:inherit;text-decoration:none">${tit}</a></h3>
    <p>${txt}</p>
    <a href="${E + slug}/" class="ej-btn" style="background:${col}">Start<span class="sr-only"> ${tit}</span></a>
  </div>`).join('\n')}
</section>

<h2>How they work</h2>
<p>Each exercise brings a four-part chorale in a major or minor key with up to three sharps or flats, with the Roman numeral of each chord below it. You can listen to it on the piano before answering. Mark the notes, press “Check” and you will see the answer in color; then tap each note to read why it is a chord tone or a non-chord tone, and play the chorale without its non-chord tones to compare. Scores are not repeated until you have seen them all.</p>
<p>If this is your first time, start with <a href="${E}nota-de-paso/">passing tones</a> and <a href="${E}floreo/">neighbor tones</a>, the most common ones, and leave the <a href="${E}todas/">all-mixed exercise</a> for the end.</p>

<p class="tm-nota">The chorales and their labels follow the Spanish conservatory tradition. Roman numerals follow American usage in the scores (upper case for major, lower case for minor, ° for diminished). The cadential six-four is labeled I 6/4, and over a dominant pedal the tonic is labeled I.</p>

<h2>Before you start</h2>
<p>To know whether a note is a non-chord tone, you first need to know which chord is sounding: review <a href="/diccionario-musical/acordes/acordes-triadas/">triads</a>, <a href="/ejercicios/cifrado-romano/">Roman numerals</a> and the theory of each type in <a href="${T}">non-chord tones</a>.</p>

${faq([
  ['What is a non-chord tone?', 'A note that sounds together with a chord without belonging to it. The main ones are the passing tone, the neighbor tone, the appoggiatura, the suspension, the anticipation, the escape tone and the pedal point.'],
  ['Which exercise should I start with?', 'Passing tones and neighbor tones, the most common and the easiest to spot. Leave the all-mixed exercise for the end.'],
  ['Are the scores taken from real pieces?', 'No: they are four-part chorales written for these exercises following the rules of classical harmony, each one checked individually. The Bach excerpts are on the theory pages.'],
])}`,
  });
}

module.exports = { page, hub };
