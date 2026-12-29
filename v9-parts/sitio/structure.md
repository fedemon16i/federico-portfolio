# Estructura propuesta

Una regla: **primero el caso, después cómo verlo.** En cada pantalla hay un solo botón fuerte.

## 1. Home

En este orden:

1. **Nombre** y, a la derecha, «About and contact».
2. **La frase:** «I find where people stop, fix it, and measure again.» Debajo: «Senior product designer, remote. In Spanish and in English.»
3. **Un botón fuerte:** «Start with EY Fabric». Es el caso con un antes y un después medidos en Pendo.
4. **Los seis casos.** Cada uno lleva imagen, nombre y tipo. Toda la tarjeta se toca.
5. **How I work**, como enlace de texto.

Lo que sale de la home: el selector Story / Try it / UI / Detail.

```
1440                                      390
+--------------------------------------+  +----------------+
| Federico Monroy    About and contact |  | Federico Monroy|
| I find where people stop, fix it...  |  | I find where...|
| [ Start with EY Fabric ]             |  | [Start with EY]|
+------------+------------+------------+  +-------+--------+
| EY Fabric  | Chek       | DollarCity |  | EY    | Chek   |
+------------+------------+------------+  | Dollar| Customs|
| Customs    | Blockchain | Second B.  |  | Block.| Second |
+------------+------------+------------+  +-------+--------+
| How I work                           |  |Cases|How I|About|
+--------------------------------------+  +----------------+
```

## 2. Página de un caso

En este orden:

1. **«All cases»**, con flecha. Siempre en el mismo lugar.
2. **Encabezado:** nombre, problema, rol y resultado. Menos de 40 palabras, con títulos incluidos.
3. **El selector:** Story, Try it, UI, Detail. Una sola fila, cuatro partes iguales.
4. **La pantalla del camino.** La portada muestra una pantalla real del producto.
5. **Un botón fuerte.**

```
1440                                      390
+--------------------------------------+  +----------------+
| <- All cases                         |  | <- All cases   |
+=========+=========+=========+========+  +================+
| EY      | Problem | Role    | Result |  | EY Fabric      |
| Fabric  | ...     | ...     | ...    |  | Problem  ...   |
+---------+---------+---------+--------+  | Role     ...   |
|*Story   | Try it  | UI      | Detail |  | Result   ...   |
+---------+---------+---------+--------+  +----------------+
| Text      | Product screen           |  | Product screen |
| [ Next ]  |                          |  | [ Next ]       |
+-----------+--------------------------+  |Cases|Story|Try..|
```

### El botón fuerte de cada camino

| Camino | Botón fuerte | Al terminar | Para quien quiere más |
|---|---|---|---|
| Story | Next, 4 imágenes | «Try it yourself» | «Play the story» |
| Try it | Next, dentro del marco | «See the UI», después de un flujo | Los otros flujos, en el menú |
| UI | «See the detail» | | Todas las pantallas, System y Map |
| Detail | Next, de 7 a 10 pasos | «Next: Chek» | Tocar un capítulo |

La profundidad no se pierde. Deja de ser obligatoria.

### Palabras del encabezado

Cuenta: nombre, los tres títulos y los textos de `cases.js`.

| Caso | Palabras | Resultado |
|---|---|---|
| EY Fabric | 39 | Confirmado en el sitio |
| Chek | 35 | Cuánto mejoró: to be confirmed |
| DollarCity | 32 | Tiempo ahorrado: to be confirmed |
| Customs El Salvador | 38 | Confirmado en el sitio |
| Blockchain 3D | 35 | Validado por el cliente. Nunca salió |
| Second Brain | 39 | Es una propuesta. No hay resultados |

Second Brain tenía 41. Cambia una frase: «The home, names and lists of an internal assistant made people guess.»

La línea sobre el resultado es verde y continua si está confirmado. Es punteada si está abierto. El texto lo dice siempre.

## 3. Barra del celular

Palabras, sin íconos. Aparece hasta 900px. Ahí reemplaza al selector, así no hay dos iguales.

| Lugar | Barra |
|---|---|
| Dentro de un caso | **Cases**, Story, Try it, UI, Detail (5) |
| Fuera de un caso | **Cases**, How I work, About (3) |

«Cases» es siempre la primera y siempre hace lo mismo.

## 4. Archivos

- `estructura.css`: las tres piezas. Cada caso pone su color con `--fm-accent`.
- `estructura.html`: el HTML para copiar.
- `prueba-navegacion.patch`: la prueba sobre `v8/`. Se aplica con `git apply` y pide copiar `estructura.css` en `v8/css/`.

## 5. Para decidir

1. ¿EY Fabric es el caso del botón de la home?
2. ¿Sigue el modo oscuro? La paleta nueva es clara.
3. ¿Qué pantalla abre cada caso? Hoy la prueba usa la primera decisión.
