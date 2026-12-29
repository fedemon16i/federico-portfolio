# EY Fabric: las etapas que cuenta el portfolio

29 de diciembre de 2026. Todo lo que no está en una fuente dice **a confirmar**.

**Fuentes**

- **REF**: `design-opus/site/cases/ey-fabric.html`, el sitio de referencia.
- **PUB**: `projects/ey-fabric.html`, la página pública más vieja. Las líneas son las de esta rama.
- **PLAYER**: `projects/ey-pi-player.html`, la animación que PUB muestra adentro.
- **V9**: `v9/js/cases.js`, caso `id: 'ey'`. `v9/index.html` no tiene texto del caso: solo lo nombra en la línea 6. Cito por clave y no por línea, porque el archivo se está editando.
- **CV**: `cv-draft/Federico_Monroy_Resume_DRAFT.txt`.
- **FM**: dato que confirmaste vos, sin archivo.

El portfolio nombra seis etapas (REF L49: "Six stages, from the first signal to the proposal"). Contando el problema, las tres decisiones, el resultado y lo que siguió, describe **13**.

| # | Etapa | Qué hizo Federico | Qué propuso | Output | Problema que resolvía | Fuente |
|---|---|---|---|---|---|---|
| 1 | Problema de partida | Encuadró el caso: catálogo, publishers, approvers y consumers | Nada todavía | A confirmar: no se nombra un artefacto | "After a migration, the product team could not see where people dropped." Además, el acceso pedía formularios manuales: más de 200, conteo de Federico | REF L46; PUB L3305 a L3330; V9 `story[1]`; FM |
| 2 | Mapa del catálogo ("Catalog") | "A map of how people enter and filter the items." | A confirmar | Mapa de entrada y filtrado | No había una vista del recorrido | REF L49; PUB L3991 |
| 3 | Tagging ("Measure") | Instrumentó en Pendo un catálogo compartido de más de 300 ítems, de punta a punta | Un nombre para cada elemento: "Every part got a name." | Mapa de páginas, features y eventos | Sin nombres, Pendo no puede decir qué hace la gente | CV L25; PLAYER L2345 a L2381; V9 `research[0]`. **REF no lo cuenta** |
| 4 | El funnel ("Analyze") | Leyó el funnel de Pendo | Mirar antes del checkout | Ubicación del paso: "The funnel placed it earlier, at Configure" | No se sabía en qué paso se iba la gente | REF L47 y L49; PUB L3704; V9 `research[1]`; FM |
| 5 | Los replays ("Analyze") | Miró los replays de ese paso | La hipótesis: falla el campo, no el formulario entero | El campo: "Contact person", con 8.2 segundos de demora promedio (muestra a confirmar) | El funnel muestra el paso, no la causa | REF L47; PUB L3814; V9 `research[2]`; FM |
| 6 | Hablar con la gente ("Research") | "Interviews, a survey, a tree test and recorded tasks, to learn why." Fue a grupos de usuarios con hipótesis. Con poco tiempo, arregló desde los replays | A confirmar: qué hipótesis llevó | A confirmar: ninguna fuente dice qué contestó la gente | Los datos dicen dónde, no por qué | REF L49; PUB L3993; V9 `research[3]`; FM |
| 7 | Priorizar ("Understand") | Ordenó la evidencia | "checklist and publisher help first, accessibility next" | Backlog con prioridades P0 y P1 | Convertir hallazgos en trabajo | REF L49; PUB L3994; PLAYER L2679 a L2703 |
| 8 | Diseño ("Design") | Hizo dos specs en paralelo, una con IA y otra a mano | Unirlas en una sola propuesta | Prototipo de Workbench v2 | A confirmar: por qué dos specs | REF L49; PUB L3995; PLAYER L2720 a L2766 |
| 9 | Decisión 1: antes del formulario | Movió los requisitos antes de abrir el formulario | "A checklist confirms the required items before the form opens." | Checklist previa | "people met those fields for the first time halfway through" | REF L50; PUB L3826; V9 `decisions[0]` |
| 10 | Decisión 2: el campo | Mantuvo el formulario y explicó el campo | Etiqueta con el rol esperado, ayuda en el lugar y progreso visible | Workbench v2, paso Configure | "That field opened a people picker with no guidance." | REF L47 y L51; PUB L3830 a L3838; V9 `decisions[1]` |
| 11 | Decisión 3: los publishers | Rediseñó la carga de ítems | Formato de título, borrador con IA, plantilla de guía y medidor de calidad | Publisher v2 | "73% of the items in the catalog had thin or missing descriptions." | REF L48 y L52; PUB L3938 a L3962; V9 `decisions[2]` |
| 12 | Medir de nuevo ("Govern") | Definió con el grupo de UX qué medir, por ejemplo un botón nuevo contra el anterior. Midió otra vez en Pendo | "An analytics hub and an adoption dashboard, to keep measuring after release." | Unos 45 puntos porcentuales menos de salida en Configure (confirmado). Calidad promedio de los ítems: más de 48 puntos de mejora (cómo se midió, a confirmar) | Saber si el cambio funcionó | REF L49 y L53; PUB L3842 y L3996; CV L26 y L27; V9 `research[4]` y `measured`; FM |
| 13 | EY Fabric Next | "I helped shape EY Fabric Next": su parte exacta, a confirmar | "So the interface showed each thing being built, live." | Sin terminar: "The build did not finish." | "people doubt what they cannot see happen" | REF L54; PUB L4005 a L4027 |

## Lo que las fuentes cuentan distinto

1. **El campo que falla.** REF, PUB y V9 dicen "Contact person". PLAYER, que está dentro de PUB, dice "Drop-off at Required service" (L2555), con una demora distinta (L2622). Son dos historias en la misma página.
2. **La encuesta.** Los valores de NPS y CES de PUB (L3993) no coinciden con los de PLAYER (L2608 a L2610).
3. **La calidad de los ítems.** PUB dice "~50%" (L3295) y también "+48pt" (L3966). El CV dice "more than 48 points" (L27).
4. **El tamaño del catálogo.** "300+ items" (PUB L3305), "317 items" (PUB L3991) y "90+ internal developer assets" (CV L24). Pueden ser cosas distintas, pero nadie lo explica.
5. **Las fechas.** REF L33 dice "October 2024 to October 2026" y V9 "2024 to 2026". El CV (L22) da septiembre de 2023 a octubre de 2026 para todo Globant, sin fechas propias para EY.
6. **Las citas de usuarios.** PLAYER muestra frases con usuario, como "publisher_204" (L2605). A confirmar si son reales o de ejemplo.

## Atención: la página pública

En `origin/main`, `projects/ey-fabric.html` **todavía muestra las tasas exactas de salida** de antes y después. En esta rama ya están reemplazadas por "≈45 pts". V9 dice "The exact figures belong to EY", así que hoy se contradicen. No toqué nada.
