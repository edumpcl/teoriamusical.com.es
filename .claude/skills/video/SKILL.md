---
name: video
description: Producir un reel para las redes de teoriamusical.com.es (agenda semanal, certámenes, teoría, retos de oído) desde el proyecto teoriamusical-reels, con la voz clonada de Eduardo en VoiceStudio, música original y Remotion. Úsalo cuando Eduardo pida un vídeo o escriba /video. Se hace en la conversación principal, porque el guion se aprueba antes de generar nada.
---

# Vídeo para redes

Proyecto: `C:\Users\edues\Documents\Claude\Projects\teoriamusical-reels` (repositorio privado `edumpcl/teoriamusical-reels`; el push lo hace Eduardo). Proceso completo de referencia: `docs/proceso-videos.md`. El último vídeo hecho aquí (34, agenda 7–13 dic) es la plantilla: `tools/build34.py`, `tools/compose34.py`, `tools/mix34.py`, `v2/src/V34.tsx`.

## Reglas de Eduardo (no negociables)
1. Solo contenido real y comprobado; las fuentes van en el texto de la publicación.
2. Texto en pantalla grande (secundario 40 px o más, importante 46 px o más) y tiempo para leerlo; nada menos de unos 2 s.
3. Una sola llamada a la acción por vídeo (comentar, guardar, seguir o practicar en la web).
4. Música original y distinta cada vez. Nunca glissando de arpa. Excepción: la serie «Teoría rápida» lleva siempre su sintonía, la música del n.º 1 (estilo «ligero» de `tools/score36.py`, `v2/public/v36/musica/ligero_video.*`); solo se ajusta la duración. Y siempre el mismo cierre: «TEORÍA RÁPIDA · Un concepto cada semana · Sígueme» con la toma `v2/public/v36/tomas/Cf_3.wav` (el objetivo en redes es ganar seguidores).
5. «teoriamusical.com.es» se escribe junto para que la voz lo lea seguido.
6. **Antes de generar nada, enseñar el guion pantalla a pantalla** (texto en pantalla, voz, música) y esperar la aprobación.
7. Retos de oído: no se revela la respuesta ni hay pistas visuales. Intervalos en tonos y semitonos.
8. Mezcla a −14 LUFS y −1,5 dBTP. Duración: algo más de un minuto.
9. Nunca por debajo de la calidad de la semana anterior: compararlo con el vídeo anterior.
10. Eduardo no sale ni graba; la voz es su clon. Las publicaciones se marcan como contenido generado con IA.
11. No tocar la carpeta «Serie Bach y Mozart» (proyecto aparte).
12. Agenda: se publica el lunes; decir «más de N conciertos», no la cifra exacta. Empezar por un concierto llamativo, no por la lista.

## Pasos
1. **Datos.** Agenda: `data/conciertos.json` de la web (cada concierto con su fuente). Otros temas: fuente oficial abierta con WebFetch o Playwright, nunca el resumen de una búsqueda.
2. **Guion** pantalla a pantalla → aprobación de Eduardo. Si hay contenido musical, pásalo antes al agente `revisor-musical`. En los vídeos de teoría, aplica lo que se repite en los Shorts de teoría que funcionan (Jaime Altozano, Nahre Sol, David Bennett y creatumusica, analizados el 11-12-2026):
   - **La música se ve mientras suena**: partitura de Verovio con la nota que suena resaltada, o el instrumento en pantalla. Nunca solo voz sobre un fondo.
   - **Gancho con algo conocido o con una pregunta**, nunca con una definición. Para nuestro público, mejor una obra que conozcan los músicos de banda y de conservatorio (un pasodoble, una marcha, una obra de certamen) que el pop. Una pregunta dentro del vídeo («¿qué nota leerá el saxo?») con la respuesta después; no es un formato de retos, que Eduardo no quiere por ahora.
   - **Demostrar con sonido y por contraste**: lo mismo de dos maneras (otro instrumento, otra armonía, otro compás) para que se oiga la diferencia.
   - **Cambio visual cada 3 o 4 segundos** (gráfico, instrumento, partitura, foto) y subtítulos donde la voz dice algo que no está escrito: de 2 a 4 palabras, la que suena resaltada en dorado, en el tercio inferior (desde el vídeo 37). Tiempos por palabra con `tools/alinear_palabras.py` (alineación forzada con el texto hablado; ver `words40.py`), nunca repartidos por letras ni con Whisper.
   - **La llamada a seguir, breve**: una línea mientras suena el final, no varios segundos de pantalla solo con «Sígueme». Ninguno de los cuatro canales cierra pidiendo que lo sigan.
   - Serie con número («Teoría rápida #N»): mantenerla, porque la serie numerada invita a seguir.
3. **Voz.** `python tools/vs.py guion.json carpeta_tomas 2` (VoiceStudio debe estar abierto; se llama a su API local en 127.0.0.1:3900, perfil «Edu» `d9941b06`, 32 pasos). **Frases enteras, nunca trozos sueltos**: si generas palabras o medias frases por separado y las pegas, Eduardo oye «palabras sueltas, no frases unidas» (vídeo 36). Para meter algo entre dos partes (una nota de ejemplo, una imagen), genera la frase completa y córtala solo en una pausa natural de la propia toma (`say_split` de `tools/build36.py`). Genera 3 tomas por frase y elige la más fluida midiendo sus pausas internas. Evita giros que la voz pronuncia mal («el oboe da el La» → «el oboe toca un La»; «no transpone» sonaba «transpón» → «no es transpositor»). Escritura fonética para las palabras difíciles (ver la tabla del documento: «Onor», «Tuéhar», «éuros»…). Los nombres extranjeros difíciles van **solo escritos** en pantalla, no en la voz.
4. **Control de la voz.** `python tools/whisper_check.py carpeta_tomas` (Local Whisper en el PC). Whisper no detecta el seseo («munisipal»): cuando haya «c» o «z» delicadas, exporta varias tomas y que elija Eduardo de oído. Las tomas que duran demasiado suelen venir desviadas.
5. **Montaje de la voz** con el `buildNN.py` del vídeo: recorte que quita los chasquidos que deja VoiceStudio, voz a ×1,06 y `tl.json`. No comprimir las pausas de dentro de una toma (suena cortado y artificial); solo se ajustan los silencios entre tomas. Notas de ejemplo (instrumentos que suenan dentro del vídeo): todas con la misma duración (1,5 s), el mismo nivel (−20 dBFS RMS) y fundido de salida; Eduardo nota enseguida si unas duran más que otras.
6. **Música** original escrita como partitura de banda y renderizada con MuseScore + Muse Sounds (`tools/muse_render.py`, IDs en `tools/muse_sounds.json`; ver `score36.py`). FluidSynth está descartado («suena a máquina»). Mandar dos muestras cortas para elegir estilo. Cuidado con los golpes graves (timbal, tuba) que caen en silencios de la voz: suenan a ruido.
7. **Mezcla** con el `mixNN.py`: compresión de la música con la voz y las notas de ejemplo como referencia, acorde final cuadrado tras la llamada a la acción, normalización en dos pasadas. **Compresión suave** (umbral 0,03, ratio 3,5, música ×1,1 en `mix36.py`): con ratio 10 la melodía desaparecía bajo la voz y Eduardo creyó que se había cambiado. Si la música tiene compases de entrada, la melodía tarda en aparecer: tenlo en cuenta al decidir dónde entra.
8. **Animación** en Remotion (`v2/src/VNN.tsx`, registrar en `Root.tsx`, `tl_vNN.json` en `src/`). Rebundlear siempre tras cambiar audio o imágenes de `public/`.
9. **Revisión visual**: fotogramas de cada pantalla en hoja de contacto (`node stills.mjs VNN carpeta seg1 seg2…` en `v2`, un solo empaquetado); cada elemento debe aparecer cuando la voz lo nombra: mide las pausas de `voz.wav` para situar las palabras, sin pantallas vacías mientras se habla. Corregir textos cortados, solapes y tamaños. Capturas de la web, de la página publicada (`site/shot_live.py`), nunca viejas.
10. **Render**, Whisper sobre el vídeo final con música, medida de sonoridad y copia a `Pictures\teoriamusical-reels\<lunes de la semana>\videoNN_tema.mp4` con miniatura. **Comprobar el md5 de la copia.** Si el archivo está abierto, renderizar con otro nombre.
11. **Textos** en `captions_<fecha>.md`: Instagram (lista, pregunta, web, fuentes, nota de IA, 5 a 8 hashtags con #teoriamusical), TikTok (corto, sin @) y YouTube (título con palabras de búsqueda).
12. **Control final, obligatorio antes de enseñar el vídeo a Eduardo**: pasa el MP4 al agente `revisor-video` (Sonnet). El encargo debe llevar la ruta del MP4, el guion aprobado completo, el tipo de vídeo, la fuente de los datos, los textos de publicación, la miniatura y el vídeo anterior. Comprueba los fallos que señale, corrige los que lo sean, vuelve a renderizar y, si el cambio afecta a voz, datos, textos o sincronía, repite el control. A Eduardo se le enseña con una línea de lo corregido y con lo que debe juzgar de oído (voz, seseo, música), que el revisor no puede oír.
13. **Commit** en el repositorio de vídeos (sin audio ni vídeo; el `.gitignore` ya los excluye) y avisar a Eduardo para el push.
