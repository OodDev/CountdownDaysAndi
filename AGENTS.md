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
- `schedule.json`: days left to card numbers, in the order forest, winter, autumn, night (`{"10": [61, 62, 63, 64]}`). The `default` entry (133–136, the four original scenes) is where each slot starts. A listed card stays in its slot on the following days until another entry changes it; to go back, list the default number again. A day's night card runs from 21:00 to 05:00 the next morning (`cardDays` in `countdown.js`); the day count still drops at midnight. The optional `after` entry (four cards) takes over from 05:00 on the day after the target; without it, day 0 goes on. The schedule editor does not show it but keeps it when saving.
- `cards/`: `cards.json` (number, subject, name, phrases) and one self-contained SVG per card. All are published. Card numbers are never reused.
- `docs/master-card-style.md`: how cards look and speak (drawing style, the squirrel and woodpecker characters, phrase voice), and how to compose phrases and where to break lines). Read it before drawing a new card or writing its phrase.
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
- Card phrase line breaks (automatic by default):
  - How: each `\n`-separated line in a phrase is a unit. `Countdown.units(text, breaks)` turns it into an inline-block `<span>`; CSS sets `text-wrap: balance` on `.phrase` / `#line` and on each span (`styles.css`, `catalogue.html`, `preview.html`, `schedule.html`). Units share a line when they fit and wrap whole, never mid-unit unless one is wider than the card. The first unit (the count) is kept apart from the rest, which `units()` wraps in one more inline-block: the whole phrase on one line if it fits, otherwise the count alone on line 1 and the rest below. So the count is what stands alone, never half a sentence.
  - Why: the old rule turned every `\n` into a hard break, so short counts such as "One day." got 3 lines where 1 or 2 fit (cards 216–221), and it still left lone words at some counts (about 425–590 of ~5,000 count/card combinations per language). Units fix both: no lone word after the first line on any card, any count 0–30, any language (checked on all cards in the catalogue).
  - So: write `\n` only between phrases that belong together, not to force lines. A single word must never stand alone on a line after the first; if a unit splits badly, shorten it or split it into two units. The count standing alone on the first line is intended. Inside `[one|many]` a break goes in each variant. Check counts 0–30 in all three languages in the catalogue (the text scales with the card, so it wraps the same at any size).
  - Manual breaks: a card sets `"breaks": "manual"` in `cards.json` when its line breaks are the author's call (poetry, comic timing). Every `\n` then stays a hard `<br>` and the lone-word rule is not enforced, so check its lines by eye. Cards 245 and 513 (a two-voice joke, one voice per line) so far. Why a per-card flag: automatic wrapping would merge 245's short poem lines into prose. The name says who controls the breaks, not the genre; any other value, or no field, means automatic.
  - Page-specific line-counting in comparison pages: count by word positions, not `Range.getClientRects()`, which over-counts inline-block units.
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
- Bottom fifth of a card (y > 512 of 640) is covered by the number and phrase: no key subject or story there. Secondary elements are welcome there, but simple ones (preferably darker), fitting the scene's mood, composition and topic.
