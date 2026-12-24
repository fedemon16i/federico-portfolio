# DollarCity × Dollarama

Source page: `projects/dollarcity.html` (origin/main). Line numbers refer to that file.

## Title and one-line summary
- `<title>`: "DollarCity × Dollarama — Federico Monroy" (L7)
- Eyebrow: "VIDEO INVESTIGATION" (mock, L2214); "00 · DollarCity × Dollarama" (L2276)
- H1 (L2277-2278): "8 minutes per fraud case. We built one screen."
- Summary (as written, L2278): "Retail fraud reviewers lost time to tabs, resets, and silent downloads. A redesign of the surveillance SaaS cut task time by 50% across Canada and LATAM."

## Role and team
- Role (L2303): "Lead UX Designer · SaaS · Retail fraud surveillance"
- Team: not stated as a size. The page does not name Federico's team.
- Client extended the scope (L2811): "Client extended after readout."
- Users in the product, not the team (L2582-2589): Reviewer, Auditor, Senior, Directive.

## Problem (as written)
- Heading (L2311-2313): "Before: 3 tabs, 0 answers. After: one screen, half the time." / "Shadowing reviewers during live fraud shifts surfaced 18 friction points. Four ate most of the clock — each one a different kind of wait."
- 01 · Search overhead (L2334-2337): "Filters reset every session. Same store, terminal, and date typed from scratch — every time they opened the tool. Memory lived in the reviewer, not the product." Label "+8 min per session before first clip" (L2337).
- 02 · Context switching (L2353-2355): "3–4 tabs per case. Video in one window, POS data in another, notes in a third. No single source of truth — just a pile of chrome."
- 03 · Re-requests (L2371-2373): "Downloaded looked like pending. No visual distinction between states. Reviewers re-requested clips already on disk — wasting bandwidth and time." Label "+5 min lost to duplicate requests" (L2374).
- 04 · Silent downloads (L2391-2393): "Zero progress feedback. No bar, no toast, no state. Reviewers could not tell if the system was working — or stuck." Label "0 states shown during download" (L2394).

## Research and method (as written)
- Section intro (L2422-2424): "Embedded with reviewers — not surveys alone." / "Each method left an artifact the product could act on."
- 01 · Field — Contextual inquiry (L2447-2450): "Shadowed reviewers during live fraud shifts — store filters, download waits, tab piles. Notes taken in the moment, not recalled later." Output: "session maps + 12 observed workarounds."
- 02 · Talk — Interviews (L2473-2476): "Structured conversations with Reviewers, Auditors, and Seniors — what 'done' meant for each role, and where the UI lied." Output: "4 role definitions + permission gaps."
- 03 · Scale — Surveys (L2491-2494): "Short pulse after shifts — time-to-first-video, tab count, confidence in download state. Validated the field notes at volume." Output: "ranked friction list across LATAM + Canada." Survey question on page: "How many tabs do you keep open per case?" with answer options 1 / 2 / 3+ / 4+ (L2498-2502).
- 04 · Task — Usability tests (L2511-2514): "Useberry flows on the one-screen prototype — flag → review → request → manage downloads. Timed, observed, iterated." Output: "task success rate + drop-off beats." Timer shows "0:00" (L2524).
- 05 · Audit — Heuristic evaluation (L2533-2536): "Full pass against the legacy UI before redesign. Severity scored — the 18 friction points started here." Output: "18 issues · 6 severity-3 blockers." Items (L2540-2544): S3 No download state visible; S3 Filters wiped on reload; S2 Video opens external window; S2 Status labels ambiguous; S1 Report export 4 clicks deep.
- 06 · Synth — Feedback synthesis (L2554-2556): "Sticky notes from interviews, surveys, and tests clustered into themes — one screen, state system, default queue." Output: "3 design principles that shipped." Sticky-note phrases (L2562-2566): "tabs everywhere", "no progress", "re-type filters", "one screen?", "my queue first".
- Interview quotes (L2480-2482): "I open three tabs before I even start the video." / "Walk me through the last case you closed." / "I requested the same clip twice. Looked pending both times."
- Usability note: the Heuristic Audit tool row says "18 friction points logged before any redesign began." (L2287)

## Findings (with numbers as written)
1. "Four ate most of the clock — each one a different kind of wait." (L2313). The four are search overhead, context switching, re-requests, silent downloads (L2317-2320).
2. "surfaced 18 friction points" (L2313).
3. "+8 min per session before first clip" (L2337).
4. "3–4 tabs per case" (L2354).
5. "+5 min lost to duplicate requests" (L2374).
6. "0 states shown during download" (L2394).
7. "12 observed workarounds" (L2450).
8. "4 role definitions + permission gaps" (L2476).
9. "ranked friction list across LATAM + Canada" (L2494).
10. "18 issues · 6 severity-3 blockers" (L2536).
11. "3 design principles that shipped" (L2557).

## Decisions and fixes (each with the reason as written)
1. One Screen Rule (L2632-2641): "POS + video + state in one panel" — "From 3–4 open tabs to a single scrollable surface. Search, request, and playback without leaving the case." Reason: tabs and context switching (L2353-2355).
2. Download State System (L2648-2650): "Four explicit states. No guessing." States: Not requested, Downloading…, Downloaded, Playing (L2654-2657). Reason as written: "Badges + toast confirmation. Reviewers could trust the queue without polling or re-requesting."
3. My Video Request as default (L2664-2666): "Land on your own queue" — "The reviewer's queue became the home state. Supervisors reach the global view via role toggle — not a buried filter." Reason: filters wiped every session (L2602).
4. Role landing (L2601-2616): Reviewer lands on "My Requests · one panel · four explicit download states" (L2603). Auditor/Senior/Directive roles listed with their defaults (L2587-2590, L2615-2616: "Team escalations hidden", "Global report export no access").
5. Filters persist (L2773) in the After state.
6. Design principles that shipped: the page says "3 design principles that shipped" (L2557) but does not name the three. The decisions 1-3 above are the closest match on the page.

## Outcome and results
- "50%" — "Task time reduced for reviewers" (L2292, L2297); "Task time cut · Live queues · LATAM + Canada" (L2785-2787). Hero: "cut task time by 50% across Canada and LATAM" (L2278). The page does not say how the 50% was measured. Usability tests were "Timed, observed" (L2513), but the page does not link the 50% to them.
- "~½ — the time per case" (L2767-2768). Approximate; method not stated.
- "~8 min — before first useful clip" (L2727-2728). Presented in the Before panel.
- "3–4 tabs — per exception" (L2732) in the Before panel.
- "18 — Friction points closed · 6 of them severity-3 blockers" (L2797-2799). Note: elsewhere the same 18 are "logged" (L2287), "documented" (L2293), "started here" (L2535). The page does not say how many were closed by the design.
- "+1 — Scope expanded · Client extended after readout" (L2809-2811).
- Quote from a reviewer (L2702-2703): "I open three tabs before I even start the video." — Fraud reviewer · shadowing session, LATAM.

## Open questions or next steps
- No open-questions section on the page.
- Build column (L2806-2811): "Research", "Build", "+1 Scope expanded — Client extended after readout."

## Tools and stack (as written)
- "Stack used · tap a logo" (L2280)
- Figma — "Screens, flows, and the surveillance UI language." (L2282)
- FigJam — "Workshops, journey maps, and decision framing with reviewers." (L2283)
- Figma Make — "Rapid interactive prototypes for POS + video flows." (L2284)
- Useberry — "Task-based tests validating the one-screen rule." (L2285)
- Contextual Inquiry — "Embedded observation during live fraud review shifts." (L2286)
- Heuristic Audit — "18 friction points logged before any redesign began." (L2287)
- Design system tokens (optional section, L2821-2849): "--accent #16a34a", "--bg #0e0d0c", Space Grotesk, DM Sans, DM Mono.
- The page does not name a survey or interview tool.

## Images or media on the page
- No `<img>` tags, no alt text.
- Iframe: `../dollarcity-player.html?embed=1` (L2688). Caption: "Reviewer flow · no real footage. Filters, Save, Request Video, keyboard ← → Space." (L2690)
- Mock UI in markup (L2207-2268 hero; L2360-2407 Before; L2613-2615, L2746-2766 After). Buttons "Previous" / "Next" (L2325-2326, L2438-2439).
- The mock shows a video card "REC · CAM-042" and status text "Downloading… 48%" (L2252-2266). This is a mock, not footage.

## Every number on the page
- 00 — section label (L2276)
- 8 minutes — "8 minutes per fraud case." (L2277, H1)
- 50% — "cut task time by 50%" (L2278); "Task time reduced for reviewers" (L2292, L2297); "50% — Task time cut" (L2785-2786)
- 18 — "surfaced 18 friction points" (L2313); "18 friction points documented" (L2293, L2298); "18 friction points logged" (L2287); "18 issues" (L2536); "18 friction points logged" (L2545); "Friction points closed" (L2797-2798)
- 4 — "Four ate most of the clock" (L2313); "4 User types with distinct UI needs" (L2294, L2299); "4 role definitions" (L2476); "Four explicit states" (L2649); "4 clicks deep" (L2544)
- 1 — "1 — Screen for search + video + state" (L2295, L2300) (the "one screen" count)
- 3–4 — "3–4 tabs per case" (L2354); "From 3–4 open tabs" (L2634); "3–4 tabs per exception" (L2732)
- 3 — "3 tabs, 0 answers" (L2312); "3 design principles that shipped" (L2557); "I open three tabs" (L2702)
- 0 — "0 answers" (L2312); "0 states shown during download" (L2394); "Zero progress feedback" (L2392); "0:00" timer (L2524); "no access" (L2616)
- +8 min — "+8 min per session before first clip" (L2337)
- +5 min — "+5 min lost to duplicate requests" (L2374)
- ~8 min — "~8 min before first useful clip" (L2727)
- ~½ — "~½ the time per case" (L2767)
- 12 — "12 observed workarounds" (L2450)
- 6 — "6 severity-3 blockers" (L2536); "6 of them severity-3 blockers" (L2799)
- S3, S2, S1 — severity labels (L2540-2544)
- +1 — "+1 Scope expanded" (L2809)
- Survey answer options "1", "2", "3+", "4+" (L2499-2502)
- 01–06 — research method numbers (L2428-2433); section numbers 01–06 (L2311, L2422, L2581, L2626, L2684, L2697)
- 03 — "03 · Re-requests" and "03 · Scale" labels (L2319, L2371, L2491)
- Mock values (not claims): "Jul 15, 2023" (L2344, Date filter); "Store 42 · POS 3" (L2228, L2342-2343); "Store 17 · POS 1" (L2230); "Store 09 · POS 2" (L2231); "Store 33 · POS 4" (L2232); "14:22" (L2228, L2360); "14:18", "09:05", "08:44", "08:12" (L2229-2232); "$47.50", "$12.00", "$89.99", "$5.20", "$31.00" (L2228-2232); "62%" (L2239); "48%" (L2266, L2614, L2758); "VID-4421", "VID-4402", "VID-4390" (L2613-2614, L2671-2673, L2753-2761); "CAM-042" (L2252, L2361, L2719); "00:00 / 04:10" (L2257), "04:10" (L2361); "TX-8821" (L2360); "PF" (L2228, L2652)
- Tokens (L2832-2844): "--accent #16a34a"; "--bg #0e0d0c"; "radius-md 10px · lg 14px"; "space scale 4 / 8 / 12 / 16 / 24"
- Copyright: "© Federico A. Monroy" (L2870) (no year)

## Source
- `projects/dollarcity.html` (origin/main)
- Title L7; hero L2207-2306; problem L2309-2418; research L2420-2577; actors L2579-2622; decisions L2624-2680; demo L2682-2692; outcomes L2695-2815; foundation L2818-2855; nav/footer L2858-2871.
