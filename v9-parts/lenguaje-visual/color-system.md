# Color system

**Open decision. Federico chooses. Both options are drawn in full so the choice is visual.**

| Frame | Option 1 | Option 2 |
|---|---|---|
| 01 | ![Option 1, frame 01](01-human-interaction.png) | ![Option 2, frame 01](option-2/01-human-interaction.png) |
| 02 | ![Option 1, frame 02](02-digital-transformation.png) | ![Option 2, frame 02](option-2/02-digital-transformation.png) |
| 03 | ![Option 1, frame 03](03-connected-systems.png) | ![Option 2, frame 03](option-2/03-connected-systems.png) |
| 04 | ![Option 1, frame 04](04-customs-mobility.png) | ![Option 2, frame 04](option-2/04-customs-mobility.png) |

To compare in the browser, open any frame with `?palette=1` or `?palette=2`.

## The two options

- **Option 1** keeps the five approved colors and adds warm tones.
- **Option 2** adopts the new palette from the brief and adds the tones it needs.

| Token | Role | Option 1 | Option 2 |
|---|---|---|---|
| `paper` | Base. Ground, screens, objects | `#F4F2ED` approved | `#EDE6D2` brief |
| `ink` | Text, hair, deepest shadow | `#171A1C` approved | `#100A22` brief |
| `field` | Large deep areas | `#17313F` approved | `#354A76` brief |
| `mist` | Quiet line. Never text | `#A6A7A2` approved | `#A9B4C9` light blue |
| `valid` | Success, and only success | `#257F6A` approved | `#68A98B` brief |
| `onvalid` | The mark on the green square | `#F4F2ED` | `#100A22` |
| `attention` | What is pending | `#D93D2B` brief | `#D93D2B` brief |
| `warm` | Mustard. The person, light | `#DDA23F` | `#E0A93F` |
| `brick` | Terracotta. Warm world | `#AE5038` | `#A54B32` |
| `plane` | Second blue. Middle planes | `#3E5F6B` | `#6C82AE` |
| `shade` | Paper in shade, floors | `#DDD6C6` | `#D3C8AC` |
| `skin` | Skin, first tone | `#C98D69` | `#CE9270` |

Shadow tones. Each one belongs to a color and is never used alone:

| Token | Shadow of | Option 1 | Option 2 |
|---|---|---|---|
| `shadow` | `shade` | `#BDB39C` | `#B5A985` |
| `warmshade` | `warm` | `#B57A2A` | `#B9802C` |
| `brickshade` | `brick` | `#843727` | `#7A3424` |
| `skinshade` | `skin`, and the second skin tone | `#A2674A` | `#A66B50` |

## Four jobs

| Job | Tokens | Rule |
|---|---|---|
| Build the world | `paper`, `field`, `brick`, `shade`, `plane` | One of them dominates each frame |
| Direct attention | `attention`, `warm` | Red marks what is pending. Mustard marks the person |
| Report a state | `valid`, `attention`, `warm` | Always with a shape or a word, never color alone |
| Set hierarchy | `ink`, `paper` | Text is only ink or paper |

## Ratios

These are targets, judged by eye. They were not measured on the frames.

- **60 %** dominant color. Petrol in 01, paper in 02, mustard in 03, brick in 04.
- **30 %** two supporting colors.
- **8 %** ink and paper, for text and structure.
- **2 to 5 %** red and green. If red covers more, it stops meaning something.

In frame 03 mustard is the world, so the person stands in front of a paper disc.

## States

| State | Color | Shape | Where |
|---|---|---|---|
| Success | `valid` | Filled square with a check, on `paper` | 02, 03, 04 |
| Pending or blocked | `attention` | Solid block, slice or stripe | All four |
| Under review | `warm`, or a red edge on the document | A person with a document. Never a cross or an alarm | 03 |
| Possible, not used | `mist` | Thin line, open node | Reserved |

Green never sits directly on brick or red: both have a similar brightness, so it would be hard to see with color blindness. That is why the check always sits on paper.

## Contrast

| Pair | Option 1 | Option 2 | Use |
|---|---|---|---|
| Ink on paper | 15.6 | 15.5 | Any text |
| Ink on mustard | 7.8 | 9.1 | Any text |
| Paper on field | 12.1 | 7.0 | Any text |
| Paper on brick | 4.7 | 4.6 | Any text |
| Green on paper | 4.3 | **2.2** | Not for small text. Option 2 needs an ink check |
| Red on paper | 4.0 | 3.6 | Shapes and large text |
| Red on field | 3.0 | **1.9** | Option 2 needs paper or ink around the red |

## Recommendation: Option 1

1. **The site stays whole.** The site direction, the style proof and Customs already use those five colors. Option 2 means repainting them, or living with two backgrounds side by side.
2. **States read better.** The approved green reaches 4.3 on paper. The new green reaches 2.2.
3. **The warmth is already there.** Mustard, terracotta and the intense red do that work in both options.

**What you give up:** Option 2 is warmer in the empty areas, and its blue is more luminous and more retro. If this language will live mainly outside the portfolio, Option 2 is a good choice.

The drawing does not change between options. Only the token values change.
