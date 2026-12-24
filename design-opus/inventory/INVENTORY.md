# Inventario de contenido: casos originales vs prototipo del design system

Lectura estatica de `projects/*.html` y `ds/catalog.js` (sin ejecutar las paginas en navegador). Las lineas son del archivo fuente. Las escenas animadas se leyeron desde su codigo JS, no renderizadas.

Leyenda: **Interaction** = lo que el visitante puede hacer (`none` = solo se mira; `animation-only` = el cursor o la escena la reproduce sola; `(simulado)` = el gesto lo hace el cursor, no el visitante). **In DS** = `yes` / `partial` / `component only` (solo existe el componente, no la pantalla) / `no`. **Priority** = `high` decision o hallazgo en que se apoya el caso; `medium` sostiene la historia; `low` decorativo.

## Conteo por proyecto

| Project | Screens / situations | With interaction | DS: yes | DS: partial | DS: component only | Missing from DS (no) |
|---|---:|---:|---:|---:|---:|---:|
| ey-fabric | 35 | 24 | 2 | 4 | 1 | 28 |
| ey-fabric-design-system | 6 | 1 | 0 | 0 | 0 | 6 |
| ey-pi-player | 16 | 14 | 1 | 2 | 1 | 12 |
| blockchain | 11 | 2 | 0 | 1 | 0 | 10 |
| blockchain-player | 13 | 12 | 1 | 1 | 2 | 9 |
| customs | 19 | 17 | 3 | 6 | 0 | 10 |
| chek | 6 | 3 | 0 | 0 | 0 | 6 |
| chek-player | 15 | 15 | 1 | 3 | 4 | 7 |
| chek-viz-player | 9 | 9 | 0 | 0 | 1 | 8 |
| dollarcity | 27 | 10 | 0 | 6 | 0 | 21 |
| dollarcity-player | 10 | 10 | 0 | 3 | 2 | 5 |
| forecast | 5 | 2 | 0 | 0 | 0 | 5 |
| **Total** | **172** | **119** | **8** | **26** | **11** | **127** |

Nota de conteo: `ey-fabric` y `chek` son las paginas de caso; sus reproductores tienen hojas propias. 'With interaction' cuenta las filas que no son `none`; las 5 filas UNREACHABLE de `ey-pi-player` cuentan como interaccion aunque no se vean. Las escenas JS de `ey-fabric` (filas 26-33) son el track animado de esa pagina. `forecast` no esta vacia: ver su hoja.

## ey-fabric

| # | Screen or situation | Source (file:line) | Interaction | In DS | Priority | Note |
|---:|---|---|---|---|---|---|
| 1 | Hero: home, 'EY Fabric catalog' + Explore Catalog CTA | `projects/ey-fabric.html:3246-3251` | animation-only | no | low | Animacion del hero. |
| 2 | Hero: catalog screen (side nav, banner, 3 cards) | `projects/ey-fabric.html:3254-3268` | animation-only | no | low | Miniatura de catalogo. |
| 3 | Hero: workbench form with stuck field and warning | `projects/ey-fabric.html:3270-3279` | animation-only | partial (ey: only Before you request) | medium | El campo trabado no aparece en el DS. |
| 4 | Stack logos 'tap a logo' | `projects/ey-fabric.html:3289-3290` | click | no | low | Patron repetido en todos los casos. |
| 5 | Problem: Publishers / Approvers / Consumers flow | `projects/ey-fabric.html:3305-3330` | none | no | medium | Marco del problema: 300+ items sin cierre de loop. |
| 6 | Result strip: ~50% publisher quality, E2E instrumented, 6 stages | `projects/ey-fabric.html:3294-3297` | none | no | medium | '~50%' sin fuente visible en la pagina. |
| 7 | Before/After track tabs: Consumer / Publisher | `projects/ey-fabric.html:3709-3716` | click (tab) | no | high | Mecanismo de comparacion del caso. |
| 8 | Consumer Before: Workbench as shipped, Contact Person 'Most users exited here' | `projects/ey-fabric.html:3727-3760` | animation-only (cursor stalls); click 'See After' at :3805 | no | high | Pantalla del hallazgo. El DS no muestra el Before. |
| 9 | Consumer Before: 8.2 s stall, session abandoned | `projects/ey-fabric.html:3704; 3727; 3402-3422` | animation-only | no | high | Hallazgo principal de la pagina. |
| 10 | Consumer Before: generic 'Important Instruction' block | `projects/ey-fabric.html:3751-3752` | none | no | medium | Lo que el caso dice que sobraba. |
| 11 | Consumer toggle 'See After' (Before to After crossfade) | `projects/ey-fabric.html:3805` | click | no | high | Interaccion principal del bloque. |
| 12 | Consumer After: pre-configure checklist (2 done, 1 pending) | `projects/ey-fabric.html:3771-3777` | none | yes (ey) | high | Hallazgo 'P0 checklist'. |
| 13 | Consumer After: Contact Person search by email or alias, inline hint | `projects/ey-fabric.html:3784-3787` | type | partial (ey) | high | El DS no tiene el estado people-picker. |
| 14 | Consumer After: 'Add admin users' Yes / No | `projects/ey-fabric.html:3790-3791` | click (select) | component only (choice) | medium |  |
| 15 | Consumer After: step progress 'Step 2 of 3 · 65%' | `projects/ey-fabric.html:3796` | none | yes (ey: stepper) | medium |  |
| 16 | Consumer result: '≈45 pts lower exit rate at Configure' | `projects/ey-fabric.html:3842-3843` | none | no | high | Resultado que el caso sostiene. Muestra y periodo no aparecen. |
| 17 | Publisher Before: thin draft, 'Fast cloud storage.', empty guide | `projects/ey-fabric.html:3864-3885` | none | no | high | Estado 'como se entrego'. |
| 18 | Publisher Before: 'Low quality · 3.2 min avg' badge | `projects/ey-fabric.html:3858` | animation-only | no | medium |  |
| 19 | Publisher After: title format prompt '{Service} — {Context}' | `projects/ey-fabric.html:3901-3903` | type | no | medium |  |
| 20 | Publisher After: AI-generated description, 'edit freely' | `projects/ey-fabric.html:3907-3909` | type (edit) | no | high | Flujo asistido por IA. El DS no lo muestra. |
| 21 | Publisher After: numbered configuration guide | `projects/ey-fabric.html:3913-3914` | type | no | medium |  |
| 22 | Publisher After: live quality meter 'High' | `projects/ey-fabric.html:3918-3920` | animation-only (fills as content is typed) | no | high | Hace visible el 'done' sin enviar el form. |
| 23 | Publisher stats: 73% thin descriptions; +48pt avg quality after v2 | `projects/ey-fabric.html:3941; 3967` | none | no | high | '+48pt' no es el '~50%' de la portada: son metricas distintas. |
| 24 | Product Intelligence player embed (iframe) | `projects/ey-fabric.html:3979-3987` | play controls, beat tabs | no | high | Ver hoja ey-pi-player. |
| 25 | PI summary 01-06 (Catalog, Analyze, Research, Understand, Design, Govern) | `projects/ey-fabric.html:3991-3996` | none | no | medium | Resumen del metodo. |
| 26 | Scene: Pendo measure, 'Tag the full path' | `projects/ey-fabric.html:4466-4481` | animation-only | no | medium | Escena JS del track de tiempo. |
| 27 | Scene: catalog home, services, item 'Get Started' | `projects/ey-fabric.html:4483-4484` | animation-only | no | medium |  |
| 28 | Scene: workbench configure, cursor types 'no context, most leave here' | `projects/ey-fabric.html:4486-4505` | animation-only | partial (ey) | high |  |
| 29 | Scene: Pendo funnel, 'cliff at configure' | `projects/ey-fabric.html:4488-4504` | animation-only | no | high |  |
| 30 | Scene: research lab (interviews, survey, tree test, usability task) | `projects/ey-fabric.html:4528-4586` | animation-only | no | medium | En el script: 142 resp., 61% success, 2 retries. |
| 31 | Scene: ranked backlog (P0 checklist, P0 publisher onboarding, P1 a11y) | `projects/ey-fabric.html:4588-4617` | animation-only | no | medium |  |
| 32 | Scene: design artboards, Workbench v2, 'PROTOTYPE READY', blockers visible | `projects/ey-fabric.html:4619-4690` | animation-only | partial (ey) | medium | El DS solo tiene el paso previo al form. |
| 33 | Scene: Analytics Hub overview and signals | `projects/ey-fabric.html:4692-4711` | animation-only | no | medium |  |
| 34 | EY Fabric Next: trust problem and 'show the build' solution | `projects/ey-fabric.html:4013-4021` | none | no | medium | Solo texto, sin pantallas. |
| 35 | EY Fabric Next: 'Where it stands', cut short, build did not finish | `projects/ey-fabric.html:4026-4027` | none | no | high | Estado honesto del proyecto. |

## ey-fabric-design-system

| # | Screen or situation | Source (file:line) | Interaction | In DS | Priority | Note |
|---:|---|---|---|---|---|---|
| 1 | Tokens: color, type, radius | `projects/ey-fabric-design-system.html:126-151` | none | no | low | DS de ingenieria inversa, no linkeada desde el sitio. |
| 2 | Atoms: tag, tool-chip | `projects/ey-fabric-design-system.html:155-166` | none | no | low |  |
| 3 | Molecules: fabric-flow step, reel item, PI summary item | `projects/ey-fabric-design-system.html:169-194` | none | no | medium |  |
| 4 | Organisms: fabric-flow, metrics reel, PI summary grid | `projects/ey-fabric-design-system.html:196-234` | none | no | medium |  |
| 5 | '3 vacios reales': no spacing scale, no shadow scale, no .btn atom | `projects/ey-fabric-design-system.html:236-243` | none | no | medium | Hallazgo de consistencia del sistema real. |
| 6 | Theme toggle dark / light | `projects/ey-fabric-design-system.html:108` | click | no | low |  |

## ey-pi-player

| # | Screen or situation | Source (file:line) | Interaction | In DS | Priority | Note |
|---:|---|---|---|---|---|---|
| 1 | Player controls: play/pause, replay, prev/next, 6 beat chips | `projects/ey-pi-player.html:2184-2207; 3188-3216` | click | no | medium |  |
| 2 | Beat 01 Measure: sitemap and events (catalog_view, item_open, form_start, form_dropoff) | `projects/ey-pi-player.html:2345-2399` | animation-only | no | medium |  |
| 3 | Beat 02 Analyze: home, category, services, Workbench, funnel | `projects/ey-pi-player.html:2400-2578` | animation-only (cursor clicks) | no | high | Recorrido del embudo. |
| 4 | Beat 02: form stalls on required service ('Drop-off · service unclear') | `projects/ey-pi-player.html:2520-2547` | animation-only | no | high | Mismo hallazgo que el caso principal. |
| 5 | Beat 02: funnel chart 'Drop-off at Required service' | `projects/ey-pi-player.html:2553-2573` | animation-only | no | high |  |
| 6 | Beat 03 Research: quotes, CSAT / NPS / CES, replay 'Hesitation 18s', task test | `projects/ey-pi-player.html:2594-2678` | animation-only | no | high | Evidencia del 'por que'. |
| 7 | Beat 04 Understand: findings mapped to owners (Design, Product, Content, Analytics) | `projects/ey-pi-player.html:2679-2710` | animation-only | no | medium |  |
| 8 | Beat 05 Design: hand frames vs AI prompt, merged into one proposal | `projects/ey-pi-player.html:2720-2750` | animation-only | partial (ey) | medium | El DS no tiene canvas dividido. |
| 9 | Beat 05 Design: 'Before you request' checklist, Continue to form | `projects/ey-pi-player.html:2755-2762` | none | yes (ey) | high |  |
| 10 | Beat 06 Govern: Analytics Hub overview (loop health, recovery, time on form) | `projects/ey-pi-player.html:2804-2830` | animation-only | no | medium |  |
| 11 | Beat 06 Govern: Signals: drop-off -72%, CES 4.1, catalog to item 86%, starter kit +12% | `projects/ey-pi-player.html:2851-2859` | animation-only | component only (signal) | high | Cifras de hallazgo. El DS tiene el componente, no la pantalla. |
| 12 | UNREACHABLE: Marketplace welcome tour, Skip / Start tour, Pendo tooltip | `projects/ey-pi-player.html:2875-2902 (beatUserFlow)` | click (would be) | no | medium | Funcion definida, nunca llamada: no se ve. |
| 13 | UNREACHABLE: Workbench 'Before you start' checklist, Continue | `projects/ey-pi-player.html:2908-2923` | click (would be) | partial (ey) | medium | Idem. El checklist si se ve en Beat 05. |
| 14 | UNREACHABLE: Workbench step 1 of 3 with selections and live cost ($240/mo) | `projects/ey-pi-player.html:2937-2978` | type / select (would be) | no | high | Form con costo en vivo que el visitante no llega a ver. |
| 15 | UNREACHABLE: Publisher dashboard, checklist builder, Pendo guides | `projects/ey-pi-player.html:2991-3056 (beatPublisher)` | click (would be) | no | medium | Idem. |
| 16 | UNREACHABLE: 'What changed', same form with visual proof | `projects/ey-pi-player.html:3057-3186 (beatImproved)` | none (would be) | no | medium | Idem. |

## blockchain

| # | Screen or situation | Source (file:line) | Interaction | In DS | Priority | Note |
|---:|---|---|---|---|---|---|
| 1 | Hero: 3D owned map, POI pin, owner and visitor roles | `projects/blockchain.html:7108-7118` | none | no | low |  |
| 2 | Stack logos 'tap a logo' | `projects/blockchain.html:7121` | click | no | low |  |
| 3 | Problem: markers on flat maps, no way to own a place | `projects/blockchain.html:7133-7137` | none | no | medium |  |
| 4 | Codename Spatial: plant a POI in 3D space and leave stories | `projects/blockchain.html:7142-7155` | none | no | medium |  |
| 5 | Constraint: type over terrain | `projects/blockchain.html:7165-7166` | none | no | low |  |
| 6 | Constraint: drawer owns the bottom while editing | `projects/blockchain.html:7174-7175` | none | partial (sheet) | medium | El DS tiene la idea de sheet, no este caso. |
| 7 | Constraint: one continuous loop (place, media, visitor) | `projects/blockchain.html:7183-7184` | none | no | low |  |
| 8 | Demo player embed (owner to visitor flow) | `projects/blockchain.html:7198-7207` | play controls | no | high | Ver hoja blockchain-player. |
| 9 | Process: Figma screens (owner map, pin drawer, visitor feed, prototype links) | `projects/blockchain.html:7235-7327` | none | no | low |  |
| 10 | Process: Spline city massing and floating POI card | `projects/blockchain.html:7339-7375` | none | no | low |  |
| 11 | Process: Unity runtime, long-press confirm code | `projects/blockchain.html:7387-7445` | none | no | medium | Prueba de runtime, con fragmento de codigo. |

## blockchain-player

| # | Screen or situation | Source (file:line) | Interaction | In DS | Priority | Note |
|---:|---|---|---|---|---|---|
| 1 | Player controls: play, replay, prev/next, 4 beat tabs | `projects/blockchain-player.html:1522-1532` | click | no | low |  |
| 2 | Dev note visible on the page: 'Shell = EY PI geometry... Three.js city can layer on next' | `projects/blockchain-player.html:1034` | none | no | medium | Nota interna visible: conviene quitarla o esconderla. |
| 3 | Beat 01 Onboard: welcome, how to place content, how to add media | `projects/blockchain-player.html:1041-1046` | animation-only | no | medium |  |
| 4 | Beat 02 Place: cruise the map, pick a street | `projects/blockchain-player.html:1047-1051` | animation-only | no | medium |  |
| 5 | Beat 02 Place: long-press the street to drop a POI | `projects/blockchain-player.html:1052` | animation-only (hold simulado) | no | high | Gesto central del caso. El visitante solo mira. |
| 6 | Beat 02 Place: pin dropped, 'Use this place?' address confirm (Cancel / Confirm) | `projects/blockchain-player.html:1055; 944-948` | animation-only (Confirm click simulado) | component only (dialog) | high |  |
| 7 | Beat 02 Place: 'New POI' sheet, pin shape and color pickers | `projects/blockchain-player.html:1056-1058; 964-966` | animation-only (select simulado) | no | medium |  |
| 8 | Beat 03 Media: 'MY POI' empty feed, 'No posts yet' | `projects/blockchain-player.html:1062; 994` | animation-only | partial (blockchains) | medium | El DS muestra 'Choose a source' sin el feed vacio. |
| 9 | Beat 03 Media: source picker (from device, add a link, live capture) | `projects/blockchain-player.html:1063-1064; 978-986` | animation-only (tap simulado) | yes (blockchains: Choose a source) | high |  |
| 10 | Beat 03 Media: iOS 'Recents' gallery, multi-select photos and video | `projects/blockchain-player.html:1065-1067; 990-991` | animation-only (checkbox simulado) | component only (media) | high | El DS tiene el componente media, no la pantalla. |
| 11 | Beat 03 Media: upload, 'POI live with media' pin tip | `projects/blockchain-player.html:1067-1068` | animation-only | no | medium |  |
| 12 | Beat 04 Visitor: cruise the map, tap the 'MY POI' pin (3 media) | `projects/blockchain-player.html:1070-1073` | animation-only (tap simulado) | no | high | Lado del visitante. El DS no lo tiene. |
| 13 | Beat 04 Visitor: reels feed, tap a reel to expand | `projects/blockchain-player.html:1074-1075` | animation-only (tap simulado) | no | medium |  |

## customs

| # | Screen or situation | Source (file:line) | Interaction | In DS | Priority | Note |
|---:|---|---|---|---|---|---|
| 1 | Hero: 'A vehicle does not cross the border with a single click', boarding pass, tool logos | `projects/customs.html:908-948` | click (logos) | no | low |  |
| 2 | Problem: analog gate (stamps, signed forms) vs one digital record | `projects/customs.html:968-989` | none | no | medium |  |
| 3 | Actors: Importer, Customs broker, Driver, Customs control | `projects/customs.html:1010-1022` | scroll (circuit follows scroll) | no | medium |  |
| 4 | Journey 1 Request: importer opens the request | `projects/customs.html:1229; 1031-1047` | click (dots / arrows) | no | medium |  |
| 5 | Journey 2 File: broker builds a verifiable file | `projects/customs.html:1230` | click (dots / arrows) | partial (field) | medium | El DS tiene el campo, no la pantalla. |
| 6 | Journey 3 Pass: same expedition becomes a boarding pass | `projects/customs.html:1231` | click (dots / arrows) | yes (customs + pass) | medium |  |
| 7 | Journey 4 Gate: officer scans, driver presents | `projects/customs.html:1232` | click (dots / arrows) | yes (customs) | high |  |
| 8 | Journey 5 Incident: scan blocked, both screens say why, controlled retry | `projects/customs.html:1233` | click (dots / arrows) | partial (customs) | high | En el DS solo aparece 'Awaiting scan'. |
| 9 | Journey 6 Release: second scan approved, vehicle cleared | `projects/customs.html:1234` | click (dots / arrows) | no | high |  |
| 10 | Demo HOME: dashboard shell, KPIs, open list, footer actions | `projects/customs.html:1477` | animation-only | partial (stat, table) | low |  |
| 11 | Demo DOC 01: select used-vehicle procedure | `projects/customs.html:1479` | animation-only | no | medium |  |
| 12 | Demo DOC 02: form facts, footer actions stay on screen | `projects/customs.html:1480` | animation-only (type / click) | partial (field) | medium |  |
| 13 | Demo DOC 03: review before generate | `projects/customs.html:1481` | animation-only | no | medium |  |
| 14 | Demo DOC 04: document created, same ID continues to gate | `projects/customs.html:1482` | animation-only | partial (result) | medium |  |
| 15 | Demo FIELD gate: driver presents, officer waits to scan (two devices) | `projects/customs.html:1485` | animation-only | yes (customs) | high |  |
| 16 | Demo FIELD incident: blocked on both devices, 'Entry rejected' | `projects/customs.html:1486; 1431` | animation-only | partial (customs) | high |  |
| 17 | Demo FIELD release: vehicle cleared, 'Second scan approved' | `projects/customs.html:1487; 1431` | animation-only | no | high |  |
| 18 | Principles: One file many hands / States that decide / Evidence over memory | `projects/customs.html:1088-1104` | none | no | medium |  |
| 19 | Foundation: PrimeNG mapping and tokens (collapsed) | `projects/customs.html:1112-1152 (summary 1116)` | click (expand) | no | low |  |

## chek

| # | Screen or situation | Source (file:line) | Interaction | In DS | Priority | Note |
|---:|---|---|---|---|---|---|
| 1 | Hero: '+15% onboarding' headline, card visual ($2,840 available, protected) | `projects/chek.html:1466-1484` | none | no | high | Cifra del caso sin metodo en la pagina. |
| 2 | Scope of ownership: team of 4, design system, measurement, eng partnership | `projects/chek.html:1496-1502` | none | no | medium |  |
| 3 | Approach: find the cliff, fix the system, instrument before launch | `projects/chek.html:1511-1515` | none | no | medium |  |
| 4 | Research section: embedded viz player (5 threads) | `projects/chek.html:1527-1535` | arrows (see chek-viz-player) | no | medium |  |
| 5 | Signal section: embedded viz player (3 packs) | `projects/chek.html:1539-1546` | arrows (see chek-viz-player) | no | medium |  |
| 6 | Demo section: embedded flows player (6 flows) | `projects/chek.html:1550-1555` | play controls, flow tabs | no | high | Ver hoja chek-player. |

## chek-player

| # | Screen or situation | Source (file:line) | Interaction | In DS | Priority | Note |
|---:|---|---|---|---|---|---|
| 1 | Player: 6 flow tabs, prev/next, replay | `projects/chek-player.html:225; 985-988; 302` | click | no | low |  |
| 2 | Flow 1 Hub: card data; actions Show / Pay / Block / More | `projects/chek-player.html:304-330` | click (action buttons) | partial (actions) | medium | El DS tiene 'actions' como componente, no pantalla hub. |
| 3 | Flow 2 step 1 Payment selection: options, minimum pre-selected, interest warning | `projects/chek-player.html:354-386 (options 368-369)` | click (choice) | yes (chek) | high | La descripcion dice '4 options'; el DS muestra 3. |
| 4 | Flow 2 step 2 Payment summary, Confirm & Pay | `projects/chek-player.html:387-409` | click | no | medium |  |
| 5 | Flow 2 step 3 Payment confirmed | `projects/chek-player.html:410-436` | click | component only (result) | medium |  |
| 6 | Flow 3 Credit limit and available balance (progressive disclosure) | `projects/chek-player.html:437-477` | click (expand) | component only (stat) | medium |  |
| 7 | Flow 4 step 1 Transaction history, Movements / Statements tabs | `projects/chek-player.html:478-512` | click (tab) | partial (segmented, row) | medium |  |
| 8 | Flow 4 step 2 Monthly statements, one-tap download | `projects/chek-player.html:513-539` | click | no | medium |  |
| 9 | Flow 4 step 3 Movement detail | `projects/chek-player.html:540-559` | click | component only (facts) | low |  |
| 10 | Flow 5 step 1 Security help: reassurance first, options by severity | `projects/chek-player.html:560-604 (click 579)` | click (option) | component only (option) | high | Las tres opciones existen como componente 'option'. |
| 11 | Flow 5 step 2 Card successfully blocked, unblock anytime | `projects/chek-player.html:605-631 (click 621)` | click (tap) | partial (block) | high | Original: tap. El DS 'block' usa HOLD. |
| 12 | Flow 6 step 1 Start activation from the hub | `projects/chek-player.html:632-665` | click | no | medium |  |
| 13 | Flow 6 step 2 Silent ID check (SINACOFI in-flow, no external WebView) | `projects/chek-player.html:666-696` | animation-only | no | high | Resuelve el hallazgo de identidad fuera de la app. |
| 14 | Flow 6 step 3 Card coming online | `projects/chek-player.html:697-724` | animation-only | no | medium |  |
| 15 | Flow 6 step 4 Card active, lands on hub (+15% path) | `projects/chek-player.html:725-740` | click | no | medium |  |

## chek-viz-player

| # | Screen or situation | Source (file:line) | Interaction | In DS | Priority | Note |
|---:|---|---|---|---|---|---|
| 1 | Research 01 Onboarding: 'Identity left the app' (SINACOFI as external WebView) | `projects/chek-viz-player.html:573-574` | animation-only + arrows | no | high |  |
| 2 | Research 02 Clarity: one system for every feature | `projects/chek-viz-player.html:577-578` | animation-only + arrows | no | medium |  |
| 3 | Research 03 Security: 'Entry is biometric. Data stays protected.' | `projects/chek-viz-player.html:581-582` | animation-only + arrows | no | medium |  |
| 4 | Research 04 Literacy: terms float as questions (cutoff, due date, minimum payment) | `projects/chek-viz-player.html:585-586` | animation-only + arrows | no | medium |  |
| 5 | Research 05 Intel: feedback becomes a root cause | `projects/chek-viz-player.html:589-590` | animation-only + arrows | no | low |  |
| 6 | Signal 01 Drop-off: 'Watch the identity drop' | `projects/chek-viz-player.html:595-596` | animation-only + arrows | component only (signal) | high |  |
| 7 | Signal 02 Tagging: eleven events on the hub | `projects/chek-viz-player.html:599-600` | animation-only + arrows | no | medium |  |
| 8 | Signal 03 Pendo: reports, feature table, onboarding funnel | `projects/chek-viz-player.html:603-604` | animation-only + arrows | no | medium |  |
| 9 | Nav labels: Hub view, Show data, Pay, Block, Limit, Moves, Onboard | `projects/chek-viz-player.html:540-546` | click (nav) | no | low | Unclear: no queda claro que pack los usa. |

## dollarcity

| # | Screen or situation | Source (file:line) | Interaction | In DS | Priority | Note |
|---:|---|---|---|---|---|---|
| 1 | Hero: video investigation, POS search list, My Requests, Filters, Ready / Queued | `projects/dollarcity.html:2214-2243` | animation-only | partial (dollarcity: video only) | medium | El DS no tiene el buscador POS. |
| 2 | Hero: four download states: Not requested / Downloading 48% / Downloaded / Playing | `projects/dollarcity.html:2265-2268` | animation-only | partial (dollarcity: 'Not downloaded') | high | Sistema de 4 estados; el DS muestra solo uno. |
| 3 | Problem tabs: 01 Filters, 02 Tabs, 03 Re-requests, 04 Silence | `projects/dollarcity.html:2317-2326` | click (pills, prev/next) | no | high |  |
| 4 | 01 Filters reset: '+8 min per session before first clip' | `projects/dollarcity.html:2334-2350` | none | no | high |  |
| 5 | 02 Context switching: 3-4 tabs per case (POS, video, notes) | `projects/dollarcity.html:2353-2366` | none | no | high |  |
| 6 | 03 Re-requests: 'Downloaded looked like pending', '+5 min lost' | `projects/dollarcity.html:2371-2388` | animation-only (requesting again) | no | high |  |
| 7 | 04 Silent downloads: 'Working? Stuck? Unknown.' | `projects/dollarcity.html:2391-2410` | animation-only | partial (progress) | high | El DS tiene la barra de progreso, no el problema. |
| 8 | Research method tabs 01-06 (Inquiry, Interviews, Surveys, Usability, Heuristic, Synthesis) | `projects/dollarcity.html:2428-2433` | click (tabs / arrows) | no | medium |  |
| 9 | Research 01 Contextual inquiry: 12 observed workarounds | `projects/dollarcity.html:2447-2464` | none | no | medium |  |
| 10 | Research 02 Interviews: 'I requested the same clip twice' | `projects/dollarcity.html:2473-2482` | none | no | low |  |
| 11 | Research 03 Surveys: ranked friction across LATAM and Canada | `projects/dollarcity.html:2491-2498` | none | no | medium |  |
| 12 | Research 04 Usability: flag, review, request, manage downloads | `projects/dollarcity.html:2511-2514` | none | no | medium | Sin cifra de task success en la pagina. |
| 13 | Research 05 Heuristic audit: 18 issues, 6 severity-3 blockers (S3 / S2 / S1 list) | `projects/dollarcity.html:2533-2545` | none | no | high | Base de los 18 puntos de friccion. |
| 14 | Research 06 Synthesis: three design principles | `projects/dollarcity.html:2554-2566` | none | no | medium |  |
| 15 | Who uses it: role tabs Reviewer / Auditor / Senior / Directive | `projects/dollarcity.html:2587-2590` | click (role tab) | no | medium | Contenido por rol en :2967-3000. |
| 16 | Reviewer: before (3-4 tabs, filters wiped) vs after (My Requests, four states) | `projects/dollarcity.html:2597-2603` | click (role tab) | no | high |  |
| 17 | Reviewer nav: My Requests, POS Search, Team queue hidden, Reports no access | `projects/dollarcity.html:2607-2616` | none | no | medium |  |
| 18 | Auditor, Senior, Directive panels (play footage no access, escalate, metrics limited) | `projects/dollarcity.html:2967-3000` | click (role tab) | no | medium |  |
| 19 | Decision 01 One-screen rule: POS + video + notes in one panel | `projects/dollarcity.html:2632-2641` | none | no | high |  |
| 20 | Decision 02 Download state system: four explicit states | `projects/dollarcity.html:2648-2657` | none | partial (video component) | high |  |
| 21 | Decision 03 My Video Requests as default landing | `projects/dollarcity.html:2664-2673` | none | partial (dollarcity: My video requests) | high |  |
| 22 | Interactive prototype embed (flag, review, request, manage downloads) | `projects/dollarcity.html:2684-2690` | play controls, click, keyboard (arrows, Space) | partial (dollarcity) | high | Ver hoja dollarcity-player. |
| 23 | Outcome before / after: '~8 min before first useful clip', 3-4 tabs to one panel | `projects/dollarcity.html:2702-2775` | none | no | high |  |
| 24 | Outcome: 'Task time cut 50%' for live queues, LATAM + Canada | `projects/dollarcity.html:2785-2787` | none | no | high |  |
| 25 | Outcome: 18 friction points closed, 6 of them severity-3 blockers | `projects/dollarcity.html:2797-2799` | none | no | high |  |
| 26 | Team and scope: research, build, scope expanded after readout | `projects/dollarcity.html:2804-2815` | none | no | low |  |
| 27 | Optional design system tokens and state labels | `projects/dollarcity.html:2821-2849` | none | no | low |  |

## dollarcity-player

| # | Screen or situation | Source (file:line) | Interaction | In DS | Priority | Note |
|---:|---|---|---|---|---|---|
| 1 | Player controls: play, stop, replay; LIVE tag | `projects/dollarcity-player.html:412` | play controls | no | low |  |
| 2 | Beat Why: reviewers juggling tabs, everything moves to one screen | `projects/dollarcity-player.html:561` | animation-only | no | medium |  |
| 3 | Beat Search: flagged transactions first, score, one-click path to footage | `projects/dollarcity-player.html:575` | animation-only | component only (search) | medium |  |
| 4 | Beat States: queued, downloading, ready | `projects/dollarcity-player.html:603` | animation-only | partial (dollarcity) | high |  |
| 5 | Beat Review: footage and receipt frame by frame, classify in place | `projects/dollarcity-player.html:615` | animation-only | no | medium |  |
| 6 | Beat Expand: footage full frame | `projects/dollarcity-player.html:635` | click (expand) | no | low |  |
| 7 | Beat Requests: pulled clips, search, filter, bulk delete | `projects/dollarcity-player.html:643` | click | no | medium |  |
| 8 | Beat New: request modal (camera, time range, quality) | `projects/dollarcity-player.html:657` | click (modal, type) | partial (dollarcity: request, dialog) | high | Campos exactos no verificados en el DS. |
| 9 | Beat Queue: downloads in the background, keep working | `projects/dollarcity-player.html:670` | animation-only | partial (progress) | medium |  |
| 10 | Beat Filters: filters and image-first product search | `projects/dollarcity-player.html:678` | type / select (animated) | component only (search) | medium |  |

## forecast

| # | Screen or situation | Source (file:line) | Interaction | In DS | Priority | Note |
|---:|---|---|---|---|---|---|
| 1 | Stat block: '[PLACEHOLDER]' value for modules designed | `projects/forecast.html:390` | none | no | medium | No esta vacia: el valor sin completar es este. |
| 2 | Feature: Pending assignments, who needs work and when (assignment rows) | `projects/forecast.html:393-403` | none | no | medium |  |
| 3 | Mini design system: color, type, spacing; live 'Assign' button and 'timeframe' tag | `projects/forecast.html:406-420 (components 416-417)` | none | no | low |  |
| 4 | Lightbox handler (click an image, Escape closes) | `projects/forecast.html:453-457` | click | no | low | Sin elementos data-lb en la pagina: codigo sin uso. |
| 5 | Nav dropdown and mobile menu (site chrome) | `projects/forecast.html:471-503` | click | no | low |  |

## Discrepancias encontradas

- EY DS page dice '66% exit at Contact Person' (`projects/ey-fabric-design-system.html:192`, `:231`). La pagina principal solo dice 'majority' (`projects/ey-fabric.html:3704`) y 'most' (`:3992`). El 66% no aparece en el caso.
- EY: '~50%' publisher quality (`projects/ey-fabric.html:3295`) y '+48pt' avg quality (`:3967`) son dos metricas distintas, sin definicion en la pagina.
- Chek: el DS 'block' usa HOLD para bloquear (`ds/catalog.js`, pantalla `block`). El original usa tap (`projects/chek-player.html:579`, `:621`).
- Chek: el original dice '4 options presented' (`projects/chek-player.html:361`); el DS 'chek' muestra 3 opciones.
- Customs: la descripcion del DS 'customs' dice que el primer escaneo falla, pero su markup solo muestra el mensaje 'Awaiting scan'. El estado bloqueado existe solo como ejemplo del componente 'message'.
- EY PI player: `beatUserFlow` (`projects/ey-pi-player.html:2875`), `beatPublisher` (`:2991`) y `beatImproved` (`:3057`) estan definidas pero no se llaman. El tour de marketplace, el form de Workbench con costo en vivo y el dashboard de publisher no se ven en el reproductor.
- Blockchain player: hay una nota de desarrollo visible (`projects/blockchain-player.html:1034`). La pagina de caso dice 'Not shipped to production' en el reproductor (`:875`), y eso si esta bien dicho.
- Forecast: la pagina no esta vacia. Solo tiene el valor '[PLACEHOLDER]' (`projects/forecast.html:390`), una feature, un mini DS y un lightbox sin imagenes (`:453-457`).

## Cifras sin base visible en la pagina (unclear)

- '≈45 pts lower exit rate at Configure' (`projects/ey-fabric.html:3842-3843`): no hay muestra ni periodo.
- '~50%' publisher quality (`projects/ey-fabric.html:3295`): fuente no visible.
- 'task success rate' de usabilidad (`projects/dollarcity.html:2514`): la pagina no da cifra.
- '+15% onboarding' (`projects/chek.html:1471`): el metodo aparece solo en una frase (`:1499`), sin numeros de antes y despues.
- Etiquetas de nav del visor de Chek (`projects/chek-viz-player.html:540-546`): no queda claro que pack las usa.

## Limites de esta lectura

- No se abrio ninguna pagina en navegador: las escenas animadas se leyeron desde strings y logica JS. 'animation-only' describe lo que el codigo reproduce.
- Fuera de la lista pedida y no inventariados: `aduanas.html`, `beats-showcase.html`, `depure.html`, `ey-agent-analytics.html`, `industrial-design-thesis.html`, `layer-ey.html`, `process-preview.html`, `skills-player.html`, `index.html`, `projects.html`.
- `ds/catalog.js` tiene 28 componentes (C) y 6 pantallas (S: chek, block, ey, dollarcity, blockchains, customs). `ds/screens.js` existe y no lo revise a fondo.
- Nombres: el proyecto `chek` es de una fintech. Su nombre aparece en las rutas de archivo y en las etiquetas porque el inventario las necesita. No escribi otros nombres de cliente, empresa ni personas que aparecen en las paginas. Si `chek` es el cliente que no debe nombrarse, hay que cambiar las etiquetas, no solo este archivo.
