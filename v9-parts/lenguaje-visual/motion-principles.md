# Motion principles

**Proposal. Nothing is animated yet, so no timing here has been seen in motion.**

Precise and cinematic. Every movement means something. If it means nothing, it does not move.

## Rule 1. Motion never competes with the screen

The animation explains around the interface. The screen is the focal point.

1. **Its own layer.** Motion lives behind the screen, in the margin or on the floor. Never on top.
2. **A quiet zone.** Nothing moves across the content of a screen. Keep 24 px free around it. The only exception is its own connector, which touches the casing and stops.
3. **Point, connect, step back.** The motion leads to the screen, links it and then goes still or turns quiet.
4. **One at a time.** While someone reads a screen, nothing else moves. While something moves, the screen does not change.
5. **Real product screens keep their own colors and type.** The illustration does not enter them.

| Frame | The screen | How the frame respects it |
|---|---|---|
| 01 | The phone | Nothing passes in front of it. Empty space on its left |
| 02 | The kiosk | The tape stops at the casing. The hand touches the edge, not the content |
| 03 | The tool | Two lines stop at the casing |
| 04 | The pass and the reader | The code travels above both. Nothing crosses the QR |

## Meaning

| Movement | Means | In the frames |
|---|---|---|
| Growing | Relevance | The disc in 03 |
| A connecting line | Relationship | The link in 04, the lines in 03 |
| Color change | State change | Red to green in 02 |
| A person who stops | Friction | 01, 03 |
| An opening | Enablement | The door in 01, the barrier in 04 |
| A transformation | Process change | The stacks in 02 |
| A bifurcation | Decision | The path in 03 |

## Easing

The five approved Customs curves. None goes past its target.

| Name | cubic-bezier | Use |
|---|---|---|
| `arrive` (`llegada`) | (0.16, 1, 0.3, 1) | Text and shapes that enter |
| `draw` (`trazo`) | (0.65, 0, 0.35, 1) | Lines and masks |
| `travel` (`recorrido`) | (0.45, 0, 0.15, 1) | People, vehicles, barriers, camera planes |
| `data` (`dato`) | (0, 0, 1, 1) | Data along a line. Constant speed |
| `leave` (`salida`) | (0.7, 0, 0.84, 0) | What goes away |

The portfolio cards use a small bounce. This language does not.

## Durations

| What | Time |
|---|---|
| Node or marker | 0.2 s |
| Text reveal, with a mask | 0.8 s |
| Line | 0.5 to 1.8 s, at 900 px/s |
| Shadow | Same time as its object. Never later |
| Door, barrier, plane | 1.2 s |
| Change of posture | 0.8 to 1.2 s |
| Person crossing the frame | 3 to 5 s |
| Vehicle | 2.6 to 3.6 s |
| Pause after an important change | 0.8 to 1.4 s |

- Stagger of 0.12 s inside a group, in reading order.
- Two important movements at the same time, at most.
- Start with the line, then the text.

## Parallax

Horizontal movement of each plane when the camera moves 100 px:

| Plane | Moves | Example |
|---|---|---|
| Sky or wall | 0 px | Petrol wall |
| Background | 20 px | Volcano, arch |
| Architecture | 50 px | Post, clock |
| Action | 100 px | Person, vehicle, path |
| Foreground | 130 px | Pass |
| Headline, labels and screens being read | 0 px | They do not drift |

Lateral movement only, 120 px at most. Scale changes between 1 and 1.08.

## People

- Move the joints, not the whole drawing. The hip leads, then the trunk, then the arm, with 0.08 s between them.
- A person who waits is almost still: one heel, every 2.4 s.
- Eyes and head arrive before the hand.

## Reduced motion

With `prefers-reduced-motion`, the piece shows its final frame, which must explain the story alone. These four frames are that test.
