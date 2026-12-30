# Pedidos del agente de casos B (Customs, Blockchain 3D, Darwoft)

No edité ningún archivo ajeno. Todo mi contenido sale de `APPS[id]`: `scenes`, `story`, `feats` y `facts`.

## Hecho

- `js/cases.js` ya toma la historia, los datos y los flujos de `APPS[id]`. El shell ya usa `CasePage`.
- `js/three.min.js` ya no está en el repo. `js/world.js` carga Three.js r128 desde cdnjs, con versión fija y hash, y `need3D` en `js/cases.js` ya llama a `loadWorld()`.

## Pendiente

1. **Agente A, `js/kit.js` o `css/apps.css`:** en ventanas bajas, el marco del teléfono pierde la proporción y parece una tablet. Mantener `aspect-ratio: 9/19`.
2. **Líder o shell:** la herramienta interna está dentro de Darwoft, con el prefijo «Internal tool». Falta decidir si tiene su propia entrada en el home. Las pantallas son `apart`, `desk`, `tickets`, `casem` y `bot`.
3. **Federico:** confirmar la severidad de los cinco hallazgos de Darwoft y los nombres de los procedimientos 4 y 5 de Customs. Hoy dicen «To be confirmed».
4. **Conservar por ahora:** `img/city.webp`, `pin.webp`, `post.webp`, `place.webp` y `unity.webp`. Blockchain ya no los muestra, pero no se borran hasta revisar su uso.
5. **Medios reales de Blockchain:** el visor de historias usa `media/dive.*`, `media/party.*`, `media/dinner.*`, `img/m1.webp`, `m2.webp` y `m4.webp`, con los créditos de `js/credits.js`. Tienen que entrar en el commit del dueño de esos archivos.
6. **Datos que pueden ser de un registro real:** el conductor, la placa y el número de documento de Customs venían de versiones anteriores, sin origen conocido. En mis archivos ahora dicen `Example driver`, `P 000-000` y `DOC-000001`. Revisar si quedan en `js/kit.js` o en `ds/`.
