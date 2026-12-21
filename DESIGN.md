---
name: Mariano Mora Hoffmann, portafolio
description: Tres sistemas en producción, cada uno con su captura sobre un escenario gris claro, en un blanco limpio con una sola tipografía.
colors:
  tinta: "#121211"
  fondo: "#fbfbf9"
  escena: "#efefeb"
  texto: "#383835"
  gris: "#6b6b66"
  linea: "#e3e3de"
typography:
  display:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(42px, 5.8vw, 86px)"
    fontWeight: 500
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  display-footer:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(38px, 5.4vw, 80px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(28px, 2.9vw, 40px)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.032em"
  title:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.3vw, 32px)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(22px, 2.15vw, 29px)"
    fontWeight: 400
    lineHeight: 1.36
    letterSpacing: "-0.016em"
  figure:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(22px, 2vw, 27px)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  contact:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(22px, 2.4vw, 32px)"
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: "-0.02em"
  title-sm:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: "-0.01em"
  subtitle:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 500
    lineHeight: 1.55
  meta:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  meta-strong:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.55
  caption:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  escena: "3px"
  imagen: "2px"
spacing:
  xs: "8px"
  item: "22px"
  md: "24px"
  ficha: "44px"
  gutter: "48px"
  seccion: "84px"
  sistema: "120px"
components:
  pagina:
    backgroundColor: "{colors.fondo}"
    textColor: "{colors.tinta}"
    typography: "{typography.body}"
    width: "1240px"
    padding: "0 max(5vw, 20px)"
  cabecera:
    textColor: "{colors.tinta}"
    typography: "{typography.display}"
    padding: "56px 0 44px"
  enlace:
    textColor: "{colors.tinta}"
    typography: "{typography.label}"
  escena:
    backgroundColor: "{colors.escena}"
    rounded: "{rounded.escena}"
    padding: "clamp(14px, 4.2vw, 60px)"
  escena-movil:
    backgroundColor: "{colors.escena}"
    rounded: "{rounded.escena}"
    padding: "10px"
  captura:
    rounded: "{rounded.imagen}"
    width: "100%"
  captura-vertical:
    rounded: "{rounded.imagen}"
    width: "560px"
  pie-de-captura:
    textColor: "{colors.gris}"
    typography: "{typography.caption}"
  ficha-titulo:
    textColor: "{colors.tinta}"
    typography: "{typography.headline}"
  ficha-resuelve:
    textColor: "{colors.gris}"
    typography: "{typography.subtitle}"
    width: "30ch"
  ficha-estado:
    textColor: "{colors.tinta}"
    typography: "{typography.meta-strong}"
  ficha-stack:
    textColor: "{colors.gris}"
    typography: "{typography.meta}"
    width: "34ch"
  cifra:
    textColor: "{colors.tinta}"
    typography: "{typography.figure}"
  texto-corrido:
    textColor: "{colors.texto}"
    typography: "{typography.body}"
    width: "62ch"
  bloque:
    padding: "84px 0"
  bloque-titulo:
    textColor: "{colors.tinta}"
    typography: "{typography.title}"
  enfoque:
    textColor: "{colors.tinta}"
    typography: "{typography.lead}"
  experiencia-item:
    padding: "22px 0"
  experiencia-cargo:
    textColor: "{colors.tinta}"
    typography: "{typography.title-sm}"
  experiencia-meta:
    textColor: "{colors.gris}"
    typography: "{typography.meta}"
  habilidad-termino:
    textColor: "{colors.tinta}"
    typography: "{typography.label}"
  pie:
    padding: "96px 0 64px"
  pie-titulo:
    textColor: "{colors.tinta}"
    typography: "{typography.display-footer}"
    width: "13ch"
  correo-grande:
    textColor: "{colors.tinta}"
    typography: "{typography.contact}"
  pie-links:
    textColor: "{colors.gris}"
    typography: "{typography.meta}"
---

# Design System: Mariano Mora Hoffmann, portafolio

## Overview

**Creative North Star: "La evidencia en su escenario"**

Un sistema bien limpio y contemporáneo, construido para que un reclutador vea primero el trabajo y después lea. Lo único que ocupa espacio de verdad son las tres capturas reales: cada una va a todo el ancho sobre su propio escenario gris claro, casi cuadrado, y queda separada de él por un filete de un pixel. Todo lo demás es texto en blanco cálido y tinta casi negra, ordenado en dos columnas editoriales y separado por líneas finas.

La jerarquía sale de la escala y del peso, nunca del color: una sola familia, Host Grotesk, en 500 para lo que nombra y 400 para lo que explica, con títulos en tipo oración y espaciado cerrado. La densidad es holgada (120px entre sistemas, 84px entre secciones) y el texto corrido no pasa de 62 caracteres por línea. Las acciones son enlaces subrayados; no hay botones, tarjetas ni píldoras. El único movimiento es que cada captura sube un poco y se asienta sobre su escenario al entrar en pantalla.

El dueño rechazó explícitamente lo que "acusa diseño IA": el botón redondeado, el punto verde de "en vivo", los pasos numerados, las esquinas grandes y la sombra difusa. También descartó los mundos temáticos (la hoja de producción, el vinilo, los créditos de disco), la letra Archivo y las angostas en mayúsculas, el amarillo de destacador y el aspecto de planilla. Limpio no significa vacío: que no se vea pobre lo sostienen la escala del nombre y el tamaño de las capturas.

**Key Characteristics:**
- Captura real a todo el ancho sobre un escenario gris claro (3px), con filete de 1px en vez de sombra.
- Blanco cálido y tinta casi negra de un solo matiz, sin color de acento.
- Una familia, Host Grotesk, en dos pesos (500 y 400), títulos en tipo oración con espaciado negativo.
- Dos columnas editoriales 5/7 separadas por filetes de 1px; texto corrido a 62ch.
- Enlaces subrayados como única forma de acción.
- Un solo gesto de movimiento, ligado al scroll y apagado con reduced motion.

## Colors

Una paleta neutra de un solo matiz cálido (todas las tintas comparten el tono 107 en OKLCH, con croma casi nulo) y sin color de acento.

### Primary
- **Tinta casi negra** (#121211): el nombre, todos los títulos, el rol, el estado, los enlaces, la selección de texto invertida y el anillo de foco de 2px. Rinde 18:1 sobre el fondo. Es lo más parecido a un acento que tiene el sistema, y por eso nunca se acompaña de otro color.

### Neutral
- **Blanco cálido** (#fbfbf9): el fondo de toda la página. Casi puro, con apenas un tinte cálido para que no se vea clínico.
- **Gris escenario** (#efefeb): solo el escenario detrás de cada captura. Es un paso tonal corto respecto del fondo (1,1:1), suficiente para enmarcar la captura sin volverse un bloque.
- **Grafito** (#383835): el texto corrido de las fichas, las viñetas, el recorrido, el detalle de cada cargo y la descripción de cada habilidad (11:1 sobre el fondo).
- **Gris secundario** (#6b6b66): lo que acompaña sin competir: perfil, "qué resuelve", stack, fechas, organizaciones, pies de captura y los links del pie (5,2:1 sobre el fondo).
- **Filete** (#e3e3de): las líneas de 1px entre secciones, entre cargos de la experiencia y sobre el pie de contacto. Nunca rellena superficies.

### Named Rules
**The No Accent Rule.** No hay color de acento. La jerarquía sale del tamaño, el peso y el paso entre tinta, grafito y gris; los enlaces son texto subrayado en tinta. Si una pantalla nueva parece pedir color, la respuesta es más escala o más aire, no un tono nuevo.

**The One Stage Rule.** El gris escenario existe solo detrás de las capturas. No se usa para tarjetas, bandas, fondos de sección, etiquetas ni estados de hover.

`globals.css` todavía declara `--vivo` (#1f9a57), resto del punto verde de "en vivo" que el dueño pidió sacar. Ningún elemento lo usa y no forma parte del sistema.

## Typography

**Display Font:** Host Grotesk (con ui-sans-serif, system-ui, sans-serif)
**Body Font:** Host Grotesk (con ui-sans-serif, system-ui, sans-serif)

**Character:** Una grotesca contemporánea de formas abiertas, cargada como fuente variable con next/font. Una sola familia en dos pesos hace todo el trabajo: el peso medio y el espaciado cerrado le dan presencia a los títulos sin recurrir a negritas pesadas ni a mayúsculas.

### Hierarchy
- **Display** (500, clamp(42px, 5.8vw, 86px), 0.96; 38px bajo 640px): el nombre en la cabecera. Aparece una vez.
- **Display Footer** (500, clamp(38px, 5.4vw, 80px), 1): el cierre "Disponible para práctica profesional", limitado a 13ch.
- **Headline** (500, clamp(28px, 2.9vw, 40px), 1.05): el nombre de cada sistema en su ficha.
- **Title** (500, clamp(24px, 2.3vw, 32px), 1.1): los títulos de sección (Enfoque, Experiencia, Habilidades).
- **Lead** (400, clamp(22px, 2.15vw, 29px), 1.36): el párrafo de Enfoque, en tinta y con `text-wrap: pretty`.
- **Figure** (500, clamp(22px, 2vw, 27px), 1.2): la cifra de un sistema ("+100 clientes, envíos a todo Chile"), sobre el texto.
- **Contact** (500, clamp(22px, 2.4vw, 32px)): el correo grande del pie, subrayado a 7px.
- **Title Small** (500, 19px): el cargo en la lista de experiencia.
- **Subtitle** (400, 18px): "qué resuelve" bajo el nombre del sistema, en gris y a 30ch.
- **Body** (400, 17px, 1.55; 16px bajo 640px): todo el texto corrido, a 62ch como máximo.
- **Label** (500, 17px): el rol en la cabecera, el título del recorrido, los términos de habilidades y la fila de links de cada sistema.
- **Meta** (400, 15px; 500 para el estado): estado, stack, fechas, organizaciones y links del pie. Las fechas usan cifras tabulares y no se cortan.
- **Caption** (400, 14px): el pie de cada captura, en gris.

### Named Rules
**The Two Weights Rule.** Host Grotesk en 500 para todo lo que nombra (nombre, títulos, rol, estado, links, términos) y 400 para todo lo que explica. No hay 600 ni más, y no entra una segunda familia.

**The Sentence Case Rule.** Los títulos van en tipo oración con espaciado negativo, más cerrado cuanto más grande (de -0.01em a 19px hasta -0.035em en el display). Nunca mayúsculas espaciadas ni etiquetas sobre los títulos.

## Layout

Una columna centrada de hasta 1240px más dos márgenes fluidos de max(5vw, 20px). Dentro, casi todo se ordena en una grilla de dos columnas con 48px de separación: la cabecera en 7fr/5fr (el nombre a la izquierda, el perfil a la derecha, alineados abajo) y las fichas y secciones en 5fr/7fr (el título a la izquierda, el contenido a la derecha).

Cada sistema es un bloque vertical: el escenario con la captura a todo el ancho, el pie de captura 12px debajo, la ficha 44px más abajo y 120px de aire antes del siguiente sistema. Después de los tres sistemas vienen las secciones de texto, cada una con 84px arriba y abajo, un filete de 1px en su borde superior y el título fijo (sticky, a 32px del borde) mientras se lee la columna derecha. El texto corrido se limita a 62ch, "qué resuelve" a 30ch y el stack a 34ch.

Bajo 900px todas las grillas pasan a una columna, el título de sección deja de ser fijo y las separaciones se acortan (22px en la cabecera, 28px en la ficha, 24px y 64px de padding en las secciones). Bajo 640px el cuerpo baja a 16px, el nombre a 38px, el escenario a 10px de padding, el aire entre sistemas a 76px y las habilidades a una columna. En ese mismo corte cada captura cambia, con `<picture>`, a un recorte hecho para teléfono (390×560 para la tienda y la agenda, 420×361 para la caja), en vez de achicar la captura de escritorio.

### Named Rules
**The Five Seven Rule.** Toda sección de texto usa la misma grilla 5fr/7fr con 48px entre columnas: título a la izquierda, contenido a la derecha. Una sección nueva entra en esa grilla, no inventa otra.

## Elevation & Depth

El sistema es plano. No hay sombras de elevación: la profundidad sale solo del paso tonal entre el fondo y el escenario, y del filete que separa la captura de su escenario. Ese filete se dibuja con `box-shadow` para no alterar la caja de la imagen, pero no tiene desenfoque: es una línea, no una sombra.

### Shadow Vocabulary
- **Filete de captura** (`box-shadow: 0 0 0 1px rgb(0 0 0 / 0.08)`): solo en la imagen de cada captura, para que su borde blanco no se funda con el escenario.

### Named Rules
**The Hairline Rule.** Lo que necesita borde recibe una línea de 1px (el filete de captura o el filete #e3e3de entre secciones), nunca una sombra con desenfoque ni un contorno grueso.

## Shapes

Formas casi cuadradas. El escenario tiene 3px de radio y la imagen 2px, apenas para suavizar el canto; todo lo demás (secciones, listas, separadores) tiene esquinas rectas. No hay círculos, píldoras ni contenedores redondeados. La línea es el elemento recurrente: filetes de 1px entre bloques y subrayados de 1px en los enlaces, con 4px de separación del texto (7px en el correo grande) y 2px de grosor al pasar el cursor.

## Components

### Buttons
No hay botones. Toda acción (correo, GitHub, visitar el sitio, ver código) es un enlace de texto.
- **Shape:** sin contenedor, sin fondo, sin radio.
- **Primary:** texto en tinta subrayado a 1px, con 4px de separación. En la ficha de cada sistema los enlaces van en 500 y en fila, con 26px entre ellos; en la cabecera heredan el peso del perfil.
- **Hover / Focus:** el subrayado engrosa a 2px en 0.2s con la curva suave (cubic-bezier(0.22, 1, 0.36, 1)). El foco visible es un contorno de 2px en tinta a 3px del texto. La selección de texto se invierte: fondo tinta, letra blanca cálida.

### Navigation
No hay barra de navegación. La cabecera hace ese trabajo: el nombre en display a la izquierda y, a la derecha, el rol en 500 y tinta, estudios y búsqueda en gris, y debajo el correo y GitHub como enlaces subrayados, uno junto al otro y con el mismo trato. Bajo 640px la cabecera se compacta (28px arriba, 24px abajo) y el nombre baja a 38px.

### Escenario con captura (signature)
El componente que define el sistema. Un panel gris escenario de 3px de radio y padding fluido (de 14px a 60px) centra la captura real del sistema; la imagen ocupa todo el ancho, con 2px de radio y el filete de 1px. Si la captura es vertical (alto mayor que 0,7 veces el ancho) se limita a 560px y queda centrada; bajo 640px vuelve al ancho completo. Cuando el sistema tiene sitio público, todo el escenario es un enlace a ese sitio, sin subrayado; si no lo tiene, es un panel sin enlace. El pie de captura va debajo, fuera del escenario, en caption gris.

**Movimiento (asentar):** al entrar en pantalla, la imagen parte 2,5vw más abajo (como máximo 36px) y al 98% de su tamaño, y se asienta en su lugar mientras recorre el primer 70% de su entrada. Va ligado al scroll (`animation-timeline: view()`), sin JavaScript, con curva lineal porque el avance lo pone el scroll. Solo corre bajo `prefers-reduced-motion: no-preference` y donde el navegador soporta línea de tiempo de vista; en cualquier otro caso la imagen está quieta en su lugar.

### Ficha de sistema
Dos columnas 5fr/7fr bajo cada captura. A la izquierda, el nombre en headline, "qué resuelve" en subtitle gris, el estado en meta 500 y tinta 24px más abajo ("En producción", escrito, sin indicador de color) y el stack en meta gris. A la derecha, la cifra si la hay, el texto corrido en grafito, las viñetas (lista con disco nativo, 8px entre ítems), el recorrido y la fila de enlaces.

### Recorrido en prosa
El proceso de cada sistema se escribe como una sola frase, no como pasos numerados: el título del recorrido en 500 y tinta, seguido de los pasos en minúscula unidos por comas y una "y" final ("Recorrido de un pedido: pago, despacho o retiro, entrega y liquidación a la banda."). Va en grafito, a 62ch.

### Sección editorial
Un filete de 1px arriba, 84px de padding vertical y la grilla 5fr/7fr. El título de sección (title) queda fijo a 32px del borde superior mientras se lee la columna derecha; bajo 900px deja de ser fijo. La sección Enfoque usa un solo párrafo en lead.

### Lista de experiencia
Una lista ordenada sin marcadores. Cada cargo tiene 22px arriba y abajo y un filete de 1px que lo separa del anterior (el primero no lleva filete ni padding superior). En la primera línea, el cargo en title-sm y la fecha en meta gris con cifras tabulares, alineados por la línea base a los extremos; debajo, la organización en meta gris y el detalle en grafito a 62ch. Es una lista con texto en bloque, no una tabla de columnas.

### Grilla de habilidades
Una lista de definiciones en dos columnas (26px entre filas, 40px entre columnas): el término en label y tinta, la descripción en body grafito. Bajo 640px pasa a una columna con 20px entre filas.

### Pie de contacto
Un filete de 1px arriba y 96px de aire antes del cierre en display-footer, limitado a 13ch. Debajo, el correo en contact y subrayado a 7px, y al final una fila de links pequeños en meta gris (GitHub, el sitio, la ciudad como texto sin enlace).

## Do's and Don'ts

### Do:
- **Do** mostrar cada sistema primero con su captura real a todo el ancho, sobre el escenario gris (#efefeb, 3px de radio, padding clamp(14px, 4.2vw, 60px)), antes que cualquier texto suyo.
- **Do** separar la captura de su escenario con el filete de 1px (`0 0 0 1px rgb(0 0 0 / 0.08)`) y 2px de radio.
- **Do** usar Host Grotesk en 500 para nombrar y 400 para explicar, con títulos en tipo oración y espaciado negativo.
- **Do** resolver toda acción como enlace subrayado en tinta (1px, 4px de separación, 2px al pasar el cursor).
- **Do** escribir el estado de un sistema en texto ("En producción", "En uso en eventos") y su proceso como una frase.
- **Do** ordenar cada sección nueva en la grilla 5fr/7fr con 48px entre columnas y un filete de 1px arriba.
- **Do** servir con `<picture>` un recorte propio para teléfono bajo 640px, en vez de achicar la captura de escritorio.
- **Do** dejar quieto todo movimiento nuevo salvo bajo `prefers-reduced-motion: no-preference`.

### Don't:
- **Don't** usar botones redondeados ni píldoras: el dueño los rechazó por "MUY IA".
- **Don't** poner puntos verdes de "en vivo" ni indicadores de estado en color.
- **Don't** mostrar procesos como pasos numerados en grilla ni en tarjetas.
- **Don't** usar radios de más de 3px ni sombras con desenfoque.
- **Don't** usar Archivo ni letras angostas en mayúsculas espaciadas, ni etiquetas sobre los títulos.
- **Don't** usar amarillo ni ningún color de destacador.
- **Don't** presentar los sistemas como filas de tabla con columnas de atributos (responsable, estado, stack, link): nada que parezca planilla.
- **Don't** llevar el sitio a un mundo temático o a una metáfora (hoja de producción, vinilo, créditos de disco, fanzine).
- **Don't** meter contenido en tarjetas ni usar el gris escenario fuera de las capturas.
- **Don't** achicar las capturas ni el nombre para que se vea más limpio: el dueño rechazó que se vea pobre o vacío.
