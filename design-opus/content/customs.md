# Customs ES · Aduanas (El Salvador)

Source page: `projects/customs.html` (origin/main). Line numbers refer to that file.

## Title and one-line summary
- `<title>`: "Customs ES · Aduanas — Federico Monroy" (L6)
- Nav/breadcrumb label: "Customs ES" (L868, L902); eyebrow: "El Salvador · Customs" (L908)
- H1 (L909): "A vehicle does not cross the border with a single click."
- Subhead (L910): "From paper queues at the booth to a shared digital record: how we moved fifty-plus analog processes into one product surface for document work and field control."

## Role and team
- Federico's role: not on the page.
- Team: not on the page as a size. The page names four actors (Importer, Customs broker, Driver, Customs control, L1002-1022). Team tools: FigJam "Workshops, journey maps, and decision framing with the team." (L914).
- Date: no date on the page. (Home card shows "2021 — 2023", index.html L5583. Resume places the work under Applaudo Studios, see resume.md.)

## Problem (as written)
- Section "Physical truth never met the screen." (L956) / "Two worlds that never met — until the product forced one record." (L957)
- Analog: "At the gate Stamps, signed forms, and folder queues lived at the booth. Screens lived in the office. Status got lost between them." (L969-970)
- Digital: "One file. Importer → broker → control — same truth, no phone call to reconstruct what the office already decided." (L983-984)

## Research and method (as written)
- No research section, no interviews, no surveys, no data on the page.
- Tool descriptions only: Miro "Service maps and actor circuits across border operations." (L915); FigJam "Workshops, journey maps, and decision framing with the team." (L914); Confluence "Specs, decisions, and the living product log." (L916); Jira "Delivery board for the 50+ analog→digital process shifts." (L917)
- Demo note (L1050-1051): "Full product surfaces. Cursor does the work." / "Home shell → document flow → field dual devices. Playback controls follow the portfolio player pattern."

## Findings (with numbers as written)
- None beyond the counts in the hero (see Outcome). The page has no findings section.
- Problem framing (qualitative, L968-984): stamps, signed forms and folder queues at the booth; status lost between screens.

## Decisions and fixes (each with the reason as written)
Experience principles (L1088-1104):
1. "If the next person in the chain cannot act without calling someone, the screen failed — no matter how complete the form looks." (L1089)
2. "One file, many hands" — "The broker closes a record the officer can trust at the gate. No re-typing. No parallel truth in a notebook." (L1094)
3. "States that decide" — "Approved, observed, rejected — each state says what happened, why, and what the next human move is." (L1099)
4. "Evidence over memory" — "Every scan, every block, every release leaves a log the following shift can read without translation." (L1104)

Actors (L1003-1022): "Each role needs a different view of the same truth." (L1004)

Foundation (L1113-1152):
5. "PrimeNG for behavior. Customs tokens for identity and business states." (L1114)
6. Composition rule: "use the Prime component when it covers the interaction; apply Customs semantic tokens only; build flows inside the shared app shell; reserve new variants for real business states." (L1152). No reason stated beyond this.

## Outcome and results
- "50+ — Analog processes moved to digital flows" (L948, hero stats). Page does not say it was measured.
- "4 — Actors on the same operation" (L948)
- "1 — Shared record from file to gate" (L948)
- No outcome metrics, no before/after numbers, no measurement stated.

## Open questions or next steps
- None on the page.

## Tools and stack (as written)
- "Stack used · tap a logo" (L911)
- Figma — "Screens, flows, and the UI language for document and field." (L913)
- FigJam — "Workshops, journey maps, and decision framing with the team." (L914)
- Miro — "Service maps and actor circuits across border operations." (L915)
- Confluence — "Specs, decisions, and the living product log." (L916)
- Jira — "Delivery board for the 50+ analog→digital process shifts." (L917)
- PrimeNG — "Component behavior layer — tokens map identity and business states." (L918)
- Foundation tables (L1138-1148): PrimeNG mapping to Customs tokens for Button, InputText, Select, DatePicker, Tag, Message, Toast, Menu, Sidebar, Breadcrumb, Tabs, Table, Stepper, Dialog, ConfirmDialog.

## Images or media on the page
- No `<img>` tags. No iframes.
- The boarding pass and circuit visuals are built in markup and script (L936-938 "Boarding pass", "BP · SV-240821"; L1053-1059 Home / Document / Field · Scan tabs). No alt text.
- Demo controls: "Play / Pause" and "Replay" (raw HTML lines 1062, 1066). Previous/Next labels (L960-961, L1036-1037, L1072-1073).

## Every number on the page
- fifty-plus — "moved fifty-plus analog processes" (L910) (word form)
- 50+ — "Analog processes moved to digital flows" (L948); "the 50+ analog→digital process shifts" (L917)
- 4 — "Actors on the same operation" (L948); "Four actors, one circuit." (L1003) (word form)
- 1 — "Shared record from file to gate" (L948)
- 01, 02, 03, 04, 05, 06 — section numbers (L955, L1002, L1031, L1049, L1088, L1112)
- Six — "Six stages — each already open. Move across with the arrows." (L1033) (journey section)
- 01 · ANALOG, 02 · DIGITAL — labels (L968, L982)
- OK — stamp label (L973); IM, AA, CA — step labels (L987-989). Not numbers.
- SV-240821 — boarding pass ID "BP · SV-240821" (L938) (mock)
- Design tokens (L1118-1129): Primary #1071E5; Primary strong #075BC0; Ink #303745; Muted #697185; Canvas #F6F8FB; Surface #FFFFFF; Success #0B8A4A; Warning #A15C00; Danger #D92727; Info #1768BD
- Spacing scale 4, 8, 16, 24, 32 (L1132-1133)
- Radius sm · 6px, md · 10px, lg · 16px (L1136)

## Source
- `projects/customs.html` (origin/main)
- Title L6; hero L904-951; problem L953-998; actors L1000-1027; journey L1029-1045; demo L1047-1084; principles L1086-1108; foundation L1110-1156; next L1158-1166.
