# Form language

## Shapes

| Shape | Means | Examples |
|---|---|---|
| Circle | Time, attention, meeting point | Clock, disc, approval |
| Rectangle | Something made by people: a rule, a record, a screen | Paper, binder, kiosk, booth |
| Arch | An opening | Door, gate |
| Diagonal | Change of level or direction | Light on the floor, split path, roof |
| 18 px square | One piece of data. Comes from the QR module | Node, marker, data in transit |

One large shape per frame, at least a quarter of the height. Everything else is smaller and serves it.

## Corners

- Square by default.
- Curves only when the real object has them: wheels, bodies, arches, clocks.
- No rounded rectangles for decoration. That is what makes an illustration look like a template.

## Strokes

| Name | Width | Use |
|---|---|---|
| Thin | 1.5 px | Interior detail |
| Line | 2 px | Contours, connections |
| Emphasis | 4 px | The relationship that matters now |
| Path | 36 px | A line that becomes ground. People walk on it |

- Color areas define objects, not outlines. Outlines appear only between two objects of the same color.
- Straight ends. Data turns at 90°. Physical paths turn at 45°.

## Shadows

**Shadows are part of this style.** Decided by Federico.

> A shadow is a flat, hard-edged geometric shape, in a darker tone of the palette. No blur, no gradient, no transparency, no soft drop shadow.

Three types:

| Type | How it is built | Use |
|---|---|---|
| Offset | The same shape, moved 24 px right and 24 px down | A layer in front of another: clock, disc, pass |
| Side plane | A parallelogram on the right side | The thickness of an object: stack, kiosk, booth, roof |
| Cast | A parallelogram on the ground, down and to the right | The object touches the floor: person, car, bench |

- Light comes from the left in every frame.
- Every shadow explains depth or layering. If it explains nothing, remove it.
- Interface content inside a screen has no shadow. Only its casing does.
- The shadow tone belongs to the surface that receives it: `warmshade` on mustard, `brickshade` on brick, `shadow` on the light floor, `ink` on petrol.

This wording replaces "no shadows" for this visual language. `motion/customs-direccion-arte/system.md` and `v9-parts/HANDOFF.md` still carry the old rule and were not edited.

## Perspective

- No vanishing-point grid and no 3D. Objects face the viewer and show one side plane.
- The side plane goes right and up, with a slope between 0.5 and 0.6.
- One dramatic diagonal per frame: the light in 01, the staircase in 02, the split path in 03, the roof in 04.
- Depth comes from overlap, scale and tone, in that order.
- The ground line is at y = 852. Foreground feet can go down to y = 936.

## Architecture and objects

1. Keep only the parts that explain how it is used. A post is a roof, a window, a counter and a barrier.
2. Three planes at most: front, side, top or underside.
3. One light opening per building, in mustard or paper. That is where the person is.
4. Exaggerate one proportion, not all of them. In 04 it is the roof.
5. No signs, flags, seals or logos. The post and the car are generic.

## Composition

- One dominant color, one big shape, one person who matters.
- At least a quarter of the frame stays empty, next to the gaze or behind the headline.
- The headline sits on the same margin and baselines in every frame. In 02 it moves to column 8, because the paper fills the left side.
