# Marcos de pantalla

El marco es parte de la explicación. Dice qué pantalla es, cuánto mide y dónde mirar. Si algo del marco no responde una de esas tres cosas, sobra.

Archivos: `frames.css` (los marcos) y `frames-demo.html` (un teléfono y un navegador).

## Medidas

| Pieza | Valor |
|---|---|
| Teléfono | 390 × 844. Nunca se muestra más grande que 1:1 |
| Navegador | 1280 × 800 |
| Contorno | 1 px, tinta |
| Radio | 12 px, igual en los dos |
| Barra | 36 px, igual en los dos |
| Leyenda | Inter 14 px, peso 500, a 12 px del marco |
| Punto | Cuadrado de 7 px, con una línea de 1 px |

La medida de la leyenda es la de la pantalla. No cuenta la barra ni el contorno.

La página que use los marcos tiene que cargar Inter, en pesos 400, 500 y 600.

## Reglas

1. **Un solo acento.** El color del caso va en la línea entre la barra y la pantalla. Lo de arriba es marco, lo de abajo es producto. No va en ningún otro lado.
2. **Sin sombras, degradados, brillos ni relieve.** Tampoco logos, muescas o botones de una marca.
3. **El verde `#257F6A` es solo para validación.** Va en la marca, y la palabra va en tinta.
4. **El gris `#A6A7A2` es solo para líneas.** Sobre el fondo claro no se lee como texto.
5. **Pocos puntos.** Hasta tres por marco. Si hacen falta más, conviene otro marco.

El acento sale de la variable `--accent` de la página. Un amarillo o naranja vivo casi no se ve sobre el fondo claro: usar ahí una variante oscura. Para EY ya existe `#a38b00`.

## Leyenda

Formato: `01 / Pantalla de acceso` a la izquierda y `390 × 844` a la derecha.

- Dos cifras. La numeración sigue el orden de lectura de la página y no se repite.
- El nombre dice qué pantalla es, no qué tan buena es.
- El signo es `×`, no la letra x.
- Si se ve solo una parte: `Detalle 480 × 656`.

## Poner una captura real

```html
<figure class="frame frame--phone">
  <figcaption class="frame__caption">
    <span>01 / Pantalla de acceso</span>
    <span class="frame__dim">390 × 844</span>
  </figcaption>
  <div class="frame__device">
    <div class="frame__bar"></div>
    <div class="frame__view">
      <div class="frame__clip">
        <div class="frame__screen">
          <img src="acceso.webp" width="780" height="1688" alt="Pantalla de acceso con el campo de correo completo">
        </div>
      </div>
    </div>
  </div>
</figure>
```

- La imagen ya queda con `object-fit: cover` y `max-width: 100%`. También sirve un `video`.
- Exportar al doble: 780 × 1688 para teléfono, 2560 × 1600 para navegador.
- La captura va limpia, sin marco ni barra del navegador.
- Con otra proporción, `cover` recorta abajo o a la derecha. Para no perder nada, cambiar la base: `style="--base-w:393;--base-h:852"`, y escribir esa medida en la leyenda.
- En el navegador, la barra lleva `<span class="frame__tab">` y `<span class="frame__address">`. No inventar una dirección: si no es pública, dejar solo la pestaña.

## Señalar algo

Dentro de `frame__view`, después de `frame__clip`:

```html
<span class="frame__point" style="--x:576;--y:432"><span>B</span></span>
```

- `--x` y `--y` son píxeles de la pantalla original. El punto queda en su lugar a cualquier tamaño.
- La línea sale por la derecha. Con `frame__point--left`, sale por la izquierda.
- Apoyar el punto en una línea que ya existe, como el borde de un campo o de una fila. Así la línea no tapa texto.
- La letra queda fuera del marco y necesita 24 px libres.
- La nota va debajo, en `<ol class="frame__notes">`, con la misma letra.

## Mostrar un detalle

Una pantalla de 1280 px no se lee en un teléfono. Con `frame--detail`, por debajo de 1100 px el marco muestra solo una región:

```html
<figure class="frame frame--browser frame--detail"
  style="--detail-x:248;--detail-y:16;--detail-w:480;--detail-h:656">
```

- La leyenda lleva las dos medidas: `frame__dim--full` y `frame__dim--detail`.
- Elegir una región que se entienda sola, con columnas enteras.
- Los puntos tienen que quedar dentro de esa región.
- Para un acercamiento fijo en cualquier ancho, usar `--view-x`, `--view-y`, `--view-w` y `--view-h`.

## Claro y oscuro

Los marcos siguen el modo del dispositivo. En oscuro se invierten el fondo y la tinta, y el punto pasa a tinta porque el azul petróleo no se ve. Una captura no cambia sola: queda como se tomó.
