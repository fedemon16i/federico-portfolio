# Blockchain 3D (page title: EQUS)

Source page: `projects/blockchain.html` (origin/main). The page's own `<title>` and breadcrumb say "EQUS"; the site nav calls it "Blockchain 3D". Naming is inconsistent across the page (see Source).

## Title and one-line summary
- `<title>`: "EQUS — Federico Monroy" (L6)
- Nav label: "Blockchain 3D" (L7058, L7082); breadcrumb: "EQUS" (L7096)
- Eyebrow: "EQUS · Spatial · Oct 2023 — Sep 2024" (L7103)
- H1: "Immersive places you own" (L7104)
- Summary (as written, L7105): "EQUS — a spatial UX concept for immersive 3D maps. The design went from Figma screens to a Spline city to a Unity runtime prototype. Never shipped to production."
- Section label "Codename Spatial" (L7145): "A social experiment: visit 3D spaces, enter an object that holds a map, and leave stories inside it — not a flat pin on a 2D surface." (L7146-7146)

## Role and team
- Not on the page. No role title, no team, no team size.
- Page-level statement: "The project did not ship to production." (L7197)

## Problem (as written)
- "A map with depth — and no clear way to own a place inside it." (L7136)
- "Markers on flat maps do not feel like places you made. Content lived in other apps. Owners could place a pin, but visitors never met the media. The break was between spatial intent and published experience." (L7137)

## Research and method (as written)
- No research section, no interviews, no tests, no data on the page.
- Method as shown: "Figma for screens and prototype flows, Spline for spatial 3D language, Unity for the interaction loop you just played. Each window scales uniformly — full UI always complete." (L7222)
- Demo narrative: "Narrative first, then the interactive prototype. The flow goes Figma → Spline → Unity — screens to spatial to runtime. The project did not ship to production." (L7197)
- Demo steps (L7209-7212): 01 · Onboard: "First contact with the 3D map — swipe gestures, how content is tied to real locations." 02 · Place: "Long-press the street to drop a pin. Address confirmed, pin styled, POI created." 03 · Media: "Empty feed → source picker → iOS gallery → publish. Content attached to the physical place." 04 · Visitor: "Cruise the map as a visitor: discover the pin, tap, watch the media in place."

## Findings (with numbers as written)
- None. The page has no findings and no metrics.

## Decisions and fixes (each with the reason as written)
Constraints section (L7158-7184):
1. "Type over terrain" — "City stays alive under the UI. Headlines and drawers never compete with the mesh for contrast." (L7165-7166)
2. "Drawer owns the bottom" — "While configuring a pin or media, the sheet covers the tab bar so chrome cannot steal the next tap." (L7174-7175)
3. "One continuous loop" — "Place in space, attach media, open as a visitor — without leaving the map for another app." (L7183-7184)

Other decisions on the page:
4. Tool split: Figma for screens and prototype flows, Spline for spatial 3D language, Unity for the interaction loop (L7222). Reason on page: "Each window scales uniformly — full UI always complete."
5. Figma prototype: "Same navigation language as the demo." (L7327, L7451). Prototype connections "link the three key screens" (L7451).
6. Prototype interaction, Figma: "On tap → Destination Frame 2; Animation Smart animate; Easing Ease out" (L7319-7322)
7. Unity POI placement: "long-press → confirm → commit" with "Hold Time 0.55" (L7416, L7425-7432). Reason: not stated; the script names the action "PromptConfirmAddress()" (L7437).
8. Spline: "Spatial massing" for the city (L7375).

## Outcome and results
- "Never shipped to production." (L7105)
- "The project did not ship to production." (L7197)
- No metrics on the page. Nothing is stated as measured.

## Open questions or next steps
- None on the page.

## Tools and stack (as written)
- "Stack used · tap a logo" (L7121)
- Figma — "Screens, flows, and the UI language of the map product." (L7123)
- Spline — "Spatial 3D language and the living city surface." (L7124)
- Unity — "Prototype runtime for interaction and device tests." (L7125)
- Three.js — "Web 3D for the portfolio reenactment of the map." (L7126)
- Script includes three.js r128 from CDN (raw HTML line 8).
- Code sample in page (L7425-7438): Unity C#-style `POIPlacer`, `LongPressOnGround(0.55f)`, `MapsConfirm.Show(lat, lng)`.
- Demo references: "iOS gallery" (L7211).

## Images or media on the page
- Iframe: `blockchain-player.html?embed=1&v=13` (L7198). Caption: "Owner → pin → media → visitor. Prototype player engine." (L7207). No title attribute on the page.
- Mock Figma/Unity/Spline screens built in markup (L7257-7451), e.g. "Megaton Outdoor", "Set Map Pin", "Workout · Yoga".
- One image in script, not visible markup: `<img alt="" src="https://images.unsplash.com/photo-1518611012118-696072aa579a?...">` set in a JS string (raw HTML line 7956). Alt text is empty. No other `<img>` tags.

## Every number on the page
- 00 — section label (L7103)
- Oct 2023 — Sep 2024 — "EQUS · Spatial · Oct 2023 — Sep 2024" (L7103)
- 3D — "3D Owned spatial map" (L7108, L7114)
- POI — "POI Pin + media content" (L7109, L7115)
- 2 — "2 Roles · owner & visitor" (L7110, L7116)
- 4 — "4 Beats in the product demo" (L7111, L7117)
- 02, 02b, 03, 04 — section numbers (L7144, L7158, L7195, L7220); 01 (L7135)
- 01–04 — demo step numbers (L7209-7212)
- 0.55 — "Hold Time 0.55" (L7432); "LongPressOnGround(0.55f)" (L7426)
- Position X 0, Y 1.2, Z 0 and Scale X/Y/Z 1 — inspector mock values (L7368-7369)
- Frame 2 — "Destination · Frame 2" (L7320)
- 3 of 3 — aria labels "1 of 3: Figma", "2 of 3: Spline", "3 of 3: Unity" (raw HTML L7229, L7331, L7379)
- Three.js r128 — CDN script version (raw HTML line 8)
- Note: no numeric claims or metrics about the work.

## Source
- `projects/blockchain.html` (origin/main)
- Title L6; nav L7047-7089; hero L7098-7131; problem L7133-7140; constraints L7158-7190; demo L7193-7215; process/tool list L7218-7256; Unity/Figma notes L7257-7451; footer nav L7472-7483.
- Naming: `<title>` and breadcrumb say "EQUS" (L6, L7096); nav and home say "Blockchain 3D" (L7058; index.html L5380); file name "blockchain".
