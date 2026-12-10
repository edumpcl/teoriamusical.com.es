const dictionaryPage = require('../dictionary-page');
const faq = require('../faq-html');
const { D, F, EXPL, NOTE, crumbs, scripts } = require('../chromatic');
module.exports = dictionaryPage({
  path: '/en/music-dictionary/advanced-harmony/neapolitan-sixth/',
  esPath: '/diccionario-musical/armonia-avanzada/sexta-napolitana/',
  title: 'Neapolitan Sixth Chord (N6): How It Works',
  description: 'The Neapolitan sixth is a major chord on the lowered second degree, in first inversion, that leads to the dominant. How to build and resolve it.',
  h1: 'Neapolitan Sixth',
  crumbs,
  articleClass: 'tm-article tm-article--wide',
  datePublished: '2026-12-10', dateModified: '2026-12-10',
  scripts,
  body: `<p>The <strong>Neapolitan sixth</strong> (or Neapolitan sixth chord) is a <strong>major chord built on the lowered second degree</strong>, almost always written in <strong>first inversion</strong>, so that the fourth degree is in the bass. In A minor it is B♭ – D – F, with D in the bass; in C minor, D♭ – F – A♭, with F in the bass. It is labeled <strong>N6</strong> (or ♭II6) and its job is to <strong>prepare the dominant</strong>.</p>

${F('N6-m', 'am', 'A minor: i – N6 – V – i. B♭ (the lowered second degree) falls to G♯, the leading tone, by a diminished third.')}

${NOTE}

<h2>Why “sixth” and why “Neapolitan”</h2>
<p>“Sixth” refers to the first-inversion figure: above the bass (D, in A minor) the characteristic note, B♭, is a (minor) <strong>sixth</strong> away. “Neapolitan” is traditionally linked to the composers of the Neapolitan opera school (Alessandro Scarlatti, Pergolesi…), although the origin of the name is uncertain: the chord already appears in the 17th century, in Carissimi, Corelli or Purcell, and every Classical and Romantic composer used it.</p>

<h2>How to build it</h2>
<ol>
  <li>Take the <strong>second degree</strong> of the key and <strong>lower it a half step</strong>: in A minor, B → B♭.</li>
  <li>Build a <strong>major triad</strong> on it: B♭ – D – F.</li>
  <li>Put it in <strong>first inversion</strong>: the bass is the third of the chord, which is the fourth degree of the key (D).</li>
</ol>
<p>In a minor key only one note needs altering (the second degree), because the fourth and sixth degrees already belong to the scale. In a major key it takes two: in C major, D♭ – F – A♭ (the lowered second and sixth degrees).</p>

<h2>Function: a substitute for ii and IV</h2>
<p>The Neapolitan has a <strong>predominant (subdominant) function</strong>: it takes the place of ii6 or iv before the dominant. It shares their bass (the fourth degree), so the ear hears it as a preparation of the dominant, only far more intense because of the lowered second degree, a half step above the tonic.</p>

<h2>How it resolves</h2>
<ul>
  <li><strong>Double the bass</strong> (the fourth degree, the third of the chord), never the lowered note.</li>
  <li>The <strong>lowered second degree falls</strong>: straight to the leading tone, by a <strong>diminished third</strong> (B♭ → G♯), or first to the tonic when the cadential six-four comes in between.</li>
  <li>Avoid a melodic <strong>augmented second</strong>: in A minor, the fifth of the chord (F) must not rise to the leading tone (G♯); F falls to E.</li>
  <li>The <strong>cross relation</strong> between B♭ and the B natural of the dominant’s fifth cannot be avoided if V has its fifth. It is accepted because B♭ resolves in its own voice, falling to G♯.</li>
</ul>
${F('N6-64-m', 'am', 'A minor: i – N6 – i6/4 – V – i. B♭ falls to A in the cadential six-four, and from there to G♯ by step.')}
<p class="tm-nota">On this site the cadential six-four is labeled as a tonic chord (i6/4 – V). Many American textbooks analyze the same sonority as a dominant with suspensions, V6/4–5/3.</p>

<h3>In a major key</h3>
${F('N6-M', 'C', 'C major: I – N6 – V – I. In major, the Neapolitan needs two accidentals: D♭ and A♭.')}

<h2>Neapolitan sixth explorer</h2>
${EXPL('napolitana', 'N6-m')}

<h2>How to label it</h2>
<p>The usual label is <strong>N6</strong>: N for Neapolitan with the first-inversion figure. It is also written <strong>♭II6</strong> (lowered second degree in first inversion), which says the same with general Roman numerals. In root position (less common) it is labeled N or ♭II.</p>

<h2>Common mistakes</h2>
<ul>
  <li><strong>Writing C♯ instead of D♭</strong> (in C minor): the note is the lowered second degree, so it takes the name of the second degree.</li>
  <li><strong>Doubling the lowered note.</strong> Double the bass.</li>
  <li><strong>Moving the lowered second degree up.</strong> It must fall, toward the leading tone or the tonic.</li>
  <li><strong>Mistaking it for a borrowed chord.</strong> The lowered second degree is in neither the parallel major nor the parallel minor scale: the Neapolitan is a family of its own.</li>
</ul>

<h2>Practice</h2>
<p>The “Neapolitan and augmented sixths” level of the <a href="/ejercicios/armonia-cromatica/">chromatic chords exercise</a> mixes the Neapolitan with the <a href="${D}sextas-aumentadas/">augmented sixth chords</a>, the other chromatic predominants.</p>

${faq([
  ['What is the Neapolitan sixth?', 'A major chord on the lowered second degree, usually in first inversion. In A minor it is B♭ – D – F with D in the bass. It has a predominant function and prepares the dominant.'],
  ['Why is it called the Neapolitan sixth?', '“Sixth” because of the first-inversion figure: the lowered second degree is a sixth above the bass. “Neapolitan” is traditionally linked to the Neapolitan opera school (Alessandro Scarlatti, Pergolesi…), although the origin of the name is uncertain: the chord was already in use in the 17th century.'],
  ['How is the Neapolitan sixth labeled?', 'N6 or ♭II6. Both mean the major chord on the lowered second degree in first inversion.'],
  ['Where does the Neapolitan chord resolve?', 'To the dominant, directly or through the cadential six-four (i6/4 – V). The lowered second degree falls: to the leading tone by a diminished third, or to the tonic by step.'],
])}`,
});
