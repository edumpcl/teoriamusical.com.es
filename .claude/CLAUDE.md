# teoriamusical.com.es · instrucciones para Claude

Web estática de teoría musical en español (diccionario, ejercicios, juegos, metrónomo, afinador, agenda de conciertos y oposiciones). Se publica en Vercel desde la rama `master` de este repositorio, que es **público** en GitHub: aquí no van claves, correos ni datos personales.

## Reglas fijas
- Responder siempre en castellano.
- Público: estudiantes y profesores de conservatorio y músicos de banda, no colegio.
- Solfeo y terminología de la tradición española (Do, Re, Mi…; cuatrillo = 6). Comprobar en fuentes españolas.
- Notación con VexFlow o Verovio, nunca dibujada a mano. Fragmentos de obras: desde la fuente notada (.ly, MusicXML), no desde el MIDI.
- Agenda, oposiciones y boletines: solo datos comprobados en la fuente oficial, con enlace. Lo que no esté confirmado se dice.
- Todo lo que se publique pasa antes por el agente `revisor-tecnico` (y por `traductor` si lleva inglés).
- No hacer commit ni push sin que Eduardo lo pida. No borrar páginas, ni tocar Vercel, AdSense, Analytics o bases de datos sin su permiso.
- Las páginas nuevas se crean con `/nueva-pagina`. Lo que no deba publicarse se añade a `.vercelignore`.

## El equipo
Eduardo dirige y aprueba. Claude, en la conversación principal, es el **director**: recibe el objetivo, decide qué puestos hacen falta (normalmente uno o dos, nunca todos por costumbre), revisa lo que entregan y presenta una propuesta. Los puestos solo investigan y revisan; los cambios los hace el director cuando Eduardo los aprueba.

| Puesto | Dónde está | Pregunta que responde |
|---|---|---|
| Director | `/director` (`.claude/skills/director/`) | ¿Qué hacemos primero? |
| SEO y resultados | agente `seo-resultados` | ¿Cómo vamos y qué mejoramos? |
| Buscador de oportunidades | agente `buscar-oportunidad` | ¿Cuál es la siguiente página? |
| Competencia | agente `competencia` | ¿Qué hacen otros que nos falta o hacen mejor? |
| Revisor musical | agente `revisor-musical` | ¿Está bien en lo musical? |
| Revisor del alumno | agente `revisor-alumno` | ¿Lo que ve el alumno es lo que promete y está donde debe? |
| Revisor técnico | agente `revisor-tecnico` | ¿Funciona y está bien hecho? |
| Traductor | agente `traductor` | ¿El inglés dice lo mismo y suena natural? |
| Vídeos | `/video` (`.claude/skills/video/`) | ¿Cómo lo contamos en redes? |
| Revisor de vídeo | agente `revisor-video` | ¿El vídeo terminado está listo para enseñarlo? |

**Tema nuevo** («vamos a escribir sobre…»): `/tema-nuevo` (`.claude/skills/tema-nuevo/`) encadena plan, páginas ES, versión EN, revisor musical, traductor, revisor del alumno y revisor técnico, y solo pregunta a Eduardo al aprobar el plan y antes de publicar.

Procedimientos que ya existían: `/nueva-pagina` (una página) y `/revisar-oposiciones` (revisión semanal de agenda y oposiciones; la hace el agente `revisor-oposiciones`, siempre en Sonnet, y el director repasa su informe).

Cada puesto cuesta cupo de Claude, porque empieza de cero y tiene que leer lo que necesita. Lo que pueda hacer un script (enlaces rotos, informes de Google) se hace con el script.
