'use strict';
module.exports = [{
  dir: 'ejercicios/transporte',
  js: ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'ejercicio-transporte'],
  datePublished: '2026-12-12',
  title: 'Ejercicios de transporte: pasar una melodía a otra tonalidad',
  desc: 'Ejercicios de transporte musical con corrección: transporta melodías a otra tonalidad, escribe para clarinete en Si♭, trompa en Fa o saxo alto, y averigua la nueva tonalidad.',
  h1: 'Ejercicios de transporte',
  breadcrumb: [{ name: 'Ejercicios', url: '/ejercicios/' }], wide: true,
  body: `
<p>El <strong>transporte</strong> (también se dice <strong>transposición</strong>: son sinónimos) consiste en escribir o tocar una música en otra tonalidad, más aguda o más grave, sin cambiar nada más: todas las notas se mueven el mismo intervalo. Se usa para adaptar una canción a la voz de quien canta y, sobre todo, para escribir las partes de los <a href="/diccionario-musical/instrumentos-transpositores/">instrumentos transpositores</a>, como el clarinete, la trompeta, la trompa o el saxofón. Aquí tienes tres ejercicios con corrección y audio.</p>

<h2>Transporta la melodía</h2>
<p>Una melodía corta en una tonalidad y una instrucción: transpórtala una segunda, una tercera, una cuarta o una quinta, hacia arriba o hacia abajo. En el pentagrama de abajo ya está puesta la armadura nueva: escribe las notas una a una. Arrastra hasta la altura y suelta (la lupa enseña la nota antes de ponerla); con «Según la armadura» la nota lleva la alteración que le toca, y con ♯, ♭ o ♮ le pones otra.</p>
<div class="tm-tp" data-nivel="melodia"></div>

<h2>Instrumentos transpositores</h2>
<p>Un clarinete en Si♭ lee un Do y suena un Si♭: lo escrito y lo que suena no coinciden. En este ejercicio pasas del sonido real a lo que lee el instrumento (lo que hay que escribir en su parte) o al revés, con el clarinete en Si♭ y en La, la trompeta y el fliscorno en Si♭, la trompa y el corno inglés en Fa, el saxofón alto y el requinto en Mi♭. Si no recuerdas cuánto transporta cada uno, pulsa «Pista».</p>
<div class="tm-tp" data-nivel="instrumento"></div>

<h2>¿En qué tonalidad queda?</h2>
<p>Antes de escribir una sola nota hay que saber la tonalidad nueva y su armadura. Elige la respuesta: a veces es una melodía transportada un intervalo y a veces la parte de un instrumento transpositor.</p>
<div class="tm-tp" data-nivel="tonalidad"></div>

<h2>Cómo se transporta una melodía</h2>
<ol>
  <li><strong>Busca la tonalidad nueva.</strong> Mueve la tónica el intervalo que se pide, con su calidad exacta: Re mayor una 3ª menor ascendente da Fa mayor (no Fa♯). Pon su <a href="/diccionario-musical/tonalidades/tonalidades-y-armaduras/">armadura</a>. El modo no cambia: una tonalidad menor sigue siendo menor.</li>
  <li><strong>Mueve cada nota el mismo número de notas.</strong> Si transportas una 3ª, cada nota sube o baja dos nombres de nota en la serie Do, Re, Mi…: Re pasa a Fa, Mi a Sol, La a Do. La armadura nueva se encarga de casi todas las alteraciones.</li>
  <li><strong>Transporta también las alteraciones accidentales.</strong> Una nota alterada sigue alterada respecto a su tonalidad: la sensible de La menor (Sol♯) es Si♮ en Do menor, aunque la armadura de Do menor lleve Si♭. Por eso a veces el sostenido se convierte en becuadro, o el becuadro en bemol.</li>
  <li><strong>Comprueba un par de intervalos.</strong> Entre dos notas seguidas tiene que haber el mismo intervalo en la melodía original y en la transportada.</li>
</ol>
<p>En el conservatorio se aprende además el transporte <em>mental</em> (a primera vista), imaginando otra clave y otra armadura, que sirve para tocar directamente una parte escrita en otra tonalidad. Aquí se practica el transporte escrito, que es la base para entenderlo.</p>
<p>Para los instrumentos, la regla es siempre la misma: el instrumento suena un intervalo más grave (o más agudo) de lo que lee, así que su parte se escribe ese mismo intervalo al revés. En muchas partituras orquestales clásicas y románticas las trompas (y a veces las trompetas) se escriben sin armadura, con las alteraciones junto a cada nota; aquí se usa la armadura, como en las ediciones actuales y en las bandas. La tabla completa de cuánto transporta cada instrumento está en la página de <a href="/diccionario-musical/instrumentos-transpositores/">instrumentos transpositores</a>, que tiene además un conversor de escrito a real.</p>`,
  faq: [
    { q: '¿Transporte o transposición?', a: 'Son sinónimos. En el conservatorio y en los libros de lenguaje musical se dice sobre todo transporte (y transportar); transposición (y transponer) es más habitual al hablar de los instrumentos transpositores. Las dos palabras significan escribir o tocar la música en otra tonalidad.' },
    { q: '¿Cómo se transporta una partitura para clarinete en Si♭?', a: 'El clarinete en Si♭ suena una 2ª mayor más grave de lo que lee, así que su parte se escribe una 2ª mayor más aguda que el sonido real. La armadura cambia en consecuencia: lleva dos sostenidos más (o dos bemoles menos). Una obra en Fa mayor se escribe para el clarinete en Sol mayor.' },
    { q: '¿Qué armadura lleva el saxofón alto si la obra está en Do mayor?', a: 'La de La mayor, con tres sostenidos. El saxofón alto en Mi♭ suena una 6ª mayor más grave de lo que lee, así que su parte va una 6ª mayor más aguda: de Do a La.' },
    { q: '¿Al transportar cambia el modo?', a: 'No. Una melodía en modo mayor sigue en mayor y una en menor sigue en menor: solo cambia la altura. Por eso se transporta con el intervalo exacto (no basta con contar letras): si la tónica sube una 2ª mayor, todas las notas suben una 2ª mayor.' }
  ],
  related: [
    { text: 'Instrumentos transpositores (con conversor)', url: '/diccionario-musical/instrumentos-transpositores/' },
    { text: 'Tonalidades y armaduras', url: '/diccionario-musical/tonalidades/tonalidades-y-armaduras/' },
    { text: 'Círculo de quintas', url: '/diccionario-musical/tonalidades/circulo-de-quintas/' },
    { text: 'Notas del clarinete (escritas y reales)', url: '/diccionario-musical/notas-del-clarinete/' },
    { text: 'Notas de la trompa', url: '/diccionario-musical/notas-de-la-trompa/' },
    { text: 'Ejercicios de tonalidades', url: '/ejercicios/tonalidades/' },
    { text: 'Ejercicios de intervalos', url: '/ejercicios/ejercicios-de-intervalos-musicales/' }
  ]
}];
