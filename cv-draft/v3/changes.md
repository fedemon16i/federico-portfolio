# CV v3: qué cambió

Comparado con `cv-draft/v2/`. Hay dos archivos y dicen lo mismo con distinto detalle:

- `cv-ats.pdf`, para formularios y filtros automáticos. Dos páginas.
- `cv-v3.pdf`, para mandar a una persona. Dos páginas.

## Versión ATS (nueva)

- Una columna, sin tablas, cajas, gráficos ni enlaces. Letra tipo Arial de 10,5 pt.
- Títulos estándar: Summary, Experience, Projects, Skills, Education, Tools. Fechas `Oct 2026`.
- Sumé «Projects» con tu espacio de trabajo con agentes, porque es tu mejor evidencia de IA.
- Las palabras clave están en la experiencia y en las listas de Skills y Tools. No hay texto oculto.

## Versión diseñada

- Los números gigantes salieron. Cada caso muestra un dibujo de la decisión, y el dato va chico, al pie.
- Quedan solo los cinco colores del sistema. El color de cada caso salió para que el verde signifique una sola cosa: confirmado.
- El perfil ahora nombra IA y agentes. Skills y Tools están separados.

## Textos que cambié

| Antes | Ahora | Por qué |
|---|---|---|
| «Drove the unification of the design systems» | «Proposed a step-by-step path» | No encontré registro de que se haya implementado |
| «Only Pendo practitioner on the XDA team» | «Instrumented the shared catalog in Pendo» | «Only» sigue sin confirmar |
| Sin mención | EY Fabric Next, con agentes, terminado antes de salir | Está en tu página publicada |
| Three.js junto a Spline y Unity | «Three.js, in my portfolio» | Tu página dice que se usó para recrear el mapa |
| Fechas con día | Mes y año | Formato estándar |

El orden sigue siendo el de v2: Darwoft, Globant (EY y Blockchains), Applaudo y Taxsynapse, del más reciente al más viejo.

## Cifras que están

| Caso | Cifra | Estado |
|---|---|---|
| EY | unos 45 puntos menos de salida en Configure | confirmada |
| Chek | once eventos antes del lanzamiento | confirmada |
| Chek | onboarding, alrededor de 20 % | aproximada, y el CV dice que es tuya |
| DollarCity | cuatro roles | confirmada |
| Customs | 5 procedimientos | confirmada |
| Perfil | seis años | la confirmaste el 24 de diciembre |

## Cifras que no están

Salió en esta versión:

- «more than 200» formularios de EY: es tu propia cuenta y no está en la lista de confirmadas.
- «Time saved: to be confirmed» en DollarCity y Customs: en un CV se lee como algo sin terminar.

Ya no estaban en v2 y siguen afuera, porque no están confirmadas:

- ~$500K (Customs). La diste por correcta el 24 de diciembre, pero la lista del 29 la marca sin confirmar.
- 50 % menos de tiempo (DollarCity).
- +15 % de onboarding (Chek). Contradice tu 20 %.
- 13 personas, 90+ assets, 300+ ítems, 3 MVPs.
- 50+ procesos (Customs). Contradice los 5.
- 48 puntos de calidad (EY), 20 % menos de iteración (Taxsynapse), 4 y 5 diseñadores a cargo, 10+ funciones (Chek).

## A confirmar por vos

1. **Codex, Cursor, v0, Bolt y Replit.** Están en el CV porque los declaraste vos, pero no encontré un trabajo hecho con ellos. ¿Podés mostrar un ejemplo de cada uno? Si no, los saco.
2. **«Prototyped in code with Claude Code, Cursor and Codex»** en Darwoft. Sale de tus notas de noviembre.
3. **Ant Design:** ¿en qué producto de Applaudo lo usaste? Customs usó PrimeNG.
4. **Pendo en EY:** ¿eras la única persona del equipo XDA?
5. **Liderazgo:** que lideraste el equipo de diseño en Chek y el diseño en Customs, y con cuántas personas.
6. **EY Fabric Next:** ¿podés nombrarlo en un CV? También tenés research sobre analítica de agentes con Pendo. Lo dejé afuera porque no salió y es interno de EY.
7. **Tiempo ahorrado** en DollarCity y Customs.
8. **Los ~$500K** de Customs.
9. Las ocho palabras clave de abajo.

## Palabras clave

**41 con evidencia, 8 a confirmar.** El detalle, con archivo y línea, está en `keywords.md`.

A confirmar, y fuera del CV: DOM analytics, Google Sheets, Playwright, GSAP, React, Mixpanel, Optimal Workshop y accesibilidad (WCAG).

## Dos estilos para elegir

Las dos imágenes tienen el mismo título y el mismo caso (Customs). El dibujo es el de `motion/customs-direccion-arte/`.

- `previews/estilo-a-reticula-suiza.png`: título grande, reglas petróleo, retícula visible y datos en cuatro columnas.
- `previews/estilo-b-silencioso.png`: título chico, más aire, leyendas monoespaciadas y una sola frase por caso.

## Qué no pude comprobar

- No pasé el CV por un ATS real. Comprobé que el texto se extrae completo y en orden, y que no hay imágenes ni tablas.
- Las imágenes de las páginas salen del PDF final con `pdftoppm`, a la misma escala que Playwright con factor 2. Las dos de estilo salen de Playwright.
