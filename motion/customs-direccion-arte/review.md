# Revisión: lo que hay contra el brief

Revisé `storyboard.md`, `system.md`, `style-frame.html`, `style-frame-grid.html` y `style-frame.png`. No cambié ninguno. Medí el SVG en Chrome a 1920 × 1080.

**Veredicto:** la base sirve y el estilo es el pedido. Hay que corregir tres cosas antes de animar:

1. El formulario no se transforma en pase. Le manda datos y los dos quedan en pantalla.
2. La barrera, al abrirse, atraviesa el check y la palabra «Validado».
3. La observación no tiene causa. Aparece un camino, pero nada explica por qué.

## 1. Los seis momentos

| Momento | Veredicto | Qué pasa hoy | Qué falta |
|---|---|---|---|
| 1. Formulario a pase | **Parcial** | Tres líneas llevan los datos (`storyboard.md` L37 a L40). En el style frame, `#form` sigue visible al lado de `#pass` | Son dos objetos, no uno que cambia. Vehículo, Placa y Aduana se leen dos veces. Los campos de `#form` (L46) no muestran ningún valor |
| 2. QR visible, aparece el puesto | **Cumple** | El QR no se mueve. El suelo y el puesto se dibujan con líneas (`storyboard.md` L60, L61) | El suelo empieza en x = 680 y el pase termina en 656. El vehículo sale del pase y cruza 24 px sin suelo |
| 3. El vehículo avanza y una línea conecta | **Parcial** | Hay movimiento horizontal de 584 px (L62). La línea existe (L64) | La línea se dibuja a los 14 s, cuando el vehículo casi terminó de frenar (14,4 s). Contradice el título: el código tiene que llegar primero |
| 4. Lectura y nodos | **Cumple** | El QR aparece en el lector y cuatro datos llegan a un nodo (L84 a L88) | La línea de datos cruza la cubierta por delante (`#network`, L102, x = 1248). Se lee como un cable suelto |
| 5. Check, barrera, sigue | **Parcial** | Están los tres, en orden (L111 a L114) | El brazo pasa por encima del texto entre 11° y 22°, y del check entre 20° y 37°. El style frame no lo muestra porque está en 72°. El vehículo sale por un suelo que termina en x = 1824 |
| 6. Observación | **Parcial** | Camino aparte, sin rojo ni alarma (L119). El tono es correcto | No se ve qué dato quedó pendiente. Se dibuja cuando el vehículo ya se fue, y parece un anexo |

### Las preguntas del pedido

- **¿El QR es el hilo en todos los momentos?** Casi. Del segundo 8,6 al 28,4 está fijo y completo. Del 0 al 6,2 no existe. En la observación no participa.
- **¿La transformación es un solo movimiento?** No. Es un traspaso entre dos objetos.
- **¿Está el avance horizontal?** Sí, a escala: 100 px son 1 metro.
- **¿La observación evita el drama?** Sí. Le falta la causa.
- **¿Es una sola composición?** En el dibujo, sí. En el texto, no: el titular cambia entero tres veces y se lee como cuatro láminas.

## 2. El brief, punto por punto

| Punto | Veredicto | Dónde se ve |
|---|---|---|
| Retícula | **Parcial** | Está definida y se puede ver. Pero la columna mide 122 px y el módulo 12 px: no coinciden. El pase (560 px de ancho) tampoco cae en el módulo |
| Tipografía protagonista | **Cumple** | `#headline`, 144 px. Es lo primero que se lee |
| Etiquetas legibles | **No cumple** | 33 textos de 16 px (`.t16`, 16 de ellos solo en la retícula). Con la pieza a 960 px de ancho se ven de 8 px |
| Espacio negativo | **Parcial** | El centro respira. La columna izquierda no: titular, formulario y pase van seguidos |
| Geometría precisa | **Cumple** | Rectas, arcos de círculo y módulos |
| Proporción del vehículo | **Cumple** | Dibujado: 4,49 m de largo, 1,67 m de alto, 2,70 m entre ejes, rueda de 0,70 m. `system.md` L129 dice 4,55 m: hay 6 cm de diferencia |
| Líneas finas y nodos | **Cumple** | 1, 2 y 4 px. Red en `#network` |
| Coordenadas e indicadores | **Parcial** | Hay escala en metros y arco con marcas. Falta un indicador que cambie con el movimiento |
| Paleta exacta | **Cumple** | Solo cinco colores en el archivo, los cinco del brief |
| Verde solo para validar | **Cumple con el brief** | Cuatro usos: nodo, línea, check y palabra. No coincide con el resto del sitio, ver sección 3 |
| Sin sombras ni degradados | **Cumple** | Cero `gradient`, `filter`, `shadow` u `opacity` |
| Sin 3D | **Cumple** | Confirmado: sin Three.js, WebGL, canvas ni perspectiva en ningún archivo |
| Sin emojis ni imágenes de stock | **Cumple** | Todo es SVG |
| Movimiento sin rebote | **Cumple** | Calculé las cinco curvas de `system.md` L71 a L75. Ninguna pasa de su destino |
| 16:9, 25 a 35 s, loop | **Cumple en papel** | 1920 × 1080, 30 s. El último cuadro es igual al primero |
| Play, pausa y repetir | **Cumple en papel** | `system.md` L91 |
| Énfasis en una sola idea | **No cumple** | `system.md` L47 pide una por momento. El style frame tiene tres líneas de 4 px: transmisión, validación y carril |
| Cercano a un estudio premium | **Parcial** | El dibujo está cerca. Falta que las cosas se transformen en vez de sumarse |

## 3. Un solo estilo en todo el sitio

Regla de Federico: todas las animaciones, los textos y las explicaciones, del sitio y de Customs, comparten el mismo estilo. Una tipografía, una paleta, un juego de líneas, un juego de curvas y un formato de leyenda.

**Ya coincide:** la familia Inter, los cinco colores y las cinco curvas (`llegada`, `trazo`, `recorrido`, `dato`, `salida`). Los valores son idénticos en `system.md` y en `animaciones-lib.js`.

### Lo que rompe la regla en Customs

| # | Elemento | Hoy | En el sitio | Arreglo en v2 |
|---|---|---|---|---|
| 1 | Leyenda | No existe | `01 / Nombre` y medida, Inter 14 px (`frames.md`) | Agregarla, fuera del dibujo |
| 2 | Etiquetas | 16 px en el lienzo | 14 px reales | 28 px en el lienzo, que son 14 px a mitad de tamaño |
| 3 | Líneas | 1, 2 y 4 px | 0,75, 1 y 2 px | 1,5, 2 y 4 px. A mitad de tamaño son las del sitio |
| 4 | Palabra «Validado» | Verde | En tinta (`frames.md`, regla 3) | En tinta |
| 5 | Forma del check | Círculo con borde | Cuadrado verde lleno (`animaciones-lib.js` L382) | Cuadrado verde lleno |
| 6 | Línea verde del nodo al check | Verde, 4 px | Un solo nodo verde por escena (`motion.md`, regla 4) | En petróleo |
| 7 | Nodos | 10 y 12 px | 9 px reales | 18 px en el lienzo |
| 8 | Escala del suelo | Texto centrado | Todo a la izquierda | A la derecha de su marca, alineada a la izquierda |
| 9 | Velocidad de las líneas | Definida a mano en cada tramo | 450 y 320 px por segundo | Las mismas, al doble por el tamaño del lienzo |

### Lo que rompe la regla en el sitio

No lo toqué. Queda como lista para la sesión que construye.

- `ui/frames.css` L61 y L115: hay textos de 12 px. La leyenda usa 14.
- `ui/frames.css` L109 a L121: el punto mide 7 px. El nodo de la biblioteca mide 9.
- `animaciones/demo.html` L32, L37, L38 y L57: usa 13, 18 y 20 px, fuera de la escala.
- `HANDOFF.md` L9: dice que cada caso conserva su tipografía. La regla nueva pide una sola. Ver la decisión 1.

## 4. Arreglos del style frame

No lo edité. Estos son los cambios que necesita:

1. **Formulario y pase:** quitar `#form` (L45, L46). El formulario ocupa el lugar exacto del pase.
2. **QR:** moverlo a x = 360 y la perforación a x = 312. Hoy tiene 20 px libres a los lados, menos de 2 módulos. El estándar pide 4, que son 48 px. En pantalla se lee bien, probado con un lector, pero sin margen de seguridad.
3. **Check:** sacarlo del arco de la barrera. Pasa a la columna 12, fila A, al final de la red.
4. **Línea de datos:** dibujarla antes que `#post`, para que pase por detrás de la cubierta.
5. **Lector:** el último módulo de la línea (L99) queda a 1 px del QR pequeño. Tiene que terminar en el borde del lector.
6. **Suelo y carril:** de x = 660 a x = 1920. El carril baja de 4 a 2 px.
7. **Observación:** el nodo de «Placa» queda abierto y de ahí sale el camino.
8. **Textos, líneas y nodos:** los valores de la sección 3.
