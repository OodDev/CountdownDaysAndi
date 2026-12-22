# Wave motion (card 268)

How the shore on `cards/268.svg` moves, how the editor works, and how edited values get into the card. Reusable for any beach card.

## Aim

Build a wave motion on a beach card. Usable as the brief for the next one:

> The shore should behave like real water. Bubbly foam washes up the sand and back towards the sea, with a little sideways drift, slow and smooth, never a sudden jerk. A line of wet sand appears behind the bubbles as they retreat and is gone when they are furthest down. The top sand, the wet sand and the bubbles each move on their own, set keyframe by keyframe in an editor. Ease in and out at the highest and lowest points, and linger longest at the top, towards the sea. Flat fills only, no gradients.

## Parts

All values are card units (viewBox 360 × 640). For `translate` y, positive is down (towards the viewer), negative is up (towards the sea). For x, positive is right.

| Part | In the SVG | What moves | Timing |
|---|---|---|---|
| Bubbles (foam) | `<g class="surf">`: 120 solid white circles along the shore curve, 46 hollow popping ones above them | `translate` y | 6 s wave loop |
| Sideways drift | `<g class="sway">` inside `surf` | `translate` x | own 13 s loop |
| Popping bubbles | `circle.fz` | scale and opacity | own 1.8 to 3.4 s each, random delays |
| Wet sand | `<g class="wet">`, one stroked path on the sand curve | `translate` y and `stroke-width`, fully opaque | 6 s wave loop |
| Top sand | `path.tsand` (palest sand, the first sand path) | `translate` y | 6 s wave loop |
| Water | `<g class="drift">` wave bands and white dashes | `translate` x, ±18 | own, 5.5 to 11 s each way |

Sand curve: `M-10 452C80 420 280 416 370 448`. The bubbles are scattered along `M-40 449C60 414 280 408 400 442`, just above it.

Layer order, back to front: sea, top sand, lower sands, wet sand, bubbles, grass, umbrella, peacock, crab, leaves.

## How each layer moves

Each layer has its own `@keyframes` and can be changed without touching the others. The three wave layers share the 6 s length, so they stay in step. The others run on their own lengths, so the whole picture rarely repeats exactly.

- **Bubbles (`surf`):** from 7 up at 0 s to 7 down at 3 s, and back. One smooth rise and fall.
- **Wet sand (`wetm`):** widest (about 8) at about 5.6 s, as the bubbles get back to the top. Thins as they start down, is gone from about 2.3 to 3 s, then returns as they retreat. Its middle sits between 8 above the sand curve and on it.
- **Top sand (`tsand`):** rises to 8 at about 1.1 s, sinks back, rests level for the middle of the loop, then rises again towards the end. It does not follow the bubbles.
- **Water:** each band and dash group slides left and right on its own, `ease-in-out infinite alternate`. Nearer waves are faster (9, 7, 5.5 s).

### Sideways drift

The whole foam band slides together, on top of its up and down movement. 13 s does not divide into the 6 s wave, so the bubbles never retrace the same path.

| % of 13 s | 0 | 27 | 52 | 78 | 100 |
|---|---|---|---|---|---|
| x | 0 | 10 | -4 | -10 | 0 |

```css
.sway{animation:sway 13s ease-in-out infinite}
@keyframes sway{0%,100%{translate:0 0}27%{translate:10px 0}52%{translate:-4px 0}78%{translate:-10px 0}}
```

It is nested inside `surf`, so the two `translate`s add up.

## Keyframes, as set in the editor

`foam` = bubbles y. `top` / `bot` = the two edges of the wet sand, relative to the sand curve (equal values = no line). `sand` = top sand y.

| editor t (s) | on the card (s) | foam | wet top | wet bot | sand |
|---|---|---|---|---|---|
| 0.00 | 0.00 | -7 | -4 | -12 | -5 |
| 0.75 | 1.12 | -5 | -7 | -9 | -8 |
| 1.18 | 1.47 | -2 | -6 | -7 | -7 |
| 1.50 | 1.72 | 0 | -6 | -6 | -4 |
| 2.25 | 2.30 | 5 | -2 | -2 | 0 |
| 3.00 | 3.00 | 7 | 0 | 0 | 0 |
| 3.75 | 3.70 | 5 | 0 | -2 | 0 |
| 4.50 | 4.28 | 0 | -1 | -5 | -1 |
| 5.25 | 4.88 | -5 | -2 | -9 | -5 |

The easing below changes *when* each moment happens, not its values: the second column is when it shows on the card.

```json
[{"t":0,"foam":-7,"top":-4,"bot":-12,"sand":-5},{"t":0.75,"foam":-5,"top":-7,"bot":-9,"sand":-8},{"t":1.18,"foam":-2,"top":-6,"bot":-7,"sand":-7},{"t":1.5,"foam":0,"top":-6,"bot":-6,"sand":-4},{"t":2.25,"foam":5,"top":-2,"bot":-2,"sand":0},{"t":3,"foam":7,"top":0,"bot":0,"sand":0},{"t":3.75,"foam":5,"top":0,"bot":-2,"sand":0},{"t":4.5,"foam":0,"top":-1,"bot":-5,"sand":-1},{"t":5.25,"foam":-5,"top":-2,"bot":-9,"sand":-5}]
```

Wet sand is drawn as a stroke: centre = `(top+bot)/2`, width = `|top−bot|`.

## Ease in and out

Applied to all three parts, so they stay in step. The card holds the result as 61 evenly spaced keyframes per part, played `linear`.

1. **Rest at peaks and troughs.** A periodic monotone cubic (PCHIP) runs through the keyframes above. Its slope is zero at every highest, lowest and flat point, so each part slows into the turn and starts off gently, and passes through the other points without stopping.
2. **Linger at the top.** Time is then warped: `u = θ − a·sin θ − (a/2)·sin 2θ`, with `a = 0.3`, `θ = 2π·t/6`. Speed is 40 % at 0 s (most up, towards the sea), unchanged at 3 s (most down), up to about 130 % between.

The card holds the warped result, so the raw keyframes can only be recovered from this file.

## Tried and dropped

- Two solid foam lines: replaced by bubbles.
- Stretches of foam swaying separately at uneven times: looked jerky.
- A sheet of water retreating with the foam over a fixed wet band: reverted.
- The foam moving in an oval: reverted.
- A wet line that faded in and out by opacity: replaced by a width that grows and shrinks, always opaque.

## The editor

`showcase/keep/wave-editor.html`. Serve the project (`python3 -m http.server 4180`) and open `/showcase/keep/wave-editor.html`.

It opens with the keyframes above, unless your browser has saved edits of its own.

**How it is built**

- One static page, no libraries. It fetches `cards/268.svg` and puts it inline, cropped to the shore.
- It takes over the three moving parts: removes the classes `surf`, `wet` and `tsand` so the card's own animation stops, then sets `transform` on the bubbles and sand, and redraws the wet sand as a filled band between `top` and `bot`.
- Every other animation is paused and set to the same `currentTime`, so the picture matches the moment shown.
- Keyframes are a sorted list `{t, foam, top, bot, sand}`, `t` in ms, saved in `localStorage` (`wave268all`).

**Controls**

- **Play / Pause:** Pause freezes where it is.
- **Change a slider or drag** between moments: adds a moment at that time. On a moment: edits it.
- **Layer buttons** (Bubbles, Wet sand, Top sand): choose what dragging moves. For wet sand the nearer edge moves.
- **Delete this moment**, **Copy values** (JSON, `t` in seconds).

The editor plays at an even speed between moments; it does not show the easing. Check that on the card.

## Putting values into the card

Bake the copied JSON with the two steps above into `@keyframes surf`, `wetm` and `tsand` in the SVG:

- `surf`: `translate:0 {foam}px`
- `wetm`: `translate:0 {(top+bot)/2}px; stroke-width:{|top−bot|}px`
- `tsand`: `translate:0 {sand}px`

`.surf`, `.wet` and `.tsand` use `animation: … 6s linear infinite`. The card's `prefers-reduced-motion` rule turns them all off.
