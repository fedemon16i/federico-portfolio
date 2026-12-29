# Las seis historias

29 de diciembre de 2026. Cada caso va en el mismo orden: problema, mi parte, decisiones y resultado. La versión en inglés está en `story.json`.

**Faltan 34 respuestas tuyas.** La mitad (17) es la opción que descartaste en cada decisión, y lo que costó: ninguna fuente lo dice, y no lo inventé. Si no te acordás de una, conviene sacar esa decisión del caso.

Los datos que confirmaste en el chat no tienen archivo. En las fuentes aparecen como “confirmado por Federico”.

## EY Fabric

**Problema.** Para conseguir licencias, artefactos o paquetes de código, los equipos llenaban formularios a mano (más de 200, según mi conteo), y nadie podía ver dónde abandonaban.

**Mi parte.** Senior UX y product strategist en Globant, para Ernst & Young, y la única persona que trabajaba con Pendo en el equipo XDA.

**Qué hice**

1. **Preparar antes de pedir.** Pendo mostró el paso con problemas y los replays lo confirmaron. Puse una lista corta antes de abrir el formulario.
   - Descarté: a confirmar.
   - Costó: a confirmar.
2. **Con poco tiempo, arreglar lo que ya se veía.** Tomé los arreglos directamente de los replays.
   - Descarté: probar primero la hipótesis con grupos de usuarios, como hacía cuando había tiempo.
   - Costó: a confirmar.
3. **Acordar qué medir.** Con el grupo de UX definí qué medir, y medí de nuevo después del lanzamiento.
   - Descarté: a confirmar.
   - Costó: a confirmar.

**Resultado.** La salida en el paso Configure bajó unos 45 puntos porcentuales.

Fuentes. Problema: confirmado por Federico; `v6/js/cases.js` L17, L18; `design-opus/content/ey-fabric.md` L20. Mi parte: `cv-draft/Federico_Monroy_Resume_DRAFT.txt` L21, L25; `design-opus/content/resume.md` L20. Decisiones: confirmado por Federico; `v6/js/cases.js` L24, L25, L26; `design-opus/content/ey-fabric.md` L50; `cv-draft/Federico_Monroy_Resume_DRAFT.txt` L26. Resultado: confirmado por Federico; `cv-draft/Federico_Monroy_Resume_DRAFT.txt` L26.

## Chek

**Problema.** En el alta de la tarjeta de crédito, la gente abandonaba en la verificación de identidad, que la mandaba a otro sitio web.

**Mi parte.** En Applaudo Studios lideré a 4 diseñadores en la tarjeta de crédito de Chek, una billetera adquirida por Banco Ripley.

**Qué hice**

1. **Verificar la identidad sin salir de Chek.** La misma verificación, dentro de la app.
   - Descarté: a confirmar.
   - Costó: a confirmar.
2. **Medir desde el primer día.** Definimos los eventos de Pendo antes del lanzamiento, para ver dónde se frenaba la gente.
   - Descarté: a confirmar.
   - Costó: a confirmar.
3. **Pagar acercando el teléfono.** Pago por NFC desde Chek, que funciona solo en tiendas Ripley.
   - Descarté: a confirmar.
   - Costó: a confirmar.

**Resultado.** A confirmar.

Fuentes. Problema: `design-opus/content/chek.md` L20; `v6/js/cases.js` L40. Mi parte: confirmado por Federico; `cv-draft/Federico_Monroy_Resume_DRAFT.txt` L39; `design-opus/content/chek.md` L13, L16. Decisiones: confirmado por Federico; `v6/js/cases.js` L48, L50; `design-opus/content/chek.md` L26; `cv-draft/Federico_Monroy_Resume_DRAFT.txt` L39. Resultado: confirmado por Federico.

## DollarCity

**Problema.** Para investigar un solo caso, cada agente saltaba entre varias pestañas y volvía a armar los filtros en cada sesión.

**Mi parte.** Desde Applaudo Studios diseñé el back-office donde los agentes monitorean tiendas, toman alarmas, investigan y presentan reclamos.

**Qué hice**

1. **Un caso, una pantalla.** Video, venta y estado en el mismo lugar, sin salir del caso.
   - Descarté: a confirmar.
   - Costó: a confirmar.
2. **Cada video dice en qué estado está.** Los agentes pedían dos veces el mismo video. Ahora el estado siempre está escrito.
   - Descarté: a confirmar.
   - Costó: a confirmar.
3. **Empezar por tu propia cola.** Al entrar, cada revisor ve sus pedidos. La vista global queda a un cambio de rol.
   - Descarté: a confirmar.
   - Costó: a confirmar.

**Resultado.** Una pantalla por caso; el tiempo ahorrado está a confirmar.

Fuentes. Problema: `design-opus/content/dollarcity.md` L19, L20. Mi parte: confirmado por Federico; `cv-draft/Federico_Monroy_Resume_DRAFT.txt` L34. Decisiones: `design-opus/content/dollarcity.md` L32, L49, L50, L51. Resultado: confirmado por Federico; `design-opus/content/dollarcity.md` L49.

## Customs El Salvador

**Problema.** Los trámites se hacían a mano: el papel estaba en la frontera, el estado en la oficina, y había que llamar para unirlos.

**Mi parte.** Desde Applaudo Studios dirigí a 5 diseñadores para la Aduana de El Salvador, en la digitalización del gobierno de Bukele.

**Qué hice**

1. **Escribir los datos una sola vez.** El importador llena un formulario, y las APIs llevan los datos a los demás.
   - Descarté: a confirmar.
   - Costó: a confirmar.
2. **Un rechazo siempre dice por qué.** El oficial aprueba o rechaza, y el sistema explica el motivo y el próximo paso.
   - Descarté: a confirmar.
   - Costó: a confirmar.
3. **Un pase, como el de un vuelo.** El sistema genera un boarding pass, y en la frontera se escanea.
   - Descarté: a confirmar.
   - Costó: a confirmar.

**Resultado.** El trámite pasó a ser digital, del formulario al escaneo; la escala y el tiempo ahorrado están a confirmar.

Fuentes. Problema: confirmado por Federico; `design-opus/content/customs.md` L9, L18, L19. Mi parte: confirmado por Federico; `cv-draft/Federico_Monroy_Resume_DRAFT.txt` L41; `design-opus/content/resume.md` L39; `v6/js/cases.js` L78. Decisiones: confirmado por Federico; `v6/js/cases.js` L80, L89; `design-opus/content/customs.md` L34. Resultado: confirmado por Federico; `cv-draft/Federico_Monroy_Resume_DRAFT.txt` L41; `design-opus/content/resume.md` L38.

## Blockchain 3D

**Problema.** En un mapa plano, un lugar era apenas un pin, y sus fotos y videos vivían en otras apps.

**Mi parte.** Desde Globant, para Blockchains Inc., diseñé el paso de un mapa 3D a un mundo 3D.

**Qué hice**

1. **Crear el lugar desde el teléfono.** Mantenés apretada una calle, confirmás la dirección y sumás una foto o un video, sin salir del mapa.
   - Descarté: a confirmar.
   - Costó: a confirmar.
2. **Mientras elegís, el menú desaparece.** El panel tapa el menú hasta que terminás, así un toque por error no te saca de ahí.
   - Descarté: a confirmar.
   - Costó: a confirmar.

**Resultado.** El cliente probó el prototipo y lo validó; nunca salió a producción, así que no hay datos de uso real.

Fuentes. Problema: `design-opus/content/blockchain.md` L19. Mi parte: confirmado por Federico; `cv-draft/Federico_Monroy_Resume_DRAFT.txt` L30; `v6/js/cases.js` L98. Decisiones: confirmado por Federico; `design-opus/content/blockchain.md` L25, L33, L34. Resultado: `cv-draft/Federico_Monroy_Resume_DRAFT.txt` L31; `design-opus/content/blockchain.md` L10.

## Second Brain

**Problema.** Un asistente interno con IA hacía adivinar a los empleados: por dónde empezar, qué significaban algunos nombres y en qué se diferenciaban listas parecidas.

**Mi parte.** Senior product designer en Darwoft: lideré la auditoría de UX, solo cualitativa, para un cliente cuyo nombre no se publica.

**Qué hice**

1. **Empezar con una pregunta.** Propuse un solo lugar para preguntar, en vez de un inicio lleno de sugerencias.
   - Descarté: a confirmar.
   - Costó: a confirmar.
2. **Una biblioteca para todo.** Propuse unir tres listas parecidas en una, con un solo filtro.
   - Descarté: a confirmar.
   - Costó: a confirmar.
3. **Nombres que dicen qué son.** Propuse cambiar los nombres que nadie entendía sin una explicación.
   - Descarté: a confirmar.
   - Costó: a confirmar.

**Resultado.** Una propuesta y tres preguntas para medirla; todavía no hay resultados.

Fuentes. Problema: `v6/js/cases.js` L114. Mi parte: confirmado por Federico; `cv-draft/Federico_Monroy_Resume_DRAFT.txt` L16; `v6/js/cases.js` L118. Decisiones: `v6/js/cases.js` L126, L127, L128. Resultado: `v6/js/cases.js` L114.

## Lo que falta confirmar

### EY Fabric

1. El conteo de “más de 200” formularios: ¿se puede publicar con EY, o lo sacamos?
2. Qué hiciste vos y qué hizo el equipo.
3. Período de la medición y cantidad de sesiones en Pendo.
4. «Preparar antes de pedir»: qué opción descartaste y qué costó.
5. «Con poco tiempo, arreglar lo que ya se veía»: confirmar que descartaste los grupos de usuarios, y qué costó.
6. «Acordar qué medir»: qué opción descartaste y qué costó.

### Chek

7. Resultado del alta: si mejoró, cuánto, desde qué base y en qué período. El CV y la página vieja dicen +15%.
8. Tu cargo: “Lead UX” (página vieja y v8) o “Product Designer” (CV).
9. Que la verificación abría otro sitio y pasó adentro de la app: solo figura en el texto de v6 y v8.
10. «Verificar la identidad sin salir de Chek»: qué opción descartaste y qué costó.
11. «Medir desde el primer día»: qué opción descartaste y qué costó.
12. «Pagar acercando el teléfono»: qué opción descartaste y qué costó.

### DollarCity

13. Tiempo ahorrado: el CV y la página vieja dicen 50%, sin decir cómo se midió.
14. Tu cargo: “Lead UX Designer” (página vieja y v8) o “Product Designer” (CV).
15. Tipos de usuario: v8 dice tres; el CV y la página vieja dicen cuatro.
16. La búsqueda de productos por imagen con asistente: v8 la muestra como decisión, pero ninguna otra fuente la menciona. ¿Se hizo o es una propuesta?
17. «Un caso, una pantalla»: qué opción descartaste y qué costó.
18. «Cada video dice en qué estado está»: qué opción descartaste y qué costó.
19. «Empezar por tu propia cola»: qué opción descartaste y qué costó.

### Customs El Salvador

20. Cuántos trámites: el CV nuevo y la página dicen más de 50; el CV publicado dice 5.
21. La expansión de unos $500K: solo está en los CV. ¿Se puede publicar?
22. Tiempo ahorrado para el importador, o confirmar que nadie lo midió.
23. «Escribir los datos una sola vez»: qué opción descartaste y qué costó.
24. «Un rechazo siempre dice por qué»: qué opción descartaste y qué costó.
25. «Un pase, como el de un vuelo»: qué opción descartaste y qué costó.

### Blockchain 3D

26. Tu cargo: v8 dice “Product designer”; el CV pone este trabajo bajo “Sr. UX / Product Strategist”.
27. Qué validó el cliente: el prototipo entero (v8) o la función de mapa 2D/3D (CV).
28. «Crear el lugar desde el teléfono»: qué opción descartaste y qué costó.
29. «Mientras elegís, el menú desaparece»: qué opción descartaste y qué costó.

### Second Brain

30. Si el nombre “Second Brain” se puede publicar, o si permite reconocer al cliente.
31. Qué parte de la propuesta es tuya y cuál del equipo.
32. «Empezar con una pregunta»: qué opción descartaste y qué costó.
33. «Una biblioteca para todo»: qué opción descartaste y qué costó.
34. «Nombres que dicen qué son»: qué opción descartaste y qué costó.

## Números sin confirmar en el artefacto

Revisé el texto de `v8/`. Los casos, los dibujos y los prototipos tienen el mismo texto en `v6/`.

| Lo que dice | Por qué revisarlo | Dónde |
|---|---|---|
| More than 200 forms (EY) | Conteo de Federico. Ya lleva nota, pero sigue sin confirmar con EY. | `v8/js/cases.js` L18, L33 |
| More than 48 points higher, item quality (EY) | Marcado como medido. Está en el CV, falta cómo y cuándo se midió. | `v8/js/cases.js` L33 |
| 8.2 seconds stopped, on average (EY) | Sale de la página vieja. Falta la fuente en Pendo. | `v8/js/drawings.js` L15; `v8/js/app-ey.js` L14, L52 |
| 300+ items (EY) | La página vieja también dice 317, y el CV cuenta 90+ en otra parte del trabajo. | `v8/js/drawings.js` L11; `v8/js/app-ey.js` L22 |
| 11 signals (Chek) | Marcado “Working”. Está en el CV y en la página vieja. | `v8/js/cases.js` L46, L51, L53 |
| 10+ features (Chek) | Marcado “In use”. Está en el CV y en la página vieja. | `v8/js/cases.js` L53 |
| Onboarding measured and improved (Chek) | No tiene número, pero afirma una mejora que está a confirmar. | `v8/js/cases.js` L36, L42, L53; `v8/js/drawings.js` L27 |
| Three or four tabs (DollarCity) | Sale de la página vieja. | `v8/js/cases.js` L67 |
| 18 problems, 6 severe (DollarCity) | La página vieja se contradice: registrados, documentados o cerrados. | `v8/js/cases.js` L72; `v8/js/drawings.js` L36 |
| Three kinds of user (DollarCity) | El CV y la página vieja dicen cuatro. | `v8/js/cases.js` L64 |
| 50+ procedures (Customs) | Marcado “Done”. El CV publicado dice 5. | `v8/js/cases.js` L75, L76, L90, L92; `v8/js/drawings.js` L43 |
| About $500K expansion (Customs) | Marcado como medido. Solo está en los CV. | `v8/js/cases.js` L75, L81, L92; `v8/js/drawings.js` L43 |
| Hours of waiting (Customs) | El mismo caso dice que nadie midió la espera. | `v8/js/app-customs.js` L22, L48 |
| 4 designers (Chek), 5 designers (Customs) | Está en el CV. Falta tu confirmación. | `v8/js/cases.js` L36, L75 |
| −72%, 86%, +12% (catálogo del design system) | Parecen datos reales de EY y no dicen que son un ejemplo. | `v8/ds/catalog.js` L59 |
| 6 years (About) | El CV nuevo dice 6, el CV publicado 5+, y la página About más de 6. | `v8/js/site.js` L190 |

**Está bien**

- Unos 45 puntos menos de salida en Configure: confirmado.
- El 50% de DollarCity y el +15% de Chek no aparecen en v8.
- Los montos, fechas y códigos dentro de los prototipos son datos de ejemplo.

**Nombres para revisar en Second Brain**

- Open Claude, en `v8/js/cases.js` L124. Nombra un producto que podría ser el de referencia. No debe aparecer.
- “Threads” y “personas”, en `v8/js/cases.js` L128. Son nombres internos del producto auditado. Pueden permitir reconocer al cliente.
