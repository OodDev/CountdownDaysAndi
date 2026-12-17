# Reusable prompt: from a new animal to finished, animated catalogue cards

Fill in the `{placeholders}`, then paste everything below the line into a new session.
Work in the order of the stages, following "How to run this" below. Finish and check one stage with me before the next. Report changed values as before → after.

---

## Prompt

I want to add **{ANIMAL}** to the countdown site as new cards. Follow `AGENTS.md` and `docs/master-card-style.md` (flat storybook style: no outlines, layered tones, round-capped strokes, shared eye kit). Put exploration in `prototypes/{animal-folder}/` (git-ignored) and small one-question tries in `showcase/tries/`. Commit each finished stage. Do not push until I say so.

Reference photos (if any): `{path-to-photos}`. If there are none, draw from your knowledge of the animal and say so. Mood and personality: `{e.g. cheeky, cute, sleepy, clumsy}`.

### How to run this: step by step, with the user in the loop
This is **not** a one-shot job. Go one stage at a time and never start the next stage before I have seen the result of the current one.

**At the start of every stage, in this order:**
1. **State an explicit plan** in a short numbered list: what you will build or change, which files, what "done" looks like. Do not start working before the plan is written.
2. **Ask questions only if the answer changes the plan.** Skip questions that have a sensible default; say the default you chose instead. Ask at most 4 questions at once.
3. Ask them as **checkbox choices** so I can answer by ticking. Use the question tool if one is available (multiple choice, an "Other" option always possible); otherwise print them like this and wait:

   ```
   Which head shape for the adults?
   - [ ] A · round and soft (recommended)
   - [ ] B · pointed muzzle
   - [ ] C · show me both side by side first
   ```
   Put your recommendation first and mark it "(recommended)". Give each option one line of consequence.
4. **Then work.** Do the stage, check it yourself first (zoomed views, tests), and fix obvious mistakes before showing it.

**At the end of every stage:**
1. Show the result (contact sheet, preview page or screenshot of the one thing that changed) and say what changed as before → after.
2. Say what you are **not sure about** or could not verify (for example "animations not watched, only still frames").
3. Ask for my check, again as checkboxes: *approve and go to the next stage* / *change something (tell me what)* / *redo with another option*. If I tick changes, apply them, show again, and ask again.
4. Commit after I approve. Never push until I say so.

**Decisions that always need my input (never decide these alone):**
- which animal designs or poses to keep or drop (show them side by side, numbered, and ask which numbers to use);
- how many cards per time of day and which designs go with which scene;
- the mood and tone of the phrases (show 2–3 sample phrases first);
- which secondary animals, objects and particles to add;
- which cards get the wind, and how many per time of day;
- anything that changes existing published cards;
- when to push.

**Do not ask about:** file names, internal helper names, routine fixes of mistakes that are clearly wrong (limbs, overlaps, floating parts), or tests. Just do them and report.

**If I answer "you choose":** pick the recommended option, say which one you picked and why in one line, and carry on.

**Interruptions:** if I send a correction in the middle of a stage, adjust the plan in one line and continue; do not restart the stage.

**Targeted fixes, not full rebuilds:** once I have approved cards, never regenerate all of them for one fix. Give the exporter an `--only=NNN,NNN` option that rewrites just the listed cards (and skips `cards.json` and the catalogue), and use it for every later correction. Fix at the source (the generator), not by hand-editing the SVG, but only write the files that changed. Check with `git status` that nothing else moved.

**Always look at the latest version:** the browser caches SVG and JS. Add `?v=N` (a fresh number or timestamp) to every preview URL you open, and reload before judging a change. Local servers can stay running; just make sure what we both look at is the newest file.

### House rules for every card (from `AGENTS.md`, repeated because they shape every stage)
- **The writings cover the lower part of the card.** The number and phrase sit over the bottom fifth (y > 512 of 640), and the big number word starts much higher, at roughly 62–65% of the height. Keep the face, the main subject and the story above y 512, and keep faces above the big number. Only minor, darker elements that fit the scene's mood and colours go in the bottom fifth.
- **Continue the ground below the subject.** Never leave a flat strip at the bottom. Carry on the scene's own floor, soil, lines and perspective, and add a few small props (fallen items, crumbs, pebbles, tools) that belong to the scene.
- **No gradients.** Do not add fades, vignettes or shading gradients. Use flat fills and flat shapes. If something has low contrast against the number, recolour or darken the scene's own object (floor, tub, plate, wall) instead. The shared sky and glow gradients of the scene presets stay.
- **Vary the models.** Cards of one set must not all use the same model. Mix the designs I selected, colours, ages and poses, so neighbours differ.
- **Text stays in HTML**, never inside the SVG. All motion uses only `transform`, `translate`, `scale`, `rotate`, `opacity` (and `visibility` for hiding a wrapping particle).

### Stage 1 · Design the animal in a gallery page
1. Study the reference photos if there are any: silhouette, markings, colours, proportions, typical poses.
2. Build a new section in one gallery page (`new-{animals}.html`), never replacing older animals. Add it to the page's tab bar.
3. Write the animal as small JS string builders: head (front and side), body, limbs, tail or equivalent, eyes. Reuse the shared helpers (`at`, `anim`, `eye`, `uid`, scene presets). Put one rig per tile. Name the rig so it does not clash with an existing prop or helper of the same animal in the shared files (everything is evaluated in one context).
4. Draw **6 or 7 adult poses**: sitting, peeking, sleeping, walking, doing something typical, one funny, and one glam or cool one (sunglasses, lashes, a boa).
5. Draw **4 cubs/young** and **2 extra-cute adults** with a rounder head, bigger eyes, shorter limbs.
6. Fix after viewing:
   - Check every expression reads as intended. Soften anything that looks hostile or confusing (brows, big grins, open mouths) and re-check.
   - Keep the face friendly and readable at small size.
   - Improve any head that looks wrong (shape, eye placement, muzzle, ears).

### Stage 1b · Moods and ages showcase, colour forms, then choose what goes into the real cards
Before any catalogue card is made, build a **showcase page** of the animal in various moods and ages, so I can pick.
1. **Ages:** adult, cub (young), and an extra-cute adult.
2. **Moods** (each shown on the same base pose so they compare fairly): cute, sleepy, cheeky, curious, shy or embarrassed, proud, dreamy or romantic, playful, glam, grumpy-but-funny. Add or drop moods that suit the animal. Keep every face friendly and readable.
3. Mood is carried by: eyes (open, closed, half-closed, sideways glance), mouth (small smile, relaxed, tongue out), cheek colour, ears or crest (up, back, drooping), posture (upright, curled, leaning), and a small prop or particle (heart, "z", sweat drop, sparkle).
4. Number every tile and label it with age and mood. One page, a grid of tiles, no scrolling puzzles.
5. **Refine round:** I will name the tile numbers to refine. Redraw only those, keep the rest as they are, and show the page again. If I ask for more colour forms (for example one white or albino, cinnamon, dark, silver, golden), build them on the shapes of the tiles I name, one set per colour, and add a short note for each.
6. **Then ask me, as checkboxes, which numbers to implement in the real cards** (multi-select), and which scene or time of day each goes in. Wait for my answer. Build only the chosen ones.
7. Keep the unchosen tiles in the showcase page (do not delete them); they may be used later.

### Stage 2 · Turn tiles into catalogue cards
1. Each card is a self-contained SVG, `viewBox 0 0 360 640`, `preserveAspectRatio="xMidYMid slice"`, inline `<style>` with CSS animations, no text inside the art.
2. Write one exporter script (`export-{animal}-cards.js`) that loads the rig files, builds each scene, and writes `cards/NNN.svg`. Card numbers are never reused (use the next free numbers).
3. Cover **all four times of day**: forest/meadow (day), winter (snow), autumn (warm), night (moon). Use the number of cards per time of day I choose (default 4), made from the designs I selected in stage 1b. Spread the models: do not give every card of a time of day the same one.
4. Offer extra cards from the best designs, for example an awake or smiling version of a sleeping design. Ask which to add.
5. For every card also add: an entry in `cards.json` (number, subject, name, phrases in **en, hu, it**), regenerate `cards.js`, and add the number to the right group in `SECTIONS` in `catalogue.html`.
6. Phrases: witty, light on puns, some romantic or dreamy, one phrase per card. `{n}` is the count, `[one|many]` follows it. Day cards count days; night cards count nights. Show 2–3 sample phrases for the tone before writing all of them. Check that no lone word stands on a line after the first, for counts 0–30 in all three languages.

### Stage 3 · Fix obvious drawing mistakes only (anatomy and layering)
Fix **only obvious mistakes**. I have already chosen and liked the designs, so do not redesign, restyle or "improve" what I approved. Inspect every card at zoom and fix:
- limbs or parts that are detached or float (a floating ear, a tail not joined, legs missing);
- wrong overlap order (props behind the body, accessories under the chin or head, caps of snow or leaves floating off their support);
- props or items that do not touch the ground or the hands holding them;
- clothing that does not follow the body: **scarves wrap the neck** as a curved band under the chin, drawn before the head so the chin overlaps it, with a knot and a hanging end; hats sit on the head and cover the ears naturally;
- scene objects sitting in the wrong place (e.g. a sun that looks like an ear behind the head);
- the number or a scene part covering the face.

### Stage 4 · Light consistency
- One light direction on every card: sun or moon in the upper right (move the orb if it sits behind the face), soft ground shadows offset to the opposite side.
- Shadow colour per scene (green-tinted forest, blue snow, brown autumn, black-blue night), low opacity.
- Check that no bright object sits directly behind the face.

### Stage 5 · Add secondary elements
Ask me per time of day which ideas I like (checkboxes, with an "all of them" option), then put each idea on the card where it fits best.
- **Other animals:** small creatures that fit the scene (insects, small mammals, birds).
- **Objects:** seasonal items, plants, mushrooms, things the animal might hold or hide behind.
- **Sky:** clouds, flocks, shooting stars, insects circling a light.
- **One odd extra per card:** one more small object or creature that is surprising and a little extravagant. Avoid clichés (no generic butterfly, heart or star for its own sake). Invent something specific to that scene.
- Place them at the sides or in the sky. Keep the subject in the middle band and the top and bottom quiet.
- Give creatures a perch or ground contact; nothing floats.
- If neighbouring cards end up with the same model, swap one for another selected design.

### Stage 6 · Moving elements, realistic and calm
Add natural motion, then make it realistic:
- falling leaves and snow drift **straight down** with a gentle sway and slow turn, not sideways streaks;
- clouds drift slowly in **one direction** and wrap, they do not rock back and forth;
- small birds hop in short bursts; butterflies flutter on an irregular path; moths circle a light with a wobbling radius;
- pollen, dust motes, seeds, petals, fireflies, embers rising from a light source, spinning seeds falling;
- sleeping and resting animals breathe slowly.

**Particle ideas** (pick 2–4 per card that fit the scene; vary size, speed, delay and opacity so nothing moves in lockstep):
- *Forest and meadow:* pollen, dandelion seeds floating up, petals, light dust in sunbeams, fireflies at dusk, a few green leaves, spores near mushrooms, dew sparkles.
- *Winter:* big and small snowflakes at different speeds, blown snow powder, ice glitter, breath puffs, frost sparkles.
- *Autumn:* leaves in three colours, spinning maple seeds, acorns dropping, drifting cobwebs, dust in low golden light.
- *Night:* fireflies, shooting stars, twinkling stars, embers, moths, drifting mist, glowing spores, sleepy "z" letters.
- *Rain and water:* raindrops with small splashes, ripples on a pond, bubbles rising, mist.
- *Indoor and party:* confetti, balloons slowly rising, candle smoke wisps, steam from a hot drink, crumbs, dust in a lamp's light, soap bubbles.
- *Emotion particles (for the animal itself):* sweat drop, small hearts, sparkles around something precious, dust cloud when landing, tiny stars when startled.
- *Rules:* particles stay small and soft, never cross the face or the number area for long, use `transform`/`translate`/`opacity` only, fall or rise in the direction physics suggests, and stop under `prefers-reduced-motion`.

**Wind rule:** ask me how many cards per time of day get wind (suggest 2) and which. All other cards are calm. **Do not draw the wind** (no streaks or swirl lines); show only its effect on the elements.

**How the windy cards behave** (a gust system baked into the SVG as a seamless loop of about 24 s):
- A calm breeze always blows; the wind never drops to zero. A few gusts of different length and strength come on top.
- In a gust, leaves, petals, snow, dust and similar elements are dragged fast across the card, with some inertia, then slow down.
- Some elements make **little circles (whirls) only while a gust is blowing, and for at most 3 seconds after the wind stops being fast**.
- When the wind softens, elements sink down again. Hair, ears, scarf ends and other hanging parts sway with the same wind curve.
- Bake the simulation in a script (a deterministic seed per card). Make the loop close: the position, the vertical wrap and the rotation at the end must equal the start.
- When a particle leaves one side and re-enters on the other, **hide it during the jump** with `visibility` keyframes (hidden on the two wrap keyframes, visible elsewhere) and keep the keyframe percentages strictly increasing. Otherwise a half-way flash shows up as an element flying backwards.
- Verify by sampling every element's position over the whole loop: no visible backward step, loop start equals loop end, whirls end within 3 s of the gust.

### Stage 7 · Animate the animal itself (subtle)
- **Eyes:** occasional glance sideways (small translate); not on smiling or sleeping eyes.
- **Ears:** twitch now and then, each ear on its own delay.
- **Nose:** short sniff bursts (small scale pulse).
- **Head:** slow small nod or tilt (about 1°).
- **Body:** breathing that is **just barely visible**, a scale change of about 1% on a 4–6 s cycle; sleepers breathe slower.
- **Tail:** sway from its base, if the animal has one; faster on windy cards.
- **Props and breath:** held objects sway slightly; breath puffs rise in the cold on winter cards.
- **Interactions:** a creature flies in, lands near the animal and leaves; another crawls past; creatures react in the same scene.
- Put all keyframes in one CSS block shared by all cards, with different delays and durations. Keep `@media (prefers-reduced-motion:reduce){*{animation:none!important}}` as the **last** rule.

### Stage 8 · A second, more creative set (non-habitat scenes)
Invent 8 scenes outside the animal's natural habitat, each with a story that comes from **this animal's own traits** (what makes it special: its coat, spikes, shell, size, habits). Never reuse or copy the scenes of another animal's set; if I say a set belongs to another animal, drop it and invent new ones.
- Show me a numbered list of 8 ideas, one line each (place and story), and ask which to build. Include indoor, urban, rural, festive and night settings.
- Use the **designs I selected in stage 1b** for the actors, in varied colours, ages and poses. Do not use one default model for all eight.
- Reusable acting kit: a few expression helpers (sweat drop, chewing or puffed cheeks, extra blush, props carried on the animal's own features) built once and reused.
- Each background is its own SVG layer (walls, floor, light glow, patterns defined in `<defs>`), built from a "plain" scene so the shared scene presets are not touched.
- Add distinct animation per scene (flickering flames, floating balloons, shivering objects, rising bubbles, swaying yarn) with different delays and durations, so identical items never move in step.
- Obey the house rules: subject above the bottom fifth and above the big number, the floor continued below with a few scene props, flat colours only, enough contrast for the white number (recolour pale objects behind it).
- Same catalogue steps as stage 2 (cards, phrases, `cards.js`, `SECTIONS`).

### Stage 9 · Verify and ship
Verify and fix only; do not regenerate the whole set.
1. Check XML validity (`xmllint --noout cards/NNN.svg`) for every new card.
2. Look at a contact sheet and zoomed views for faces, hands, props and overlaps. Build the sheet with the **real number, phrase and circles overlaid** on each card (a test page in `showcase/tries/` using the catalogue's styles and a count such as 12, so the long word "twelve" shows), because the number covers more than the bottom fifth. List which faces and subjects are fully, partly or not covered.
3. Fix **only the fully covered** ones (lift the whole scene, continue the floor, keep the scene intact). Leave partly covered ones as they are, and tell me which they are.
4. `node --test` must pass.
5. Check the phrases in a test page that measures word positions for counts 0–30 in en, hu and it at several widths (300–460 px): no lone word on a line after the first. (Count by word positions, not `getClientRects` of the whole phrase.)
6. Fetch fresh versions (`?v=N`) so what we see is the latest. Local servers may keep running. Delete throwaway test pages.
7. Commit with a clear message per stage. Push only when I ask; when I say "push and merge if needed", fetch first and merge if the remote moved.
8. End with a short web-performance note (SVG sizes, inline CSS, no new libraries). Name the heaviest cards and why (usually the baked wind).

### Stage 10 · After the cards exist: review, improve, test (repeat as needed)
Run this loop whenever I say "check them", "improve them" or after any batch of edits. Fix what you find, then re-run the checks. Do not regenerate approved cards that did not change (use `--only`).

**A. Visual review (look, do not assume)**
- Contact sheet of all cards with the real writings overlaid, then a zoomed view of every face, hand, prop and overlap.
- Anatomy: limbs joined, paws on props, tail attached, nothing floating or cut off.
- Layering: neck wear under the chin, headwear over the ears, props in front of the body, creatures on a perch or the ground.
- Light: same direction on every card, shadows offset the same way, no bright object behind the face.
- Faces: friendly or as intended (embarrassed, sleepy, sly); never hostile unless asked.
- Composition: subject in the centre band, key elements above the bottom fifth, floor or soil continued at the bottom, nothing important near the edges (tall and wide screens crop).
- Contrast: white number and phrase on pale snow, sky, tiles or plates is a MISTAKE; recolour the scene object (no gradients).
- Variety: neighbouring cards do not repeat the same model.
- Also check the MISTAKE list in `~/.claude/CLAUDE.md` and flag any hit plainly.

**B. Motion review**
- Wind only on the agreed cards; other cards calm; the wind itself is never drawn.
- Motion looks physical: falling things fall, clouds drift one way, birds hop, breathing is slow and barely visible.
- No two things moving in lockstep (same class, same duration, same delay); fix repeated flames, glows and wobbles.
- Windy cards: no backward flashes, the loop closes, whirls stop within 3 s after a gust.
- Animation uses only `transform`, `translate`, `scale`, `rotate`, `opacity`, `visibility`; no layout or filter animation; the reduced-motion rule is the last rule in the `<style>`.

**C. Content review**
- Phrases in en, hu and it for every card; day vs night count word matches the scene; `\n` only between phrases that belong together.
- Counts 0–30 in all three languages: no lone word on a line after the first.
- The card is in `cards.json`, `cards.js` is regenerated, and the number is in `SECTIONS` in `catalogue.html`.

**D. Automated checks**
- `xmllint --noout cards/NNN.svg` for every new card.
- `node --test` passes.
- Script the checks: no `<text>`, no external `href`/`url(http`/`@import`, correct `viewBox`, only allowed animated properties, reduced-motion rule last, no gradient defs that you added. Shared ids repeated across cards are fine because the cards load through `<img>`.
- Size check: list the biggest cards and say why (a card is ideally under about 40 KB; baked wind loops are the usual exception).
- Open the catalogue and `preview.html?day=N` at 375×812 and at a desktop width; read the console for errors.

**E. Improvement round**
- List every problem found as before → after values, fix it in the generator, regenerate only the affected cards, re-run A–D.
- Then propose 3 optional improvements (for example a pale-card contrast fix with flat colours, lighter wind files, a small extra interaction) and wait for my choice.
- Commit each round with a message that names the cards and the fix. Do not push until I ask.

---

## Technical notes (keep for any animal)

- Rigs are JS functions returning SVG strings. Compose: scene back → `behind` layer → deco (particles) → subject → over → scene front → top.
- The exporter evaluates the rig files in one `vm` context. Code that lives inside a JS template literal must not use backticks or `${}` or regex escapes like `\/`; put helpers that need them in their own file. A `require`d helper is not visible inside the context, so pass it in through `globalThis`.
- Shared files may already define names such as the ground height, `put` and `hearts`; strip duplicates in your rig file and rename your rig if the same name exists as a small background prop.
- Pick head, body and prop as separate pieces so one rig can be reused across scenes (props swapped, accessories added).
- Draw order for a dressed animal: tail → body → neck wear → head → headwear → arms → prop → paws (adapt to the anatomy).
- To lift a whole card without breaking its scene, wrap everything after `</defs>` in `translate(0 -L)` and fill the freed strip at the bottom with the scene's own ground colour, lines and a few props.
- Check for these classic mistakes before showing results: low contrast, text on art, floating elements, cropped limbs, mixed shadow blur between similar elements, the number or phrase covering the subject.
- Tall and wide screens crop the art: keep the subject in the centre band and all text in HTML.
- Hungarian nouns stay singular after numbers; English and Italian need singular and plural forms.

## Short checklist to paste at the end of any request

- [ ] every stage started with an explicit plan, optional checkbox questions, and ended with my approval
- [ ] animal designed in poses + cubs; moods, ages and colour forms showcased; I chose which tiles become cards
- [ ] 4 times of day × my number of cards exported, catalogue entries and phrases in en/hu/it
- [ ] only obvious anatomy, overlap and layering mistakes fixed; light consistent
- [ ] secondary elements per card, plus one odd, non-cliché extra
- [ ] realistic moving elements; wind only on the agreed cards, baked as a seamless gust loop, wind never drawn
- [ ] subtle idle animation on the animal (eyes, ears, nose, head, barely visible breathing, props, interactions)
- [ ] 8 creative off-habitat scenes from the animal's own traits, using my selected designs in varied models
- [ ] subject above the bottom fifth and above the big number, floor continued below, flat colours only, no gradients added
- [ ] varied models across neighbouring cards
- [ ] review loop (stage 10) run: visual with real writings overlaid, motion, content, automated checks, improvement round
- [ ] XML valid, tests pass, reduced-motion rule last, only changed cards rewritten, committed, not pushed
