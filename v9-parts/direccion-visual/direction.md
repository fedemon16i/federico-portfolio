# Visual direction for v9

**Estado: propuesta para aprobar.** Decidido por Federico: **el color es la paleta base. La versión monocromática es una variante secundaria.** Esta dirección no crea otro estilo: usa la tipografía, los colores y los componentes de v9, y decide qué se marca y qué no.

**La idea: el color contesta una pregunta. Si no contesta nada, se saca.**

Prueba: `color-frame.html` y `mono-frame.html` son una lámina con tres piezas reales de DollarCity: su fila del index, la escena 3 de Story y la pantalla "Line by line" del flujo "Review a sale" (`ui-flows`, reconstruida). El verde marca siempre la misma respuesta, "one screen". Los dos archivos tienen el mismo HTML y solo cambian los tokens.

## What each color means

| Color | Pregunta que contesta | Dónde se permite |
|---|---|---|
| **Case accent** (green en DollarCity) | ¿Cuál es la respuesta de este caso? | El cuadrado junto al nombre, el resultado, la palabra clave del título y esa misma idea dentro de la animación |
| **State** (red `#A92C1D`, green `#1F6B59`) | ¿Qué no encaja? ¿Qué quedó resuelto? | Dentro del producto, siempre con ícono y palabra |
| **Ink** | ¿Qué hago ahora? | El botón principal y la pestaña activa |
| **Field** (mustard en DollarCity) | ¿De qué caso es esto? | El fondo de la animación y del producto. Nunca en texto ni en marcas |

- **Máximo dos acentos por pantalla:** el del caso y un estado. El field y la tinta no cuentan.
- Dentro del producto mandan los colores del producto. El acento del sitio no entra.
- El acento nunca es color de texto en un párrafo. Va como bloque, con texto encima.

## Hierarchy

Archivo para todo. IBM Plex Mono solo para rótulos y datos técnicos. Tamaños en escritorio de 1280.

| Level | Size | Weight | Uso |
|---|---|---|---|
| H1, story title | 48 (en la prueba, 50) | 600 | Uno por pantalla |
| H2, case name | 22 | 600 | Fila del index |
| Key result | 19 | 600, sobre el acento | Uno por fila |
| Step sentence | 19 | 400 | Qué pasa en la pantalla |
| Body | 16 a 17 | 400 | Una o dos líneas |
| Caption | 13 mono, 14 en el producto | 400 | Nada más chico |

Orden de lectura: título, animación, producto. **El producto ocupa siempre el área más grande.**

## Emphasis

- **Un elemento destacado por bloque.** En un título, la palabra clave va sobre el acento. En un texto, va en negrita y tinta, sin color.
- Si el título ya tiene palabra clave, el párrafo de abajo no lleva otra.
- Un botón principal por pantalla. Los demás, en contorno.

**Lo que cambia respecto de v9 hoy.** En la escena 3 de Story conté a ojo unas 16 marcas verdes. En la lámina hay cuatro, y dicen lo mismo.

| En v9 hoy | Queda |
|---|---|
| Palabras verdes en Problem, Result y párrafos | Negrita en tinta |
| Cuadrado verde en la barra de la animación | Se saca: la barra negra ya dice "animation" |
| Puntos y botón verdes en el dibujo | En tinta. Solo queda verde la pantalla que resuelve |
| "The product" sobre verde, en botón y título | Botón en tinta y título sin fondo |
| Barra de avance del video en coral | Neutra. El rojo queda para lo que no encaja |

## Labels

- **Llevan rótulo:** columnas del index, "Story / animation", "Product / real capture" o "Product / reconstructed", los pasos y los campos.
- **No llevan:** lo que el título ya dijo, lo que se ve en el dibujo y los estados normales.
- Lo que falta confirmar o necesita contexto va en el tooltip de v9.

## Contrast

Body 7:1 (AAA). Todo otro texto 4.5:1 (AA). Íconos, marcos y marcas que informan, 3:1. Medido en `contrast-check.md`.

## Animation clarity

1. **Una idea por movimiento.** Si la frase que lo explica necesita una "y", son dos.
2. **Primero la explicación, después el producto.** Mientras uno se mueve, el otro está quieto.
3. **Se mueve una sola cosa.** Reemplaza el máximo de dos de `lenguaje-visual/motion-principles.md`.
4. **La animación se reconoce:** barra negra, perforaciones y diagonal. El producto nunca las lleva.
5. **El acento aparece al final,** sobre la forma que resuelve. De esa forma nace la pantalla.
6. Pausa de 1 s antes de pasar al producto. Nada se dibuja encima de él.
7. Con movimiento reducido se ve el cuadro final, y tiene que explicar la idea solo.

El 3D es solo de Blockchain, con las mismas reglas.

## Mono, the secondary variant

Black, white y dos grises, sin sombras. La respuesta pasa a bloque invertido. El estado queda en el ícono, el marco y el tamaño. Sirve para impresión y como control: si algo se pierde en mono, le falta jerarquía. No reemplaza al color en Story ni en el producto. La versión al revés (fondo negro) no está probada.
