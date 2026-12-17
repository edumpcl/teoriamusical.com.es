# Certámenes de bandas en el blog · diseño

Fecha: 17-12-2026 · Estado: pendiente de aprobación de Eduardo

## Para qué

Dos usos, a partes iguales:

1. **Material para los reels**: cada edición da al menos dos vídeos («quién se presenta y qué toca» y «resultados»), y el histórico da temas («qué se tocó en 2015», «la obra más repetida»).
2. **Archivo histórico**: poder consultar qué bandas tocaron, qué repertorio y qué resultado sacaron en cualquier certamen y año, con el vídeo de la actuación cuando exista en un canal oficial.

## Objetivos

- Una página por certamen, una por edición y, dentro de cada edición, una página de bandas participantes y otra de resultados.
- Que añadir una edición, unos participantes o unos resultados sea editar un archivo de datos y volver a generar, sin tocar HTML a mano.
- Obras tocadas en cada certamen (y, más adelante, un índice general de obras).
- Enlazar con las fichas de bandas que ya existen en la agenda (`/agenda-conciertos-bandas-orquestas/agrupaciones/`).

## Lo que no entra (por ahora)

- Versión en inglés: tema local y poca demanda.
- Crear fichas de bandas nuevas a partir de los certámenes: si la banda no tiene ficha, se nombra sin enlace.
- Certámenes de solistas, de composición o de otro tipo: solo certámenes de bandas.
- Clasificaciones o estadísticas inventadas por nosotros: solo se publica lo que está en el acta.

## Qué sería un fracaso aunque funcione

- Publicar un participante, una obra o una puntuación sin comprobar en la fuente oficial, o sin enlace a ella.
- Incrustar vídeos subidos por terceros, sin derechos, en lugar de los de canales oficiales.
- Que los vídeos hagan lentas las páginas (LCP, INP, CLS).
- Páginas vacías o casi vacías, por ejemplo una de resultados antes de que haya acta.

## Restricciones

- Reglas del sitio: solo datos comprobados, cada dato con su fuente oficial enlazada y lo que no esté confirmado se dice. Español con la terminología de banda de aquí: sección, obra obligada, obra libre, primer premio, mención de honor.
- El repositorio es público: no van claves ni datos personales. Los nombres de los directores y de los miembros del jurado son información pública de las actas.
- Antes de publicar se pasa el `revisor-tecnico` (además de `revisor-alumno` para el recorrido). No se hace commit ni push sin que lo pida Eduardo.

## Alcance inicial

Se empieza con la **edición actual** de cada certamen y el histórico se completa poco a poco.

1. Certamen Internacional de Bandas de Música «Ciudad de Valencia» (CIBM)
2. Certámenes provinciales de las diputaciones de Valencia, Alicante y Castellón
3. Certamen Nacional «Ciutat de Cullera»
4. Certamen de Altea
5. Después, otros certámenes de España, también empezando por su edición actual.

Los nombres oficiales exactos y la numeración en romanos se toman de las bases de cada certamen.

## Enfoques considerados

| Enfoque | Ventajas | Inconvenientes |
|---|---|---|
| **1 · JSON y generador** (elegido) | Un único archivo de datos; con cada cambio se regeneran las páginas de edición, de certamen y el índice de obras; las fichas de las bandas se actualizan al ejecutar después `node tools/gen-conciertos.js`. Es el mismo método que la agenda (`gen-conciertos.js`). Los datos también sirven para los reels. | Hay que escribir el generador. |
| 2 · Páginas a mano con `/nueva-pagina` | Sencillo al principio. | Cada resultado obliga a editar 2 o 3 páginas; el índice de obras no se puede mantener. |
| 3 · Una sola página que monta las tablas en el navegador | Rápido de hacer. | Google ve poco contenido y no hay una URL por edición, así que se pierden las búsquedas «resultados certamen X 2026». |

Eduardo decidió que la sección vaya **dentro del blog**: no es teoría, y así se separa del diccionario.

## URLs

```
/blog/certamenes/                                  portada: todos los certámenes, próximas ediciones y últimos resultados
/blog/certamenes/obras/                            (más adelante) índice de obras de todos los certámenes
/blog/certamenes/<certamen>/                       el certamen: qué es, ediciones, ganadores, obras
/blog/certamenes/<certamen>/<año>/                 la edición: fechas, sede, jurado, bases, enlaces a sus páginas
/blog/certamenes/<certamen>/<año>/bandas-participantes/
/blog/certamenes/<certamen>/<año>/resultados/
```

Nombres cortos para los certámenes: `cibm`, `provincial-valencia`, `provincial-alicante`, `provincial-castellon`, `cullera`, `altea`.

**Resultados** va al mismo nivel que participantes, no dentro de ella (decisión de Eduardo).

**Cuándo existe cada página:**

- **La de edición** existe en cuanto hay bases o fechas.
- **La de participantes** existe cuando se publica la lista oficial.
- **La de resultados** existe cuando hay acta. Antes de eso no hay página vacía: la edición indica «resultados pendientes».

## Datos: `data/certamenes.json` (junto a `data/conciertos.json` y `data/entidades.json`)

```jsonc
{
  "comprobado": "2026-12-17",
  "certamenes": [{
    "slug": "cibm",
    "nombre": "Certamen Internacional de Bandas de Música «Ciudad de Valencia»",
    "corto": "CIBM de Valencia",
    "organiza": "…", "web": "https://…", "youtube": "https://www.youtube.com/@…",
    "descripcion": "2-3 frases comprobadas (año de fundación, formato) con fuente",
    "fuentes": [["texto", "url"]],
    "ediciones": [{
      "anyo": 2026, "numero": "CXXXVIII",
      "fechas": ["2026-07-…"], "sede": "Palau de la Música, Valencia",
      "bases": "url", "acta": "url | null",
      "jurado": ["…"],
      "fuentes": [["texto", "url"]],
      "secciones": [{
        "nombre": "Sección primera",
        "obligada": { "titulo": "…", "compositor": "…" },   // si es común a la sección
        "bandas": [{
          "nombre": "…", "localidad": "…", "director": "…",
          "orden": 1,
          "obras": [{ "titulo": "…", "compositor": "…", "tipo": "obligada | libre | pasodoble | otra" }],
          "puntos": 0, "desglose": { },               // solo si el acta lo da
          "premio": "Primer premio | Segundo premio | Mención de honor | …",
          "extras": ["Premio al mejor director", "…"],
          "video": { "youtube": "ID", "canal": "nombre del canal oficial" }
        }]
      }]
    }]
  }]
}
```

- **Lo que no se sabe se omite**, no se inventa. El generador escribe «no publicado en la fuente» donde corresponda.
- **El nombre de la banda se busca** en los alias de la agenda para enlazar a su ficha, como hace `gen-conciertos.js`.

## Contenido de cada página

- **Portada `/blog/certamenes/`**: qué es un certamen de bandas (2 párrafos), tarjeta por certamen (próxima edición, último ganador) y enlace a la agenda (y al índice general de obras cuando exista).
- **Certamen**: descripción con fuente, tabla de ediciones (año, número, ganador de cada sección, enlaces), obras tocadas en este certamen y enlace al canal oficial de YouTube.
- **Edición**: ficha (número, fechas, sede, organiza, jurado, bases), estado (participantes publicados / resultados pendientes / resultados) y enlaces a sus dos páginas y a la edición anterior y la siguiente.
- **Bandas participantes**: por sección, la obra obligada y una fila por banda en orden de actuación, con localidad, director, obra libre y vídeo si hay.
- **Resultados**: por sección, ordenado por puntuación o por premio según el acta, con premios extra y el enlace al acta. El vídeo se repite aquí.
- **Obras del certamen** (apartado dentro de la página de cada certamen, desde la primera versión): obra y compositor → año, banda, obligada o libre.
- **Índice general de obras** `/blog/certamenes/obras/` (decisión de Eduardo: **más adelante**, cuando haya varias ediciones históricas cargadas, para no publicar una página pobre). El generador lo deja preparado y se activa con un interruptor. Contenido: obra y compositor → certamen, año, banda, obligada o libre, con un filtro de texto en el navegador sobre una tabla que ya viene en el HTML.

## Vídeos

- Solo de canales oficiales: el del certamen, el del organizador o el de la propia banda. En el JSON se anota de qué canal viene.
- Se muestra una **fachada**: miniatura `i.ytimg.com` con `width`/`height` y botón ▶. Al pulsar se carga el `iframe` de `youtube-nocookie.com`. Así no hay iframe en la carga inicial y el CLS es cero.
- Si no hay vídeo, no se pone nada (ni un hueco).

## Integración con el resto de la web

- **Blog**: un apartado «Certámenes de bandas» en `blog/index.html` con una sola entrada (la portada), no una por edición. En el menú se marca Blog.
- **Fichas de bandas**: `gen-conciertos.js` lee `certamenes.json` y añade a la ficha de cada banda un bloque «En certámenes» (año, certamen, sección, premio y enlace). Se hace en `gen-conciertos.js` porque es el script que reescribe las fichas.
- **Agenda**: los certámenes que ya figuran en `conciertos.json` enlazan a la página de su edición (campo opcional en el concierto).
- **Datos estructurados**:
  - Edición: `Event` (MusicEvent) con `organizer`, `location` y `performer` (las bandas).
  - Resto de páginas: `Article` y `BreadcrumbList`, como el resto del blog.
  - El dato `dateModified` sale de `comprobado`.
- **Después de generar**: sitemap (`update_sitemap.js`), buscador (`build-search-index.js`), anuncios (`insert_ads.py`) y, tras el push, `tools/indexnow.py --commit`.

## Uso para los reels

No se construye nada ahora: el JSON ya sirve tal cual. El skill `/video` puede leer `data/certamenes.json` para un reel de participantes o de resultados.

## Qué queda a criterio de quien lo construya

- La maqueta exacta de las tablas en móvil (tarjetas o tabla con desplazamiento), siguiendo las clases del sitio.
- La plantilla del generador, reutilizando `scaffold()` / `nueva-pagina.js` como `gen-conciertos.js`.
- El texto de título y descripción de cada tipo de página, a partir de este patrón:
  - «Bandas participantes en el {nombre} {año}»
  - «Resultados del {nombre} {año}: premios y puntuaciones»

## Decisiones mías (Claude) que conviene revisar

- Tres diputaciones (Valencia, Alicante, Castellón), no solo la de Valencia.
- Sin versión inglesa.
- Vídeos solo de canales oficiales, con fachada.
- No hay página de resultados hasta que exista el acta.
- El bloque «En certámenes» de las fichas lo genera `gen-conciertos.js`.
