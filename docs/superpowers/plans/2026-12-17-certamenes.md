# Certámenes de bandas · plan de trabajo

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sección `/blog/certamenes/` generada desde `data/certamenes.json`, que es la fuente única de datos:
- una página por certamen;
- una por edición;
- por cada edición, una página de bandas participantes y otra de resultados.

**Architecture:** Hay dos piezas, siguiendo el método de `tools/gen-conciertos.js`:
- **`tools/certamenes-lib.js`**: funciones puras que validan los datos y devuelven el HTML de cada bloque. Se prueban sin navegador.
- **`tools/gen-certamenes.js`**: el script que crea las páginas que falten con `nueva-pagina.js` y reescribe lo que hay entre `<!-- CE:START -->` y `<!-- CE:END -->`. Después actualiza el sitemap, las imágenes OG, los anuncios y el buscador.

**Tech Stack:** Node (CommonJS, sin dependencias nuevas), `node:assert` para las pruebas de la librería, Playwright (ya instalado) para la prueba en el navegador y `tools/servidor-estatico.js`.

**Spec:** `docs/superpowers/specs/2026-12-17-certamenes-design.md`

## Global Constraints

- Solo datos comprobados en fuente oficial. Cada edición lleva `fuentes` y cada página las enlaza. Lo que falte se escribe como «no publicado en la fuente», nunca se inventa.
- Español, con la terminología de banda de España: sección, obra obligada, obra libre, primer premio, mención de honor. Sin versión inglesa.
- URL:
  - `/blog/certamenes/`
  - `/blog/certamenes/<slug>/`
  - `/blog/certamenes/<slug>/<año>/`
  - `.../<año>/bandas-participantes/`
  - `.../<año>/resultados/`
- Nombres cortos: `cibm`, `provincial-valencia`, `provincial-alicante`, `provincial-castellon`, `cullera`, `altea`.
- La página de resultados solo se genera si la edición tiene `acta`. La de participantes, solo si alguna sección tiene bandas.
- El índice general `/blog/certamenes/obras/` **no se publica**: queda tras `INDICE_GENERAL = false`.
- Vídeos solo de canales oficiales (`video.canal` obligatorio). Se muestra una fachada con la miniatura y el iframe de `youtube-nocookie.com` se carga al pulsar.
- El generador no borra páginas: si una página ya no tiene datos, avisa por consola.
- Antes de publicar, `revisor-tecnico`. No se hace commit ni push sin que lo pida Eduardo; al publicar, `python tools/indexnow.py --commit`.

## Review Focus

1. **Banda con el nombre escrito de otra forma** que en `data/entidades.json` (acentos, paréntesis, «Unió Musical» frente a «Unión Musical»): enlaza a la ficha si coincide normalizado y, si no, sale sin enlace y sin error.
2. **Edición con participantes y sin acta**: no hay página de resultados ni entrada en el sitemap; la edición dice «Resultados pendientes». Al añadir el acta y regenerar, la página aparece y queda enlazada desde la edición y desde el certamen.
3. **Actas sin puntuación**, solo con premios, y **empates**: se ordena por el rango del premio y después por los puntos de mayor a menor, si los hay. Si no hay puntos, se usa el orden de actuación y la columna de puntos no se muestra.
4. **Textos con `'`, `«»`, `&`** (por ejemplo «Vila d'Altea», «Lira & …»): se escapan en el HTML y en el JSON-LD, sin romper la página.
5. **Regenerar dos veces seguidas no cambia nada** (git diff vacío), y quitar una edición del JSON no borra su página.

---

### Task 1: Datos y validación

**Files:**
- Create: `data/certamenes.json` (con un certamen de prueba `"slug": "prueba"` mientras se desarrolla; se quita en la tarea 6)
- Create: `tools/certamenes-lib.js`
- Test: `tools/test-certamenes-lib.js` (usa el ejemplo `tools/fixtures/certamenes-ejemplo.json`)

**Interfaces:**
- Produces:
  - `validar(datos) -> string[]` (lista de errores; vacía si todo está bien)
  - `ordenResultados(bandas) -> banda[]`
  - `RANGO_PREMIO: string[]` = `['Primer premio con mención de honor','Primer premio','Segundo premio','Tercer premio','Mención de honor','Sin premio']`
  - `urlEdicion(c, e)`, `urlParticipantes(c, e)`, `urlResultados(c, e)`, `urlCertamen(c)`: cadenas con `/` al final
  - `tieneParticipantes(e) -> bool`
  - `tieneResultados(e) -> bool` (verdadero cuando `e.acta` existe)
  - Esquema: el de la sección «Datos» del diseño.

- [ ] **Step 1: Prueba que falla.** Crea `tools/fixtures/certamenes-ejemplo.json` con un certamen y dos ediciones. La de 2025 tiene acta, dos secciones, empates, una sección sin puntos y la banda «Unió Musical d'Altea» con `'`. La de 2026 tiene participantes y no tiene acta. Las comprobaciones:
  - `validar(ejemplo)` devuelve `[]`.
  - Una edición sin `fuentes` da `['cibm 2025: faltan fuentes']`.
  - Un `video` sin `canal` da un error que contiene `video sin canal`.
  - Un `premio` en una edición sin `acta` da un error que contiene `premio sin acta`.
  - Un `anyo` repetido en el mismo certamen da un error.
  - `ordenResultados`: dos «Primer premio» con 95 y 97 puntos dan 97 delante. Si no hay puntos, se ordena por `orden`.
  - `tieneResultados(e2026) === false` y `urlResultados(c, e2025) === '/blog/certamenes/prueba/2025/resultados/'`.
- [ ] **Step 2:** `node tools/test-certamenes-lib.js` → falla con `Cannot find module`.
- [ ] **Step 3:** Implementa las funciones en `tools/certamenes-lib.js` (se exportan con `module.exports`). Un premio que no esté en `RANGO_PREMIO` va al final y `validar` lo avisa como error.
- [ ] **Step 4:** `node tools/test-certamenes-lib.js` → `OK`.
- [ ] **Step 5:** Commit local, solo si Eduardo ha pedido commits durante el desarrollo. Si no, se deja preparado.

### Task 2: HTML de cada bloque

**Files:**
- Modify: `tools/certamenes-lib.js`
- Test: `tools/test-certamenes-lib.js`

**Interfaces:**
- Consumes: lo producido en la tarea 1.
- Produces:
  - Funciones que devuelven el HTML del bloque, siempre envuelto en `<!-- CE:START (generado por tools/gen-certamenes.js; no editar a mano) -->` … `<!-- CE:END -->`:
    - `htmlPortada(datos)`
    - `htmlCertamen(c)`
    - `htmlEdicion(c, e)`
    - `htmlParticipantes(c, e)`
    - `htmlResultados(c, e)`
  - `enlaceBanda(nombre, mapaAlias) -> string`: un `<a>` a `/agenda-conciertos-bandas-orquestas/agrupaciones/<slug>/` si existe ese directorio y, si no, el texto escapado. Usa la misma normalización que `norm()` de `gen-conciertos.js`; hay que mover `norm`/`slugify` a la librería y exportarlas, sin cambiar lo que hacen.
  - `htmlVideo(v) -> string`: `<button class="ce-video" data-yt="ID">` con `<img src="https://i.ytimg.com/vi/ID/hqdefault.jpg" width="480" height="360" loading="lazy" alt="Vídeo de la actuación (canal: …)">`.
  - `jsonLdEdicion(c, e) -> object`: un `MusicEvent` con `name`, `startDate`, `location`, `organizer` y `performer` (`MusicGroup` por banda).

- [ ] **Step 1: Pruebas que fallan**, con el ejemplo de la tarea 1:
  - `htmlParticipantes` contiene cada banda en orden de actuación, la obra obligada de la sección una sola vez y `&#39;` o `'` escapado correctamente (no aparece `d'Altea"`).
  - `htmlResultados(c, e2025)` pone 97 antes que 95. En la sección sin puntos no hay `<th>Puntos</th>`. Enlaza el acta.
  - `htmlEdicion(c, e2026)` contiene `Resultados pendientes` y ningún enlace a `/resultados/`.
  - `htmlCertamen(c)` tiene la tabla de ediciones con el ganador de cada sección y el apartado `id="obras"`, con cada obra una vez y sus apariciones (año, banda, obligada/libre).
  - Si no hay vídeo, no hay `ce-video`. Si lo hay, no hay `<iframe` en el HTML.
  - `JSON.stringify(jsonLdEdicion(...))` se puede leer de nuevo con `JSON.parse` y tiene tantos `performer` como bandas.
- [ ] **Step 2:** Ejecuta las pruebas → fallan.
- [ ] **Step 3:** Implementa las funciones. Las tablas usan las clases de la agenda (`tm-op-lista`) o una tabla con `overflow-x:auto` dentro de `<div class="ce-tabla">`.
- [ ] **Step 4:** Ejecuta las pruebas → `OK`.

### Task 3: Generador de páginas

**Files:**
- Create: `tools/gen-certamenes.js`
- Modify: `sitemap.xml` (lo modifica el propio script)

**Interfaces:**
- Consumes: `certamenes-lib.js` (tareas 1 y 2), `tools/nueva-pagina.js` (config: `dir`, `title`, `desc`, `h1`, `breadcrumb`, `bodyFile`, `faq`, `related`, `wide`).
- Produces: `node tools/gen-certamenes.js [--datos=ruta]`.
  1. Valida y se para si hay errores.
  2. Crea las páginas que falten con un `scaffold()` copiado de `gen-conciertos.js`, cambiando el menú a Blog y el script a `certamenes.js`.
  3. Reescribe los bloques CE.
  4. Actualiza `dateModified` desde `comprobado`.
  5. Añade o actualiza las URL en `sitemap.xml`.
  6. Si ha creado páginas, lanza `gen_og_pages.py` y `version_assets.cjs`.
  7. Lanza `insert_ads.py --apply` en cada página y después `build-search-index.js`.
  8. Avisa de las páginas que existen y ya no tienen datos.

  Títulos:
  - Participantes: «Bandas participantes en el {nombre} {año}»
  - Resultados: «Resultados del {nombre} {año}: premios y puntuaciones»
  - Edición: «{nombre} {año}»
  - Certamen: «{nombre}: ediciones, ganadores y obras»
  - Portada: «Certámenes de bandas de música: participantes, resultados y obras»

  Migas de pan: Blog › Certámenes › {corto} › {año}.

- [ ] **Step 1:** Ejecuta con `--datos=tools/fixtures/certamenes-ejemplo.json` y comprueba:
  - Existen 7 páginas: la portada, el certamen, 2025, 2025/participantes, 2025/resultados, 2026 y 2026/participantes. **No** existe `2026/resultados/`.
- [ ] **Step 2:** Ejecuta una segunda vez → `git status --porcelain blog/certamenes sitemap.xml` igual que tras la primera (no cambia nada).
- [ ] **Step 3:** Quita 2026 del ejemplo y regenera → la página sigue ahí y la consola avisa `sin datos: /blog/certamenes/prueba/2026/`.
- [ ] **Step 4:** Añade `acta` a 2026 en el ejemplo y regenera → aparece `2026/resultados/`, enlazada desde `2026/` y desde la página del certamen, y entra en el sitemap.
- [ ] **Step 5:** Borra las páginas de `prueba` del disco. Son páginas de prueba que aún no se han publicado.

### Task 4: Vídeo con fachada, estilos y prueba en el navegador

**Files:**
- Create: `assets/js/certamenes.js` (pulsar `.ce-video` lo sustituye por `<iframe src="https://www.youtube-nocookie.com/embed/ID?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen title=…>` con la misma proporción; además, el filtro de texto de la lista de obras)
- Modify: la hoja de estilos principal del sitio (la que use la agenda), con las reglas `.ce-*`
- Test: `tools/test-certamenes.js` (Playwright y servidor estático, al estilo de `tools/test-efectos.js`)

**Interfaces:**
- Consumes: el marcado `htmlVideo` de la tarea 2 y las páginas de la tarea 3, generadas con el ejemplo.

- [ ] **Step 1: Prueba que falla.** `tools/test-certamenes.js` comprueba:
  - Al cargar no hay `iframe`.
  - Al pulsar el primer `.ce-video` aparece 1 `iframe` con `youtube-nocookie.com/embed/ID`.
  - CLS < 0,01.
  - A 360 px no hay desbordamiento horizontal.
  - No hay errores de consola.
  - Todos los enlaces internos de las páginas de certámenes responden 200.
  - El filtro de obras oculta las filas que no coinciden.
- [ ] **Step 2:** Ejecuta `node tools/servidor-estatico.js 8910` y `node tools/test-certamenes.js` → falla.
- [ ] **Step 3:** Implementa `certamenes.js` y los estilos.
- [ ] **Step 4:** Ejecuta la prueba → `OK`.

### Task 5: Integración con el blog y la agenda

**Files:**
- Modify: `tools/gen-conciertos.js`: en `bloqueEntidad`, un apartado `<h2 id="certamenes">En certámenes</h2>` con las participaciones de la banda (año, certamen, sección, premio si hay acta y enlace). Usa `participacionesDe(slugEntidad, datos)`, que se exporta desde la librería. Además, campo opcional `ce` en un concierto de `data/conciertos.json`: la tarjeta enlaza a esa URL de edición.
- Modify: `blog/index.html`: un apartado «Certámenes de bandas» con una sola entrada a `/blog/certamenes/`.
- Test: `tools/test-certamenes-lib.js` (para `participacionesDe`) y `tools/test-certamenes.js` (enlaces).

- [ ] **Step 1: Prueba.**
  - `participacionesDe('unio-musical-d-altea', ejemplo)` devuelve 2 entradas, de más reciente a más antigua.
  - La de 2026 no lleva premio.
- [ ] **Step 2:** Implementa y ejecuta `node tools/gen-conciertos.js`. Solo cambian las fichas que tienen participaciones, además de su `dateModified`; compruébalo con `git diff --stat`.
- [ ] **Step 3:** En `test-certamenes.js`, añade estas comprobaciones:
  - `/blog/` enlaza a `/blog/certamenes/`.
  - Una ficha con participaciones enlaza a su edición.

### Task 6: Datos reales de las ediciones actuales

**Files:**
- Modify: `data/certamenes.json`: quita `prueba` y añade los seis certámenes del alcance con su edición actual, o con la última celebrada si la actual aún no tiene bases.
- Modify: `data/entidades.json`: solo si una banda ya tiene ficha con otro nombre, añadiendo el alias.

**Interfaces:**
- Consumes: el esquema de la tarea 1.

- [ ] **Step 1:** Para cada certamen, el director busca la web oficial, las bases, la lista de participantes, el acta y el canal de YouTube. Usa el agente `web-fetch` para leer las páginas. Las fuentes son las del organizador: Ayuntamiento, Diputación, FSMCV, Palau de la Música.
- [ ] **Step 2:** Rellena el JSON con lo comprobado y deja fuera lo que no lo esté. En el resumen a Eduardo se lista qué falta en cada certamen.
- [ ] **Step 3:** `node tools/gen-certamenes.js` → `OK` sin avisos de validación.
- [ ] **Step 4:** `node tools/test-certamenes.js` → `OK`.

### Task 7: Revisión del equipo y publicación

Puestos elegidos y por qué. No se llama al traductor (no hay inglés) ni a los puestos de SEO, competencia y oportunidades (la decisión ya está tomada):
- **`revisor-musical`**: terminología de banda, nombres de obras y compositores tal como figuran en la fuente, y el texto explicativo de la portada.
- **`revisor-alumno`**: recorrido de portada → certamen → edición → participantes → resultados → vídeo → ficha de banda. Comprueba que cada página da lo que promete su título y que la sección está bien colocada en el blog.
- **`revisor-tecnico`**: obligatorio antes de publicar. Revisa móvil, enlaces, consola, JSON-LD, sitemap, anuncios, rendimiento con vídeo y que no se publique nada de `tools/fixtures/`.

- [ ] **Step 1:** Lanza `revisor-musical` y `revisor-alumno` en paralelo sobre las páginas generadas.
- [ ] **Step 2:** El director aplica lo que aporte, regenera y vuelve a pasar `test-certamenes.js`.
- [ ] **Step 3:** Lanza `revisor-tecnico`, corrige lo que señale y comprueba `.vercelignore` para `tools/fixtures/`.
- [ ] **Step 4:** Presenta a Eduardo el resumen y lo que falta por confirmar, y le pregunta si hace commit y push.
- [ ] **Step 5:** Con su permiso, haz commit y push, y después `python tools/indexnow.py --commit`.
