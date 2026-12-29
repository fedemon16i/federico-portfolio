# Movimiento

Seis movimientos para explicar una pantalla o un proceso. Están en `animaciones-lib.js` y se ven en `demo.html`.
Curvas, color y módulo son los de `motion/customs-direccion-arte/system.md`.

## 1. Tiempos

En segundos. La fuente es `Animaciones.TIEMPOS`. Si cambia un valor, se cambia en los dos lados.

| Movimiento | Clave | Duración | Curva | Espera antes |
|---|---|---|---|---|
| La cámara se acerca | `zoom` | 1,2 | `recorrido` | 0,4 |
| La cámara vuelve | `zoomVuelta` | 1,2 | `recorrido` | 1,8, para leer |
| Ancla de una nota | `ancla` | 0,2 | `llegada` | 0 |
| Línea de una nota | `guia` | 0,6 | `trazo` | 0,1 |
| Texto | `texto` | 0,8 | `llegada` | 0. Empieza 0,2 antes de que termine la línea |
| Dibujo de una línea | `trazo` | 0,5 a 1,8. Sale del largo, a 450 px por segundo | `trazo` | 0,12 entre piezas |
| Módulo que viaja | `dato` | 0,8 a 3,2. Sale del largo, a 320 px por segundo | `dato` | 0,2 |
| Conexión posible, gris | `posible` | 0,6 | `trazo` | 0,03 entre piezas |
| Conexión en uso, petróleo | `activa` | 0,5 | `trazo` | 0,2 después de su nodo. 0,12 entre nodos |
| Nodo | `nodo` | 0,2 | `llegada` | 0 |
| Marca de validado | `validado` | 0,4 | `trazo` | 0,2 |
| Cambio de paso | `paso` | 0,8 | `recorrido` | 0 |
| Lectura de un paso, en automático | `pasoLectura` | 3,2 | | |
| Estado final a la vista | `final` | 2,4 | | |
| Todo se retira | `salida` | 0,4 | `salida` | 0 |
| Pausa antes de repetir | `vuelta` | 0,4 | | |

## 2. Curvas

| Nombre | cubic-bezier | Para qué |
|---|---|---|
| `llegada` | (0.16, 1, 0.3, 1) | Textos y nodos que aparecen |
| `trazo` | (0.65, 0, 0.35, 1) | Líneas que se dibujan |
| `recorrido` | (0.45, 0, 0.15, 1) | Cámara y marco del paso |
| `dato` | (0, 0, 1, 1) | El módulo por la línea. Velocidad constante |
| `salida` | (0.7, 0, 0.84, 0) | Lo que se retira |

Ninguna pasa de su destino. El rebote de las tarjetas del portfolio (`--spring`) no se usa acá.

## 3. Reglas

1. **Una idea por vez.** Como máximo, dos movimientos importantes juntos.
2. **Orden de lectura.** Primero la línea, después el texto.
3. **Las cosas se dibujan o se retiran.** No se transparentan.
4. **Verde solo para lo validado.** Un nodo por escena, con marca y palabra. Si hay dos, la biblioteca da error.
5. **El gris es lo posible.** Nunca lleva texto.
6. **Tres grosores:** 0,75 para lo posible, 1 para detalle, 2 para énfasis.
7. **La línea manda sobre el movimiento.** Sin rebote, sombras, degradados ni 3D.
8. **El zoom vuelve siempre** al cuadro completo y nunca muestra lo que está fuera de él.
9. **Los pasos avanzan con un clic.** Nadie escribe. Un clic detiene la recorrida automática.
10. **El módulo que viaja mide lo mismo** que un módulo del código del que sale.

## 4. Repetición y movimiento reducido

- Cada vuelta termina con el cuadro vacío, igual que empieza. Por eso no hay salto. `stepSwitch` vuelve del último paso al primero.
- La animación se detiene cuando sale de la vista.
- Con `prefers-reduced-motion` no arranca sola: muestra el estado final. Si alguien toca Reproducir, corre una vez y sin zoom. Los pasos cambian al instante.
- Si GSAP no carga, todo queda dibujado en su estado final y los pasos siguen funcionando.

## 5. Uso

```html
<div class="an-escena" style="aspect-ratio:16/9">
  <div class="an-camara">… la pantalla …</div>
</div>
<div class="controles"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
<script src="animaciones-lib.js"></script>
```

```js
const { reproductor, zoomTo, callout } = Animaciones;

reproductor(document.querySelector('.an-escena'), escena => {
  const dato = escena.querySelector('.dato');
  return [
    zoomTo(dato, { durante: vista => callout(dato, 'Sale del registro', { vista, col: 9, y: .4 }) }),
    callout(escena.querySelector('.total'), 'Se calcula solo', { col: 1, y: .6 })
  ];
}, { controles: document.querySelector('.controles'), nombre: 'el resumen' });
```

| Módulo | Qué recibe | Opciones |
|---|---|---|
| `zoomTo(el)` | Un elemento de la pantalla | `max`, `durante` |
| `callout(el, texto)` | Un elemento y su explicación | `col`, `ancho`, `y`, `n`, `vista`, `aire`, `franja` |
| `lineDraw(path)` | Una línea, una lista o un grupo SVG | `dur`, `escalon` |
| `thread(qrEl, path)` | El código y una línea, o el elemento de destino | `modulos`, `dur` |
| `nodeNetwork(puntos, { escena })` | Puntos con `x` e `y` de 0 a 1 | `descripcion` |
| `stepSwitch(pasos, { lista })` | Pasos con `el`, `titulo`, `texto`, `zoom` y `foco`. La lista va fuera de la escena | |

`callout` se apoya en 12 columnas, o en 4 si el cuadro mide menos de 600 px.
`lineDraw` no sirve para líneas punteadas.
