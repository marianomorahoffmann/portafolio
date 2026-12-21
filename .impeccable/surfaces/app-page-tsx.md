---
version: 2
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Portada del portafolio

Modo: experience. Público: reclutadores de práctica en software o datos que revisan en minutos y deciden si llaman a entrevista. Tarea: entender quién es, qué sistemas construyó, en qué estado están y cómo contactarlo. Evidencia: tres capturas reales, sitios en producción, código público, CV. Restricciones: bien limpio, moderno y contemporáneo; nada temático; sin planilla, sin amarillo, sin Archivo; que no se vea pobre; Next.js con export estático para GitHub Pages.

## Direction contract

THESIS: Los tres sistemas en producción son lo primero y lo más grande de la página: cada uno se muestra como una captura amplia sobre su propio escenario gris claro, con su ficha debajo. Rechaza el hero con frase sobre tarjetas iguales y la tabla de filas.

OWN-WORLD: Blanco cálido casi puro, tinta casi negra, un gris para lo secundario y un gris muy claro como escenario de cada captura. Sin color de acento: el dueño pidió sacar lo que "acusa diseño IA" (el botón redondeado, el punto verde de "en vivo", los pasos numerados, las esquinas grandes y la sombra difusa). Una familia, Host Grotesk, en peso medio, con títulos en minúscula y espaciado cerrado. Escenarios casi cuadrados (3px) y capturas con un filete de un pixel en vez de sombra; separadores de un pixel; sin mayúsculas espaciadas, sin etiquetas sobre los títulos, sin tarjetas, sin píldoras.

STORY: El reclutador lee nombre, rol, que busca práctica y el correo; ve de inmediato la captura de Tienda Invisible a todo el ancho; baja por los tres sistemas, cada uno con qué resuelve, estado, stack, el texto, el recorrido del proceso dicho en una frase y links a sitio y código; sigue a experiencia y habilidades en dos columnas editoriales, y termina en el contacto.

FIRST VIEWPORT: Arriba, el nombre grande en peso medio a la izquierda y a la derecha rol, estudios, búsqueda y el correo como link subrayado, igual que GitHub; debajo, sin más texto de por medio, el escenario con la captura de Tienda Invisible a todo el ancho.

FORM: Canon ejecutado contra rauno.me, paco.me y brittanychiang.com; elegido por el usuario al rechazar la mano audaz ("tiene que ser bien limpio"); seed:20ac18d25d89854c. Interacción firma: al entrar en pantalla cada captura sube un poco y se asienta sobre su escenario (scroll-driven, sin JavaScript, apagada con reduced motion).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
