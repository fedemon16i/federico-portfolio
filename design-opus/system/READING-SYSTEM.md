# Reading system for case pages

Working example: `case-dollarcity.html`. Shared parts: `reading.css` and `reading.js`. The values are the same as in `design-opus/home.html`.

## 1. Three depths, one page

| Depth | Reader | What they get | Cost |
|---|---|---|---|
| Skim | Recruiters | The result, then a four-step animated pass | 15 seconds, no clicks |
| Explore | Curious readers, other designers | The screens of the case, working, in an index | As long as they want |
| Read in full | Heads of design | Problem, research, roles, decisions, result, what is open | 3 minutes |

| Choice | Reason |
|---|---|
| The three are stacked in this order, not hidden in tabs | Someone who only scrolls still sees everything |
| A sticky bar with three anchors, each with its cost | People choose by the time they have |
| The result sits beside the title, large, in the product's color | It is the only strong emphasis on the first screen |
| The full case is plain HTML | It can be read without JavaScript and by search engines |

**Moving between depths.** Every link goes to a specific place, not to the top of a section.

- Skim to Explore: "See it before" and "See it now" open the matching screen.
- Read to Explore: each decision links to its screen. On a wide page, "Back to where you were reading" returns to the same link. On a phone, closing the sheet does it.
- Explore to Read: "Why it is like this" goes to the decision behind that screen.
- Any screen can be sent as a link, for example `#see=queue`.

## 2. Skim: the summary

The four lines are always visible. The scene illustrates them, so nobody has to wait to read.

| Order | Step | Duration | What moves | Easing |
|---|---|---|---|---|
| 1 | Problem | 3.4 s | Three windows pile up, 0.6 s apart. Then the 8 minute line | Spring, 0.55 s each |
| 2 | Finding | 3.8 s | 18 points appear, 40 ms apart. Four light up at 1.1 s and get their names | Spring, 0.35 to 0.5 s |
| 3 | Fix | 4.8 s | One panel replaces the windows. The four states arrive in turn, 0.8 s apart, and the bar fills | Spring. Bar: ease-in-out, 1.4 s |
| 4 | Result | 2.6 s | The "after" bar shrinks to about half of "before" | Spring, 0.9 s |

Total: 14.6 s. Spring is `cubic-bezier(.34,1.32,.64,1)`.

| Choice | Reason |
|---|---|
| It starts when 45% of the scene is visible, and stops when it is not | Nobody misses it, and it never runs unseen |
| Pause, Skip to the result, Replay | Movement over 5 seconds needs a pause (WCAG 2.2.2) |
| Each line is also a button | A reader can go back to one step without replaying all of it |
| The line above each step is the clock | When its animation ends the next step starts, so pause can never get out of step |
| The normal style is the last frame | With reduced motion or no JavaScript, the page shows the result and Replay is disabled |
| Bars show only "before" and "about half" | The case supports that proportion and nothing finer |

## 3. Explore: the index and the open screen

**Groups follow the work, not the product menu.** For DollarCity: Before, Find the case, Get the video, Review and decide, Who sees what. Reason: a visitor does not know the product's menu, but can follow a job.

**Search** looks at the name, the description, the group and a short list of extra words for each screen ("void" finds Video and receipt). Every word typed must match. A live count says how many are left, and an empty result offers "Show all screens". Reason: visitors remember a detail, not our name for the screen.

**The filter is the finding.** The chips are the four waits of the case, each with its number of screens. Reason: a generic filter such as "mobile" says nothing, and this one repeats the argument of the case.

**Opening a screen**

- From 1000px, it opens beside the index. Reason: comparing two screens costs one click.
- Below 1000px, it opens in a sheet with Previous and Next at the thumb. Escape, the close button and the phone's back gesture close it and return to the same row. Reason: it is what projects do on the home.
- Previous and Next follow the order of the work, inside the current search.
- Keyboard: arrows move along the index, Enter opens the screen and moves the focus to its title. Down arrow in the search field goes to the first match.

**Where a screen comes from.** If it exists in `ds/catalog.js`, that one runs. If not, a `<template id="s-name">` in the page, built with `ds-` components and marked `TODO: from inventory`. Reason: a screen can move into the design system later without touching the page.

## 4. Try it

| Part | Rule | Reason |
|---|---|---|
| Strip | Above the screen: "Try it", the steps, Reset | It is read before the screen, and Tab reaches it first |
| Hint | A small "Try it" label on the edge of the element that comes next | It says where, and moves as steps are done |
| Color | Ink, the page's own voice | Nobody takes it for part of the product |
| Motion | It arrives once and stays still | A pulsing hint competes with the screen |
| Length | Two or three steps | It ends in under half a minute |
| Progress | A step is done when the visitor does it, in any order | There is no "next" button to press without trying |
| Ending | One sentence with what the visitor just felt | The point is the finding, not the interaction |
| Reset | Rebuilds the screen, clears the steps, focus on step 1 | It always leaves a clean start |

**Keyboard.** The current step is a button. Pressing it moves the focus to the element. All elements are native controls. **Touch.** The same button scrolls to the element, and targets are 44px high. **Screen reader.** Each step done and the ending are announced. The hint is hidden from it because the strip says the same.

A hold (as in Chek and Blockchains) uses the same parts. The step says "Hold for one second", and the keyboard version is holding Space or Enter.

The first two screens to try are a pair. In "One case, three tabs" the store disappears when the tool is opened again. In "Search filters" it stays. That is the case, felt in four actions.

## 5. Between cases

- The page ends with the sentence of the home: "People also got stuck", and the other four endings with their results. Reason: the visitor already knows how to read it.
- The first ending is larger and marked as the next case. Reason: one suggestion is easier to follow than four equal ones.
- The order is the order of the home. The arrow with Federico's name, top left, returns to the list.
- For now these links open `home.html`, because the other case pages do not exist yet.

## 6. Making the next case

1. Copy `case-dollarcity.html` and change `data-ds` in the scene, the two result figures, the panel and the sheet.
2. Write the four lines of the skim before anything else. If the result cannot be stated in one line, the case is not ready.
3. Draw the scene with the case's own objects. The clock and the controls are shared, the drawing is not.
4. Name the filter chips after the findings.
5. List the screens in the index, and give each one its steps and its closing sentence in the call to `Reading()`.

## 7. Facts to confirm

1. The case page says 8 minutes "per fraud case" in its title and "per session before first clip" in its text. This page uses the second.
2. The case page has directives with no access to video. The original board "Types of users" gives them access. This page follows the case page.
3. The resume and the home mention telemarketers. The case page does not, so this page speaks only of fraud reviewers.
4. The 18 friction points are credited to shadowing in one place and to the heuristic audit in another. This page names both.
5. "I do not have it separated by role", in What is still open, is written in Federico's voice and needs his approval.
6. The options for classifying a sale are placeholders. The original board shows the lists closed.
