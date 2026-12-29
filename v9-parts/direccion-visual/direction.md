# Visual direction: contrast and hierarchy first

**Estado: propuesta para aprobar.** Una idea manda sobre todo lo demás: **el color va en planos grandes, no en marcas.** El tamaño, el peso y el espacio dicen qué leer primero. El color solo dice qué hacer y qué está pendiente.

Prueba: `color-frame.html` y `mono-frame.html` tienen el mismo HTML y las mismas reglas. Solo cambian los tokens. Si una pantalla no se entiende en mono, el problema es la jerarquía, y no se arregla con color.

## Hierarchy

Una familia (Archivo), dos pesos (400 y 600), seis tamaños. IBM Plex Mono queda solo para código e identificadores.

| Level | Size / line | Weight | Uso |
|---|---|---|---|
| H1, page title or key number | 64 / 64 | 600 | Uno por pantalla |
| H2, section or product screen title | 40 / 44 | 600 | Uno por sección |
| H3, group title | 28 / 32 | 600 | Solo en páginas de lectura |
| H4, block title | 20 / 28 | 600 | Lista, panel, tarjeta |
| Body | 16 / 24 | 400 | Hasta 65 caracteres por línea |
| Caption | 14 / 20 | 400 | Nombre de campo, dato secundario. Nada más chico |

Dentro del producto, el título de la pantalla usa el tamaño de H2 aunque en HTML sea `<h1>`. En celular, 64 baja a 44 y 40 baja a 32.

## Color

- **Máximo dos acentos por pantalla:** uno para la acción principal y uno para el estado. Cada uno aparece una vez. En una lista, el color marca solo el estado que pide actuar.
- **Se permite color en tres lugares:** estado, acción principal y un número clave. Si el número lleva color, usa uno de esos dos acentos. No suma un tercero.
- **No cuentan como acento:** paper, ink, shade y un solo plano oscuro (petrol) por pantalla.
- Mustard es la acción. Red es lo pendiente. Green es lo aprobado. En cada caso, el acento de marca reemplaza a mustard.
- El texto nunca lleva color de acento. El estado siempre va con una palabra y una forma.
- **Mono:** black, white y dos grises, sin sombra. La acción es el bloque invertido. La versión al revés intercambia los tokens; todavía no se probó.
- Sombra: solo el marco de la pantalla, plana y de borde duro. Nunca dentro de la interfaz.

## Contrast

| Qué | Mínimo |
|---|---|
| Body | 7:1 (AAA) |
| Todo otro texto | 4.5:1 (AA) |
| Bordes de campos, íconos y marcas de estado | 3:1 |

## Emphasis

- **Un elemento destacado por bloque.** Si hay dos, uno sobra.
- Se destaca de una sola forma: tamaño, peso o plano. No se suman.
- Nada de subrayados, resaltados ni palabras de color dentro de un párrafo.
- Un botón principal por pantalla. Los demás van en contorno.
- Entre bloques, primero espacio. Una línea solo si el espacio no alcanza.

## Labels

| Lleva rótulo | No lleva rótulo |
|---|---|
| Campos y datos de un formulario | Secciones que ya tienen título (nada de "01 / Problem") |
| Estados que piden actuar | Estados normales |
| Pantallas reconstruidas: "Example", una vez | Cada parte de una ilustración |
| Íconos sin texto (nombre accesible) | Tecnologías o categorías como chips decorativos |

El detalle que no hace falta para entender va en un tooltip o se expande.

## Animation clarity

1. **Una idea por movimiento.** Si la frase que lo explica necesita una "y", son dos movimientos.
2. **Primero la explicación, después el producto.** Nunca a la vez.
3. **Orden fijo:** una frase de hasta ocho palabras, el movimiento, una pausa de 1 s, y el producto quieto a todo el ancho.
4. **Se mueve una sola cosa.** El resto espera quieto. Reemplaza el máximo de dos de `lenguaje-visual/motion-principles.md`.
5. **La animación no parece la app:** formas y personas, sin menús, botones ni campos. El producto siempre lleva marco.
6. **De la última forma nace la pantalla:** crece hasta ser el marco, y ahí termina la animación.
7. El rojo es lo que frena y el verde es lo resuelto, igual que en la interfaz.
8. Con movimiento reducido se ve el cuadro final, y tiene que explicar la idea solo.

El 3D es solo de Blockchain, con las mismas reglas de jerarquía y color.

## Check before shipping

1. En gris, ¿se sigue viendo qué leer primero y qué tocar?
2. ¿Hay dos acentos o menos, y un solo botón principal?
3. ¿Se puede borrar algún rótulo sin perder información? Borralo.
4. Sin leer la frase, ¿se entiende qué cambió en la animación?
