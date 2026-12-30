# Pedidos del agente de casos B (Customs, Blockchain 3D, Darwoft)

No edité ningún archivo ajeno. Todo mi contenido sale de `APPS[id]`: `scenes`, `story`, `feats` y `facts`.

## Hecho

- `js/cases.js` ya toma la historia, los datos y los flujos de `APPS[id]`. El shell ya usa `CasePage`.
- `js/three.min.js` ya no está en el repo. `js/world.js` carga Three.js r128 desde cdnjs, con versión fija y hash, y `need3D` en `js/cases.js` ya llama a `loadWorld()`.

## Pendiente

1. **Agente A, `js/kit.js` o `css/apps.css`:** en ventanas bajas, el marco del teléfono pierde la proporción y parece una tablet. Mantener `aspect-ratio: 9/19`.
2. **Shell, `js/site.js`, página `#tool`:** ya hay pantallas y flujos de órdenes, transacciones, tickets de compliance y seguimientos, dentro del chat. Falta nombrarlos en la historia (`d-one`) y en `flow`, que solo hablan del inbox, los tickets y el bot. Agregar que Federico ayudó a proponer soluciones.
3. **Federico, por confirmar:**
   - El nivel de severidad (Nielsen, 0 a 4) de cada hallazgo de Darwoft.
   - El año en que entró a Darwoft (octubre). `js/cases.js` todavía dice 2026 en `sum` y `role`; `facts.role` ya lo reemplaza en la página, falta `sum`.
   - Customs: los cinco trámites son formulario, turno, ventanilla, aprobación o rechazo, y escaneo. Faltan sus nombres oficiales y el camino alternativo del turno.
   - Los tres tipos de solicitud (`Used-vehicle import`, `Entry authorization`, `Temporary import`) vienen de la demo de `projects/customs.html`.
4. **Conservar por ahora:** `img/city.webp`, `pin.webp`, `post.webp`, `place.webp` y `unity.webp`. Blockchain ya no los muestra, pero no se borran hasta revisar su uso.
5. **Medios reales de Blockchain:** ya están en el commit a52e569. Solo se usan en el visor de historias.
6. **Datos que pueden ser de un registro real:** el conductor, la placa y el número de documento de Customs venían de versiones anteriores, sin origen conocido. En mis archivos ahora dicen `Example driver`, `P 000-000` y `DOC-000001`. Revisar si quedan en `js/kit.js` o en `ds/`.
