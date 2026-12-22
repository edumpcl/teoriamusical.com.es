---
name: tema-nuevo
description: Cadena completa para un tema nuevo de teoriamusical.com.es, de la idea a la publicación, con los puestos del equipo en orden. Úsalo cuando Eduardo diga «vamos a escribir sobre…», «hagamos la página de…», «quiero los ejercicios de…» o escriba /tema-nuevo. Coordina buscar-oportunidad, /nueva-pagina, la versión inglesa, revisor-musical, traductor, revisor-alumno y revisor-tecnico, y solo para a preguntar a Eduardo en dos momentos.
---

# Tema nuevo: de la idea a la web

Objetivo: que Eduardo diga el tema y lo demás salga solo. **Solo se le pregunta dos veces**: al aprobar el plan (paso 1) y al pedir permiso para publicar (paso 7). Lo que salga entre medias que sea suyo («a decidir por Eduardo») se junta en una sola lista y se le pasa en el paso 7, salvo que bloquee el trabajo.

Reglas que no cambian: las de `.claude/CLAUDE.md` (castellano, tradición española, Verovio/VexFlow, sin commit ni push sin permiso, todo lo publicado pasa por `revisor-tecnico`).

## 1. Plan (puesto: `buscar-oportunidad`)
- Lanza `buscar-oportunidad` con el tema: canibalización en todo el sitio (diccionario, blog, ejercicios), búsquedas reales en Search Console, y estructura propuesta (página suelta, o hub + hijas; teoría, ejercicios o las dos).
- Si el tema compite con webs fuertes, lanza a la vez `competencia` para ver qué tienen ellas.
- Presenta el plan a Eduardo en pocas líneas: qué páginas (con URL en español y en inglés), qué ejercicios, qué páginas existentes se enlazan y qué decisiones de terminología hacen falta. **Pregunta 1**: aprobación del plan y de esas decisiones.

## 2. Páginas en español
- Cada página con `/nueva-pagina`: canibalización, notación con Verovio, anuncios, OG, sitemap, `llms.txt`, JSON-LD, buscador interno y versiones de assets.
- Ejercicios: si llevan generador o banco, cada respuesta pasa por un verificador automático; lo que no pasa, se descarta.
- Enlaza el tema desde todas las páginas que ya hablan de él (busca el término con grep en todo el sitio), en los dos sentidos.

## 3. Versión inglesa
- Gemelas en `/en/` según `tools/en/DICTIONARY-PAGES.md` o `tools/en/EXERCISE-PAGES.md` y `tools/en/GLOSSARY.md`; módulos en `tools/en/pages/`.
- `node tools/en/build.js`, `python tools/en/gen-og-badge.py` y tarjeta en la portada EN que corresponda. El build inserta el hreflang en las páginas españolas.
- `gen_og_pages.py` y `gen-og-badge.py` regeneran imágenes OG que ya estaban bien: lo que cambie fuera de las páginas nuevas se devuelve con `git checkout`.

## 4. Revisiones de contenido, a la vez
- `revisor-musical` sobre las páginas españolas (teoría, ejercicios y, si hay banco, una muestra amplia de respuestas con sus propios scripts).
- `traductor` sobre las páginas inglesas, frente a sus gemelas.
- Aplica lo que esté claro. Lo discutible: si el revisor da una opción recomendada y razonada, aplícala y anótala para Eduardo; si es una cuestión de escuela o de su práctica docente, va a la lista del paso 7.
- Si un cambio toca un generador, regenera y vuelve a pasar el verificador.

## 5. Revisión del alumno y revisión técnica, a la vez (puestos: `revisor-alumno` y `revisor-tecnico`)
- Las dos sobre el resultado final en local (`node tools/serve.js 8771`).
- `revisor-alumno`: recorre en el navegador las páginas nuevas, las gemelas inglesas y el índice o hub que las enlaza. Comprueba que cada título, explorador o ejercicio enseña lo que promete, que no repite lo de una página hermana, que la tarjeta está en el apartado correcto del índice y que se entiende qué hacer.
- `revisor-tecnico`: móvil y ordenador, consola, enlaces, metaetiquetas, hreflang, JSON-LD, sitemaps, accesibilidad, peso y `.vercelignore`.
- Corrige lo que encuentren. Si algo grave se corrigió, vuelve a pasárselo solo eso.

## 6. Prueba propia
- Playwright a 1280 y 390 px de cada página nueva: H1, sin desbordamiento, sin errores de consola y, en los ejercicios, que se pueda responder, corregir y pasar al siguiente. El aviso de cookies tapa los botones: quítalo en la prueba.
- Abre en el navegador de Eduardo las páginas principales en localhost.

## 7. Presentar y publicar
- Mensaje a Eduardo con: qué se ha hecho (páginas y URL), qué han dicho los revisores y qué se ha corregido, lo que se aplicó por recomendación, la lista «a decidir por Eduardo» y los enlaces de localhost. **Pregunta 2**: «¿Publico?».
- Con su sí: commit (solo los archivos del tema; nada de archivos sueltos de otros días), push, espera con Monitor a que la web responda 200 en las URL nuevas, `python tools/indexnow.py --commit` (saca del commit todas las páginas con cambios reales; nunca una lista a mano, que es como se quedaron fuera páginas el 10-12).
- Actualiza la memoria: un archivo de proyecto del tema con lo hecho, lo decidido y lo pendiente, y su línea en `MEMORY.md`.

## Coste
Cada puesto empieza de cero. Encargos que se valgan solos (rutas, decisiones tomadas, formato de respuesta) y en paralelo cuando no dependan uno de otro. Para una página suelta sin ejercicios basta con `revisor-musical`, `traductor`, `revisor-alumno` y `revisor-tecnico`; `buscar-oportunidad` puede ser un encargo corto si el tema ya está claro.
