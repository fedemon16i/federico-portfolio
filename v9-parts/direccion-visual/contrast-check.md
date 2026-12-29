# Contrast check

Medido en Chromium sobre los dos cuadros: color de cada texto visible contra su fondo, con la fórmula de WCAG 2.x. Valores redondeados hacia abajo. El texto sobre la diagonal de la animación se calculó aparte con su propio color.

**Resultado: ningún par de texto falla AA. El body llega a AAA.** Quedan en AA, sin llegar a AAA, los que dicen "AA".

## Text, color frame

| Text | Background | Ratio | Level | Dónde |
|---|---|---|---|---|
| `#171A1C` | paper `#F4F2ED` | 15.6 | AAA | Título, nombre del caso, rol, palabra clave en texto |
| `#474C4F` | paper `#F4F2ED` | 7.7 | AAA | Body, captions, columnas |
| `#F4F2ED` | ink `#171A1C` | 15.6 | AAA | Barra de la animación, pestaña activa, "Next" |
| `#171A1C` | green `#00A650` | 5.4 | AA | "One screen" en la fila y en el título |
| `#171A1C` | mustard `#DDA23F` | 7.7 | AAA | Rótulos del dibujo |
| `#171A1C` | diagonal `#CE9337` | 6.5 | AA | Rótulos del dibujo, lado derecho |
| `#FFFFFF` | product bar `#0B3D2A` | 12.2 | AAA | "Playing: Dollarama 1187", "Reviewer" |
| `#FFFFFF` | video `#23282B` | 14.8 | AAA | "0:52 / 2:35" |
| `#171A1C` | white `#FFFFFF` | 17.4 | AAA | Líneas del recibo |
| `#565B5E` | white `#FFFFFF` | 6.8 | AA | Detalle de cada línea |
| `#171A1C` | selected `#E7F2EC` | 15.2 | AAA | "Void transaction" |
| `#565B5E` | selected `#E7F2EC` | 5.9 | AA | "Register 11" |
| `#A92C1D` | selected `#E7F2EC` | 5.9 | AA | "0:52", el estado |

## Text, mono frame

| Text | Background | Ratio | Level | Dónde |
|---|---|---|---|---|
| `#000000` | `#FFFFFF` | 21.0 | AAA | Títulos, líneas del recibo, "0:52" |
| `#4A4A4A` | `#FFFFFF` | 8.8 | AAA | Body, captions, detalles |
| `#FFFFFF` | `#000000` | 21.0 | AAA | "One screen", barras, "Next" |
| `#000000` | `#DADADA` | 15.0 | AAA | Rótulos del dibujo |

## Shapes (3:1 minimum when they inform)

| Shape | Color | Nota |
|---|---|---|
| Líneas del dibujo sobre mustard / diagonal | 7.7 / 6.5 | Pass |
| Marco de la línea elegida, contra blanco / su fondo | 5.4 / 4.7 | Pass |
| Ícono de alerta | 5.9 | Pass |
| Avance del video, contra su riel | 6.8 | Pass |
| Bloque green sobre paper | 2.8 | Bajo 3:1. Es un fondo: informa el texto que lleva encima |
| Franja green sobre mustard | 1.4 | Bajo 3:1. La separa una línea de tinta de 7.7 |
| Pasos que faltan, sobre paper | 2.1 | Bajo 3:1. El paso también está escrito: "02 / Line by line" |

## Case accents

| Case | Acento como fondo, con su texto | Acento como texto sobre paper |
|---|---|---|
| EY Fabric `#FFE600` | 13.7 | **1.1, fails** |
| Chek `#7A3BE0` | 5.9 | 5.3 |
| DollarCity `#00A650` | 5.4 | **2.8, fails** |
| Customs `#E05C4A` | 4.8 | **3.2, fails** |
| Blockchain `#22D4C8` | 9.4 | **1.6, fails** |
| Second Brain `#FFC4D5` | 11.8 | **1.3, fails** |

Los seis pasan AA como bloque. Cinco fallan como texto, y por eso el acento va siempre de fondo. Ninguno de esos textos aparece en los cuadros.
