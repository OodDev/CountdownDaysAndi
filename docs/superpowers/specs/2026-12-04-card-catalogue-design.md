# Card catalogue and day schedule — design (awaiting final approval)

**Intent:** one reference page with every card prototype, each with a permanent number and a name, grouped by main subject; and different cards on chosen countdown days.

**Goals:** catalogue; per-day card choice by number.
**Non-goals:** new art, editing the schedule in `admin.html`, restyling the site.
**Anti-goals:** a number that changes meaning; a scheduled card that looks different from its catalogue entry.

## Approaches
1. **One self-contained SVG file per card (chosen, builder's call):** `cards/067.svg`, with its own gradients and animation CSS. Catalogue and site load the same file, so ids and class names cannot clash. Needs a one-off export from the prototypes.
2. Port every drawing into `scenes.js`: one very large file and many name clashes.
3. Embed the prototype pages in frames: quick, but `prototypes/` is not published, so the site could not use them.

## Catalogue
- `catalogue.html`, local and git-ignored: thumbnails grouped by subject (squirrel, raccoon, ...), each with number and name.
- The early style tests with no animal are left out (decided).
- From the gallery, 53, 55, 56, 57 and 61–66 stay; 54 and 58–60 are dropped.
- Numbering does not restart at 1 (decided): kept cards keep their gallery numbers, new ones continue from 67. Numbers are never reused.
- `cards/cards.json` holds number, name, subject, file, phrases.
- Every scene variation is included. Exact duplicates (the "Original" entries) appear once. Desktop background tests are layouts, not cards.

## Schedule
In its own file, `schedule.json`, so saving the end time in `admin.html` cannot erase it. Key = days left; four card numbers in the order morning, winter, autumn, night:

    {"10": [3, 6, 10, 15], "6": [5, 7, 12, 13]}

(Format example only.)

- Fewer than four numbers repeat in order. Unlisted days, unknown numbers, a missing file or a card that fails to load show today's default scene.
- Time-of-day hours stay as in `countdown.js` today (decided): the second card shows only 16:50–17:00, an intentional easter egg.
- Every card has its own matching phrase in EN, HU and IT, stored with the card in `cards/cards.json`, with the day count in it.
- Phrase tone (general rule): witty and funny, puns sometimes but not overdone, some romantic, some dreamy.
- `?now=` previews any day and time.
- Only scheduled cards need to be published; unscheduled card files stay local.
- The schedule starts empty.

## Constraints
Plain HTML/CSS/JS, relative paths, no text inside SVG, reduced motion respected, phone first. Selection logic goes in `countdown.js`, test-first. `prototypes/` is not edited. No commit or push without asking.

## Left to the builder
Export method, thumbnail layout, card names where a prototype has none.
