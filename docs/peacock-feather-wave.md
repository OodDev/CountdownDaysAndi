# Saved effect: Peacock feather wave

Reference: `cards/386.svg`. Ask for it by name ("add the feather wave to card N").

## What it looks like

The open fan moves like a slow ripple. Each feather sways a few degrees around the root of the fan, a little later than its neighbour, so the movement travels across the fan. As it passes, the eyespot swells and brightens. A real peacock vibrating its fan is called train-rattling; this is a gentler, storybook version.

## Values

| | |
|---|---|
| Sway | -2.6° to 2.6° around the fan root (`14px -66px` in the peacock group) |
| Cycle | 3.3 s, ease-in-out |
| Delay between feathers | 0.22 s (15 feathers) |
| Shimmer | eyespot scale 1 → 1.2, brightness 1 → 1.35, peak at 75% of the cycle |

## CSS

Inside the card's `<style>`, before the reduced-motion rule:

```css
.plume{animation:plume 3.3s ease-in-out infinite;transform-origin:14px -66px}@keyframes plume{0%,100%{rotate:-2.6deg}50%{rotate:2.6deg}}
.shim{animation:shim 3.3s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes shim{0%,55%,100%{scale:1;filter:brightness(1)}75%{scale:1.2;filter:brightness(1.35)}}
```

## One feather

The rib and its eyespot sway together; only the eyespot shimmers. Both get the same negative delay. The first feather in the file has `-3.08s`, the next `-2.86s`, down to `-0.00s`.

```xml
<g class="plume" style="animation-delay:-3.08s">
  <path d="M14-66L…" stroke="#4a5a8a" stroke-width="2"/>   <!-- rib -->
  <g transform="translate(…) rotate(…) scale(1.05)">        <!-- places the eyespot -->
    <g class="shim" style="animation-delay:-3.08s">
      <!-- four ellipses -->
    </g>
  </g>
</g>
```

Keep `shim` on its own inner group: on the group that has the `transform` attribute, the CSS scale would move the eyespot out of place. The dark fan shape behind the feathers does not move with them.

## Goes well with: the eye

The bigger eye that looks around and blinks: classes `plid` (4 s, blinks at 48% and 55%) and `plook` (6 s, looks left and right) in the same card.

## Subtler version

On every peacock card except 386: sway ±1.3°, cycle 3.8 s, delay between feathers 0.25 s, eyespot scale 1.08 and brightness 1.12.
