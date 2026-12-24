# EY Fabric

Source page: `projects/ey-fabric.html` (origin/main). Line numbers refer to that file.

## Title and one-line summary
- `<title>`: "EY Fabric — Federico Monroy" (L6)
- Hero label: "EY Fabric catalog" (L3249); hero headline "Unlock technology at speed" (L3248)
- Eyebrow: "EY Fabric · XDA · Oct 2024 — Present" (L3284)
- Summary (as written, L3285-3286): "Linking what people think and do to design that ships" / "I connect what people say in research with what they actually do in the product — and turn that into design and product decisions. Evidence first; the interface and the roadmap follow."
- Legal note (L3301): "Legal note — real EY UI changes and proposals stay confidential. Below: framework, instrumentation, and anonymized reenactments only."

## Role and team
- Role: not stated as a job title on the page. Page says "One person, one loop — from signal to ship, with the instrumentation still running." (L4037)
- Team: "Cut short when the engagement wound down — team reduced before this shipped." (L4027, Fabric Next section). No team size on the page.
- Footer label: "EY Fabric · XDA · Product Intelligence" (L4038)
- Other first-person claims: "I connect what people say in research…" (L3286); "I helped shape EY Fabric Next" (L4006)

## Problem (as written)
- "EY Fabric is a catalog — 300+ items that consultants pull into their workspace." (L3305)
- "Publishers list software and starter kits. Approvers clear the path. Consumers acquire what they need for a project. With that much supply, the journey gets noisy — and after migration, product could not see where people dropped." (L3306-3308)
- Publishers: "Upload and configure items — no UI guardrails. Forms asked for serial codes and technical fields without context. Items entered thin." (L3313-3314)
- Approvers: "Validate what enters the workspace path" (L3319-3320)
- Consumers: "Find, configure, and acquire items" (L3325-3326)
- Closing line: "300+ items without a closed loop on behavior means the cliff stays invisible — that is the problem this case owns." (L3330)

## Research and method (as written)
- Hero list: "Research signals → design and product decisions" (L3294); "Catalog journey instrumented after migration" (L3296)
- Method steps, section "pi" (L3989-3996):
  - 01 · Catalog: "Map how people enter and filter 317 items — where funnel drops before Workbench." (L3991)
  - 02 · Analyze: "Pendo funnel + session replay: 66% exit at Contact Person. Not billing — earlier." (L3992)
  - 03 · Research: "Interviews, survey (NPS 32, CES 18), tree test, and task recording fill the why." (L3993)
  - 04 · Understand: "Evidence ranked into backlog: P0 checklist, P0 publisher onboarding, P1 a11y." (L3994)
  - 05 · Design: "Two parallel specs — AI-assisted and manual — merge into a single Workbench v2 prototype." (L3995)
  - 06 · Govern: "Analytics hub + adoption dashboard: the loop stays open after ship." (L3996)
- Page also says the work is "anonymized Fabric catalog & workbench patterns." (L3989)

## Findings (with numbers as written)
1. "The drop was at Configure — not billing" (L3703)
2. "Pendo funnel + session replay located a 66% exit rate at Configure — not checkout." (L3704). Page names the method (Pendo funnel + session replay).
3. "Session replay put an 8.2-second stall on a single field." (L3704); also "average stall 8.2s on that one field" (L3814)
4. "73% of catalog items had thin descriptions, so consumers couldn't evaluate before clicking through." (L3704); "73% of catalog items had thin or missing descriptions" (L3940)
5. "Most publishers submitted in 3.2 minutes — a one-line description and empty guide fields." (L3938); card label "Low quality · 3.2 min avg" (L3858)
6. Contact Person field "opened an internal people-picker with zero inline guidance" (L3814, qualitative)
7. "The 'Important Instruction' block was generic boilerplate on every step." (L3814, qualitative)
8. Research survey values: "NPS 32, CES 18" (L3993)
9. Stated as "~50%" "Publisher item quality improved after findings" (L3295). No further explanation on the page.

## Decisions and fixes (each with the reason as written)
Workbench v2 (Configure step), L3821-3843:
1. Pre-configure checklist: "required items confirmed before the form opens, eliminating blank-field surprises mid-flow" (L3826). Reason on page: blank-field surprises mid-flow.
2. Field-level label: "'Contact Person' label now clarifies what role is expected at field focus" (L3830). Reason: the field opened a people-picker with zero guidance (L3814).
3. Inline contextual hint: "replaces the generic instruction block; tells users exactly what kind of account to search for" (L3834). Reason: generic boilerplate on every step (L3814).
4. Step progress bar: "always visible, removes the dead-end feeling and shows how far through the flow the user is" (L3838).

Publisher v2 (Add Service), L3936-3962:
5. Structured title format: "'{Service} — {Context}' prompt eliminates ambiguous single-word titles in the catalog" (L3950).
6. AI-generated description: "first-pass draft for every field; publishers edit, not write from scratch. Factory.ai powered." (L3954). Reason on page: most publishers submitted one-line descriptions (L3938).
7. Configuration guide template: "step-numbered structure built in, replacing the blank textarea that most left empty" (L3958).
8. Live quality meter: "updates as content fills; makes 'done' visible without requiring form submission to learn the score" (L3962).

Other decisions on the page:
9. Two parallel specs (AI-assisted and manual) merged into one Workbench v2 prototype (L3995).
10. Backlog priorities from the evidence: P0 checklist, P0 publisher onboarding, P1 a11y (L3994).
11. EY Fabric Next, "My solution: show the build": "Instead of a paragraph explaining what changed, the UI showed things assembling live" (L4021). Reason on page: "When software builds something for you instead of waiting for input, people stop trusting what they can't see happen." (L4015)

## Outcome and results
- "66→18%" — "Configure exit rate after Workbench v2 launch" (L3842-3843). Page does not say how this was measured; the 66% baseline is attributed to Pendo funnel + session replay (L3704).
- "+48pt" — "avg item quality score after Publisher v2" (L3966-3967). Measurement method not on the page.
- "~50%" — "Publisher item quality improved after findings" (L3295). Measurement method not on the page.
- "E2E" — "Catalog journey instrumented after migration" (L3296). Scope label, not a result.
- EY Fabric Next (L4026-4027): "Cut short when the engagement wound down — team reduced before this shipped. The direction held; the build didn't finish."
- Page does not say whether results were measured, except for the Pendo funnel baseline.

## Open questions or next steps
- No open-questions section on the page.
- Next steps on the page: the P0/P1 backlog items (L3994); "Govern: Analytics hub + adoption dashboard: the loop stays open after ship." (L3996)
- Fabric Next: "The direction held; the build didn't finish." (L4027)

## Tools and stack (as written)
- Hero row "Stack used · tap a logo" (L3289). Logos are rendered by script (`#heroTools`, `ey-fabric.html` L4115-4119): Pendo, Figma, Maze, Qualtrics, Factory.ai, Optimal, GA4.
- Tooltip text in script (L4068-4075): Pendo "Product analytics — features, funnels, paths, session replay."; Figma "UI design, prototypes, and design system components."; Maze "Unmoderated usability tests on flows and prototypes."; Qualtrics "Surveys, NPS/CSAT, and in-product feedback."; Factory.ai "AI-assisted build for components and specs."; Optimal Workshop "Tree tests and card sorts for navigation."; GA4 "Acquisition and web analytics alongside Pendo."; Claude "AI for research synthesis, prompts, and code assist."
- Named in body text: "Pendo" (L3704, L3992), "Factory.ai powered" (L3954), "Workbench" (product name), "tree test" (L3993), "NPS" and "CES" (L3993).

## Images or media on the page
- No `<img>` tags on the page.
- Iframe: `ey-pi-player.html?embed=1&v=55-light` (L3981). No title or alt attribute on the page.
- Mock UI built in markup and script: Workbench "Configure" form (L3733-3760), Workbench v2 form (L3766-3796), Publisher "Add Service" drafts (L3864-3920).
- Stack logos are script-rendered SVG with no alt text.

## Every number on the page
Each number listed once, with the sentence or label it appears in. Mock UI values are marked as mock.
- 300+ items — "EY Fabric is a catalog — 300+ items that consultants pull into their workspace." (L3305); repeated L3330.
- Oct 2024 — Present — "EY Fabric · XDA · Oct 2024 — Present" (L3284)
- 1 — "1 · Research signals → design and product decisions" (L3294)
- ~50% — "~50% · Publisher item quality improved after findings" (L3295)
- 6 — "6 · Stages owned from signal to design proposal" (L3297)
- 66% — "located a 66% exit rate at Configure" (L3704); also "66% exited here" (L3747), "66%" / "exit rate at the Configure step" (L3816-3817), "66% exit at Contact Person" (L3992), "66% exited" (L3814)
- 8.2-second — "put an 8.2-second stall on a single field" (L3704); "8.2s stall" (L3727); "average stall 8.2s" (L3814)
- 73% — "73% of catalog items had thin descriptions" (L3704); "73% left minimal" (L3874); "73%" / "of catalog items had thin or missing descriptions" (L3940-3941)
- 3.2 minutes — "Most publishers submitted in 3.2 minutes" (L3938); "Low quality · 3.2 min avg" (L3858)
- 2× — "Low quality · 2× consumer bounce on this item" (L3885), a state label on the page
- 66→18% — "Configure exit rate after Workbench v2 launch" (L3842-3843)
- +48pt — "avg item quality score after Publisher v2" (L3966-3967)
- 317 — "Map how people enter and filter 317 items" (L3991)
- NPS 32 and CES 18 — "survey (NPS 32, CES 18)" (L3993)
- 01–06 — method step numbers (L3991-3996)
- P0, P1 — "P0 checklist, P0 publisher onboarding, P1 a11y" (L3994)
- Step numbers ①–④ — decision list numbering (L3825-3838; L3949-3962)
- Mock values (not claims): "Step 2 of 3" (L3735, L3796); "65% complete" (L3796); "xdatest-01" (L3740, L3780); "East US 2" (L3744); "Workbench v2" and "Publisher v2" (version labels, L3767, L3895); "Format: {Service} — {Context team or platform}" (L3903); "1. Choose tier … 2. Set replication … 3. Assign Fabric workspace ID" (L3914, numbering in sample text); "(LRS/GRS)" (L3914, storage options)
- Iframe query: "v=55-light" (L3981)

## Source
- `projects/ey-fabric.html` (origin/main)
- Title L6; hero L3239-3301; problem L3304-3330; before/after Configure L3701-3843; Publisher L3864-3967; method "pi" L3979-3996; Fabric Next L4004-4037; footer L4038; tool list script L4068-4075 and L4115-4120; iframe L3981.
