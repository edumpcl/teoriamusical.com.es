'use strict';
/* Enlace de acordes a cuatro voces y bajo cifrado: dos páginas de teoría y dos de ejercicios.
   node tools/paginas-src/build.js enlace-acordes.js [--forzar]   (con --forzar, relanzar después insert_ads.py en las cuatro) */
const JS = ['tm-piano-audio', 'tm-mei', 'tm-notacion', 'enlace-acordes'];
const fig = (id, txt, modo) => `<figure class="tm-ea-ej" data-ej="${id}"${modo ? ` data-modo="${modo}"` : ''}><figcaption>${txt}</figcaption></figure>`;

module.exports = [
  /* ================= Teoría: enlace de acordes ================= */
  {
    dir: 'diccionario-musical/enlace-de-acordes',
    js: JS,
    datePublished: '2026-12-12',
    title: 'Enlace de acordes a cuatro voces: reglas y ejemplos',
    desc: 'Cómo se enlazan los acordes a cuatro voces: tesituras, disposición, duplicaciones, nota común, quintas y octavas paralelas, directas, sensible y séptima.',
    h1: 'Enlace de acordes a cuatro voces',
    breadcrumb: [{ name: 'Diccionario Musical', url: '/diccionario-musical/' }], wide: true,
    body: `
<p>El <strong>enlace de acordes</strong> es el paso de un acorde al siguiente cuidando lo que hace cada voz. En armonía se escribe a <strong>cuatro voces</strong> (soprano, contralto, tenor y bajo, como un coro) y casi siempre se parte de un bajo dado con su cifrado: el trabajo consiste en escribir las otras tres voces de modo que cada acorde esté completo y cada voz cante bien. Las normas de esta página son las de la armonía tonal que se estudia en el conservatorio; cada ejemplo lleva debajo lo que dice el mismo corrector del <a href="/ejercicios/enlace-de-acordes/">ejercicio de enlace de acordes</a>.</p>

<h2>Las cuatro voces y sus tesituras</h2>
<p>En el sistema de piano, la soprano y la contralto se escriben en clave de sol y el tenor y el bajo en clave de fa. Cada voz tiene su <strong>tesitura</strong>, la zona en la que canta cómoda (Do₄ es el Do central):</p>
<ul>
  <li><strong>Soprano:</strong> de Do₄ a Sol₅.</li>
  <li><strong>Contralto:</strong> de Sol₃ a Do₅.</li>
  <li><strong>Tenor:</strong> de Do₃ a Sol₄.</li>
  <li><strong>Bajo:</strong> de Mi₂ a Do₄.</li>
</ul>
<p>Las voces no se cruzan (la contralto no sube por encima de la soprano, ni el tenor por encima de la contralto) y entre dos voces seguidas de arriba no hay más de una octava. Entre el tenor y el bajo sí puede haber más.</p>

<h2>Disposición cerrada y abierta</h2>
<p>La <strong>disposición</strong> es cómo se reparten las notas del acorde entre las voces. En la <strong>disposición cerrada</strong> las tres voces de arriba van lo más juntas posible: entre la soprano y el tenor no cabe otra nota del acorde. En la <strong>disposición abierta</strong> sí cabe: las voces se separan y el acorde suena más amplio. Las dos son correctas y en un mismo ejercicio se puede pasar de una a otra.</p>
<p>La <strong>posición</strong> del acorde es otra cosa: depende de la nota que lleva la soprano. Si lleva la fundamental, el acorde está en posición de octava; si lleva la tercera, en posición de tercera, y si lleva la quinta, en posición de quinta.</p>
${fig('disposicion', 'El acorde de Do mayor en disposición cerrada y en disposición abierta, los dos en posición de octava.')}

<h2>Qué nota se duplica</h2>
<p>Una tríada tiene tres notas y hay cuatro voces: una se <strong>duplica</strong>.</p>
<ul>
  <li><strong>Estado fundamental:</strong> lo normal es duplicar la fundamental; también vale la quinta. En los acordes mayores es mejor no duplicar la tercera; en los menores (en modo mayor, el II, el III y el VI) sí se puede. En la cadencia rota (V–VI) se duplica la tercera del VI, para que la sensible pueda subir sin hacer quintas ni octavas.</li>
  <li><strong>Acordes disminuidos</strong> (el VII, y el II en modo menor): se duplica la tercera (en el II6, el bajo) y nunca la quinta disminuida, que tiende a bajar.</li>
  <li><strong>Primera inversión (6):</strong> se puede duplicar cualquier nota menos la sensible. En el II6 lo habitual es duplicar el bajo.</li>
  <li><strong>Segunda inversión (6/4):</strong> se duplica el bajo.</li>
  <li><strong>Séptima de dominante:</strong> va completa, con sus cuatro notas, o sin la quinta y con la fundamental duplicada.</li>
  <li><strong>Nunca se duplican</strong> la sensible ni la séptima: las dos tienen una resolución obligada y, duplicadas, darían octavas paralelas.</li>
</ul>
<p>El acorde de tónica que sigue a la séptima de dominante puede ir sin quinta, con la fundamental triplicada: es lo que pasa cuando la sensible sube y la séptima baja. Fuera de ese caso, la tónica va completa.</p>

<h2>El movimiento de las voces: la nota común</h2>
<p>Entre dos voces hay tres movimientos posibles: <strong>directo</strong> (las dos suben o las dos bajan), <strong>contrario</strong> (una sube y la otra baja) y <strong>oblicuo</strong> (una se queda y la otra se mueve). La norma de oro del enlace es moverse lo menos posible:</p>
<ol>
  <li>Si los dos acordes tienen una <strong>nota común</strong>, se mantiene en la misma voz.</li>
  <li>Las demás voces van a la nota más cercana del acorde siguiente, mejor por grado conjunto.</li>
  <li>Si no hay nota común (por ejemplo, de IV a V), las tres voces de arriba se mueven por <strong>movimiento contrario</strong> al bajo.</li>
</ol>
${fig('nota-comun', 'I – IV – V – I en Do mayor: el Do se queda en la soprano del I al IV y el Sol en el tenor del V al I. Del IV al V no hay nota común: el bajo sube y las tres voces de arriba bajan.')}
<p>Las prácticas del blog trabajan justo estos dos casos: el <a href="/blog/practica-no-4-b/">enlace con nota común</a> y el <a href="/blog/practica-no-5-a/">enlace sin nota común</a>.</p>

<h2>Quintas y octavas paralelas</h2>
<p>Hay <strong>quintas paralelas</strong> (también se llaman <strong>consecutivas</strong>) cuando dos voces que forman una quinta justa pasan a otra quinta justa. Lo mismo con las <strong>octavas paralelas</strong> y los unísonos. Están prohibidas entre cualquier par de voces porque las dos voces dejan de sonar independientes: la armonía pierde una voz y el oído lo nota. También se evitan las quintas y octavas <strong>por movimiento contrario</strong> (de una quinta a una duodécima, o de una octava a un unísono); algunos manuales las toleran entre voces interiores, pero en un ejercicio de examen es más seguro no escribirlas. Una quinta disminuida seguida de una justa con el bajo (<strong>quintas desiguales</strong>) no es falta, pero suena pobre y se suele evitar.</p>
${fig('paralelas-mal', 'IV – V con todas las voces subiendo: quintas paralelas entre el tenor y el bajo y octavas paralelas entre la soprano y el bajo.')}
${fig('paralelas-bien', 'El mismo enlace bien hecho: el bajo sube y las tres voces de arriba bajan.')}

<h2>Quintas y octavas directas</h2>
<p>Hay una <strong>quinta u octava directa</strong> (u <strong>oculta</strong>) cuando dos voces llegan a una quinta o una octava por movimiento directo. Entre las voces extremas (soprano y bajo) se evitan si la soprano llega <strong>saltando</strong>; si la soprano llega por grado conjunto, se admiten. Entre las demás voces no se tienen en cuenta.</p>
${fig('directas-mal', 'I – V: el bajo y la soprano suben y la soprano salta a la octava del bajo: octava directa.')}
${fig('directas-bien', 'El mismo enlace con el bajo y la soprano por movimiento contrario: correcto.')}

<h2>Cruces y distancias</h2>
<p>Una voz no debe pasar por encima de la que tiene encima (<strong>cruce de voces</strong>), y entre soprano y contralto, o entre contralto y tenor, no debe haber más de una octava. Tampoco conviene que una voz vaya más allá de la nota que acaba de dejar la voz vecina (<strong>superposición</strong>).</p>
${fig('cruce-mal', 'Cruce de voces: el tenor (Mi) queda por encima de la contralto (Do).')}
${fig('distancia-mal', 'Más de una octava entre la soprano y la contralto.')}

<h2>La sensible y la séptima</h2>
<p>Dos notas tienen el camino marcado cuando la dominante va a la tónica:</p>
<ul>
  <li>La <strong>sensible</strong> sube a la tónica. En la soprano es obligatorio; en una voz interior se admite, como licencia, que baje a la quinta del acorde de tónica (en estado fundamental) para completarlo.</li>
  <li>La <strong>séptima</strong> del acorde de séptima de dominante baja por grado conjunto (a la tercera de la tónica). Algunos tratados admiten como licencia que suba en el paso de V+6 a I6, cuando el bajo sube; el corrector lo deja pasar con un aviso.</li>
</ul>
${fig('sensible-bien', 'V7 – I: la sensible (Si) sube a Do en la soprano y la séptima (Fa) baja a Mi en el tenor. La tónica queda sin quinta.')}
${fig('sensible-mal', 'La sensible de la soprano salta a Sol en lugar de subir a la tónica.')}
${fig('septima-mal', 'La séptima (Fa) sube a Sol en la soprano en lugar de bajar a Mi.')}

<h2>La cuarta y sexta cadencial</h2>
<p>El acorde de tónica en segunda inversión (I 6/4) antes de la dominante es la <strong>cuarta y sexta cadencial</strong>: suena sobre el bajo de la dominante y en realidad la retrasa. Se duplica el bajo, y las dos notas de arriba bajan por grado conjunto: la sexta a la quinta y la cuarta a la tercera, que es la sensible.</p>
${fig('cadencial', 'II6 – I 6/4 – V – I en Do mayor: Mi baja a Re y Do baja a Si sobre el bajo Sol, que no se mueve.')}

<h2>En modo menor</h2>
<p>En menor se usa la escala menor armónica: la sensible lleva una alteración que no está en la armadura (Si♮ en Do menor, Sol♯ en La menor). Hay que vigilar la <strong>segunda aumentada</strong> entre el sexto grado y la sensible (La♭–Si♮ en Do menor): ninguna voz debe hacer ese salto.</p>
${fig('menor', 'I – IV – V – I en Do menor, con el Si♮ de la sensible.')}

<h2>Cómo se hace un enlace, paso a paso</h2>
<ol>
  <li>Lee el cifrado y escribe debajo de cada bajo las notas de su acorde (el <a href="/ejercicios/cifrado-romano/">cifrado romano</a> da el grado y las cifras, la inversión).</li>
  <li>Escribe el primer acorde completo, en disposición cerrada o abierta, y decide qué nota duplicas.</li>
  <li>Para cada acorde siguiente, busca las notas comunes y mantenlas; mueve las demás voces a la nota más cercana.</li>
  <li>Resuelve la sensible y la séptima.</li>
  <li>Repasa cada par de voces buscando quintas y octavas paralelas, y la soprano con el bajo buscando directas.</li>
</ol>
<p>Para practicarlo con corrección automática, ve al <a href="/ejercicios/enlace-de-acordes/">ejercicio de enlace de acordes</a>. Cuando el bajo viene solo con números, sin el grado, es un <a href="/diccionario-musical/bajo-cifrado/">bajo cifrado</a>.</p>`,
    faq: [
      { q: '¿Qué son las quintas paralelas?', a: 'Dos voces que forman una quinta justa y pasan, moviéndose las dos, a otra quinta justa. Se llaman también quintas consecutivas. En la armonía a cuatro voces están prohibidas entre cualquier par de voces, igual que las octavas paralelas, porque las dos voces dejan de sonar independientes.' },
      { q: '¿Cuándo se permiten las octavas directas?', a: 'Las quintas y octavas directas (u ocultas) solo se vigilan entre las voces extremas, la soprano y el bajo. Se admiten cuando la soprano llega a la octava o la quinta por grado conjunto, y se evitan cuando llega saltando.' },
      { q: '¿Qué nota se duplica en un acorde en estado fundamental?', a: 'Normalmente la fundamental; también se puede duplicar la quinta. En los acordes mayores es mejor no duplicar la tercera, y nunca se duplica la sensible.' },
      { q: '¿Qué diferencia hay entre disposición y posición?', a: 'La disposición dice cómo de juntas van las tres voces de arriba: cerrada si no cabe otra nota del acorde entre la soprano y el tenor, abierta si cabe. La posición dice qué nota del acorde lleva la soprano: de octava (la fundamental), de tercera o de quinta.' }
    ],
    related: [
      { text: 'Ejercicio de enlace de acordes (con corrector)', url: '/ejercicios/enlace-de-acordes/' },
      { text: 'Bajo cifrado', url: '/diccionario-musical/bajo-cifrado/' },
      { text: 'Acordes tríadas y sus inversiones', url: '/diccionario-musical/acordes/acordes-triadas/' },
      { text: 'Acorde de séptima de dominante', url: '/diccionario-musical/acordes/acorde-de-septima-de-dominante/' },
      { text: 'Cadencias', url: '/diccionario-musical/cadencias/' },
      { text: 'Contrapunto por especies', url: '/diccionario-musical/contrapunto/especies/' },
      { text: 'Armonía: ejercicios prácticos (blog)', url: '/blog/armonia/' }
    ]
  },

  /* ================= Ejercicio: enlace de acordes ================= */
  {
    dir: 'ejercicios/enlace-de-acordes',
    js: JS,
    datePublished: '2026-12-12',
    title: 'Ejercicios de enlace de acordes a 4 voces con corrector',
    desc: 'Escribe soprano, contralto y tenor sobre un bajo dado y el corrector marca qué falla: paralelas, directas, cruces, sensible, séptima. Cuatro niveles.',
    h1: 'Ejercicios de enlace de acordes',
    breadcrumb: [{ name: 'Ejercicios', url: '/ejercicios/' }], wide: true,
    body: `
<p>Se da el bajo de una progresión con su cifrado (el grado en número romano y, si hace falta, las cifras de la inversión). Tú escribes las otras tres voces: <strong>soprano, contralto y tenor</strong>. Al pulsar «Comprobar», el corrector revisa cada acorde y cada enlace con las normas de la armonía a cuatro voces y te dice qué falla y dónde. No compara con una solución única: cualquier realización correcta vale. Después puedes ver una solución y escucharla junto a la tuya.</p>

<h2>Escribe las voces</h2>
<p>Elige el nivel: tríadas en estado fundamental; con inversiones y la cuarta y sexta cadencial; con la séptima de dominante y sus inversiones; o todo mezclado. Las progresiones están en tonalidades mayores y menores de hasta tres alteraciones, y el primer acorde ya viene escrito.</p>
<div class="tm-ea" data-modo="romano"></div>

<h2>Qué revisa el corrector</h2>
<p>Los <strong>errores</strong> (en rojo) son lo que en un examen de armonía se marca como falta:</p>
<ul>
  <li>Notas que no son del acorde, o una nota que falta (la quinta solo puede faltar en la séptima de dominante y en la tónica que la sigue, con la fundamental triplicada).</li>
  <li>Voces fuera de su tesitura, cruces de voces y más de una octava entre soprano y contralto o entre contralto y tenor.</li>
  <li>La sensible o la séptima duplicadas.</li>
  <li>Quintas y octavas paralelas (y por movimiento contrario) entre cualquier par de voces.</li>
  <li>Quintas y octavas directas entre la soprano y el bajo con salto en la soprano.</li>
  <li>La sensible que no sube a la tónica, la séptima que no baja por grado conjunto y la cuarta y sexta cadencial mal resuelta.</li>
  <li>Intervalos aumentados (como la segunda aumentada del modo menor) y saltos de séptima o de más de una octava.</li>
</ul>
<p>Los <strong>avisos</strong> (en naranja) no son errores, pero conviene evitarlos: la tercera duplicada en un acorde mayor en estado fundamental, la fundamental duplicada en un acorde disminuido, el 6/4 sin el bajo duplicado, una tónica sin quinta que no viene de la séptima de dominante, las quintas desiguales, una nota un grado fuera de la tesitura, los saltos grandes en las voces interiores, la superposición de voces y las cuatro voces moviéndose en el mismo sentido.</p>
<p>Todas estas normas, con ejemplos que suenan, están en la página de <a href="/diccionario-musical/enlace-de-acordes/">enlace de acordes a cuatro voces</a>. Si quieres practicar sin el número romano, solo con las cifras, prueba los <a href="/ejercicios/bajo-cifrado/">ejercicios de bajo cifrado</a>, y para trabajar en papel tienes las <a href="/blog/armonia/">prácticas de armonía del blog</a>.</p>`,
    faq: [
      { q: '¿El corrector acepta varias soluciones?', a: 'Sí. No compara tu ejercicio con una solución guardada: comprueba las normas en cada acorde y en cada enlace. Cualquier realización sin errores se da por buena, y la solución que se enseña es solo una de las posibles.' },
      { q: '¿Qué diferencia hay entre un error y un aviso?', a: 'Un error es una falta de armonía (quintas paralelas, sensible sin resolver, una nota que no es del acorde…). Un aviso señala algo que no es incorrecto pero que conviene evitar, como duplicar la tercera de un acorde mayor o mover las cuatro voces en el mismo sentido.' },
      { q: '¿Por qué el primer acorde ya está escrito?', a: 'Para fijar la disposición de partida, como en muchos ejercicios de armonía. A partir de él, cada acorde se enlaza con el anterior buscando la nota común y el movimiento mínimo.' },
      { q: '¿Qué tesituras usa el ejercicio?', a: 'Soprano de Do₄ a Sol₅, contralto de Sol₃ a Do₅, tenor de Do₃ a Sol₄ y bajo de Mi₂ a Do₄ (Do₄ es el Do central). Una nota que se pasa un grado se marca como aviso (hay manuales con tesituras algo más amplias); más allá, como error.' }
    ],
    related: [
      { text: 'Enlace de acordes a cuatro voces (teoría)', url: '/diccionario-musical/enlace-de-acordes/' },
      { text: 'Ejercicios de bajo cifrado', url: '/ejercicios/bajo-cifrado/' },
      { text: 'Ejercicios de cifrado romano', url: '/ejercicios/cifrado-romano/' },
      { text: 'Ejercicios de cadencias', url: '/ejercicios/cadencias/' },
      { text: 'Ejercicios de contrapunto', url: '/ejercicios/contrapunto/' },
      { text: 'Armonía: ejercicios prácticos (blog)', url: '/blog/armonia/' }
    ]
  },

  /* ================= Teoría: bajo cifrado ================= */
  {
    dir: 'diccionario-musical/bajo-cifrado',
    js: JS,
    datePublished: '2026-12-12',
    title: 'Bajo cifrado: qué es, cómo se lee y cómo se realiza',
    desc: 'Qué es el bajo cifrado (cifrado barroco), qué significan el 6, el 6/4, el 7, el 6/5, el 4/3 y el 2, el signo + de la sensible y cómo se realiza.',
    h1: 'Bajo cifrado',
    breadcrumb: [{ name: 'Diccionario Musical', url: '/diccionario-musical/' }], wide: true,
    body: `
<p>Un <strong>bajo cifrado</strong> es una línea de bajo con números (las <strong>cifras</strong>) que indican los acordes que suenan encima. Nació en el Barroco con el <strong>bajo continuo</strong>: el clavecinista o el organista leía solo el bajo y sus cifras e improvisaba la armonía; de ahí que también se llame <strong>cifrado barroco</strong>. Hoy sigue siendo una de las formas habituales de plantear los ejercicios de armonía (la otra es dar la soprano): se da el bajo cifrado y hay que <strong>realizarlo</strong>, es decir, escribir las voces que faltan.</p>

<h2>Qué indican las cifras</h2>
<p>Cada cifra es un <strong>intervalo contado desde el bajo</strong>, normalmente reducido a la octava (las cifras 9 y 10 solo aparecen cuando importa la octava): un 6 quiere decir que encima del bajo hay una sexta. Las notas se toman de la tonalidad (la armadura dice si van alteradas). Como escribir todos los intervalos sería largo, se abrevian: se escribe solo lo que distingue un acorde de otro.</p>

<h2>Las cifras de las tríadas</h2>
<ul>
  <li><strong>Sin cifra</strong> (5/3 completo): tercera y quinta sobre el bajo. El bajo es la fundamental: <strong>estado fundamental</strong>.</li>
  <li><strong>6</strong> (6/3): sexta y tercera. El bajo es la tercera del acorde: <strong>primera inversión</strong>. La fundamental está una sexta por encima del bajo.</li>
  <li><strong>6/4</strong>: sexta y cuarta. El bajo es la quinta del acorde: <strong>segunda inversión</strong>. La fundamental es la cuarta.</li>
</ul>
${fig('triadas-cifras', 'El acorde de Do mayor en estado fundamental (sin cifra), en primera inversión (6) y en segunda inversión (6/4).', 'bajo')}

<h2>Las cifras de la séptima de dominante</h2>
<p>Un acorde de séptima tiene cuatro notas, así que tiene cuatro estados: el fundamental y tres inversiones. Las cifras completas y las abreviadas son:</p>
<ul>
  <li><strong>7</strong> (7/5/3): estado fundamental.</li>
  <li><strong>6/5</strong> (6/5/3): primera inversión; el bajo es la sensible.</li>
  <li><strong>4/3</strong> (6/4/3): segunda inversión.</li>
  <li><strong>2</strong> o <strong>4/2</strong> (6/4/2): tercera inversión; el bajo es la séptima, que bajará por grado conjunto.</li>
</ul>
${fig('septima-cifras', 'La séptima de dominante de Do mayor en estado fundamental y en sus tres inversiones, con el cifrado que se usa en este sitio.', 'bajo')}

<h2>Alteraciones, el signo + y los números tachados</h2>
<p>En el bajo cifrado barroco, una alteración junto a una cifra altera esa nota (♯6: la sexta, subida), y una <strong>alteración sola</strong> se refiere a la tercera: un ♯ debajo de Mi en La menor pide Sol♯. En este sitio se usan además dos convenciones, habituales en muchos conservatorios españoles:</p>
<ul>
  <li>El signo <strong>+</strong> marca la <strong>sensible</strong>, vaya o no alterada: el V lleva +, la séptima de dominante 7/+, y su segunda y tercera inversión se cifran +6 y +4 (la cifra que lleva el + es la sensible).</li>
  <li>Un <strong>número tachado</strong> indica un intervalo disminuido: el 5 tachado del 6/5 es la quinta disminuida entre la sensible del bajo y el cuarto grado.</li>
</ul>
<table class="tm-table">
  <thead><tr><th scope="col">Acorde</th><th scope="col">Cifras completas</th><th scope="col">Abreviado (barroco)</th><th scope="col">En este sitio</th></tr></thead>
  <tbody>
    <tr><td>Tríada, estado fundamental</td><td>5/3</td><td>sin cifra</td><td>sin cifra (el V: +)</td></tr>
    <tr><td>Tríada, primera inversión</td><td>6/3</td><td>6</td><td>6</td></tr>
    <tr><td>Tríada, segunda inversión</td><td>6/4</td><td>6/4</td><td>6/4 (el V: +6/4)</td></tr>
    <tr><td>Séptima de dominante</td><td>7/5/3</td><td>7</td><td>7/+</td></tr>
    <tr><td>Primera inversión</td><td>6/5/3</td><td>6/5</td><td>6/5 con el 5 tachado</td></tr>
    <tr><td>Segunda inversión</td><td>6/4/3</td><td>4/3</td><td>+6</td></tr>
    <tr><td>Tercera inversión</td><td>6/4/2</td><td>4/2 o 2</td><td>+4</td></tr>
  </tbody>
</table>
<p>El <a href="/ejercicios/cifrado-romano/">cifrado romano</a> del sitio junta las dos cosas: el número romano dice el grado y, al lado, las cifras del bajo cifrado dicen la inversión (V 6/5, II 6, I 6/4).</p>

<h2>Cómo se realiza un bajo cifrado</h2>
<ol>
  <li><strong>Averigua el acorde de cada nota.</strong> Lee el intervalo que indica la cifra sobre el bajo y busca la fundamental: sin cifra, es el bajo; con 6, la sexta; con 6/4, la cuarta. De ahí sale el grado.</li>
  <li><strong>Escribe las tres voces de arriba</strong> con las normas del <a href="/diccionario-musical/enlace-de-acordes/">enlace de acordes</a>: nota común, movimiento mínimo, sin quintas ni octavas paralelas, la sensible que sube y la séptima que baja.</li>
  <li><strong>Revisa las alteraciones:</strong> el + o el ♯ de la sensible en menor y los becuadros que pidan las cifras.</li>
</ol>
${fig('realizacion', 'Un bajo cifrado realizado en Do mayor: I – VI – II6 – I 6/4 – V7 – I.', 'bajo')}
${fig('realizacion-menor', 'Un bajo cifrado en La menor: el + debajo de Mi pide la sensible, Sol♯.', 'bajo')}
<p>Para practicar la lectura de las cifras y la realización completa, con corrección automática, ve a los <a href="/ejercicios/bajo-cifrado/">ejercicios de bajo cifrado</a>.</p>`,
    faq: [
      { q: '¿Qué significa el 6 en un bajo cifrado?', a: 'Que sobre el bajo hay una sexta (y una tercera, que no se escribe). El bajo es la tercera del acorde: el acorde está en primera inversión y su fundamental es la nota que está una sexta por encima del bajo.' },
      { q: '¿Qué significa el 6/4?', a: 'Sexta y cuarta sobre el bajo: el acorde está en segunda inversión y el bajo es su quinta. El caso más frecuente es la cuarta y sexta cadencial, el I 6/4 que precede a la dominante en las cadencias.' },
      { q: '¿Qué significa el signo + en el cifrado?', a: 'En el cifrado de este sitio, habitual en muchos conservatorios españoles, el + marca la sensible de la tonalidad. Por eso la dominante se cifra V +, su séptima 7/+ y sus inversiones +6 y +4. En el bajo cifrado barroco, en su lugar, se escribe la alteración (♯ o ♮) cuando la sensible no está en la armadura.' },
      { q: '¿Qué diferencia hay entre bajo cifrado y bajo continuo?', a: 'El bajo continuo es la práctica barroca de acompañar improvisando sobre un bajo; el bajo cifrado es la notación que lo hace posible, un bajo con números que indican los acordes. En armonía, «realizar un bajo cifrado» es escribir las voces que faltan sobre ese bajo.' }
    ],
    related: [
      { text: 'Ejercicios de bajo cifrado', url: '/ejercicios/bajo-cifrado/' },
      { text: 'Enlace de acordes a cuatro voces', url: '/diccionario-musical/enlace-de-acordes/' },
      { text: 'Acordes tríadas y sus inversiones', url: '/diccionario-musical/acordes/acordes-triadas/' },
      { text: 'Acorde de séptima de dominante', url: '/diccionario-musical/acordes/acorde-de-septima-de-dominante/' },
      { text: 'Ejercicios de cifrado romano', url: '/ejercicios/cifrado-romano/' },
      { text: 'Cadencias', url: '/diccionario-musical/cadencias/' }
    ]
  },

  /* ================= Ejercicio: bajo cifrado ================= */
  {
    dir: 'ejercicios/bajo-cifrado',
    js: JS,
    datePublished: '2026-12-12',
    title: 'Ejercicios de bajo cifrado: lee y realiza a cuatro voces',
    desc: 'Ejercicios de bajo cifrado con corrección: identifica el acorde de cada cifra y realiza bajos cifrados a cuatro voces con un corrector de armonía.',
    h1: 'Ejercicios de bajo cifrado',
    breadcrumb: [{ name: 'Ejercicios', url: '/ejercicios/' }], wide: true,
    body: `
<p>Dos ejercicios para aprender a leer y a <strong>realizar un bajo cifrado</strong>: primero, averiguar qué acorde indica cada cifra; después, escribir las tres voces de arriba sobre un bajo cifrado completo, con un corrector de armonía. Las cifras son las que se usan en este sitio (el + marca la sensible y el número tachado, un intervalo disminuido); están explicadas en la página de <a href="/diccionario-musical/bajo-cifrado/">bajo cifrado</a>.</p>

<h2>¿Qué acorde es?</h2>
<p>Se ve una nota del bajo con sus cifras y la tonalidad. Elige el acorde: el grado y el estado (fundamental o inversión). Los acordes son las tríadas de la tonalidad (en estado fundamental y en sus dos inversiones) y la séptima de dominante (en estado fundamental y en sus tres inversiones).</p>
<div class="tm-ea-leer"></div>

<h2>Realiza el bajo cifrado</h2>
<p>Ahora el bajo entero, con sus cifras y sin el grado: escribe la soprano, la contralto y el tenor. El corrector revisa las notas de cada acorde, las duplicaciones, las quintas y octavas paralelas, las directas, la sensible y la séptima. Al terminar te dice qué acordes eran y te enseña una solución (hay otras correctas).</p>
<div class="tm-ea" data-modo="bajo"></div>
<p>Si prefieres ver el grado junto a las cifras, practica en los <a href="/ejercicios/enlace-de-acordes/">ejercicios de enlace de acordes</a>; las normas del enlace, con ejemplos, están en <a href="/diccionario-musical/enlace-de-acordes/">enlace de acordes a cuatro voces</a>.</p>`,
    faq: [
      { q: '¿Cómo se sabe qué acorde indica una cifra?', a: 'Se busca la fundamental a partir del bajo: sin cifra, la fundamental es el bajo; con 6, está una sexta por encima; con 6/4, una cuarta por encima. En los acordes de séptima: con 6/5 el bajo es la tercera, con +6 (4/3) es la quinta y con +4 (2) es la séptima. Sabiendo la fundamental, se sabe el grado.' },
      { q: '¿Qué es realizar un bajo cifrado?', a: 'Escribir las voces que faltan sobre un bajo con cifras, de modo que suenen los acordes que indican las cifras y que las voces se enlacen bien: sin quintas ni octavas paralelas, con la sensible y la séptima resueltas.' },
      { q: '¿Por qué en menor aparece un + debajo del V?', a: 'Porque el + marca la sensible. En modo menor la sensible no está en la armadura y hay que alterarla (Sol♯ en La menor, Si♮ en Do menor). En el bajo cifrado barroco esa misma indicación se escribe con la alteración sola, ♯ o ♮.' }
    ],
    related: [
      { text: 'Bajo cifrado (teoría)', url: '/diccionario-musical/bajo-cifrado/' },
      { text: 'Ejercicios de enlace de acordes', url: '/ejercicios/enlace-de-acordes/' },
      { text: 'Ejercicios de cifrado romano', url: '/ejercicios/cifrado-romano/' },
      { text: 'Ejercicios de acordes', url: '/ejercicios/acordes/' },
      { text: 'Armonía: ejercicios prácticos (blog)', url: '/blog/armonia/' }
    ]
  }
];
