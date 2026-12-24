# Countdown

A phone-first countdown to **27 December 2026, 19:00** (the visitor's local time), with a squirrel whose forest changes through the day.

| Local time | Scene |
|---|---|
| 05:00–13:00 | Green forest |
| 13:00–17:00 | Winter |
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

## Change the end time
Open `/admin.html` on the live site, pick the date and time, paste your access key and press **Save**. The change is committed to this repository and goes live in about a minute.

Create the key once at [github.com/settings/personal-access-tokens/new](https://github.com/settings/personal-access-tokens/new):
- Repository access: **Only select repositories** → `CountdownDaysAndi`
- Permissions → Repository → **Contents: Read and write**
- Set an expiry date

The key is not stored by the page. Keep it private. The time is read on each visitor's own clock.

## Preview another moment
Add `?now=` with a local date and time:

    http://localhost:4180/?now=2026-12-20T22:00

## Test
Needs Node 18 or newer.

```bash
node --test
```

## Cards
Each scene is a numbered card: one self-contained SVG in `cards/` (`cards/NNN.svg`) with its subject, name and phrases in `cards/cards.json`. Phrases exist in English, Magyar and Italiano; `{n}` is the day word and `[one|many]` follows the count. Card numbers are never reused.

`schedule.json` says which card fills each slot (forest, winter, autumn, night) as the days left go down, for example `{"10": [61, 62, 63, 64]}`. The `default` entry is where every slot starts, and a listed card stays in its slot until a later entry changes it. A night card stays past midnight until 05:00, when the new day's forest card appears; the day count still drops at midnight.

`catalogue.html` lists every card. Open it by double-click; it reads `cards/cards.js`. After editing `cards.json`, regenerate that file:

```bash
{ printf 'window.CARDS = '; cat cards/cards.json | sed '$ s/$/;/'; } > cards/cards.js
```

A new card needs its SVG, a `cards.json` entry with all three languages, a regenerated `cards.js`, and its number in the matching group of `SECTIONS` in `catalogue.html`.

## Change things
| What | Where |
|---|---|
| End date and time | the admin page above, or `config.json` |
| Scene hours | `sceneFor` in `countdown.js` |
| Interface wording and translations | `UI` in `countdown.js` |
| Card artwork and phrases | `cards/` |
| Which card shows when | `schedule.json` |
| Original scenes | `fallback-scenes.js` |
| Layout and type | `styles.css` |

## Publish with GitHub Pages
In the repository on GitHub: **Settings → Pages → Deploy from a branch**, then choose `main` and `/ (root)`. All paths are relative, so no configuration is needed.

## Credits
Typeface: [Jost](https://fonts.google.com/specimen/Jost), loaded from Google Fonts.
