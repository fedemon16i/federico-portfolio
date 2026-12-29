# Palabras clave del CV v3

Regla: entra al CV solo lo que tiene evidencia en los repos o en algo que escribiste. **41 con evidencia, 8 a confirmar.**

Este repo es público. Por eso las notas privadas se citan sin nombre de cliente.

Tipo de evidencia:

- **Trabajo:** hay un archivo, un commit o un caso que lo muestra.
- **Declarado:** lo escribiste en tu CV de julio de 2025 o en tu perfil, pero no encontré un archivo hecho con esa herramienta. En una entrevista te pueden pedir un ejemplo.

Abreviaturas: `PDF 2025` = `CV Federico Monroy 2025 UX.pdf`. `perfil` = `fm-os/identity/Federico.md` (repo privado). `opus/` = `design-opus/content/`.

## IA y código

| Palabra clave | Evidencia | Tipo |
|---|---|---|
| Claude | `perfil:225`, entorno principal | Trabajo |
| Claude Code | `cv-draft/NOTAS-PENDIENTES.md:13`, uso diario | Trabajo |
| Agentes y orquestación | `cv-draft/NOTAS-PENDIENTES.md:13`; `fm-os/agents/` con roles de QA, research y review | Trabajo. En `perfil:97` figura como algo que estás aprendiendo |
| Skills de agentes | `fm-os/skills/_index.md`, tabla de skills propias | Trabajo |
| MCP | `fm-os/NEXT-STEPS.md:118` (Figma y otros conectados); `perfil:98` | Trabajo, aprendiendo |
| Diseño de prompts | `perfil:59`, research de prompts en EY Fabric Next | Trabajo |
| Diseño de producto con IA | `opus/ey-fabric.md:64` y `:77`; auditoría de Second Brain en `cv-draft/v2/cv.html` | Trabajo |
| Codex | Nota privada de contexto, línea 62: pasaste a Cursor y Codex en noviembre de 2026 | Declarado |
| Cursor | La misma nota; `perfil:229`, «Exploring» | Declarado |
| ChatGPT | `perfil:230`; `PDF 2025`, pág. 1 | Declarado |
| Microsoft Copilot | `PDF 2025`, pág. 1, research en EY | Declarado |
| Figma Make | `opus/dollarcity.md:73` | Trabajo |
| v0 | `PDF 2025`, pág. 1; `PORTFOLIO-CONTEXT.md:22` | Declarado |
| Bolt | `PDF 2025`, pág. 1; `PORTFOLIO-CONTEXT.md:22` | Declarado |
| Replit | `Federico_Monroy_Resume.txt:25` | Declarado |
| Factory.ai | `opus/ey-fabric.md:57` | Trabajo |
| Git y GitHub | commits de `fedemon16i` en este repo; `cv-draft/NOTAS-PENDIENTES.md:13` | Trabajo |
| HTML, CSS, JavaScript | este portfolio, hecho con agentes; `perfil:101`, «enough to direct agents» | Trabajo |

## Diseño

| Palabra clave | Evidencia | Tipo |
|---|---|---|
| Figma | `perfil:226`, uso diario; `opus/customs.md:54` | Trabajo |
| Prototipado | `opus/blockchain.md:10`; `v5/` a `v8/` | Trabajo |
| Design systems y tokens | `ds/tokens.css`; `opus/customs.md:59` | Trabajo |
| Ant Design | Tu mensaje de esta sesión («Lead Product Designer con Ant») | Declarado |
| PrimeNG | `opus/customs.md:59` | Trabajo |
| Spline | `opus/blockchain.md:54` | Trabajo |
| Unity | `opus/blockchain.md:55` | Trabajo |
| Three.js | `v5/js/world.js:1`; `opus/blockchain.md:56`: solo la recreación del mapa en el portfolio | Trabajo |
| Miro | `PDF 2025`, pág. 1; `opus/customs.md:23` | Trabajo |
| Estrategia UX y journeys | `PDF 2025`, pág. 1 y 2 | Declarado |

**Figma por MCP:** está conectado en este entorno y `fm-os/NEXT-STEPS.md:118` dice que está en uso. No encontré ningún archivo de un cliente hecho por esa vía. El CV dice «Figma» y «MCP» por separado, sin unirlos.

## Datos y research

| Palabra clave | Evidencia | Tipo |
|---|---|---|
| Analítica de comportamiento | `perfil:85` | Trabajo |
| Pendo | `perfil:86`; `opus/ey-fabric.md:30`; `opus/chek.md:26` | Trabajo |
| Session replay | `opus/ey-fabric.md:39` | Trabajo |
| Eventos y funnels | `opus/chek.md:26`, once eventos | Trabajo |
| Google Analytics | `PDF 2025`, pág. 1 | Declarado |
| Qualtrics | `PDF 2025`, pág. 1, EY | Trabajo |
| Maze | `opus/chek.md:54` | Trabajo |
| Useberry | `opus/dollarcity.md:29` | Trabajo |
| Microsoft Dynamics | `PDF 2025`, pág. 1, EY | Trabajo |
| Pruebas de usabilidad | `opus/dollarcity.md:29`; `opus/resume.md:29` | Trabajo |
| Entrevistas e indagación contextual | `opus/dollarcity.md:27`; `opus/resume.md:29` | Trabajo |
| Jira y Confluence | `opus/customs.md:23` y `:57` | Trabajo |
| Notion | `fm-os/agents/_log/2026-09-04.md:7` y `:8`, tu espacio personal | Trabajo |

## A confirmar: no están en el CV

| Palabra clave | Qué encontré |
|---|---|
| DOM analytics | `perfil:112` dice que eso lo implementa el agente, no vos. El CV usa «event tracking» |
| Google Sheets | Nada tuyo. Tu CV de 2025 menciona Excel y Airtable |
| Playwright | `tests/visual.spec.ts` existe, pero sigue sin confirmar si es parte de tu trabajo (`cv-draft/NOTAS-PENDIENTES.md:17`) |
| GSAP | Lo pediste para la animación. El código es de los agentes (`v9-parts/animaciones/`) |
| React | Igual que GSAP, y no hay código React en el repo |
| Mixpanel | Solo aparece en la página publicada. Tu CV de 2025 no lo menciona |
| Optimal Workshop | Solo aparece en la página publicada |
| Accesibilidad (WCAG) | Hay pruebas con axe hechas por agentes. No encontré una auditoría tuya |

Con evidencia y afuera por espacio: Lovable, Gemini, Grok, Airtable, Excel, FigJam, Vercel, Supabase y n8n. Las tres últimas figuran como «Exploring» o «Basic».
