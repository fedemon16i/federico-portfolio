# Benchmark: portfolios de diseño, diciembre 2026

Primera pasada, cuatro búsquedas web. Las fuentes son sobre todo blogs de proveedores y listas curadas, así que las cifras que citan no están verificadas. Donde lo digo, esa parte es señal débil.

## 1. Qué tienen en común los portfolios que se ven bien hoy

- **Pocos casos, muy bien elegidos.** ADPList recomienda entre 3 y 6 proyectos fuertes antes que 20 promedio. Muzli recomienda 3 a 5.
- **Estructura igual en todos los casos.** Drexel (UXID): cada caso con el mismo formato, para que quien lo lee encuentre lo mismo en cada uno.
- **Decisiones antes que narración de proceso.** Varias fuentes coinciden en que el revisor busca la calidad de la decisión. UXfolio propone rol, decisiones clave y resultado como estructura base.
- **Resumen arriba, detalle abajo.** Recomendación repetida: un resumen corto con puntos clave para quien pasa rápido, y el detalle debajo.
- **Impacto antes/después.** UX Planet marca la falta de un antes/después medible como un problema crítico, sobre todo para roles senior. (Nota: esto pide números reales; no inventamos ninguno.)

## 2. Interactividad y 3D

- Los portfolios 3D que aparecen en Codrops y en el foro de Three.js son en su mayoría showcases de desarrolladores, no de diseñadores de producto. Hay muy pocos ejemplos de diseño de producto con three.js.
- Ejemplo más cercano: un portfolio de producto con casos y escenas WebGL (SLIXEL, hecho en Framer, no en three.js directo). Otro ejemplo de Codrops usa three.js para una sola idea visual fuerte, no para toda la navegación.
- Lectura: la 3D funciona como **un momento** (una escena, un gesto) y no como estructura de todo el sitio. Si la navegación depende de la 3D, el recruiter que apura y la IA que lee la página no llegan al contenido.

## 3. Legibilidad para agentes (la IA como revisor)

- **llms.txt**: archivo de texto en la raíz con un índice curado. Evidencia mixta: Ahrefs (137K sitios) encontró que el 77% de los bots que lo leen no son de IA, y Google no lo usa como señal de ranking. Costo bajo, beneficio no demostrado.
- **Datos estructurados (JSON-LD de Person y CreativeWork)** y un currículum en JSON además del PDF: varios portfolios de 2026 lo hacen. Es lo que una IA puede leer sin adivinar.
- Lectura: vale la pena hacerlo porque es barato y no le quita nada a la experiencia humana. No es una promesa de tráfico.

## 4. Lo que implica para tu caso

1. **Estructura fija por caso:** problema → decisión → cambio → resultado (con antes/después solo si hay número medido). Mismo orden en los cinco.
2. **Tres lecturas, ya definidas:** resumen de 15 s (recruiter o IA), explorador (curioso) y caso completo (head of design o ingeniería). Es lo que ya armamos; el benchmark lo confirma.
3. **3D solo donde prueba algo.** Tus assets de three.js pueden servir para un momento (por ejemplo, el mapa de un flujo o el modelo de un producto), no para navegar. Lo que pidas, lo instalo después de definir dónde va.
4. **Capa para agentes:** `llms.txt`, un `resume.json` y JSON-LD, generados desde el mismo contenido que ya tenemos. Bajo costo.
5. **Cómo trabajás con IA como evidencia:** las fuentes no cubren este punto. Es tu diferencial, pero tiene que estar escrito con ejemplos concretos (repo de skills, carpetas, trabajo local para bajar tokens, decisiones en 3 días con usuarios internos). Sin ejemplos, es una afirmación más.

## 5. Límites de esta pasada

- Cuatro búsquedas, modo estándar. Faltan casos reales abiertos (navegarlos), no solo listas.
- Varias fuentes son vendedores de templates o plataformas de portfolio. Sus cifras (78% de recruiters con screening de IA, 5 segundos, etc.) no las usé.
- No revisé en navegador los sitios citados.

## Fuentes

- ADPList, top 11 design portfolio examples: https://adplist.org/blog/top-11-design-portfolio-examples-for-inspiration
- Muzli, 100 best designer portfolio websites 2026: https://muz.li/blog/top-100-most-creative-and-unique-portfolio-websites-of-2025/
- Colorlib, web designer portfolios: https://colorlib.com/wp/web-designer-portfolios/
- B12, portfolio examples 2026: https://www.b12.io/resource-center/website-design/12-of-the-best-portfolio-website-examples-to-inspire-you-in-2026.html
- Codrops, Houmahani Kane portfolio (nov 2026): https://tympanus.net/codrops/2026/11/26/houmahani-kane-portfolio/
- Codrops, Brice Deguigne portfolio 2026: https://tympanus.net/codrops/?p=126514
- Discourse Three.js, portfolio showcases: https://discourse.threejs.org/tag/portfolio-website/653
- SLIXEL, product design portfolio: https://contra.com/p/cBUXZBFM-slixel-interactive-product-design-portfolio
- Ahrefs, llms.txt study (137K sitios): https://www.ahrefs.com/blog/llmstxt-study/
- DEV, portfolio AI-agent-ready: https://dev.to/jonothora/i-made-my-portfolio-site-ai-agent-ready-heres-every-file-i-added-51ga
- UXfolio, what happens after you hit send: https://blog.uxfol.io/how-hiring-managers-review-ux-portfolios/
- UX Planet, UX portfolios that never get interviews (2026): https://uxplanet.org/why-good-ux-portfolios-never-get-interviews-in-2026-11-hiring-red-flags-6ea28fb2f9b3
- Drexel UXID, "Don't make me read": https://digm.drexel.edu/uxid/?p=6740
- UXMagic, UX portfolio 2026 (posición de un proveedor): https://uxmagic.ai/fr/blog/ux-portfolio-get-hired-2026
