---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Portada del portafolio

Modo: experience. Público: reclutadores de práctica en software o datos que revisan en minutos y deciden si llaman a entrevista. Tarea: entender quién es, qué sistemas construyó, en qué estado están y cómo contactarlo. Evidencia: tres capturas reales, sitio en producción, CV. Restricciones: minimalista y moderno, que no parezca plantilla, nada de vinilo; Next.js con export estático para GitHub Pages.

## Direction contract

THESIS: El portafolio es la hoja de producción de un evento: cada sistema es una fila con qué resuelve, stack, estado y fecha, y se abre para ver su captura y su proceso. Rechaza el hero con frase sobre una fila de tarjetas iguales.

OWN-WORLD: Hoja blanca, tinta negra, filete grueso de 3px arriba de cada hoja y filetes finos entre filas; el amarillo de destacador #ffd60a marca solo el estado y la fila abierta. Una sola familia (Archivo, con ancho angosto para títulos) y cifras tabulares. Sin tarjetas, sin sombras, sin píldoras.

STORY: El reclutador lee nombre, rol, estudios y que busca práctica; recorre los tres sistemas de un vistazo como filas; abre uno y ve captura, recorrido del proceso, stack y links a sitio y código; sigue a la experiencia, otra hoja con fechas, y al contacto.

FIRST VIEWPORT: Cabecera de hoja: nombre a la izquierda en grande, a la derecha un bloque de datos (rol, estudios, busca, contacto con el correo como acción principal). Debajo, la tabla de producción a todo el ancho con la primera fila abierta mostrando la captura de Tienda Invisible.

FORM: Hoja de producción, puesto 1 de mi lista ordenada (IMPECCABLE’S PICK); seed:20ac18d25d89854c. Interacción firma: filas que se abren como details; al abrir, el destacador pasa sobre el estado una vez.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
