# Plan para v6: cinco cambios, en orden de impacto

Para Federico. 29 de diciembre de 2026. Sale de [PORTFOLIO-MARKET-2026-12.md](PORTFOLIO-MARKET-2026-12.md). Todas las fuentes de acá las abrí y las leí.

**Meta de v6:** que una persona que contrata entienda en 30 segundos el problema, tu parte y el resultado. Y que en cinco minutos vea cómo decidís.

**Antes de empezar:** v5 ya está guardada (commit `8c31ee7`). Se copia a `v6/` y se trabaja ahí. Así v5 queda intacta para comparar.

## 1. Un resumen fijo arriba de cada caso

- **Qué hacer:** cuatro líneas de texto, visibles sin tocar nada: problema, mi parte, decisión, resultado. Si no hay resultado, se dice ahí mismo. La historia va debajo.
- **Fuente:** [Krause, NN/g 2019](https://www.nngroup.com/articles/ux-design-portfolios/), 204 personas que contratan: casi nadie lee el portfolio entero. Piden problema, rol, límites y resultado. [Sunwall, NN/g 2023](https://www.nngroup.com/articles/maintain-ux-portfolio/): decir el resultado "by how much". [Baileigh, 2021](https://www.nngroup.com/articles/quantifying-case-study/): dar el número y aclarar qué no prueba.
- **Falta de Federico:** tu parte y la del equipo en cada caso. En EY, el período y cuántas sesiones. Confirmar "más de 200 formularios".
- **Cómo verificar:** cinco personas miran un caso durante 30 segundos. Al menos cuatro dicen el problema, tu parte y el resultado sin ayuda. En un teléfono de 375 px, el resultado se ve sin desplazarse.

## 2. Dos o tres decisiones por caso

- **Qué hacer:** cada decisión con el mismo formato: lo que vi, las opciones, lo que elegí, lo que descarté y lo que costó. En al menos una, contá un desacuerdo. La investigación va pegada a la decisión que cambió.
- **Fuente:** [Krause 2019](https://www.nngroup.com/articles/ux-design-portfolios/): quieren saber qué no está en el diseño y por qué. [Jen Dunnam, 2026](https://www.figma.com/blog/jen-dunnam-lead-design-teams/): "Where did they dissent?" [Aviso senior de NN/g](https://www.nngroup.com/news/item/job-opening-senior-experience-designer-remote-full/): un portfolio que muestre "decision-making". [Dribbble 2026](https://dribbble.com/resources/tips/what-to-look-for-in-a-product-design-portfolio), vendedor. Modelo para copiar la forma: [buscar y reemplazar, Figma 2022](https://www.figma.com/blog/behind-the-feature-find-and-replace/).
- **Falta de Federico:** las opciones reales que se descartaron. No se inventan. Si no te acordás, esa decisión no va.
- **Cómo verificar:** cada decisión nombra una opción descartada de verdad, y vos la confirmás. Después, alguien de producto lee el caso y dice por qué elegiste cada una.

## 3. La historia no arranca sola, y dura menos

- **Qué hacer:** un teaser de 15 a 20 segundos que empieza con un botón. Las escenas pasan cuando la persona toca. En la portada, un clip se mueve solo cuando el mouse está encima o el foco está en la tarjeta. El movimiento se queda, pero lo maneja la persona.
- **Fuente:** [Nielsen, NN/g 2013](https://www.nngroup.com/articles/auto-forwarding/): cambiar de panel solo cuando la persona lo pide. [Harris, 2019](https://www.figma.com/blog/product-design-portfolio-tips-from-a-figma-recruiter/): la animación complicada es un error repetido. En contra: [Jessica Ko](https://dribbble.com/resources/career/jessica-ko-portfolio-webinar) dice que lo que se mueve atrae la mirada. Por eso queda el teaser. Los 15 a 20 segundos son criterio mío.
- **Cómo verificar:** abrís cada caso, esperás 30 segundos sin tocar nada, y la escena no cambió. Con "reducir movimiento" activado, todo se entiende igual. Se maneja entero con teclado.

## 4. La portada dice quién sos, y muestra cuatro casos

- **Qué hacer:** arriba, "Senior Product Designer, remoto, español e inglés", con CV y contacto a la vista. Cuatro casos: EY, Darwoft, Customs y DollarCity. Chek y Blockchain van a "más trabajo". Si el puesto es fintech, Chek sube. Cada tarjeta dice empresa, rol y resultado.
- **Fuente:** [Krause](https://www.nngroup.com/articles/ux-design-portfolios/) y [Kane](https://www.nngroup.com/articles/ux-researcher-portfolio/), NN/g 2019: de tres a cinco proyectos. [Harris, 2019](https://www.figma.com/blog/product-design-portfolio-tips-from-a-figma-recruiter/): el trabajo a un clic, con empresa y rol. [Lenny's Newsletter, 2026](https://www.lennysnewsletter.com/p/state-of-the-tech-job-market-late): el 19% de los puestos de diseño es remoto. Cuáles cuatro es criterio mío.
- **Falta de Federico:** aprobar los cuatro casos y pasar el CV actual.
- **Cómo verificar:** cinco personas miran la portada 10 segundos. Al menos cuatro dicen qué hacés, qué nivel tenés y dónde está el CV. Todos los links abren en una ventana privada.

## 5. Un ejemplo real de trabajo con IA

- **Qué hacer:** uno solo, corto: qué le pediste, qué devolvió, qué estaba mal, cómo lo revisaste y quién lo aprobó. Puede ser cómo nombraste los elementos en EY, si se puede contar sin revelar nada interno.
- **Fuente:** [Aviso senior de NN/g](https://www.nngroup.com/news/item/job-opening-senior-experience-designer-remote-full/): criterio para evaluar lo que devuelve la IA. [Kaley, NN/g 2026](https://www.nngroup.com/articles/ux-consulting-ai/): que una persona valide y que se explique cómo se llegó. [Husain y Shankar, 2025](https://www.lennysnewsletter.com/p/building-eval-systems-that-improve): entender cómo falla antes de mejorar. Ninguna habla de portfolios. Llevarlo a un caso es inferencia mía.
- **Falta de Federico:** un ejemplo que se pueda publicar, con el error real.
- **Cómo verificar:** alguien de ingeniería lo lee y puede decir qué hizo la IA, qué falló y qué revisaste vos.

## Orden de trabajo

1. Federico completa lo que falta: rol, decisiones descartadas, números y casos elegidos.
2. EY entero con los cambios 1, 2 y 3. Se prueba con cinco personas.
3. Si funciona, se pasa a los otros tres casos.
4. Portada (cambio 4) y ejemplo de IA (cambio 5).
5. Prueba final en 320, 375, 768, 1024, 1440 y 1920 px, con teclado y con "reducir movimiento".

**Señal de que hay que parar:** si en EY menos de cuatro de cinco personas dicen el resultado en 30 segundos, se corrige el resumen antes de tocar los otros casos.

**Qué no cambia:** las pantallas vivas, las frases cortas y decir cuándo falta un dato.
