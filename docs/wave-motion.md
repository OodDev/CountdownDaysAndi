# Wave motion (card 268)

How the shore on `cards/268.svg` moves, how the editor works, and how edited values get into the card. Reusable for any beach card.

## Parts

All values are card units (viewBox 360 × 640). Positive is down (towards the viewer), negative is up (towards the sea). Loop: **6 s**.

| Part | In the SVG | What moves |
|---|---|---|
| Bubbles (foam) | `<g class="surf">`, ~170 white circles along the shore curve | `translate` y |
| Sideways drift | `<g class="sway">` inside `surf` | `translate` x, ±10, own 13 s loop |
| Popping bubbles | `circle.fz` | scale and opacity, own timings |
| Wet sand | `<g class="wet">` with one stroked path on the sand curve | `translate` y and `stroke-width`, always fully opaque |
| Top sand | `path.tsand` (palest sand) | `translate` y |

Sand curve: `M-10 452C80 420 280 416 370 448`.

Layer order, back to front: sea, sand, wet sand, bubbles, grass, crab, umbrella, peacock. (The top sand path is the first sand path.)

## Keyframes, as set in the editor

`foam` = bubbles y. `top` / `bot` = the two edges of the wet sand, relative to the sand curve (equal values = no line). `sand` = top sand y.

| t (s) | foam | wet top | wet bot | sand |
|---|---|---|---|---|
| 0.00 | -7 | -4 | -12 | -5 |
| 0.75 | -5 | -7 | -9 | -8 |
| 1.18 | -2 | -6 | -7 | -7 |
| 1.50 | 0 | -6 | -6 | -4 |
| 2.25 | 5 | -2 | -2 | 0 |
| 3.00 | 7 | 0 | 0 | 0 |
| 3.75 | 5 | 0 | -2 | 0 |
| 4.50 | 0 | -1 | -5 | -1 |
| 5.25 | -5 | -2 | -9 | -5 |

```json
[{"t":0,"foam":-7,"top":-4,"bot":-12,"sand":-5},{"t":0.75,"foam":-5,"top":-7,"bot":-9,"sand":-8},{"t":1.18,"foam":-2,"top":-6,"bot":-7,"sand":-7},{"t":1.5,"foam":0,"top":-6,"bot":-6,"sand":-4},{"t":2.25,"foam":5,"top":-2,"bot":-2,"sand":0},{"t":3,"foam":7,"top":0,"bot":0,"sand":0},{"t":3.75,"foam":5,"top":0,"bot":-2,"sand":0},{"t":4.5,"foam":0,"top":-1,"bot":-5,"sand":-1},{"t":5.25,"foam":-5,"top":-2,"bot":-9,"sand":-5}]
```

- **Bubbles:** highest at 0 s, lowest at 3 s.
- **Wet sand:** widest as the bubbles are up, gone as they reach the bottom, back as they retreat. Drawn as a stroke: centre = `(top+bot)/2`, width = `|top−bot|`.
- **Top sand:** rises early in the loop, rests in the middle, dips up again before the end.

## Ease in and out

Applied to all three parts, so they stay in step. The card holds the result as 61 evenly spaced keyframes per part, played `linear`.

1. **Rest at peaks and troughs.** A periodic monotone cubic (PCHIP) runs through the keyframes above. Its slope is zero at every highest, lowest and flat point, so each part slows into the turn and starts off gently, and passes through the other points without stopping.
2. **Linger at the top.** Time is then warped: `u = θ − a·sin θ − (a/2)·sin 2θ`, with `a = 0.3`, `θ = 2π·t/6`. Speed is 40 % at 0 s (most up, towards the sea), unchanged at 3 s (most down), up to about 130 % between.

The card holds the warped result, so the raw keyframes can only be recovered from this file.

## The editor

`showcase/keep/wave-editor.html`. Serve the project (`python3 -m http.server 4180`) and open `/showcase/keep/wave-editor.html`.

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
