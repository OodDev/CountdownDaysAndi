# AGENTS.md

Static one-page countdown. Plain HTML, CSS and JavaScript: no framework, bundler or package.json. Keep it that way unless asked.

## Commands
- Test: `node --test`
- Serve: `python3 -m http.server 4180`
- Preview a moment: `/?now=2026-12-20T22:00`

## Layout
- `countdown.js`: pure logic (target, remaining time, scene by hour, number words, translations). No DOM; loaded by both the browser and the tests.
- `fallback-scenes.js`: SVG art, viewBox `0 0 360 640`, exposed as `window.SCENES`. Art only, no text.
- `app.js`: DOM, language switch, one-second tick, scene cross-fade.
- `index.html`, `styles.css`: markup and layout.
- `config.json`: the end time (`YYYY-MM-DDTHH:MM`, local). `TARGET` in `countdown.js` is only the fallback.
- `schedule.json`: days left to card numbers, in the order forest, winter, autumn, night (`{"10": [61, 62, 63, 64]}`). The `default` entry (133–136, the four original scenes) is where each slot starts. A listed card stays in its slot on the following days until another entry changes it; to go back, list the default number again. The 10-minute winter slot is a deliberate easter egg.
- `cards/`: `cards.json` (number, subject, name, phrases) and one self-contained SVG per card. All are published. Card numbers are never reused.
- `docs/master-card-style.md`: how cards look and speak (drawing style, the squirrel and woodpecker characters, phrase voice). Read it before drawing a new card or writing its phrase.
- Every new card goes into the catalogue too: `cards/NNN.svg` (next free number), an entry in `cards.json` with phrases in all three languages, a regenerated `cards.js`, and its number in the matching group of `SECTIONS` in `catalogue.html`.
- `catalogue.html`: published reference page for all cards, opened by double-click. It reads `cards/cards.js` (copy of `cards.json`); after editing `cards.json`, regenerate it: `{ printf 'window.CARDS = '; cat cards/cards.json | sed '$ s/$/;/'; } > cards/cards.js`.
- `preview.html`: asks "Which day?", then shows that day full screen like `schedule.html`, from the published `schedule.json` and `cards/cards.js`. `?day=N` in the address keeps the day on refresh; the up arrow key goes to day N−1, the down arrow to N+1 (in the number field too); a swipe up goes to day N+1 and a swipe down to N−1; a scroll up or down, Esc, a click or a tap goes back; the last number is remembered in `localStorage`. Starts on the forest card.
- `admin.html`: saves `config.json` through the GitHub contents API. Never store or commit an access key.
- `test/`: `node:test` tests for `countdown.js`.
- `docs/superpowers/specs/`: the approved design.

Scripts are classic (not modules) and load in order: `countdown.js`, `fallback-scenes.js`, `app.js`.

## Rules
- Change logic in `countdown.js` test-first.
- Phrases are witty and funny, light on puns, some romantic or dreamy. In card phrases `{n}` is the day word and `[one|many]` follows the count.
- Every user-visible string exists in `en`, `hu` and `it`. English is the default.
- Card phrase line breaks: each `\n`-separated line in a phrase is a unit (`Countdown.units`, an inline-block span with `text-wrap: balance`). Units share a line when they fit and wrap whole, so write `\n` only between phrases that belong together, not to force lines. A single word must never stand alone on a line after the first, at any count from 0 to 30; if a unit is long enough to split badly, shorten it or split it into two units. A card whose breaks you decide sets `"breaks": "manual"` in `cards.json` (245 so far; the default is automatic): every `\n` stays a hard line break there, so check its lines by eye. The count may stand alone on the first line. Inside `[one|many]` a break goes in each variant. Check every count 0–30 in all three languages in the catalogue (the text scales with the card, so it wraps the same at any size).
- Hungarian nouns stay singular after numbers, and "kettő" becomes "két" before a noun. English and Italian need singular and plural forms.
- Time is the visitor's local time. Days are calendar days to the target date (the day before reads 1, the day itself 0); hours are total whole hours.
- The art is cropped on tall or wide screens, so text stays in HTML and never inside the SVG.
- Phone first. Check 375×812 and a desktop width, all four scenes, and the longest words in all three languages.
- Respect `prefers-reduced-motion`.
- Use relative paths (GitHub Pages serves from a subfolder).
- Keep the top folder for the real site only. Design tries go in:
  - `showcase/tries/`: small one-question tries (comparisons, before and after). Local, git-ignored.
  - `showcase/keep/`: tries worth keeping. In git.
  - `prototypes/`: bigger explorations with many rounds or their own scripts, one subfolder each. Local, git-ignored. Do not ship it or change older work in it.
  Pages there are two folders down: load site files with `../../` (for example `../../cards/104.svg`). Note each new page in that folder's README.
- Commit each major change. Push only when asked explicitly.
