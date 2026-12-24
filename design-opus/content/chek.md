# Chek

Source page: `projects/chek.html` (origin/main). Line numbers refer to that file.

## Title and one-line summary
- `<title>`: "Chek — Federico Monroy" (L6)
- Eyebrow: "Chek · Fintech · Digital wallet" (L1465)
- H1 (L1466): "One credit card. +15% onboarding. A design system that made it repeatable."
- Hero line (L1467): "Lead UX · 2021–2023 · Applaudo Studios. Led a 4-designer team on flows, funnels, and the system behind a virtual credit card — from identity friction to Pendo."

## Role and team
- Role: "Lead UX" (L1467)
- Team: "Led a 4-designer team on flows, funnels, and the system behind a virtual credit card" (L1467); "Led 4 designers on the virtual credit card — from research through launch." (L1498)
- Employer on page: "Applaudo Studios" (L1467)
- Engineering: "Feasibility with engineering inside the existing stack — no vaporware interactions." (L1502)
- Context paragraph (L1562-1563, as written): "Chek fue adquirida por Banco Ripley. La iniciativa de educación financiera que desarrollamos en el producto se convirtió en Corta y Clara — una plataforma pública de Banco Ripley."

## Problem (as written)
- No separate problem section. The hero says "from identity friction to Pendo" (L1467).
- Approach step 01: "Find the cliff. Funnel + usability showed where people left — identity verification was the silent killer." (L1513)

## Research and method (as written)
- Approach (L1510-1515):
  - 01 Find the cliff: "Funnel + usability showed where people left — identity verification was the silent killer." (L1513)
  - 02 Fix the system, not just the screen: "Design system overhaul so every new flow reused the same language." (L1514)
  - 03 Instrument before launch: "11 hub events mapped to Pendo so we could prove +15% and watch the next drop." (L1515)
- Section 03, "User research" (L1526-1528): "Five research threads — Evidence as animated beats — navigate with arrows." Embedded player `../chek-viz-player.html?pack=research` (L1530). The five threads are not in this page's text; they are in the external player (not read).
- Section 04, "Signal" (L1538-1540): "From behavior to tagged decisions. Drop-off, event taxonomy, and Pendo reports — one stage at a time." Embedded player `../chek-viz-player.html?pack=signal` (L1542) (not read).
- Ownership, "Measurement" (L1501): "Event taxonomy + Pendo funnels so adoption and drop-offs were visible post-launch."

## Findings (with numbers as written)
- "identity verification was the silent killer" (L1513). Qualitative; no metric attached on the page.
- "+15%" onboarding is the only quantified finding on the page (L1466, L1471, L1499, L1515).
- Research findings: not on the page (in the external research player).

## Decisions and fixes (each with the reason as written)
1. "Fix the system, not just the screen." — "Design system overhaul so every new flow reused the same language." (L1514). Reason: consistency across flows.
2. "Instrument before launch." — "11 hub events mapped to Pendo so we could prove +15% and watch the next drop." (L1515).
3. Design system build: "Built the Chek design system from scratch — tokens, components, and patterns across 10+ features so every new flow spoke the same language." (L1500)
4. Fix named as the cause of the lift: "+15% onboarding after fixing identity verification and simplifying the path." (L1499)
5. Feasibility: "Feasibility with engineering inside the existing stack — no vaporware interactions." (L1502)
6. Demo principle: "Evidence first: if the funnel doesn't move, the design isn't done." (L1555)

## Outcome and results
- "+15% — Onboarding rate increase" (L1471). H1 (L1466) says "+15% onboarding."
- The page says "so we could prove +15%" (L1515) and "+15% onboarding after fixing identity verification and simplifying the path" (L1499). The page does not state a baseline, a time period or how the figure was calculated.
- "Event taxonomy + Pendo funnels so adoption and drop-offs were visible post-launch." (L1501). No post-launch numbers are shown.

## Open questions or next steps
- None on the page. Next project link: "DollarCity →" (L1571).

## Tools and stack (as written)
- "Stack used · tap a logo" (L1468). Logos rendered by script (`#heroTools`, script L1810-1811): Figma, Maze, Pendo, Qualtrics.
- Tooltip text in script (L1801-1804): Pendo "Funnels, events, and session paths on the hub."; Figma "UI, prototypes, and the Chek design system."; Maze "Unmoderated tests on onboarding and pay flows."; Qualtrics "Surveys and in-product feedback."
- Named in body text: "Pendo" (L1467, L1501, L1515, L1540); "event-tracking funnels" is not named on this page.

## Images or media on the page
- No `<img>` tags.
- Iframes (no alt text on the page):
  - `../chek-viz-player.html?pack=research` (L1530)
  - `../chek-viz-player.html?pack=signal` (L1542)
  - `../chek-player.html?embed=1` (L1553), "Core product flows" demo: "Five core flows of the credit card hub — production prototype, same player shell as Blockchains." (L1550-1551)
- Hero card mock (L1478-1484): balance, transaction and card face, built in markup.

## Every number on the page
- 00 — section label (L1465)
- 2021–2023 — "Lead UX · 2021–2023" (L1467)
- +15% — H1 "+15% onboarding" (L1466); "Onboarding rate increase" (L1471); "+15% onboarding after fixing identity verification" (L1499); "prove +15%" (L1515)
- 4 — "4 — Designers led on the card hub" (L1472); "Led a 4-designer team" (L1467); "Led 4 designers" (L1498)
- 10+ — "10+ — Features with design-system coverage" (L1473); "across 10+ features" (L1500)
- 11 — "11 hub events mapped to Pendo" (L1515)
- Five — "Five research threads" (L1527); "Five core flows" (L1551)
- 01–05 — section numbers (L1495, L1510, L1526, L1538, L1549) and approach steps 01–03 (L1513-1515)
- $2,840 — hero card balance mock "available" (L1478)
- −$12.40 — hero transaction mock "Uber · −$12.40" (L1480)
- •••• 4821 — card number mock (L1483)
- 12/28 — card expiry mock (L1484)
- Mock name "Federico M." on card (L1484)

## Source
- `projects/chek.html` (origin/main)
- Title L6; hero L1461-1491; ownership L1493-1505; approach L1508-1521; research L1524-1533; signal L1536-1544; demo L1547-1556; context L1559-1565; footer nav L1567-1580; tool script L1801-1811.
