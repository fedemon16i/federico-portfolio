# Dirección v2: El código cruza primero

Una composición de 1920 × 1080, 30 segundos, en loop. No hay cámara ni cortes. Todavía no se anima nada: esto es para aprobar.

**La idea:** el código llega antes que el vehículo. El QR y las palabras «El código» no se mueven nunca. Todo lo demás se dibuja, cambia o se retira alrededor de ellos.

Los textos están en español para revisar. El idioma final es la decisión 2 de `decisions.md`.

## Qué cambia respecto de la primera versión

1. **El formulario es el pase.** Ocupa el mismo lugar desde el primer cuadro. Sus campos se llenan, pierden el borde y queda el pase.
2. **El código llega primero.** La línea sale antes que el vehículo. El primer dato llega al lector 1,9 s antes de que el vehículo frene.
3. **La validación y la observación salen de la misma lectura.** El check está al final de la red, fuera del arco de la barrera. Si un dato queda abierto, de ahí sale el camino de revisión.

---

## 1. Un solo estilo

Regla de Federico. Vale para esta pieza y para todo el sitio, al mismo tiempo: animaciones, textos y explicaciones.

**Cómo se logra: el lienzo es el sitio al doble.** Con la pieza a 960 px de ancho, cada valor coincide con el del sitio.

| Qué | En el lienzo (1920) | En el sitio (reales) |
|---|---|---|
| Familia | Inter 400, 500 y 600 | Inter 400, 500 y 600 |
| Texto pequeño | 28 px | 14 px |
| Titular | 144 px | 72 px |
| Línea fina | 1,5 px | 0,75 px |
| Línea | 2 px | 1 px |
| Énfasis | 4 px | 2 px |
| Nodo | 18 px | 9 px |
| Velocidad de `trazo` | 900 px/s | 450 px/s |
| Velocidad de `dato` | 640 px/s | 320 px/s |
| Curvas | Las cinco con nombre | Las mismas cinco |
| Colores | Los cinco del brief | Los mismos cinco |

**Una sola leyenda.** Va fuera del dibujo, en texto real de 14 px con interlínea de 20 px y peso 500:

`01 / El código se forma` a la izquierda, `1920 × 1080` a la derecha.

- Es el formato de `v9-parts/ui/frames.md`. No se inventa otro.
- Cambia con cada fotograma: 01, 02, 03 y 04. La medida queda fija.
- El número es de dos cifras. La frase describe, no vende.

**Una sola marca de validado.** Cuadrado verde lleno, marca en color fondo y palabra en tinta.

**Qué queda afuera.** Las pantallas reales de cada producto conservan sus colores y su letra. Son evidencia, no estilo del sitio.

---

## 2. Retícula

| Elemento | Valor |
|---|---|
| Módulo | 12 px, el cuadrado del QR. El lienzo mide 160 × 90 módulos |
| Columnas | 12, de 120 px (10 módulos) |
| Filas | 4, de 216 px (18 módulos): A, B, C y D |
| Medianil | 24 px (2 módulos) |
| Margen lateral | 108 px (9 módulos) |
| Margen superior e inferior | 72 px (6 módulos) |
| Inicio de columnas | 108, 252, 396, 540, 684, 828, 972, 1116, 1260, 1404, 1548, 1692 |
| Inicio de filas | 72, 312, 552, 792 |
| Suelo | y = 852. No cambia |
| Escala del dibujo | 100 px son 1 metro |

Ahora la columna, el margen y el módulo coinciden. Antes la columna medía 122 px y no.

- Las piezas caen en el módulo. El texto puede usar medio módulo (6 px).
- Solo el suelo y el carril llegan al borde derecho, x = 1920. Dicen que el camino sigue.
- **Espacio negativo:** en el fotograma 1, las columnas 6 a 12 quedan vacías. En todos, queda libre la zona entre el titular y el pase.

### Posiciones

| Pieza | Lugar |
|---|---|
| Titular | x = 100, líneas base 186 y 330. Los 8 px compensan el aire de la letra |
| Pase | 108, 660. Mide 552 × 348 |
| Perforación | x = 312 |
| QR | 360, 708. Mide 252 × 252, con 48 px libres por lado |
| Línea de transmisión | Sale de (480, 660), sube a y = 600 y baja a (1200, 660) |
| Vehículo | Se detiene con el paragolpes trasero en x = 687 y el delantero en 1136 |
| Lector | Centro en x = 1200 |
| Cubierta y caseta | x = 972 a 1386 |
| Barrera | Eje en (1428, 747), brazo de 372 px |
| Red | x = 1248 a 1692, líneas en y = 108, 168, 228 y 288 |
| Check | 1692, 156. Mide 84 × 84, siete módulos, como una esquina del QR |
| Línea a la barrera | De (1776, 198) a x = 1812 y baja a y = 735 |
| Revisión | (1200, 912), (1272, 984), (1632, 984), (1704, 912) |

Medido: el check, su palabra y la línea quedan fuera del recorrido del brazo. El punto más cercano está a 382 px del eje y el brazo mide 372.

---

## 3. Tipografía

Inter. En el lienzo se usan **dos tamaños**. La jerarquía sale del salto entre ellos y del peso.

| Paso | Tamaño | Interlínea | Peso | Tracking | Uso |
|---|---|---|---|---|---|
| 0 | 28 px | 32 px | 400 | -0,02 em | Etiquetas |
| 0 | 28 px | 32 px | 600 | -0,02 em | Valores y «Validado» |
| 1 | 48 px | 48 px | 600 | -0,03 em | Reserva, para una versión vertical |
| 2 | 84 px | 84 px | 600 | -0,04 em | Reserva, para una versión vertical |
| 3 | 144 px | 144 px | 600 | -0,05 em | Titular |

Razón: √3 (1,732), redondeada. Es la misma escala de antes sin el paso de 16 px.

- Todo va alineado a la izquierda, sin excepciones.
- Sin mayúsculas sostenidas. Sin peso 300.
- **Menos de 960 px de ancho:** las etiquetas bajan de 14 px reales. Entre 720 y 960 se acepta hasta 10,5 px, porque la leyenda dice lo mismo a 14 px.
- **Menos de 720 px:** las etiquetas se ocultan. Quedan el titular, el QR, el vehículo, el puesto y el check. Explica la leyenda.

---

## 4. Líneas

| Nombre | Lienzo | Uso |
|---|---|---|
| Fina | 1,5 px | Detalle interior, bordes de campo, arco, conexiones posibles |
| Línea | 2 px | Contornos, suelo, carril, red en uso, revisión |
| Énfasis | 4 px | Una sola por momento: la transmisión o la línea a la barrera |

- Terminaciones rectas. Los datos giran a 90°. La revisión gira a 45°, porque es un camino físico. La red usa diagonales solo entre nodos.
- Por debajo de 960 px, los grosores se fijan en 0,75, 1 y 2 px reales con `vector-effect: non-scaling-stroke`.
- Lo que pasa por detrás se tapa con relleno de color fondo. Ninguna línea cruza un objeto por delante.

---

## 5. Paleta

| Color | Uso | Contraste con el fondo |
|---|---|---|
| `#F4F2ED` | Fondo, relleno de objetos y marca del check | |
| `#171A1C` | Texto, QR, pase, vehículo, puesto, barrera | 15,6 a 1 |
| `#17313F` | Datos en movimiento: línea, red, nodos, revisión | 12,1 a 1 |
| `#A6A7A2` | Lo posible y lo que ya pasó. Nunca texto | 2,2 a 1 |
| `#257F6A` | Solo el cuadrado de validado | 4,3 a 1 |

- **El verde es una sola pieza.** No aparece antes del segundo 20,4 y se retira antes de la observación. Así nunca se ven juntos.
- La palabra «Validado» va en tinta. El resultado se entiende sin color.
- Sin opacidad, sombras ni degradados.

---

## 6. El QR es el hilo

1. **Un lugar.** 360, 708. No se mueve, no gira, no cambia de tamaño ni de color.
2. **Tiene lugar desde el primer cuadro.** Un marco gris fino indica dónde se va a formar.
3. **Se forma con los datos.** Tiene 228 módulos oscuros. Cada uno de los tres campos trae 76. Es una imagen de la idea, no la codificación real.
4. **Emite sin gastarse.** Los módulos que viajan son copias. El QR queda completo.
5. **Se repite una vez.** En el lector, a 2 px por módulo. Es el mismo código.
6. **Su módulo arma lo demás.** Viaja por la línea y recorre la revisión. El check mide lo mismo que una esquina del QR.
7. **Nada lo cruza.** Siempre tiene 4 módulos libres alrededor.
8. **Sigue válido en la observación.** Se revisa un dato, no el código.
9. **Se puede leer.** Dice `CUSTOMS-DEMO`, corrección Q.

---

## 7. Storyboard

| Fotograma | Momentos del brief | Tiempo | Titular |
|---|---|---|---|
| 1 | 1 | 0 a 8 s | El código / se forma. |
| 2 | 2 y 3 | 8 a 15 s | El código / viaja. |
| 3 | 4 | 15 a 20 s | El código / se lee. |
| 4 | 5 y 6 | 20 a 30 s | El código / cruza primero. |

**Nunca se mueven:** «El código», el lugar del QR, el contorno del pase y el suelo una vez dibujado.

### Fotograma 1. Se forma. (cuadro de muestra: 5,0 s)

**Se ve.** El titular y una tarjeta abajo a la izquierda. A la izquierda de la tarjeta, tres campos. A la derecha, el QR casi completo. El resto está vacío.

| Tiempo | Qué se mueve | Curva |
|---|---|---|
| 0 a 0,4 | Nada. Formulario vacío | |
| 0,4 a 1,2 | Entra «se forma.» desde abajo, detrás de una máscara | `llegada` |
| 1,0 a 5,2 | Se llenan los tres campos, uno cada 1,4 s. El valor se descubre de izquierda a derecha en 0,6 s | `trazo` |
| Con cada campo | 76 módulos salen del campo y se ubican en el QR, con 0,008 s entre uno y otro | `llegada` |
| 5,2 a 6,0 | Los campos pierden los lados y la base. El borde de arriba queda como divisor | `salida` |
| 5,6 a 6,6 | Se dibuja la perforación y se abren las dos muescas. «Formulario» pasa a «Pase» | `trazo` |
| 6,6 a 8,0 | Nada. Tiempo para leer | |

**Paso al fotograma 2.** El suelo nace en el borde derecho del pase, a la altura del divisor de abajo, y se estira hasta salir del lienzo.

### Fotograma 2. Viaja. (cuadro de muestra: 12,8 s)

**Se ve.** El pase no cambió. A la derecha, el puesto en líneas finas. El vehículo avanza. La línea ya llegó al lector.

| Tiempo | Qué se mueve | Curva |
|---|---|---|
| 8,0 a 8,8 | «se forma.» sale hacia arriba, entra «viaja.» | `salida`, `llegada` |
| 8,2 a 9,6 | Suelo y carril, de izquierda a derecha | `trazo` |
| 8,8 a 10,6 | El puesto, el lector y la barrera suben desde el suelo. Primero contornos, después detalle | `trazo` |
| 10,2 a 11,2 | La línea sale del pase y llega al lector, 840 px | `trazo` |
| 10,8 a 14,4 | El vehículo sale de atrás del pase y avanza 480 px (4,8 m). Las ruedas giran 786° | `recorrido` |
| 11,2 a 14,0 | Los módulos cruzan la línea. Cada uno tarda 1,3 s. El primero llega a los 12,5 s | `dato` |
| 10,8 a 14,4 | Escala del suelo: 0 m, 5 m, 10 m. Una marca sigue al paragolpes | `recorrido` |
| 14,4 a 15,0 | Nada | |

**Paso al fotograma 3.** El vehículo queda quieto. La línea se retira hacia el lector: el dato ya entró.

### Fotograma 3. Se lee. (cuadro de muestra: 18,9 s)

**Se ve.** El mismo QR, pequeño, en el lector. Una línea sube por detrás de la cubierta y se abre en Documento, Vehículo, Placa y Aduana.

| Tiempo | Qué se mueve | Curva |
|---|---|---|
| 15,0 a 15,8 | «viaja.» sale, entra «se lee.» | `salida`, `llegada` |
| 15,0 a 16,0 | El QR aparece en el lector, fila por fila | `dato` |
| 16,0 a 16,7 | La línea sube del lector | `trazo` |
| 16,6 a 17,6 | Se abren cuatro líneas, con 0,12 s entre una y otra. Después, su etiqueta | `trazo`, `llegada` |
| 17,6 a 18,2 | Todas las conexiones posibles, en gris fino | `trazo` |
| 18,2 a 19,2 | Las conexiones en uso, en petróleo. Los nodos se llenan | `trazo` |
| 19,2 a 20,0 | Todo llega a un punto y se detiene | |

**Paso al fotograma 4.** Donde terminan las líneas nace el cuadrado de validado.

### Fotograma 4. Cruza primero. (cuadros de muestra: 22,8 s y 27,2 s)

**Primera salida: todo está bien.**

| Tiempo | Qué se mueve | Curva |
|---|---|---|
| 20,0 a 20,8 | «se lee.» sale, entra «cruza primero.» | `salida`, `llegada` |
| 20,4 a 21,0 | Aparece el cuadrado verde y se dibuja la marca. Entra «Validado» | `llegada`, `trazo` |
| 21,0 a 21,7 | Una línea baja del check a la punta de la barrera, por fuera del arco | `trazo` |
| 21,6 a 22,8 | La línea llega, la punta se suelta y el brazo sube de 0° a 84° | `recorrido` |
| 22,4 a 25,0 | El vehículo sigue y sale por la derecha | `recorrido` |

**Segunda salida: hay una observación.**

| Tiempo | Qué se mueve | Curva |
|---|---|---|
| 25,0 a 25,8 | El check, su línea y la escala del suelo se retiran. La barrera baja | `salida`, `recorrido` |
| 25,4 a 25,8 | Se abre el nodo de «Placa»: queda solo su borde. Las otras tres líneas pasan a gris | `trazo` |
| 25,8 a 26,8 | Una línea baja del lector, sale del carril y vuelve a él más adelante. Entra «Revisión con un oficial» | `trazo`, `llegada` |
| 26,6 a 28,2 | Un módulo recorre la revisión. Se detiene 0,4 s en el nodo del oficial y vuelve al carril. El nodo de «Placa» se llena otra vez | `recorrido` |
| 28,2 a 28,6 | Nada | |

**Vuelta al inicio (28,6 a 30,0 s).** Las líneas se retiran en orden inverso. Los módulos vuelven a sus campos, los valores se borran y los campos recuperan el borde. Curva `salida`. El último cuadro es igual al primero.

- La observación es otra salida de la misma lectura. No es un segundo vehículo.
- Sin rojo, cruz, alarma ni la palabra «rechazado».
- El camino explica dos cosas: qué falta (Placa) y qué sigue (un oficial lo revisa).
- No termina en verde. No prometemos que toda revisión se aprueba.

---

## 8. Lenguaje de movimiento

| Curva | cubic-bezier | Uso |
|---|---|---|
| `llegada` | (0.16, 1, 0.3, 1) | Textos, nodos y módulos que entran |
| `trazo` | (0.65, 0, 0.35, 1) | Líneas y contornos que se dibujan |
| `recorrido` | (0.45, 0, 0.15, 1) | Vehículo, barrera y módulo en la revisión |
| `dato` | (0, 0, 1, 1) | Módulos por la línea y lectura. Velocidad constante |
| `salida` | (0.7, 0, 0.84, 0) | Lo que se retira |

| Movimiento | Duración | Espera antes |
|---|---|---|
| Módulo o nodo | 0,2 s | 0 |
| Texto | 0,8 s | Empieza 0,2 s antes de que termine su línea |
| Línea | Según el largo, a 900 px/s. Entre 0,5 y 1,8 s | 0,12 s entre piezas |
| Módulo por la línea | Según el largo, a 640 px/s | 0,2 s |
| Marca de validado | 0,4 s | 0,2 s |
| Barrera | 1,2 s | 0 |
| Vehículo | 3,6 s al entrar, 2,6 s al salir | 0 |
| Retirada | 0,4 s. La vuelta al inicio dura 1,4 s | 0 |

- **Escalonado:** 0,12 s entre piezas de un grupo. 0,03 s entre conexiones grises. 0,008 s entre módulos del QR. Siempre en orden de lectura.
- **Sin rebote.** Ninguna curva pasa de su destino. Es la excepción acordada al rebote de las tarjetas.
- **Máximo dos movimientos importantes a la vez.**
- **Primero la línea, después el texto.**
- **Se dibuja o se retira.** Nada se transparenta.
- **Lo que terminó se retira o pasa a gris.** Es lo que evita que el último cuadro se llene.
- **Movimiento reducido:** la pieza no arranca sola. Muestra el cuadro de 22,8 s con el vehículo detenido y la barrera abierta. Las cuatro leyendas aparecen como lista. Si alguien toca Reproducir, corre una vez.
- **Controles:** Reproducir, Pausar y Repetir, como texto de 14 px, en la línea de la leyenda. Zona para tocar de 44 px. Se pausa sola fuera de la vista.

---

## 9. Piezas modulares

Cada pieza sabe dibujarse y retirarse, y guarda un solo estado.

| Pieza | `id` | Qué se puede cambiar | Dónde más sirve |
|---|---|---|---|
| Titular | `headline` | Línea fija y línea que cambia | Apertura de cada caso |
| Formulario y pase | `pass` | Avance de 0 (formulario) a 1 (pase), textos | Cualquier trámite |
| QR | `qr` | Contenido, módulos visibles, escala | Lector, otros pases |
| Vehículo | `vehicle` | Posición. Las ruedas giran solas | Otro perfil, misma escala |
| Puesto | `post` | Avance del dibujo | Otros puntos de control |
| Lector | `scanner` | QR en pantalla | Acceso, entrega |
| Transmisión | `link` | Recorrido, módulos | Integraciones entre sistemas |
| Red de nodos | `network` | Etiquetas, estado de cada nodo: vacío, lleno, abierto | Reglas y validaciones |
| Check | `check` | Avance | Un resultado correcto |
| Barrera | `barrier` | Ángulo, de 0° a 84° | Permisos |
| Camino de revisión | `review` | Avance, etiqueta, nodo del que sale | Excepciones |
| Suelo y carril | `ground` | Largo, escala, marca | Base de la escena |
| Leyenda | `caption` | Número, frase, medida | Todo el sitio |

`pass` reemplaza a los grupos `form` y `pass`. Es la única pieza nueva de verdad. Las demás se reutilizan con los arreglos de `review.md`.

---

## 10. Qué sigue

1. Federico responde `decisions.md`.
2. Se rehace el style frame con estas medidas, más un cuadro fijo por cada fotograma.
3. Federico aprueba los cuadros.
4. Recién ahí se anima.

**Qué probé.** Armé los cuadros 1 y 4 en borrador, fuera del repo, con estas medidas. Los textos entran en su lugar y se leen a 960 px. El borrador mostró un choque entre «5 m» y la línea de revisión: por eso la escala del suelo se retira antes.

**Qué no probé.** Ningún tiempo se vio en movimiento. Son un punto de partida.
