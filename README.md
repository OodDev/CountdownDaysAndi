# Countdown

A phone-first countdown to **27 December 2026, 19:00** (the visitor's local time), with a squirrel whose forest changes through the day.

| Local time | Scene |
|---|---|
| 05:00–12:00 | Green forest |
| 12:00–17:00 | Winter |
| 17:00–21:00 | Autumn |
| 21:00–05:00 | Mountain at night |

- Full days left, written as a word, plus total hours left and one big wish
- English, Magyar and Italiano; the choice is remembered
- Fills the screen on phones, centred card on computers
- Stays at zero once the date has passed

## Run it
No build and no dependencies. From the project folder:

```bash
python3 -m http.server 4180
```

Then open http://localhost:4180.

## Preview another moment
Add `?now=` with a local date and time:

    http://localhost:4180/?now=2026-12-20T22:00

## Test
Needs Node 18 or newer.

```bash
node --test
```

## Change things
| What | Where |
|---|---|
| Target date | `TARGET` in `countdown.js` (also update the tests and this file) |
| Scene hours | `sceneFor` in `countdown.js` |
| Wording and translations | `LINES` and `UI` in `countdown.js` |
| Artwork | `scenes.js` |
| Layout and type | `styles.css` |

## Publish with GitHub Pages
In the repository on GitHub: **Settings → Pages → Deploy from a branch**, then choose `main` and `/ (root)`. All paths are relative, so no configuration is needed.

## Credits
Typeface: [Jost](https://fonts.google.com/specimen/Jost), loaded from Google Fonts.
