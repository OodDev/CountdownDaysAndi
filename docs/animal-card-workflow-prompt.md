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
- anything that changes existing published cards;
- when to push.

**Do not ask about:** file names, internal helper names, routine fixes of mistakes that are clearly wrong (limbs, overlaps, floating parts), or tests. Just do them and report.

**If I answer "you choose":** pick the recommended option, say which one you picked and why in one line, and carry on.

**Interruptions:** if I send a correction in the middle of a stage, adjust the plan in one line and continue; do not restart the stage.

**Targeted fixes, not full rebuilds:** once I have approved cards, never regenerate all of them for one fix. Give the exporter an `--only=NNN,NNN` option that rewrites just the listed cards (and skips `cards.json` and the catalogue), and use it for every later correction. Fix at the source (the generator), not by hand-editing the SVG, but only write the files that changed. Check with `git status` that nothing else moved.

**Always look at the latest version:** the browser caches SVG and JS. Add `?v=N` (a fresh number or timestamp) to every preview URL you open, and reload before judging a change. Local servers can stay running; just make sure what we both look at is the newest file.

### House rules for every card (from `AGENTS.md`, repeated because they shape every stage)
- **The writings cover the lower part of the card.** The number and phrase sit over the bottom fifth (y > 512 of 640), and the big number word starts much higher, at roughly 62–65% of the height. Partial overlay is accepted, but keep faces above the big number and the key subject above y 512 (see the general rule in stage 3). Long day names ("twenty-three", "huszonkilenc", "ventiquattro") may cover part of the secondary creatures. That is OK and needs no fix. They must not cover the main animal's face or hide a creature completely. Check the longest word in each language on phone and desktop, because on desktop the number sits higher.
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

### Stage 2 · Fix obvious drawing mistakes on the animal (before any scene)
First fix the animals, then put them in the environment. Work on the chosen rigs in the gallery page, so every later card inherits the fix. Fix **only obvious mistakes**. I have already chosen and liked the designs, so do not redesign, restyle or "improve" what I approved. Inspect every chosen design (poses, ages, colour forms) at zoom on one sheet and fix:
- limbs or parts that are detached or float (a floating ear, a tail not joined, legs missing);
- wrong overlap order on the animal (arms hidden behind the head so paws look detached, accessories under the chin or head);
- things the animal holds that do not touch its paws;
- **clothing and accessories in general** that do not follow the body: every garment must fit the anatomy, sit on the right body part, overlap in the right order and move with the pose. Check each piece: scarves, hats, caps, glasses, sunglasses, bows, ties, collars, capes, coats, vests, sweaters, boots, gloves, backpacks, bags, jewellery. For example, **scarves wrap the neck** as a curved band under the chin, drawn before the head so the chin overlaps it, with a knot and a hanging end; hats sit on the head and cover the ears naturally; sleeves and gloves meet the arms and paws; straps and bags rest on the body, not floating beside it; nothing is cut off, doubled or sticking out of the silhouette.

### Stage 3 · Turn the fixed animals into catalogue cards
1. Each card is a self-contained SVG, `viewBox 0 0 360 640`, `preserveAspectRatio="xMidYMid slice"`, inline `<style>` with CSS animations, no text inside the art.
2. Write one exporter script (`export-{animal}-cards.js`) that loads the rig files, builds each scene, and writes `cards/NNN.svg`. Card numbers are never reused (use the next free numbers).
3. Cover **all four times of day**: forest/meadow (day), winter (snow), autumn (warm), night (moon). Use the number of cards per time of day I choose (default 4), made from the designs I selected in stage 1b. Spread the models: do not give every card of a time of day the same one.
4. Offer extra cards from the best designs, for example an awake or smiling version of a sleeping design. Ask which to add.
5. Then build 4 more cards in different environments. Use one design I name; if I name none, propose the one that worked best and ask. Keep the animal the same and change everything around it: the background, the stage (what it sits or stands on), the light and the setting. They must look like four different places, not one scene recoloured. Change the background, the stage, the light, the setting.
6. For every card also add: an entry in `cards.json` (number, subject, name, phrases in **en, hu, it**), regenerate `cards.js`, and add the number to the right group in `SECTIONS` in `catalogue.html`.
7. Phrases: witty, light on puns, some romantic or dreamy, one phrase per card. `{n}` is the count, `[one|many]` follows it. Day cards count days; night cards count nights. Show 2–3 sample phrases for the tone before writing all of them. Check that no lone word stands on a line after the first, for counts 0–30 in all three languages.
8. After export, check the scene-level mistakes: props, snow caps and leaves that float off their support or do not touch the ground; scene objects in the wrong place (a sun that looks like an ear behind the head); the number covering the face.

**General rule when you build the cards:** do not put the most interesting and important elements of the scene in the bottom part of the card. The WRITINGS (the number and the phrase) cover it, and they would hide the best part of the scene. Partial overlay is accepted. You can put secondary elements in that bottom fifth (y > 512 of 640), but simple ones, fitting the mood, the composition and the topic of the scene. Darker elements are a good fit there, but only if they fit the overall scene and its colours.

### Stage 4 · Light, saturation and four epic cards
- One light direction on every card: sun or moon in the upper right (move the orb if it sits behind the face), soft ground shadows offset to the opposite side.
- Shadow colour per scene (green-tinted forest, blue snow, brown autumn, black-blue night), low opacity.
- Check that no bright object sits directly behind the face.
- **A bit more saturation:** raise the colour saturation of the scenes a little on all cards, report the change as before → after, and re-check that the white number still reads.
- **Build 4 extra cards with an EPIC sun or moon, one per time of day** (forest, winter, autumn, night): a huge, dramatic orb with a glow and a halo, maybe clouds or hills crossing it, still in the upper right and never behind the face. Use a sun for forest, winter and autumn and a moon for night, unless another choice suits the scene better (say why in one line). Make the four differ: orb colour and size, what crosses it, and the animal's model and pose. Same catalogue steps as stage 3 (next free numbers, phrases in en, hu and it, `cards.js`, `SECTIONS`) and the general rule about the bottom fifth.

### Stage 5 · Add secondary elements
**Do not ask me what to add, and add little.** Each card gets at most two additions: **one secondary element** (an animal, an object or something in the sky) and **one extra** that is crazy, cute and nice. This holds for every card, stage 8 included. Scenery and particles do not count. If the scene already works, leave it alone.
- **Other animals:** small creatures that fit the scene (insects, small mammals, birds).
- **Objects:** seasonal items, plants, mushrooms, things the animal might hold or hide behind.
- **Sky:** clouds, flocks, shooting stars, insects circling a light.
- **One odd extra per card:** one more small object or creature that is surprising and a little extravagant, specific to that scene.
- **Make the cards a bit different from each other:** do not repeat items from card to card, and use no obvious clichés (no generic butterfly, heart or star for its own sake). If a common item must appear, give it a twist.
- **More than one of the same kind:** if more than one secondary element of the same kind is present (three birds, two lanterns, four mushrooms), build each one differently: other colours, shapes, sizes or poses. Do this only when there are **no more than 4** of that kind; with more than 4 (a flock, a snowfall) repeats are fine.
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

**Wind rule:** put wind on **1 card per time of day**. Do not ask me; choose the card where it suits best and tell me which. All other cards are calm. **Do not draw the wind** (no streaks or swirl lines); show only its effect on the animation.

**How the windy cards behave** (a gust system baked into the SVG as a seamless loop of about 24 s, built very much like card 315 of the catalogue):
- The wind is sometimes strong: gusts of different length and strength. In a gust the wind goes fast, dragging leaves, petals, snow, dust and similar elements across the card with some inertia, then slows down.
- Some elements make **little circles (whirls)** while the wind is fast, and they start to drop down when the wind is softer.
- **Never remove the wind completely:** keep at least a soft breeze at all times.
- Hair, ears, scarf ends and other hanging parts sway with the same wind curve.
- Bake the simulation in a script (a deterministic seed per card). Make the loop close: the position, the vertical wrap and the rotation at the end must equal the start.
- When a particle leaves one side and re-enters on the other, **hide it during the jump** with `visibility` keyframes (hidden on the two wrap keyframes, visible elsewhere) and keep the keyframe percentages strictly increasing.

**Extra test when the wind is done (always run it, I will not ask again):**
1. **No backward motion.** Elements once flew BACKWARD all of a sudden. Sample every element's position over the whole loop and check there is no visible step against the wind direction, especially at the wrap jump.
2. **The loop closes.** Start and end of the 24 s loop are the same position and rotation, with no jump or restart.
3. **Whirls stop in time.** The little circles must not happen more than 3 seconds after the wind has stopped being fast. List the longest whirl tail per card.
Fix in the generator, regenerate only the windy cards, re-test.

### Stage 7 · Animate the animal itself (subtle)
- **Eyes:** occasional glance sideways (small translate); not on smiling or sleeping eyes.
- **Ears:** twitch now and then, each ear on its own delay.
- **Nose:** short sniff bursts (small scale pulse).
- **Head:** slow small nod or tilt (about 1°).
- **Body:** breathing that is **little visible**, a scale change of about 2% on a 4–6 s cycle; sleepers breathe slower.
- **Tail:** sway from its base, if the animal has one; faster on windy cards.
- **Props and breath:** held objects sway slightly; breath puffs rise in the cold on winter cards.
- **Interactions:** a creature flies in, lands near the animal and leaves; another crawls past; creatures react in the same scene.
- **A moving part must not cover what it should not.** A raised paw must not hide the face, and a tilting head must not hide the paws or the prop. If it does, make the movement smaller, move its pivot or change the drawing order.
- Put all keyframes in one CSS block shared by all cards, with different delays and durations. Keep `@media (prefers-reduced-motion:reduce){*{animation:none!important}}` as the **last** rule.

**When you build an animation, double-check the result.** Zoom in and look at several moments of the movement, not just one still frame. The layers must overlap correctly, the parts of the body or of the objects must not detach, the pupils must not leave the eyes, and so on. Fix what is wrong before showing me the card.

### Stage 8 · A second set: off-habitat cards with improvised scenes
Make new cards outside the animal's natural habitat: **new, improvised scenes**, 8 of them, each with a story that comes from **this animal's own traits** (what makes it special: its coat, spikes, shell, size, habits). Do not copy the scenes or instructions of any earlier animal's set; invent them fresh for this animal.
- Show me a numbered list of 8 ideas, one line each (place and story), and ask which to build. Aim for a wide mix of places and moods. Any examples I or this prompt give (indoor, urban, rural, festive, night, or a kitchen, a bath, a workshop) are only to spark ideas, never a list to pick from. **The list is not restrictive:** invent new, improvised, surprising settings and stories, and prefer your own ideas over the examples.
- **Use the different models I selected in stage 1b** for the actors, in varied colours, ages and poses. Never use just one model for all eight.
- Reusable acting kit: a few expression helpers (for example sweat drop, extra blush, puffed cheeks, wide eyes, props that use the animal's own features; add any others the stories need) built once and reused.
- Each background is its own SVG layer (walls, floor, light glow, patterns defined in `<defs>`), built from a "plain" scene so the shared scene presets are not touched.
- Add distinct animation per scene (examples only: a flickering light, something swaying, bubbles or dust rising; invent others that suit the story) with different delays and durations, so identical items never move in step.
- Obey the house rules: subject above the bottom fifth and above the big number, enough contrast for the white number (recolour pale objects behind it).
- Same catalogue steps as stage 3 (cards, phrases, `cards.js`, `SECTIONS`).

### Stage 9 · Check the animations: make repetitive ones random and varied
Look at every animation on the cards (the animal's idle motion, secondary creatures, lights, particles). **Change only the ones that are repetitive**: the same small event repeating at a short, regular interval, so the eye notices the loop. Leave calm, steady motion alone (breathing, slow cloud drift, the baked wind loop). For the repetitive ones, make them more random and more varied, and tell a longer story:
- Use a long cycle (about 20–40 s) with several events at uneven intervals instead of a short loop. Give different elements different cycle lengths so they do not line up.
- Vary speeds, distances, directions, sizes and pauses from one event to the next, so no two repeats look the same.
- **The examples below are only examples** of what can be fixed. The check covers **any repetitive element on the card**, not just the eyes and the jumps: the animal, other creatures, plants, props, lights, water, smoke, particles, hanging or swinging things. Find the repetitive ones yourself and treat them the same way.
  - jumps and hops at uneven intervals, sometimes a double hop;
  - blinks sometimes once, sometimes twice, at uneven gaps;
  - looks and glances in different directions, some long, some quick;
  - ear twitches, tail flicks, sniffs, wing flaps, a paw tapping;
  - flame or light flicker, a swinging lamp, dripping, bubbles, smoke puffs, twinkling stars;
  - a plant or prop that sways in the same way every time.

How to run it:
1. Make a list per card: each looping animation, its cycle length, what it does, and "repetitive" or "fine". Show it to me.
2. Rewrite only the "repetitive" ones in the generator as one longer keyframe sequence per element (baked with a seed), using only the allowed properties. The sequence must start and end in the same pose so the loop shows no jump.
3. Regenerate only the affected cards (`--only`), and keep the reduced-motion rule last.
4. Watch each changed card for a full minute: no two elements in lockstep, no sudden jump at the loop end. Check the file size, and drop events if a card grows too heavy.
5. Report which animations changed (before → after cycle length) and which you left alone.

### Stage 10 · Verify and ship
Verify and fix only; do not regenerate the whole set.
1. Check XML validity (`xmllint --noout cards/NNN.svg`) for every new card.
2. Look at a contact sheet and zoomed views for faces, hands, props and overlaps. **PARTIAL overlay is accepted.** List which faces and subjects are fully, partly or not covered by the number and phrase.
3. Fix **only the fully covered** ones (lift the whole scene, keep the scene intact). Leave partly covered ones as they are, and tell me which they are.
4. `node --test` must pass.
5. Check the phrases in a test page that measures word positions for counts 0–30 in en, hu and it at several widths (300–460 px): no lone word on a line after the first. (Count by word positions, not `getClientRects` of the whole phrase.)
6. Fetch fresh versions (`?v=N`) so what we see is the latest. Local servers may keep running. Delete throwaway test pages.
7. Commit with a clear message per stage. Push only when I ask; when I say "push and merge if needed", fetch first and merge if the remote moved.
8. End with a short web-performance note (SVG sizes, inline CSS, no new libraries). Name the heaviest cards and why (usually the baked wind).

### Stage 11 · After the cards exist: review, improve, test (repeat as needed)
Run this loop whenever I say "check them", "improve them" or after any batch of edits. Fix what you find, then re-run the checks. Do not regenerate approved cards that did not change (use `--only`).

**A. Visual review (look, do not assume)**
- Contact sheet of all cards, then a zoomed view of every face, hand, prop and overlap.
- Anatomy: limbs joined, paws on props, tail attached, nothing floating or cut off.
- Layering: neck wear under the chin, headwear over the ears, props in front of the body, creatures on a perch or the ground.
- Light: same direction on every card, shadows offset the same way, no bright object behind the face.
- Faces: friendly or as intended (embarrassed, sleepy, sly); never hostile unless asked.
- Composition: subject in the centre band, key elements above the bottom fifth, nothing important near the edges (tall and wide screens crop).
- Contrast: white number and phrase on pale snow, sky, tiles or plates is a MISTAKE; recolour the scene object.
- Variety: neighbouring cards do not repeat the same model.
- Also check the MISTAKE list in `~/.claude/CLAUDE.md` and flag any hit plainly.
- Then run the scene consistency test below (A2) on the card, or on the cards that changed.

**A2. Scene consistency test (any card, any time)**
Run it when I say "test the consistency of the elements of the scene" or "check the scene", after adding or moving elements in a card, and before a refined card goes into the catalogue. It is a **test and a report**: change nothing until I approve the fixes.

*Prompt to paste:*
> Test the consistency of the elements of card NNN (if I do not name one, use the card we last worked on and say which you tested). Check, as in A2 of `docs/animal-card-workflow-prompt.md`: light, ground contact, perspective, scale, layering, style, cropping on phone and desktop, covering by the number and phrase, and motion. Measure, do not guess: load the raw SVG (`cards/NNN.svg?v=N`) and use `getBoundingClientRect` at 375×812 and at a desktop width. Report passes and problems with one proposed fix each (before → after). Change nothing yet. Reset the viewport to desktop when done.

*What to check:*
1. **Light.** One light source, one direction. Every object, small creatures and props included, has a soft shadow on the side away from the light and a small highlight on the side facing it. Shadows are tinted, flat, never pure black, and drawn behind their object. No object lacks a shadow that its neighbours have.
2. **Ground contact.** The base of every resting object lies inside the surface at that depth (compute the surface edges at the object's y). The shadow touches the base (gap 0–2 px). Perched creatures have their feet on the perch. Tilted objects rest on their lowest point. Nothing floats.
3. **Perspective.** Patterned surfaces converge toward the back and their rows get thinner; no flat, screen-aligned pattern on a receding plane. Objects further back sit higher and are smaller. All surfaces share one horizon.
4. **Scale.** List each element's real-world size and its size on the card next to the main animal. Flag anything that reads as a different object because of its size. Cute exaggeration is fine, but keep one consistent size ladder for the whole scene.
5. **Layering.** Back to front: sky, far scenery, ground, surface, shadows, objects, creatures, subject, items the subject holds, foreground. Nothing hidden by mistake behind the subject, the number or the circles.
6. **Style.** Flat fills, no added gradients, the same level of detail and edge treatment everywhere, colours taken from the scene palette, no mixed corner radii or line weights. New elements look drawn by the same hand as the original.
7. **Cropping.** The card is cropped (`slice`): compute the visible band for the tested size (`scale = max(W/360, H/640)`; on a tall phone only about x 32–328 of 360 shows). List every element cut by an edge and every element within about 12 px of one. Nothing key, small or detailed near the side edges.
8. **Covering.** Bottom fifth (y > 512) holds only simple, preferably darker, secondary elements. List what the number, phrase, circles and labels cover, and whether each face and subject is fully, partly or not covered (partly is accepted). Small details must not sit exactly under a circle or label edge.
9. **Motion.** Amplitude matches size (small things move less). Parts stay attached while moving (a perched creature pivots on its feet, a held item follows the hands). Nothing moves in lockstep. Falling things fall, clouds drift one way. Cycles are long and uneven (stage 9). The reduced-motion rule is last. Step the animation clocks to several moments of each cycle and measure; a still frame is not enough.
10. **Mistakes list.** Check `~/.claude/CLAUDE.md` and call every hit a MISTAKE.

*Report format:* a short table (check · pass or problem · what you measured), then the problems as a numbered list with one proposed fix each (before → after), most visible first. Say what you could not verify. End by asking, as checkboxes, which fixes to apply. After the fixes, re-run only the failed checks.

**B. Motion review**
- Wind on 1 card per time of day only; other cards calm; the wind itself is never drawn.
- Motion looks physical: falling things fall, clouds drift one way, birds hop, breathing is slow and little visible.
- No two things moving in lockstep (same class, same duration, same delay); fix repeated flames, glows and wobbles.
- Repetitive small events (blinks, hops, glances, twitches) run on a long uneven cycle, per stage 9.
- Windy cards: no backward flashes, the loop closes, whirls stop within 3 s after a gust.
- Animation uses only `transform`, `translate`, `scale`, `rotate`, `opacity`, `visibility`; no layout or filter animation; the reduced-motion rule is the last rule in the `<style>`.

**C. Content review**
- Phrases in en, hu and it for every card; day vs night count word matches the scene; `\n` only between phrases that belong together.
- Counts 0–30 in all three languages: no lone word on a line after the first.
- The card is in `cards.json`, `cards.js` is regenerated, and the number is in `SECTIONS` in `catalogue.html`.

**D. Automated checks**
- `xmllint --noout cards/NNN.svg` for every new card.
- `node --test` passes.
- Script the checks: no `<text>`, no external `href`/`url(http`/`@import`, correct `viewBox`, only allowed animated properties, reduced-motion rule last. Shared ids repeated across cards are fine because the cards load through `<img>`.
- Size check: list the biggest cards and say why (a card is ideally under about 40 KB; baked wind loops are the usual exception).
- Open the catalogue and `preview.html?day=N` at 375×812 and at a desktop width; read the console for errors.

**E. Improvement round**
- List every problem found as before → after values, fix it in the generator, regenerate only the affected cards, re-run A–D.
- Then propose 3 optional improvements (for example a pale-card contrast fix, lighter wind files, a small extra interaction) and wait for my choice.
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
- [ ] only obvious anatomy, overlap and layering mistakes fixed on the animals first (stage 2), then the animals put into the scenes
- [ ] light consistent, a bit more saturation, 4 extra cards with an epic sun or moon, one per time of day
- [ ] secondary elements used everywhere they fit (no questions), no repeats, no obvious clichés, same-kind items built differently (up to 4), plus one odd extra per card
- [ ] realistic moving elements; wind on 1 card per time of day, baked as a seamless gust loop with a soft breeze always, wind never drawn; backward, loop and whirl tests run
- [ ] subtle idle animation on the animal (eyes, ears, nose, head, little visible breathing, props, interactions)
- [ ] 8 improvised off-habitat scenes from the animal's own traits, using my selected designs in varied models
- [ ] repetitive animations made random and varied (stage 9), calm ones left alone
- [ ] key elements above the bottom fifth (partial overlay accepted), only simple secondary elements below, fitting the mood, composition and topic (darker is a good fit)
- [ ] varied models across neighbouring cards
- [ ] review loop (stage 11) run: visual (partial overlay accepted), motion, content, automated checks, improvement round
- [ ] XML valid, tests pass, reduced-motion rule last, only changed cards rewritten, committed, not pushed
