# Design direction: one sentence, five endings

Prototype: `design-opus/home.html`. It uses `ds/tokens.css`, `ds/ds.css` and the live screens in `ds/`.

## The concept

Federico's projects look unrelated: a wallet, an internal catalog, a video tool, a 3D map, a customs office. They share one thing. In each, people got stuck at a specific place, and he found it. So the home is not a gallery. It is a sentence that five projects finish:

> People got stuck... at the identity check, on one form field, waiting for a video, outside a flat map, at the customs gate.

The list is the navigation, the positioning and the proof at the same time. It cannot be reused on someone else's portfolio.

## What the home says in five seconds

1. What he does: "I find where people get stuck and design the way through."
2. Who he is: Senior Product Designer, remote, Córdoba, and his most recent work in AI for a fintech company.
3. Evidence: five places, each with its client and its outcome on the same line.
4. That he builds: the screen on the right works. Press the button.

## Navigation

**Desktop.** One surface. The list stays on the left. The project, its reading depth and a working screen are on the right. Choosing a project never leaves the page, so comparing two costs one click or one arrow key. Selection is by click or keyboard, not by hover: on the way from the list to the screen the mouse crosses other rows, and hover would change the project.

**Phone.** The sentence, the five endings and the contact actions fit in the first screen, including 320 x 568. A project opens in a sheet over the list. The close button, the depth switch and "Next" stay in view, and the phone's back gesture closes the sheet instead of leaving the site.

**Links.** Every view has an address, such as `#at=ey.decisions`. Federico can send a head of design straight to the decisions of one project.

## Reading depths

| Depth | For | What it holds |
|---|---|---|
| Result | Recruiters | One figure, one paragraph, his role |
| Decisions | Heads of design | Two decisions: what was seen, then what was chosen |
| Build | Engineers | Rules, states and events, plus the components in the running screen. Picking one outlines it. Token values are read from the page, not typed |
| Full read | Curious readers | Scroll down. The five cases open, then method and experience |

The depth stays selected when the project changes. The full read is the source: it is plain HTML and works without JavaScript. The panel lifts its text from there, so there is one copy to maintain.

## Visual choices

- **The page has no color.** White, ink and one gray. Color comes only from the project on screen, through its design system tokens, so changing project changes the whole stage.
- **One typeface for Federico's voice**, DM Sans, already in the system. Each live screen keeps the typeface of its product.
- **The portfolio is one more product of the system**: a `data-ds="home"` block of values, with no new component library.
- **Motion has one job**: the project preview arrives with the spring curve, grows slightly past its size and settles. Changing depth moves only the text. With reduced motion, nothing animates.
- **No cards for projects.** Rows and rules are enough. The only framed object is the product.

## Removed from v2, and why

- **Skill names as titles** ("Product design", "Behavioral analytics"). Any portfolio could say them.
- **The depth switch before choosing a project.** It asked for a decision before there was anything to read. It now sits next to the text it changes.
- **The separate project view**, with tabs, arrows, a project bar and step dots. Four ways to move became two: pick a project, pick a depth.
- **Preview on hover, and the demo that played by itself.** The screen now waits for the visitor.
- **The fixed page with no scroll.** People who want to read can scroll.
- **The custom scenes.** The screens in `ds/` replace them. One was added, the Chek identity check, made with existing components.
- **The 34% drop at the Chek identity check.** The Chek case page does not support the figure.

Compared with the public site, the Projects dropdown is gone (the list replaces it), and About and Design System moved to the footer.

## Not decided yet

- The home is light only. The public home has a light and dark toggle.
- "Case page" and "Prototype" open the current public pages, which still have the old look.
- Forecast is only in Experience. It has no outcome to show.

## Facts to confirm before publishing

1. DollarCity: the resume says telemarketer workflows, the case page says fraud reviewers. This prototype follows the case page.
2. EY Fabric: 66% to 18% is on the case page but not in the resume. Confirm it is measured and can be public.
3. Customs: the ~$500K expansion is in the resume but not on the case page.
4. Darwoft and Globant: dates and wording come from the unpublished resume draft. The linked resume page may show older dates.
5. Chek: 11 events before launch comes from v2.
