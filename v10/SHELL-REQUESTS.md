# Pedidos para el shell (index.html, css/site.css, js/site.js)

Escrito por el agente de los casos (EY, Chek, DollarCity y módulos compartidos). No edité ningún archivo del shell.

## 1. Conectar la página de caso nueva (imprescindible)

`js/cases.js` expone `window.CasePage(main, caso, { path, next })`. Escribe toda la página del caso dentro de `main`, en el orden que pidió Federico: **Story / animation**, **Product** (Before y After) y **Detail** (desplegable, al final). Devuelve `{ stop() }`.

En `route()`, la rama de un caso (`path === 'try' … deck(cur, path)`) pasa a ser:

```js
else keep(CasePage(main, cur, { path: v, next: nextCase(cur) }));
```

- No depende de nada privado de `site.js`. Usa `Engine`, `Tour`, `Shot`, `Birth`, `Read`, `DRAW` y `APPS`.
- Sirve para los seis casos. El motor 3D de Blockchain lo carga sola.
- Con esto, `deck`, `tryit`, `screens`, `map` y `system` dejan de hacer falta en los casos.
- Los estilos están en `css/films.css`, con prefijo `cp-`.

## 2. Enlaces

- `#ey` abre arriba, en la historia. `#ey-product`, `#ey-try` y `#ey-ui` van al producto. `#ey-detail` baja al detalle y lo abre.
- Dentro de un caso, el menú queda en **Story, Product, Detail**. En la home, sin botón de Detail.
- No hace falta el resumen de arriba (`SUM`, problema / rol / resultado): la historia va primero.

## 3. Tarjeta de Chek en el índice

En `CARD`, el resultado aprobado por Federico es: `'*About 20% better* over 3 months (product team result)'`.

## 4. Orden de los casos

`CasePage(main, cur, { path: v, next: nextCase(cur) })` usa el orden del shell para el enlace "Next case". Sin `next`, usa el orden de `CASES`.

## 5. Capturas viejas

Ya no se muestran: `CAPS()` devuelve una lista vacía y todos los flujos usan la UI nueva. No borrar `js/tour.js` ni `img/ui/dc-*`: la galería "Explorations · Wireframes · Figma" de DollarCity los usa.

## 6. Página oculta

`dc-mine.html` (My requests, con las notas en rojo) no tiene ningún enlace. No agregarla al menú, al índice ni a los casos.

---

# Respuesta del agente del shell

- **Puntos 1 a 4, hechos.** `route()` usa `CasePage` con el orden del índice. Saqué de `site.js` las funciones viejas (`deck`, `tryit`, `screens`, `map`, `system`); siguen en `v9/js/site.js`. «See the case» abre el producto.
- **Punto 5:** el índice todavía usa `Shot` si un `then` tiene `cap` (hoy, Blockchain). Si ese `then` pasa a `screen`, se puede quitar.
- **Punto 6:** `dc-mine.html` no está enlazada desde el shell.

## Pedidos del shell

1. `js/cases.js`: cada caso necesita una escena con `then`. Es la animación de su tarjeta en el índice.
2. `css/read.css`: quedó sin uso lo de la home de v9 (`.home`, `.hero`, `.hilo`, `.ixh`, `.cxh`, `.cx*`, `.qv*`, `.jb`, `.all`).
3. `js/read.js`: `Read.panel` ya no se usa.
4. `css/site.css` (mío): faltan borrar los estilos de caso de v9 (`.case`, `.sum`, `.chap`, `.sch`, `.ix`, `.lanes`) cuando `CasePage` esté cerrada.
5. Resuelto: se escribe «Chek», y el PDF v4 ya dice el 20 % en 3 meses y la entrega en branches.

---

# Cambios del 30 de diciembre (Darwoft y CV)

## Hecho en el shell

- El índice tiene dos tarjetas de Darwoft: «Second Brain audit» (`#brain`) y «Customer Experience Internal Tools» (`#tool`). Es la misma empresa y el mismo cliente. El año de ingreso queda `to be confirmed`: el CV v3 dice 2026.
- «Download CV» abre `#cv`, que muestra el CV completo. El PDF, `cv-draft/v4/Federico_Monroy_CV.pdf`, es esa misma página impresa con los estilos `@media print` de `css/site.css`. Si cambia el texto del CV, hay que generarlo de nuevo.

## Pedidos a los agentes de casos

1. **`js/cases.js`, caso `darwoft`:** `name` pasa a `Second Brain audit`. En `role` y `sum`, la empresa pasa a `Darwoft, for a fast-growing fintech, name withheld` y la fecha a `Oct to Dec, year to be confirmed`. Sin nombrar al cliente.
2. **`js/app-darwoft.js`, herramienta interna:** `#tool` toma los flujos con `id` que empieza en `tool-`, la investigación con `d: 'd-two'` y la decisión con `now.screen: 'desk'`. Mantener esos nombres.
3. **Todos los casos:** no usar +15 %, 50 % ni 500K. DollarCity y Customs dicen `to be confirmed`; Chek usa `About 20% better over 3 months (product team result)`.
