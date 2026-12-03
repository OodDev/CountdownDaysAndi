# Countdown site — design

**Intent:** a beautiful, phone-first countdown to 27 December 2026, 19:00 (visitor's local time). The scene changes with the time of day.

## Scenes (visitor's local hour, start included, end excluded)
| Time | Prototype |
|---|---|
| 05:00–12:00 | 61 green forest |
| 12:00–17:00 | 63 winter |
| 17:00–21:00 | 62 autumn |
| 21:00–05:00 | 66 mountain night |

The scene switches by itself, with a soft fade, if the page stays open.

## Numbers
- Days = calendar days to the target date (the day before reads 1, the day itself 0). Big text is that number as a word ("twenty-four.").
- Circles: DAYS (same number), HOURS (total whole hours left), "1 BIG WISH".
- Under each scene, its current line with the number updating.
- At and after the target everything stays at zero.

## Languages
English (default), Magyar, Italiano. Small EN HU IT links top right; choice remembered.
Number words and lines are written for 0 to the largest possible day count, with correct singular forms. Translations need a native check.

## Header and layout
No title or menu icon; only the language links (changed after the first release).
Phone: the scene fills the screen (cropped at the edges, text always inside). Computer: centred vertical card on a matching background. Reduced-motion is respected.

## Approaches
1. **Plain static page (chosen):** HTML, CSS, one script with the SVG scenes. No build step, free to host.
2. Framework (Astro/Next): adds a build for a single page; no gain.
3. Reuse the gallery file: quickest, but ships 66 prototypes.

## Publishing
Public GitHub repository `CountdownDaysAndi`, GitHub Pages. Only the site and docs are pushed; `prototypes/` and `.claude/` stay local.

## Testing
Automated checks for the countdown arithmetic, scene hours and number words. `?now=2026-12-20T22:00` previews any moment.
