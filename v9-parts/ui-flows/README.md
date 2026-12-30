# UI flows

The product flows of the six cases, step by step. Vanilla HTML, CSS and JS. No build and no dependencies, except a local copy of Three.js for the Blockchain map.

Open `index.html`. For the live 3D map, use a local server (`python3 -m http.server` in this folder). From a file, the map shows still pictures.

## How a flow is built

| File | What it does |
|---|---|
| `assets/data/<case>.js` | The content: every flow, step and screen of one case |
| `assets/kit.js` | The parts of the reconstructed screens (`K.app`, `K.tb`, `K.btn`, `K.gate` and others) |
| `assets/flows.js` | The stepper and the index |
| `assets/flows.css` | The page, the frames and the kit. Each case only changes tokens |
| `assets/world.js` | The 3D city and places, copied from `v9/js/world.js` |
| `assets/captures.js`, `assets/img/` | The real captures and their sizes, and the stills of the map (`w-*`) |
| `flows/<case>/<flow>.html` | One thin page per flow, written by `tools/pages.js` |

A step has a name, a one-line caption with one key word, and a screen:

```js
{ n: 'Filters', cap: 'dc-filters', box: [38, 128, 566, 404], say: 'Every filter, on *one screen*.' }   // real capture
{ n: 'Sent', v: () => web('My requests', ...), say: 'It arrives *complete*.', vals: [['State', 'Sent', 'ok']] } // reconstructed
```

- `*word*` is the key word. `[[term|definition]]` is a tooltip.
- `vals` are the values beside the screen. The tone is `ok`, `warn` or `bad`, only for a state.
- `more` opens a dialog. `tr` translates the words of a screen in Spanish.
- `box` is the place to press on a capture. `crop` is the part to read on a phone.
- In a reconstructed screen, pass `1` as the last argument of one part: that part goes to the next step. The rest is drawn, not interactive.
- `bg` puts the 3D world behind the screen: `city`, `pin`, `post`, `place` or `unity`.
- `was: 1` marks the product before the change.

## Add a flow

1. Add `UI.flow('<case>', '<flow>', { g, t, does, dev, steps })` in `assets/data/<case>.js`. The order in the file is the order in the index.
2. For a real capture, put the WebP in `assets/img/` and its size in `assets/captures.js`.
3. Run `node tools/pages.js`. It writes the pages again and prints the counts.
4. Check it at 320, 390, 768 and 1440 px, in light and dark, and update `inventory.md`.

## What is real

- **Chek** and **DollarCity**: some steps are real captures. `inventory.md` lists each one. `dc-mine` has my design notes in red.
- **EY Fabric**: reconstructed. The real screens are confidential.
- **Customs El Salvador**: reconstructed. The archive has no captures. The procedure is on the web, the boarding pass on the phone, and a scanner reads it at the border.
- **Blockchain 3D**: reconstructed over the 3D map. The clips and photos are real and made by other people: `assets/media/CREDITS.md`.
- **Second Brain**: reconstructed and qualitative, from the brief. It never names the client or the reference product.

The stage of each step says “Real capture” or “Reconstructed”. All the names, amounts and dates inside the reconstructed screens are examples.

## To confirm

- The severity of each finding in Second Brain, and if the name can be public.
- Chek onboarding, “about 20 % better”: an approximate figure, without its period.
- EY, “about 45 points”: the same figure as the case. The bars show the difference, not the exact values.

Licenses: Archivo and IBM Plex Mono (OFL), Phosphor icons (MIT), Three.js (MIT).
