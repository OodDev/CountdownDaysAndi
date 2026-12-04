# Card catalogue and day schedule — plan

Spec: `../specs/2026-12-04-card-catalogue-design.md`. Executed in this session (user: "build it"). No commits without asking.

1. **Export** (one-off script, outside the repo): run each prototype's drawing code, write `cards/NNN.svg` (self-contained: defs + animation CSS + reduced-motion rule, no `<text>`).
2. **Catalogue**: `cards/cards.json` = `[{n, name, subject, ratio, phrases: {en, hu, it}}]`; `{n}` in a phrase is the day word. `catalogue.html` groups by subject. Both `catalogue.html` and unscheduled cards stay uncommitted.
3. **Schedule, test-first** in `countdown.js`:
   - `cardFor(schedule, days, scene) -> number | null`; slot order forest, winter, autumn, night; `list[i % list.length]`; null if unlisted, empty or not a positive integer.
   - `fillLine(lang, text, days) -> string`; day word as in `line()` (Hungarian `két`), first letter capitalised.
   - `app.js` loads `schedule.json` and `cards/cards.json`; any failure shows the default scene and line.
4. **Verify**: `node --test`; browser at 375×812 and desktop; `?now=` with a temporary schedule, then restore `{}`.

Review focus: missing or broken `schedule.json`; unknown card number; card file 404; long phrases on a phone; language switch while a card shows.
