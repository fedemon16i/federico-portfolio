# Revisión de navegación y lectura

Fuente revisada: `v8/`, el 29 de diciembre de 2026. `v8/` todavía no tiene commit, así que las líneas pueden moverse. Por eso cada punto lleva también el selector o la función.
Prueba en Chromium a 390x844 y 1440x900, con los seis casos.

## Clics hasta la primera pantalla de un caso

| Desde la home | Antes | Después |
|---|---|---|
| Abrir la página del caso | 1 | 1 |
| Ver la primera pantalla real del producto | 2 | **1** |
| Usar esa pantalla (camino Try it) con el selector | 2 | 2 |
| Llegar a Try it solo con el botón Next | 5 | 5 |
| Recorrer el caso entero solo con el botón principal | 77 a 103 | **16 a 24** |

El resultado es igual a 390 y a 1440, y en los seis casos. La única diferencia es la última fila de antes: 81 a 103 a 390, y 77 a 99 a 1440.

- «Antes» se midió sobre `v8/` sin tocar.
- «Después» se midió sobre una copia de `v8/` con `prueba-navegacion.patch`. No está publicado.
- El primer clic abre el caso. Antes mostraba un dibujo. Ahora muestra una pantalla del prototipo.
- La última fila cuenta desde que el caso está abierto hasta que se abre el siguiente.

## Los 8 problemas

### 1. «Next» no termina nunca
- **Dónde:** `v8/js/site.js:111` y `:113` (`screens`), `:163` y `:164` (`system`), `:96` (`tryit`).
- **Qué pasa:** Next pasa por cada pantalla, cada pieza del sistema y cada flujo. EY pide 103 clics a 390: 4 de Story, 23 de Try it, 30 de pantallas, 31 de sistema, 5 de mapa y 10 de Detail.
- **Arreglo:** en UI hay un solo botón, «See the detail». Pantallas, System y Map se eligen de la lista. Try it termina después de un flujo, y los otros quedan en el menú. *Está en el parche.*

### 2. Un caso no abre con el producto
- **Dónde:** `v8/js/site.js:85` (`go(0, { cover })`) y `:67` (`stage.innerHTML`).
- **Qué pasa:** lo primero es un dibujo. La primera pantalla real está a 2 clics por el selector, o a 5 con Next.
- **Arreglo:** la portada usa `decisions[0].now`, que ya existe en `cases.js` para los seis casos. *Está en el parche.*

### 3. Las mismas cuatro palabras hacen dos cosas
- **Dónde:** `v8/js/site.js:178` (`.how`) y `:196` a `:198` (`shell`, `.tabbar`).
- **Qué pasa:** en la home, Story, Try it, UI y Detail solo cambian las miniaturas. Dentro de un caso cambian la página. En About, la misma barra te devuelve a la home.
- **Arreglo:** los cuatro caminos existen solo dentro de un caso. En la home primero se elige el caso. *Está en el parche.*

### 4. Hay seis niveles de navegación en una pantalla de celular
- **Dónde:** `v8/js/site.js:110`, con `SW` (`:105`), `INDEX` (`:28`) y `CTL` (`:26`).
- **Qué pasa:** en UI a 390 conviven volver, abrir el resumen, Screens/System/Map, el menú de pantallas, Back/Next y la barra de abajo. A 1440, UI de EY muestra 25 controles y Map muestra 41.
- **Arreglo:** quedan volver, Screens/System/Map, el menú, un botón y la barra. Se van la flecha del resumen y Back. Map pasa a ser un enlace al final de la lista. *El parche saca la flecha y Back. Lo de Map falta.*

### 5. Volver a los casos no se entiende
- **Dónde:** `v8/js/site.js:197` (`.top .me`).
- **Qué pasa:** la flecha dice «EY Fabric», el lugar donde ya estás. En realidad lleva a todos los casos. Solo lo explica el `aria-label`.
- **Arreglo:** la flecha dice «All cases». En el celular, «Cases» es siempre el primer lugar de la barra. *Está en el parche.*

### 6. En el celular se esconden el problema y el rol
- **Dónde:** `v8/css/site.css:126` (`.sum:not(.open)`) y `v8/js/site.js:23` y `:85`.
- **Qué pasa:** el resumen se cierra solo y deja una frase sin título. Para ver el resto hay que tocar una flecha sin texto. En pantallas de 740px de alto o menos, ya abre cerrado.
- **Arreglo:** la portada del caso muestra siempre problema, rol y resultado. Las demás pantallas muestran nombre y resultado, con su título. No hay nada para abrir. *Está en el parche, con `data-short`.*

### 7. Hay que adivinar íconos, y dos botones compiten
- **Dónde:** `v8/css/site.css:132` (`.dv span{display:none}`), `v8/js/site.js:91` (`data-snd`), `:198` (`.tabbar i`) y `:62` a `:63` (`buttons`).
- **Qué pasa:** Try it a 390 muestra 12 íconos. Phone, Web y el sonido no tienen texto. En la portada, «Play the story» es el botón fuerte y Next queda al lado.
- **Arreglo:** la barra usa palabras. Next es siempre el botón fuerte, y Play queda como opción. Phone, Web y el sonido llevan texto. *El parche baja de 12 a 6 íconos. El texto de Phone, Web y sonido falta.*

### 8. Los textos repiten lo que falta y cambian de nombre
- **Dónde:** `v8/js/site.js:68` (`.dec .tbc`) y `v8/js/cases.js:7` y `:8` (`STORY`, `DETAIL`).
- **Qué pasa:** cada decisión repite «What I discarded, and its cost: To be confirmed». Son 18 veces en seis casos. Además, «How it works» se llama «Flow» en el celular, y «What I did» se llama «My part».
- **Arreglo:** decirlo una sola vez, al final de Decisions: «What I discarded, and its cost, is to be confirmed for the three decisions». Usar un solo nombre en todos los tamaños: What, Problem, My part, Result; Research, Decisions, Flow, Measured. *Falta. No está en el parche.*

## Qué se probó

- La copia con el parche no tuvo errores de JavaScript ni scroll horizontal en 320, 375, 390, 768, 900, 1024, 1440 y 1920.
- `estructura.html` no tuvo texto cortado ni scroll horizontal en 9 anchos. Las zonas para tocar miden 48px o más.

## Lo que hay que saber antes de integrar

- En la portada, el texto y la pantalla no siempre dicen lo mismo. En EY, el texto dice «A marketplace inside EY» y la pantalla es «Have these three ready». Falta elegir la mejor pantalla de cada caso.
- Las tres piezas usan el fondo #F4F2ED. `v8` usa otro fondo en cada caso, así que hoy se ve una franja. Se arregla al pasar todo el sitio a la paleta.
- La paleta pedida es clara. Falta decidir si el modo oscuro sigue.
- El verde #257F6A tiene contraste 4,3 sobre el fondo. Sirve para marcas y texto grande, no para texto chico. El gris #A6A7A2 tiene 2,2: solo líneas.
- El título de la página todavía dice «portfolio v6» (`v8/index.html:5`).
