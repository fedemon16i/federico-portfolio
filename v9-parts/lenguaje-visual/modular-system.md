# Modular system

How the four frames become a kit for websites, case studies, presentations, onboarding, journeys, infographics, internal tools and public services.

## How it works

1. **Tokens** hold the color. Change one attribute and everything is repainted.
2. **Parts** draw one thing and know nothing about the story.
3. **Scenes** place parts on the grid and tell one story.
4. **Motion** is added on top later. A scene is complete without it.

## Components

"Built" means it is drawn in the frames today. "To do" means it is not drawn yet.

| Family | Component | Parameters | Status |
|---|---|---|---|
| People | `Person` | `joints`, `scale`, `facing`, `light`, `outfit`, `hair`, `holding` | Built |
| | `Pose` | `waiting`, `phone`, `walking`, `deciding`, `collaborating`, `working`, `touching` | Built |
| Vehicles | `Car` | `x`, `scale`, `driver`, `wheelAngle` | Built |
| | `Truck`, `Bus` | Same as `Car` | To do |
| Objects | `Bag`, `Bench`, `Table`, `Stool`, `Clock` | `size`, `tone`. Clock: `elapsed`, 0 to 1 | Built |
| Devices | `Phone`, `Laptop`, `Kiosk`, `Reader` | `content`, `height`, `quietZone` | Built |
| Forms | `Form` | `fields`, `filled`, `status` | Built |
| Documents | `Stack` | `height`, `seed`, `tones` | Built |
| | `Pass` | `rows`, `code`, `perforation` | Built |
| Architecture | `Roof`, `Booth`, `Window`, `Mountain` | `width`, `depth`, `slope` | Built |
| Doors and barriers | `Door`, `Arch`, `Barrier` | `open`, 0 to 1 | Built |
| Nodes | `Node` | `state`: empty, filled, pending | Built |
| Connectors | `Link` | `points`, `width`, `modules` | Built |
| | `Path` | `points`, `branches` | Built |
| | `Tape` | `points`, `progress` | Built |
| Data | `Bars` | `values`, `highlight` | Built |
| | `Line`, `Share`, `Timeline` | `values`, `highlight` | To do |
| Indicators | `State` | `success`, `pending`, `review` | Built |
| Navigation | `Headline`, `Label`, `Caption` | `text`, `tone`, `marker` | Built |
| | `Steps`, `Progress` | `current`, `total` | To do |
| Abstract | `Disc`, `Fork`, `Staircase` | `size`, `tone`, `levels` | Built |
| Shadows | `Offset`, `SidePlane`, `Cast` | `surface`, `length` | Built |

Every component takes a `tone` name, never a color value.

## File layout

What exists today:

```
v9-parts/lenguaje-visual/
  art-direction.md … modular-system.md
  01-human-interaction.html  .png     Option 1
  …
  option-2/                           The same frames in Option 2
  figures/                            Three silhouettes, SVG
  source/                             lib.mjs builds the parts, one file per frame
```

What the kit would look like after approval:

```
visual-language/
  tokens/     color.css  type.css  grid.ts  motion.ts
  parts/      people/  vehicles/  objects/  devices/  documents/
              architecture/  connectors/  data/  states/  labels/
  scenes/     human-interaction  digital-transformation  connected-systems  customs-mobility
  motion/     arrive  draw  travel  data  leave
```

React, inline SVG and GSAP, as the brief asks. The current portfolio has no React. The parts are plain functions that return SVG, so they can be used with or without it.

## How each case picks its color

1. **Choose the world.** One dominant color for the main scene: petrol, paper, mustard or brick. Neighboring cases do not repeat it.
2. **Place the brand accent.** The color of each case appears in one object, at most 5 % of the frame. It never replaces red or green.
3. **Keep the meanings.** Red is pending, green is the result, the mustard coat is the person.
4. **Leave the product screens alone.** They keep their own color and type.

Proposal, to be confirmed:

| Case | World | Where the accent goes |
|---|---|---|
| EY Fabric | Petrol | One field of the form |
| Chek | Paper | The card |
| DollarCity | Mustard | The price label |
| Customs ES | Brick | The barrier |
| Blockchain | Petrol | One block |
| Second Brain | Paper | One note |

If the brand color is close to red or green, as in DollarCity and Customs, it goes only on the brand object. State marks keep their square shape, so they do not get confused.

## Responsive

- Above 960 px: full scene.
- 720 to 960 px: same scene, labels move to real text under it.
- Below 720 px: a vertical crop with the person, the big shape and the headline. It is a new composition, not a reduction. To do.

## What needs approval

1. The direction: the story in four frames and the way people are drawn.
2. The palette: Option 1 or Option 2.
3. The first animation. Recommendation: 04, because its storyboard is already written.
4. The color proposal per case.
