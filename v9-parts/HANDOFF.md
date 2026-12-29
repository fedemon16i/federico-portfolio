# Traspaso: portfolio de Federico (v8 → v9)

Este archivo mantiene el contexto del estilo nuevo para cualquier sesión que trabaje en el portfolio. Leelo antes de tocar algo.

## Estilo (no negociable)

- Dirección: Swiss editorial + información cinematográfica. Industrial-elegante: moderno, sobrio, ni simple ni complejo.
- Paleta base: fondo `#F4F2ED`, texto `#171A1C`, petróleo `#17313F`, línea secundaria `#A6A7A2`, verde de validación `#257F6A` (solo para "validado").
- Cada caso conserva su acento y su tipografía (EY, Chek, DollarCity, Customs, Blockchain, Second Brain).
- Grilla visible en títulos, numeración de secciones, líneas finas (0,75 / 1 / 2 px), sin rebote, sin sombras, sin degradados.
- Solo Blockchain lleva 3D. El resto, nada de 3D.
- Movimiento: curvas con nombre (`llegada`, `trazo`, `recorrido`, `dato`, `salida`), respeta movimiento reducido.
- Las pantallas reales van dentro de marcos de teléfono o navegador con el mismo lenguaje (ver `v9-parts/ui/`).

## Qué hay en el repo

| Carpeta | Qué contiene | Estado |
|---|---|---|
| `v8/` | Artefacto en curso (mismo link: https://claude.ai/artifact/Apq7b6UrnTq2qmVsGo7qZ1) | En construcción |
| `v9-parts/storytelling/` | Historias de los 6 casos, con fuente de cada dato | Listo |
| `v9-parts/animaciones/` | Biblioteca de animaciones explicativas (6 módulos) | Listo |
| `v9-parts/ui/` | Marcos de teléfono y navegador | Listo |
| `v9-parts/sitio/` | Revisión de navegación y estructura nueva | Listo |
| `motion/customs-direccion-arte/` | Storyboard y style frame de Customs (aprobación pendiente) | Pendiente de visto bueno |

## Datos confirmados por Federico

- EY Fabric: ~45 puntos menos de salida en Configure. "Más de 200" formularios: dato suyo, marcado.
- Customs: 5 trámites. Pase de abordaje escaneado en la frontera.
- Chek: el alta mejoró alrededor de 20 % (cifra aproximada suya).
- Darwoft (Second Brain): nunca nombrar al cliente ni el producto de referencia. "Openclaw / Harness": mismos principios, no el producto del cliente.

Todo lo demás que no esté aquí queda "to be confirmed". Lista completa en `v9-parts/storytelling/story.md`.

## Reparto propuesto

- **Sesión de Claude Duet (canal portfolio):** Figma (archivo de componentes y pantallas), revisión de copy, accesibilidad y mobile en Figma. Si tiene acceso a Figma, arma los frames con los nombres de `v9-parts/ui/` y deja el enlace acá.
- **Sesión de código (esta):** artefacto, integración de `v9-parts/`, Blockchain 3D y videos, animaciones dentro del artefacto, pruebas en Chromium, commits en la rama.
- **Federico:** las 34 cifras y decisiones "to be confirmed", y la elección entre EY en la home, modo oscuro y pantalla de apertura por caso.

## Reparto de modelos (regla vigente)

- **Opus:** planea y decide. Dirección de arte, narrativa, criterio visual, revisión final de cada entrega. Siempre Opus para planear.
- **Sonnet:** implementa lo que Opus ya aprobó por escrito: HTML, CSS, JS, refactors de varios archivos, pruebas en Chromium.
- **Haiku:** tareas mecánicas: copiar archivos, listar, medir tamaños, revisar enlaces y créditos, commits.
- **Modo espectáculo:** si Federico pide un show magnífico, toda implementación va con Opus de esfuerzo alto.

Cada agente recibe el modelo explícito en la llamada. Nadie implementa sin un plan aprobado por Opus.

Reparto de trabajo: todo el trabajo de diseño y código lo hace la sesión de código. La sesión de Claude Duet solo toma lo que esta sesión no puede hacer y lo propone antes de empezar.

## Reglas

- Commits y push solo a `claude/fm-os-muse-gadgets-push-5ewruy`. Nada a `main`. Sin PR.
- Sin cifras ni citas inventadas. Si falta un dato, va "to be confirmed".
- Sin nombre del cliente ni del producto de referencia en ningún texto público.
- Agentes: Opus con esfuerzo alto para diseño.

## Límites de esta sesión

- No puedo escribir en Figma si la cuenta no tiene asiento (aquí sí tiene).
- Unsplash MCP no conecta (503). Los videos salen de Wikimedia, Pexels y Pixabay.
- GSAP no carga desde cdnjs en este entorno. Se probó con la misma versión de npm.
- No probé Safari, Firefox ni teléfonos físicos.
