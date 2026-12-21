---
name: Mariano Mora Hoffmann, portafolio
description: Portafolio armado como la hoja de producción de un evento.
colors:
  papel: "#ffffff"
  tinta: "#111111"
  gris: "#5f5f5b"
  filete: "#d6d6d2"
  lavado: "#f5f5f2"
  destacador: "#ffd60a"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(40px, 5.6vw, 84px)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 72"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(32px, 4vw, 52px)"
    fontWeight: 800
    lineHeight: 1.02
    fontVariation: "'wdth' 75"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.4vw, 32px)"
    fontWeight: 800
    lineHeight: 1.08
    fontVariation: "'wdth' 80"
  title-sm:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.15
    fontVariation: "'wdth' 80"
  figure:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.5
    fontVariation: "'wdth' 85"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum' 1"
  caption:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.5
rounded:
  none: "0px"
  mark: "1px"
spacing:
  gutter: "max(4vw, 16px)"
  sheet-max: "1320px"
  section: "clamp(28px, 4vw, 56px)"
  row: "16px"
  column: "20px"
  column-wide: "32px"
  cell: "12px"
  under-rule: "12px"
components:
  sheet-name:
    textColor: "{colors.tinta}"
    typography: "{typography.display}"
    padding: "14px 0 0"
  section-title:
    textColor: "{colors.tinta}"
    typography: "{typography.headline}"
    padding: "12px 0 0"
  column-header:
    textColor: "{colors.tinta}"
    typography: "{typography.label}"
    padding: "8px 0"
  row-summary:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    typography: "{typography.body}"
    padding: "16px 0"
  row-summary-hover:
    backgroundColor: "{colors.lavado}"
  row-name:
    textColor: "{colors.tinta}"
    typography: "{typography.title}"
  row-name-open:
    backgroundColor: "{colors.destacador}"
  status-mark:
    backgroundColor: "{colors.destacador}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.mark}"
    padding: "1px 5px"
  data-row:
    textColor: "{colors.tinta}"
    typography: "{typography.body}"
    padding: "7px 0"
  step-row:
    textColor: "{colors.tinta}"
    typography: "{typography.body}"
    padding: "6px 0"
  experience-row:
    textColor: "{colors.tinta}"
    typography: "{typography.body}"
    padding: "16px 0"
  caption:
    textColor: "{colors.gris}"
    typography: "{typography.caption}"
  text-link:
    textColor: "{colors.tinta}"
    padding: "8px 0"
---

# Design System: Mariano Mora Hoffmann, portafolio

## Overview

**Creative North Star: "La hoja de producción"**

El sistema es la planilla impresa que circula antes de un evento: una hoja blanca, tinta negra, filetes que separan filas y un destacador amarillo que alguien pasó a mano sobre lo que importa. Nada flota, nada se apila en tarjetas. La información se lee en columnas, como se lee un rider o una hoja de despacho, y cada fila se abre para mostrar su detalle en el mismo plano.

La densidad es de documento de trabajo, no de vitrina: texto a 17px, columnas fijas, cifras tabulares, títulos en Archivo angosto y en mayúsculas que se comportan como encabezados de planilla. La jerarquía sale del peso, del ancho de la letra y del grosor del filete, nunca del color ni de la profundidad. El color existe solo como un gesto: el amarillo marca el estado de cada sistema y la fila que está abierta.

Rechazos confirmados por el dueño: nada que parezca plantilla, nada que se lea como "hecho con IA", nada del vinilo de la versión anterior. La dirección elegida descarta además el hero con frase sobre una fila de tarjetas iguales.

**Key Characteristics:**
- Una hoja blanca con tinta casi negra; cero gradientes decorativos, cero sombras de elevación.
- Filete grueso de 3px sobre cada encabezado de hoja; filetes de 1px entre filas.
- Una sola familia, Archivo, con su eje de ancho (wdth) como herramienta de jerarquía.
- Cifras tabulares en todo el documento.
- Filas que se abren como `details`; el destacador pasa una vez sobre el estado al abrir.

## Colors

Monocromo de imprenta con un solo acento de destacador fluorescente.

### Primary
- **Amarillo destacador** (`destacador`): marca exclusivamente el estado de cada sistema (dentro de `mark`), el nombre de la fila abierta (una franja baja, del 52% de alto a la altura del 62%, como trazo de plumón) y la selección de texto. Nunca es fondo de bloque, nunca es botón, nunca es borde.

### Neutral
- **Tinta** (`tinta`): todo el texto principal, los filetes gruesos de 3px, la línea bajo los encabezados de columna, el borde de 1px de las capturas, el signo más/menos y el anillo de foco.
- **Papel** (`papel`): el único fondo. No hay superficies secundarias.
- **Gris lápiz** (`gris`): texto secundario: el párrafo de enfoque, la bajada de cada título de sección, pies de captura, notas, organización en experiencia, valores de habilidades. Cumple contraste AA sobre papel.
- **Filete** (`filete`): los filetes finos de 1px entre filas, entre datos de la cabecera, entre pasos y entre habilidades; también el color de la barra de scroll.
- **Lavado** (`lavado`): solo el fondo de hover de una fila de sistema, extendido 10px a cada lado para que el lavado sobresalga de la columna como un resaltado de lectura.

### Named Rules
**The One Highlighter Rule.** El amarillo destacador solo marca estado y fila abierta (y la selección del usuario). Si aparece en un tercer lugar, deja de significar algo.

**The Ink Hierarchy Rule.** Entre tinta y gris no hay tonos intermedios: el texto es principal (tinta) o secundario (gris). La jerarquía restante se hace con peso y ancho de letra.

## Typography

**Display Font:** Archivo (con system-ui, sans-serif), cargada desde Google Fonts vía `next/font` con el eje `wdth` habilitado (rango 62% a 125%).
**Body Font:** Archivo, la misma familia a ancho normal.

**Character:** Una grotesca de planilla. Angosta, pesada y en mayúsculas es el rotulado de la hoja; a ancho normal y peso 400 es el texto de trabajo. Una sola familia hace que el documento se sienta impreso por una sola máquina.

### Hierarchy
- **Display** (800, `clamp(40px, 5.6vw, 84px)`, interlineado 0.9, ancho 72%, mayúsculas): el nombre en la cabecera y el llamado del pie ("Disponible para práctica profesional", que usa `clamp(40px, 6vw, 84px)`, interlineado 0.92 y se limita a 14ch). En pantallas de 640px o menos el nombre queda fijo en 40px.
- **Headline** (800, `clamp(32px, 4vw, 52px)`, interlineado 1.02, ancho 75%, mayúsculas): títulos de sección (Sistemas, Experiencia, Habilidades).
- **Title** (800, `clamp(24px, 2.4vw, 32px)`, interlineado 1.08, ancho 80%): nombre de cada sistema en su fila.
- **Title small** (800, 22px, interlineado 1.15, ancho 80%): cargo en cada fila de experiencia.
- **Figure** (800, 22px, ancho 85%): la cifra destacada dentro de una fila abierta ("+100 clientes...").
- **Body** (400, 17px, interlineado 1.5; 16px en 640px o menos): todo el texto corrido. Párrafos de detalle limitados a 62ch, enfoque a 56ch, bajadas de sección a 52ch. Las etiquetas de lista de datos (`dt`) y los números de paso suben a 700 sin cambiar tamaño.
- **Caption** (400, 15px, gris): pies de captura y notas.
- **Label** (700, 14px): encabezados de columna de las tablas.

### Named Rules
**The Width Axis Rule.** El ancho de Archivo se angosta a medida que sube el rango: 72% para el display, 75% para secciones, 80% para nombres de fila y cargos, 85% para la cifra; el cuerpo queda a 100%. El código lo aplica con `font-stretch`, que mueve el eje `wdth`. No se usa ninguna otra familia para conseguir contraste.

**The Tabular Rule.** Todo el documento usa cifras tabulares (`font-variant-numeric: tabular-nums` en `body`), para que fechas y años alineen en columna como en una planilla.

## Layout

La página es una hoja centrada de hasta 1320px con márgenes laterales de `max(4vw, 16px)`. Cada bloque (cabecera, secciones, pie) es una "hoja" independiente que abre con su filete grueso.

- **Cabecera:** dos columnas (`1.1fr` / `1fr`, separación `clamp(24px, 5vw, 80px)`): nombre arriba a la izquierda, párrafo de enfoque debajo, lista de datos a la derecha ocupando ambas filas. Cada dato es una mini fila de dos columnas (etiqueta de 6.5em y valor).
- **Tabla de sistemas:** una grilla compartida de seis columnas (`1.5fr 2fr 1.7fr 1fr 0.5fr 28px`: sistema, qué resuelve, stack, estado, desde, signo) que usan por igual el encabezado de columnas y cada `summary`, con 20px entre columnas. La fila abierta se divide en `7fr` de captura (fija con `position: sticky` a 16px del borde superior mientras se lee) y `5fr` de información.
- **Experiencia:** tres columnas (fecha de 9em, cargo, detalle de `1.4fr`) con 32px entre columnas.
- **Habilidades:** dos columnas de listas de definición, cada entrada con etiqueta de 8.5em.
- **Ritmo vertical:** secciones con `clamp(28px, 4vw, 56px)` arriba y abajo; filas con 16px; 12px entre el filete grueso y su título; 18px entre el título de sección y la tabla.

**Responsive.**
- **960px o menos:** la cabecera pasa a una columna (nombre, datos, enfoque). Desaparece el encabezado de columnas y cada celda del `summary` lleva su propia etiqueta en negrita (7.5em) apilada; el signo queda arriba a la derecha. La fila abierta y la experiencia pasan a una columna.
- **640px o menos:** cada `summary` se vuelve un bloque corrido: nombre, qué resuelve en su línea, y estado y año en línea ("En producción · desde 2026"). El stack se saca del `summary` y aparece al inicio de la información abierta. El párrafo de enfoque sale de la cabecera y baja al final de la tabla de sistemas. Habilidades queda en una columna; el cuerpo baja a 16px.

## Elevation & Depth

El sistema es plano. No hay sombras de elevación, capas ni desenfoques: todo vive sobre el mismo papel y la profundidad la ponen los filetes. El único `box-shadow` del código es un recurso de lavado: en hover de fila, dos sombras sólidas sin desenfoque (`-10px 0 0` y `10px 0 0` en `lavado`) estiran el fondo hacia los lados. No proyecta profundidad y no debe copiarse como sombra.

### Named Rules
**The Same Sheet Rule.** Abrir una fila no la levanta: el detalle se despliega en el mismo plano, entre los mismos filetes.

## Shapes

Forma de imprenta: esquinas rectas en todo. El único radio es 1px en el `mark` del estado, para que el destacador no corte en seco. El lenguaje formal está en los trazos:

- **Filete grueso** (3px, tinta): sobre el nombre, sobre la lista de datos, sobre cada título de sección y sobre el llamado del pie. Marca el inicio de una hoja.
- **Línea de encabezado** (1px, tinta): bajo los encabezados de columna y sobre la lista de pasos.
- **Filete fino** (1px, filete): entre filas, datos, pasos, experiencias y habilidades.
- **Marco de captura** (1px, tinta): alrededor de cada captura de sistema.
- **Signo más/menos:** dos barras de 18×2px en tinta; al abrir, la vertical rota a horizontal y queda un menos.

## Components

### Fila de sistema (signature)
Una fila de planilla que se abre en el lugar.
- **Estructura:** `details` con `name="sistema"` (solo una abierta a la vez; la primera viene abierta) y un `summary` sobre la grilla de seis columnas. Sin marcador nativo.
- **Reposo:** fondo papel, filete fino abajo, 16px arriba y abajo, celdas alineadas a la línea base.
- **Hover:** fondo lavado que sobresale 10px por lado, y el nombre se subraya (2px, separado 5px).
- **Foco:** anillo de 2px en tinta, separado 2px.
- **Abierta:** el nombre recibe la franja de destacador baja; el signo pasa a menos; el estado se repinta con el destacador de izquierda a derecha.
- **Contenido abierto:** captura con marco de 1px y pie gris; texto de hasta 62ch; cifra opcional; nota gris; viñetas; subtítulo de recorrido a 17px/800; lista de pasos numerada; fila de links.
- **Movimiento** (solo con `prefers-reduced-motion: no-preference`): el destacador del estado crece de 0% a 100% en 0.55s con `cubic-bezier(0.22, 1, 0.36, 1)`, una sola vez al abrir; el signo rota en 0.25s `ease-out`; donde el navegador soporta `interpolate-size`, la altura del contenido se anima en 0.35s `ease-out`.

### Marca de estado
- **Style:** texto en tinta sobre destacador, relleno 1px por 5px, radio 1px, corte limpio entre líneas (`box-decoration-break: clone`). Pintada como fondo de gradiente para poder animar su ancho.
- **Uso:** solo el estado de un sistema ("En producción", "En uso en eventos").

### Encabezado de hoja
- **Style:** filete grueso de 3px en tinta y debajo el título en mayúsculas angostas a la izquierda; a la derecha, en línea base, una bajada gris de hasta 52ch cuando existe. Se rompe en dos líneas si no cabe.

### Encabezado de columnas
- **Style:** fila de etiquetas a 14px/700 sobre la grilla de la tabla, con 8px arriba y abajo y una línea de 1px en tinta debajo. Oculta para lectores de pantalla (cada celda ya tiene su etiqueta) y oculta bajo 960px.

### Lista de datos
- **Style:** pares etiqueta/valor en dos columnas, etiqueta a 700, filetes finos entre pares, 7px de relleno (5px bajo 640px). Usada en la cabecera (etiqueta de 6.5em) y en habilidades (8.5em, valor en gris).

### Lista de pasos
- **Style:** lista numerada sin viñetas, número a 700 en una columna de 2em, línea de tinta arriba y filetes finos entre pasos, 6px de relleno.

### Fila de experiencia
- **Style:** fecha, cargo con su organización en gris, y detalle, en tres columnas con filete fino abajo y 16px de relleno.

### Links
- **Style:** texto en tinta con subrayado de 1px separado 3px; en hover el subrayado sube a 2px. En las filas de links van a 700 con 8px de área vertical y 22px entre ellos. El correo del pie es el link más grande del sitio (700, `clamp(22px, 2.6vw, 32px)`, subrayado de 2px).
- **Foco:** anillo de 2px en tinta separado 3px, en todo elemento enfocable.

## Do's and Don'ts

### Do:
- **Do** abrir cada hoja (cabecera, sección, pie) con el filete grueso de 3px en tinta y separar filas con filetes de 1px en `filete`.
- **Do** construir jerarquía con el eje de ancho de Archivo (72%, 75%, 80%, 85%) y el peso 800, no con otra familia ni con color.
- **Do** reservar el destacador para el estado de cada sistema y la fila abierta.
- **Do** presentar sistemas y experiencias como filas de una tabla con columnas compartidas, que se abren en el mismo plano.
- **Do** mantener las cifras tabulares y los textos corridos dentro de 52 a 62ch.
- **Do** dejar toda animación detrás de `prefers-reduced-motion: no-preference`.

### Don't:
- **Don't** usar tarjetas, píldoras ni sombras de elevación; el lavado lateral del hover de fila no es una sombra para reutilizar.
- **Don't** armar un hero con frase sobre una fila de tarjetas iguales.
- **Don't** usar el destacador como fondo de bloque, botón o borde, ni en un tercer lugar del documento.
- **Don't** agregar una segunda familia tipográfica ni redondear esquinas más allá del 1px del `mark`.
- **Don't** traer de vuelta el vinilo ni cualquier recurso que haga ver el sitio como plantilla.
