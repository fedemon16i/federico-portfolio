# Sistema visual: Customs ES

Todas las medidas son para un lienzo de 1920 × 1080. La pieza escala completa, no se reorganiza.

## 1. Retícula

| Elemento | Valor |
|---|---|
| Módulo | 12 px. Es el mismo cuadrado del QR |
| Columnas | 12, de 122 px |
| Filas | 4, de 216 px (A, B, C, D) |
| Medianil | 24 px, en columnas y filas |
| Margen lateral | 96 px |
| Margen superior e inferior | 72 px |
| Línea base | Cada 12 px |
| Escala del dibujo | 100 px son 1 metro |

- Inicio de columnas: 96, 242, 388, 534, 680, 826, 972, 1118, 1264, 1410, 1556, 1702.
- Inicio de filas: 72, 312, 552, 792.
- Las piezas principales se apoyan en el módulo. El texto se ajusta a ojo dentro de él.
- El suelo está en y = 852. No cambia nunca.
- Para ver la retícula: abrir `style-frame-grid.html` o apretar G en `style-frame.html`.

## 2. Tipografía

Inter. La razón es √3 (1,732): cada dos pasos, el tamaño se triplica.

| Paso | Tamaño | Peso | Tracking | Uso |
|---|---|---|---|---|
| 0 | 16 px | 500 | 0 | Etiquetas y escala |
| 1 | 28 px | 500 | -0,02 em | Valores y «Validado» |
| 2 | 48 px | 500 | -0,03 em | Reserva. No se usa en este fotograma |
| 3 | 84 px | 600 | -0,04 em | Reserva. Para una versión de menor tamaño |
| 4 | 144 px | 600 | -0,05 em | Titular. Interlínea de 144 px |

- Siempre alineada a la izquierda. La única excepción es la escala del suelo, centrada en su marca.
- Un solo titular en pantalla.
- Sin mayúsculas sostenidas y sin peso 300.
- Si la pieza se muestra a menos de 1200 px de ancho, las etiquetas de 16 px bajan de 10 px reales. Ahí hay que subirlas a 28 px u ocultarlas.

## 3. Líneas

| Nombre | Grosor | Uso |
|---|---|---|
| Fina | 1 px | Detalle interior, arcos, campos, conexiones |
| Línea | 2 px | Contornos y recorridos |
| Énfasis | 4 px | Una sola idea por momento: la transmisión, la validación y el carril |

La retícula de revisión usa 0,5 px. No aparece en la pieza. Todas las terminaciones son rectas. Las líneas de datos giran a 90°. El camino de revisión gira a 45°, porque es un recorrido físico.

## 4. Paleta

| Color | Uso | Contraste sobre el fondo |
|---|---|---|
| `#F4F2ED` fondo | Fondo y relleno de los objetos, para tapar lo que está detrás | |
| `#171A1C` tinta | Texto, vehículo, puesto, barrera, QR | 15,6 a 1 |
| `#17313F` azul petróleo | Datos en movimiento: módulos, línea, red, revisión | 12,1 a 1 |
| `#A6A7A2` gris | Lo posible o lo anterior: campos, arco, barrera cerrada, conexiones sin usar | 2,2 a 1 |
| `#257F6A` verde | Solo la validación | 4,3 a 1 |

- **Verde, y solo verde:** el nodo final, la línea que baja, el check y la palabra «Validado». Nada más. No aparece antes del segundo 22.
- El gris nunca lleva texto ni información necesaria.
- El verde lleva texto solo desde 28 px. A 16 px no alcanza el contraste mínimo de 4,5 a 1.
- Sin opacidades, sombras ni degradados. Las cosas se dibujan o se retiran, no se transparentan.
- La validación nunca depende solo del color: también tiene marca y palabra.

## 5. Movimiento

| Curva | cubic-bezier | Uso |
|---|---|---|
| `trazo` | (0.65, 0, 0.35, 1) | Dibujar líneas y contornos |
| `llegada` | (0.16, 1, 0.3, 1) | Texto y módulos que entran |
| `salida` | (0.7, 0, 0.84, 0) | Lo que se retira |
| `recorrido` | (0.45, 0, 0.15, 1) | Vehículo, barrera y objetos con peso |
| `dato` | (0, 0, 1, 1) | Módulos por la línea y lectura. Velocidad constante |

| Tipo | Duración |
|---|---|
| Módulo | 0,2 s |
| Texto | 0,8 s |
| Línea corta | 0,6 a 0,8 s |
| Línea larga o contorno | 1,6 a 2,4 s |
| Barrera | 1,2 s |
| Vehículo | 2,4 a 4 s |

- **Escalonado:** 0,12 s entre piezas del mismo grupo y 0,004 s entre módulos del QR. Siempre en orden de lectura.
- **Sin rebote:** ninguna curva pasa de su destino. El portfolio usa un rebote suave en sus tarjetas. Esta pieza no lo usa, por pedido del brief.
- **Máximo dos movimientos importantes a la vez.**
- **Ruedas:** el giro sale de la distancia. Con radio de 35 px, cada píxel son 1,64°.
- **Movimiento reducido:** con `prefers-reduced-motion`, la pieza no arranca sola. Muestra el fotograma 4 fijo y deja el botón de reproducir.
- **Controles:** reproducir, pausar y repetir. Van fuera del dibujo, abajo a la derecha, en tinta.

## 6. Regla del QR

El QR mide 252 px: 21 × 21 módulos de 12 px. Está en x = 384, y = 708. Dice `CUSTOMS-DEMO`, con corrección de errores Q. No se mueve, no se deforma, no cambia de color y ninguna línea lo cruza.

| Momento del brief | Dónde está | Qué hace |
|---|---|---|
| 1. El formulario se vuelve pase | Pase, columnas 3 y 4 | Se arma con los datos de los campos |
| 2. Aparece el puesto | Igual | Queda quieto y ancla la escena |
| 3. El vehículo avanza | Igual | Emite módulos por la línea |
| 4. Se escanea | Pase y pantalla del lector | Aparece en el lector, a escala de 2 px por módulo |
| 5. Documentación correcta | Pase y lector | Queda quieto. El resultado se ve en el check |
| 6. Observación | Pase y lector | Sigue siendo válido. Al final vuelve al formulario |

## 7. Piezas modulares

Cada pieza ya es un grupo con `id` en el SVG. En la animación, cada una será un componente de React.

| Pieza | `id` | Qué se puede cambiar |
|---|---|---|
| Formulario | `form` | Campos, avance |
| Pase | `pass` | Documento, valores |
| QR | `qr` | Texto, módulos visibles, escala |
| Vehículo | `vehicle` | Posición. Las ruedas giran solas |
| Puesto | `post` | Avance del dibujo |
| Lector | `scanner` | QR en pantalla |
| Línea de transmisión | `link` | Recorrido, módulos |
| Red de nodos | `network` | Etiquetas, conexiones activas |
| Check | `check` | Avance del dibujo |
| Barrera | `barrier`, `barrier-arm` | Ángulo, de 0° a 84° |
| Suelo y carril | `ground` | Largo, escala |
| Camino de revisión | `review` | Avance, etiqueta |

## 8. Licencias del dibujo

- La barrera se abre en el plano de la imagen. En un alzado real se vería de canto y no se entendería.
- El suelo se ve de perfil. El carril y la revisión, debajo, son un esquema visto desde arriba.
- El vehículo sigue las medidas generales de un Mazda CX-5: 4,55 m de largo y 2,70 m entre ejes. No lleva logo ni copia sus detalles.
- El puesto es genérico. No reproduce la aduana de San Bartolo.
