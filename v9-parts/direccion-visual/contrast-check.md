# Contrast check

Medido en Chromium: se leyó el color de cada texto visible y el del fondo que tiene detrás, y se calculó la relación con la fórmula de WCAG 2.x. Los valores se redondean hacia abajo.

**Resultado: ningún par de texto falla. Todos llegan a AAA (7:1).**

## Text, color frame

| Text | Background | Ratio | AA | AAA | Dónde |
|---|---|---|---|---|---|
| ink `#171A1C` | paper `#F4F2ED` | 15.6 | Pass | Pass | Títulos, body, lista, valores de campos |
| quiet `#474C4F` | paper `#F4F2ED` | 7.7 | Pass | Pass | Captions, nombres de campos, menú, "Example" |
| ink `#171A1C` | shade `#DDD6C6` | 12.0 | Pass | Pass | Fila elegida, "Due today" |
| paper `#F4F2ED` | petrol `#17313F` | 12.1 | Pass | Pass | Panel de decisión, "Ask for changes" |
| ink `#171A1C` | mustard `#DDA23F` | 7.7 | Pass | Pass | "Approve request" |

## Text, mono frame

| Text | Background | Ratio | AA | AAA | Dónde |
|---|---|---|---|---|---|
| black `#000000` | white `#FFFFFF` | 21.0 | Pass | Pass | Títulos, body, lista, "Approve request" |
| gray 2 `#4A4A4A` | white `#FFFFFF` | 8.8 | Pass | Pass | Captions, nombres de campos, menú, "Example" |
| black `#000000` | gray 1 `#DADADA` | 15.0 | Pass | Pass | Fila elegida, "Due today" |
| white `#FFFFFF` | black `#000000` | 21.0 | Pass | Pass | Panel de decisión, "Ask for changes" |

## Shapes (3:1 minimum)

| Shape | Color | Mono | Nota |
|---|---|---|---|
| Borde de campo sobre el fondo | 7.7 | 8.8 | Pass |
| Botón principal sobre el panel | 6.0 | 21.0 | Pass |
| Cuadrado de estado sobre la fila elegida | 3.1 | 15.0 | Pass, muy justo en color. Siempre va con "Due today" |
| Fila elegida sobre el fondo | 1.2 | 1.3 | Bajo 3:1. No depende del tono: el título también pasa a 600 |
| Líneas divisorias | 2.1 | 1.3 | Bajo 3:1. Son decorativas: el espacio ya separa |

## Palette pairs that fail as text

No aparecen en los cuadros. Quedan prohibidos para texto normal (4.5:1).

| Pair | Ratio |
|---|---|
| Green `#257F6A` on paper | 4.3 |
| Red `#D93D2B` on paper, or paper on red | 4.0 |
| Ink on red | 3.8 |
| Mustard `#DDA23F` on paper | 2.0 |

Como texto sobre paper también fallan cinco de los seis acentos de caso: Customs 3.2, DollarCity 2.8, Blockchain 1.6, Second Brain 1.3 y EY 1.1. Chek llega a 5.3. Como fondo de botón, con el color de texto que ya definió `prueba-estilo/estilo.css`, los seis pasan AA: el más bajo es Customs, con 4.8.
