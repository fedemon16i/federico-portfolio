# Storyboard: El código cruza primero

Pieza de 30 segundos, 16:9, en loop. Una sola composición de 1920 × 1080. La cámara no se mueve y no hay cortes.

**La idea:** el QR es el punto fijo. Aparece una vez, no cambia de lugar ni de tamaño, y todo lo demás se construye a su alrededor.

**El recurso gráfico:** el módulo del QR, un cuadrado de 12 px. Marca un campo completo, viaja por la línea y arma los nodos de la red.

## De 6 momentos a 4 fotogramas

| Fotograma | Momentos del brief | Tiempo | Por qué van juntos |
|---|---|---|---|
| 1. Un formulario. | 1 | 0 a 9 s | Es la transformación más importante. Necesita tiempo propio. |
| 2. Un código. | 2 y 3 | 9 a 17 s | El puesto, el vehículo y la línea son un solo gesto de izquierda a derecha. |
| 3. Una lectura. | 4 | 17 a 22 s | Es el único momento abstracto. Solo se mueven los datos. |
| 4. El código cruza primero. | 5 y 6 | 22 a 30 s | Son dos salidas de la misma lectura. Juntas, ninguna parece un error. |

Los nombres de las curvas están definidos en `system.md`. Las columnas van de 1 a 12 y las filas de A a D.

---

## Fotograma 1. Un formulario.

**Retícula.** Titular en columnas 1 a 7, filas A y B. Formulario en columnas 1 y 2, filas B y C. Pase en columnas 1 a 4, filas C y D. Las columnas 8 a 12 quedan vacías.

**Qué se ve.** Tres campos: Vehículo, Placa y Aduana. Debajo, el pase con el QR.

**Tipografía.** Titular a 144 px. Etiquetas a 16 px. Valores del pase a 28 px.

**Movimiento.**

| Qué | Dirección | Tiempo | Curva |
|---|---|---|---|
| Entra el titular | Sube 24 px detrás de una máscara | 0 a 0,8 s | `llegada` |
| Se completan los tres campos | De arriba abajo, uno cada 1,2 s | 0,8 a 4,4 s | `trazo` |
| Cada campo suma su módulo | Aparece al terminar el campo | 0,2 s por campo | `llegada` |
| Bajan tres líneas al pase | Hacia la derecha y hacia abajo | 4,4 a 6 s | `trazo` |
| Los valores pasan al pase | Hacia abajo, de 16 a 28 px | 5 a 6,8 s | `recorrido` |
| Se dibuja el contorno del pase | Desde el punto donde llegan las líneas | 5,2 a 7 s | `trazo` |
| Se arma el QR | Módulo por módulo, desde los puntos de llegada | 6,2 a 8,6 s | `llegada` |
| Pausa | Nada se mueve | 8,6 a 9 s | |

**Estado del QR.** Nace. A los 8,6 s está completo y se puede leer.

---

## Fotograma 2. Un código.

**Retícula.** El pase no se mueve. El suelo ocupa las columnas 5 a 12, fila D. La cubierta y la caseta van en las columnas 7 a 9. La barrera va en las columnas 10 a 12.

**Qué se ve.** El puesto en alzado, a escala: 100 px son 1 metro. El vehículo frena antes del lector. Una línea une el pase con el lector.

**Tipografía.** El titular cambia a «Un código.» en el mismo lugar. Entra la escala del suelo a 16 px: 0 m, 5 m, 10 m.

**Movimiento.**

| Qué | Dirección | Tiempo | Curva |
|---|---|---|---|
| Cambia el titular | Sale hacia arriba, entra desde abajo | 9 a 9,8 s | `salida` y `llegada` |
| Se dibuja el suelo | Izquierda a derecha | 9 a 10,6 s | `trazo` |
| Se dibuja el puesto | De abajo hacia arriba, primero contornos y después detalle | 9,6 a 12 s | `trazo` |
| Avanza el vehículo | Izquierda a derecha, 584 px. Sale de atrás del pase | 10,4 a 14,4 s | `recorrido` |
| Giran las ruedas | Según la distancia, sin patinar | Igual que el vehículo | `recorrido` |
| Se dibuja la línea | Sube del pase, cruza y baja al lector | 14 a 16 s | `trazo` |
| Viajan los módulos | Izquierda a derecha por la línea | 15,6 a 17 s | `dato` |

**Estado del QR.** Fijo y completo. Emite: la línea nace en el borde del pase, sobre el QR. Sus módulos no se borran.

---

## Fotograma 3. Una lectura.

**Retícula.** La red ocupa las columnas 9 a 12, filas A y B, sobre la cubierta. Los nodos caen en las columnas 11 y 12.

**Qué se ve.** El mismo QR, pequeño, en la pantalla del lector. Cuatro datos suben y se separan: Documento, Vehículo, Placa y Aduana. Cruzan una red y llegan a un solo nodo.

**Tipografía.** El titular cambia a «Una lectura.». Las cuatro etiquetas van a 16 px, sobre su línea.

**Movimiento.**

| Qué | Dirección | Tiempo | Curva |
|---|---|---|---|
| Cambia el titular | Igual que antes | 17 a 17,8 s | `salida` y `llegada` |
| El QR aparece en el lector | Fila por fila, de arriba abajo | 17 a 18 s | `dato` |
| Sube el dato | Del lector hacia arriba | 18 a 18,8 s | `trazo` |
| Se abren cuatro líneas | Izquierda a derecha, con 0,12 s entre una y otra | 18,6 a 20 s | `trazo` |
| Se cruza la red | Primero todas las conexiones en gris, después las usadas en azul | 19,8 a 21,2 s | `trazo` |
| Todo llega a un nodo | Hacia la derecha | 21 a 22 s | `trazo` |

El vehículo y la barrera están quietos. Eso da tensión sin dramatizar.

**Estado del QR.** Se ve dos veces: grande en el pase y pequeño en el lector. Es el mismo código.

---

## Fotograma 4. El código cruza primero.

Este es el fotograma de `style-frame.html`.

**Retícula.** El check va en la columna 12, fila C, dentro del arco de la barrera. El camino de revisión va en las columnas 8 a 12, fila D, bajo el carril.

**Qué se ve.** El nodo final se vuelve verde. Baja una línea hasta el check. La barrera se abre y el vehículo sigue. Después se dibuja el camino de revisión, que sale del carril y vuelve a él.

**Tipografía.** Titular completo en dos líneas, a 144 px. «Validado» a 28 px, en verde. «Revisión con un oficial» a 16 px, en azul petróleo.

**Movimiento.**

| Qué | Dirección | Tiempo | Curva |
|---|---|---|---|
| Cambia el titular | Igual que antes, línea por línea | 22 a 22,9 s | `salida` y `llegada` |
| Baja la línea verde | Del nodo al check | 22 a 22,6 s | `trazo` |
| Se dibuja el check | Primero el círculo, después la marca | 22,4 a 23 s | `trazo` |
| Se abre la barrera | De 0° a 84°, sin rebote | 23 a 24,2 s | `recorrido` |
| Sigue el vehículo | Izquierda a derecha, hasta salir | 24 a 26,4 s | `recorrido` |
| Se dibuja la revisión | Sale del carril, pasa por el oficial y vuelve | 26 a 28 s | `trazo` |
| Un módulo recorre la revisión | Se detiene 0,4 s en el nodo del oficial y sigue | 26,6 a 28,4 s | `recorrido` |
| Vuelve al inicio | Las líneas se retiran en orden inverso | 28,4 a 30 s | `salida` |

**Cómo se cuenta la observación.** No hay rojo, cruz ni alarma. Es otro carril, con el mismo grosor de los demás recorridos, y termina en el mismo lugar.

**Estado del QR.** Fijo hasta el segundo 28,4. Después sus módulos vuelven por las tres líneas y el formulario queda vacío. Ese es el primer cuadro: el loop no tiene corte.

---

## Qué adelanta el style frame

El fotograma corresponde al segundo 23,9: la barrera va por 72° de 84°. El camino de revisión en realidad se dibuja en el segundo 26. Lo mostramos antes para aprobar todo el sistema en una sola imagen.
