# Reusable prompt: from a new animal to finished, animated catalogue cards

Fill in the `{placeholders}`, then paste everything below the line into a new session.
Work in the order of the stages, following "How to run this" below. Finish and check one stage with me before the next. Report changed values as before → after.

---

## Prompt

I want to add **{ANIMAL}** to the countdown site as new cards. Follow `AGENTS.md` and `docs/master-card-style.md` (flat storybook style: no outlines, layered tones, round-capped strokes, shared eye kit). Put exploration in `prototypes/{animal-folder}/` (git-ignored) and small one-question tries in `showcase/tries/`. Commit each finished stage. Do not push until I say so.

Reference photos (if any): `{path-to-photos}`. Mood and personality: `{e.g. cheeky, cute, sleepy, clumsy}`.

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
- how many cards per time of day and which poses go with which scene;
- the mood and tone of the phrases (show 2–3 sample phrases first);
- which secondary animals, objects and particles to add;
- which cards get the wind (one per time of day);
- anything that changes existing published cards;
- when to push.

**Do not ask about:** file names, internal helper names, routine fixes of mistakes that are clearly wrong (limbs, overlaps, floating parts), or tests. Just do them and report.

**If I answer "you choose":** pick the recommended option, say which one you picked and why in one line, and carry on.

**Interruptions:** if I send a correction in the middle of a stage, adjust the plan in one line and continue; do not restart the stage.

### Stage 1 · Design the animal in a gallery page
1. Study the reference photos: silhouette, markings, colours, proportions, typical poses.
2. Build a new section in one gallery page (`new-{animals}.html`), never replacing older animals. Add it to the page's tab bar.
3. Write the animal as small JS string builders: head (front and side), body, limbs, tail or equivalent, eyes. Reuse the shared helpers (`at`, `anim`, `eye`, `uid`, scene presets). Put one rig per tile.
4. Draw **6 adult poses** from the photos: sitting, peeking, sleeping, walking, doing something typical, one funny.
5. Draw **4 cubs/young** and **2 extra-cute adults** with a rounder head, bigger eyes, shorter limbs.
6. Fix after viewing:
   - Check every expression reads as intended. Soften anything that looks hostile or confusing (brows, big grins, open mouths) and re-check.
   - Keep the face friendly and readable at small size.
   - Improve any head that looks wrong (shape, eye placement, muzzle, ears).

### Stage 1b · Moods and ages showcase, then choose what goes into the real cards
Before any catalogue card is made, build a **showcase page** of the animal in various moods and ages, so I can pick.
1. **Ages:** adult, cub (young), and an extra-cute adult.
2. **Moods** (each shown on the same base pose so they compare fairly): cute, sleepy, cheeky, curious, shy or embarrassed, proud, dreamy or romantic, playful, grumpy-but-funny. Add or drop moods that suit the animal. Keep every face friendly and readable.
3. Mood is carried by: eyes (open, closed, half-closed, sideways glance), mouth (small smile, relaxed, tongue out), cheek colour, ears or crest (up, back, drooping), posture (upright, curled, leaning), tail, and a small prop or particle (heart, "z", sweat drop, sparkle).
4. Number every tile and label it with age and mood. One page, a grid of tiles, no scrolling puzzles.
5. **Then ask me, as checkboxes, which numbers to implement in the real cards** (multi-select), and which scene or time of day each should go in. Wait for my answer. Build only the chosen ones.
6. Keep the unchosen tiles in the showcase page (do not delete them); they may be used later.

### Stage 2 · Turn tiles into catalogue cards
1. Each card is a self-contained SVG, `viewBox 0 0 360 640`, `preserveAspectRatio="xMidYMid slice"`, inline `<style>` with CSS animations, no text inside the art.
2. Write one exporter script (`export-{animal}-cards.js`) that loads the rig files, builds each scene, and writes `cards/NNN.svg`. Card numbers are never reused (use the next free numbers).
3. Cover **all four times of day**: forest/meadow (day), winter (snow), autumn (warm), night (moon). Use 4 cards per time of day. Reuse the animal rigs in different poses and props.
4. For every card also add: an entry in `cards.json` (number, subject, name, phrases in **en, hu, it**), regenerate `cards.js`, and add the number to the right group in `SECTIONS` in `catalogue.html`.
5. Phrases: witty, light on puns, some romantic or dreamy, one phrase per card. `{n}` is the count, `[one|many]` follows it. Day cards count days; night cards count nights. Check that no lone word stands on a line after the first, for counts 0–30 in all three languages.
6. Optional per-card-group details (e.g. cheek colour, accessories): put each behind one flag in the exporter so a whole group can be switched on or off in one place.

### Stage 3 · Fix drawing mistakes (anatomy and layering)
Inspect every card at zoom and fix:
- limbs attached wrongly, arms hidden behind the head so paws look detached;
- body parts that float or detach (legs missing, tail not joined);
- wrong overlap order (props behind the body, accessories under the chin or head, caps of snow or leaves floating off their support);
- props or items that do not touch the ground or the hands holding them;
- clothing that does not follow the body: **scarves wrap the neck** as a curved band under the chin, drawn before the head so the chin overlaps it, with a knot and a hanging end; hats sit on the head and cover the ears naturally;
- scene objects sitting in the wrong place (e.g. a sun that looks like an ear behind the head).

### Stage 4 · Light consistency
- One light direction on every card: sun or moon in the upper right, soft ground shadows offset to the opposite side.
- Shadow colour per scene (green-tinted forest, blue snow, brown autumn, black-blue night), low opacity.
- Check that no bright object sits directly behind the face.

### Stage 5 · Add secondary elements (1–2 per card)
Add other life and objects that fit each scene without covering the face or the number area:
- **Other animals:** small creatures that fit the scene (insects, small mammals, birds, a predator or prey the animal would react to).
- **Objects:** balloons, seasonal items, plants, mushrooms, things the animal might hold or hide behind.
- **Sky:** clouds, flocks, shooting stars, aurora, insects circling a light.
- Place them at the sides or in the sky. Keep the subject in the middle band, leave the top and bottom quiet.
- Give creatures a perch or ground contact; nothing floats.

### Stage 6 · Moving elements, realistic and calm
Add natural motion, then make it realistic:
- falling leaves and snow drift **straight down** with a gentle sway and slow turn, not sideways streaks;
- clouds drift slowly in **one direction** and wrap, they do not rock back and forth;
- small birds hop in short bursts; butterflies flutter on an irregular path; moths circle a light with a wobbling radius;
- pollen, dust motes, seeds, petals, fireflies, embers rising from a light source, spinning seeds falling;
- sleeping and resting animals breathe slowly.

**Particle ideas** (pick 2–4 per card that fit the scene; vary size, speed, delay and opacity so nothing moves in lockstep):
- *Forest and meadow:* pollen, dandelion seeds floating up, petals, light dust in sunbeams, fireflies at dusk, a few green leaves, spores near mushrooms, dew sparkles.
- *Winter:* big and small snowflakes at different speeds, blown snow powder from the ground, ice glitter, breath puffs, falling snow from a branch, frost sparkles.
- *Autumn:* leaves in three colours, spinning maple seeds, acorns dropping, smoke from a chimney, drifting cobwebs, dust in low golden light.
- *Night:* fireflies, shooting stars, twinkling stars, embers rising from a fire or lantern, moths, drifting mist, aurora ribbons, glowing spores, sleepy "z" letters.
- *Rain and water:* raindrops with small splashes, ripples on a pond, bubbles rising, mist, puddle shimmer, falling droplets from leaves.
- *Indoor and party:* confetti, balloons slowly rising, candle smoke wisps, steam from a hot drink, crumbs, flour dust, sparkles on a cake, floating hearts, soap bubbles.
- *Warm and dry (desert, beach):* heat shimmer, sand blown low, tumbleweed, sea spray, sun glints on water, drifting feathers.
- *Emotion particles (for the animal itself):* sweat drop, small hearts, sparkles around something precious, sweat puffs when running, dust cloud when landing, tiny stars when startled.
- *Rules:* particles stay small and soft, never cross the face or the number area for long, use `transform`/`translate`/`opacity` only, fall or rise in the direction physics suggests, and stop under `prefers-reduced-motion`.

**Wind rule:** visible wind (streaks, sideways-blown snow or petals, faster tail sway) on **only one card per time of day**. All other cards are calm.

### Stage 7 · Animate the animal itself (subtle)
- **Eyes:** occasional glance sideways (small translate), blink if the eye kit supports it.
- **Ears:** twitch now and then, each ear on its own delay.
- **Nose:** short sniff bursts (small scale pulse).
- **Head:** slow small nod or tilt; optional "follow" tilt toward a creature.
- **Body:** breathing: chest scale about `1.03 × 1.07` on a 4–5 s cycle, plus the head lifting about 1.5 px in time with it. Sleepers breathe slower.
- **Tail:** sway from its base; faster on the windy card.
- **Arms and props:** waving as a quick shake (not a steady swing), held objects swaying slightly, a hanging light swinging while its glow stays put, steam or breath puffs in the cold.
- **Interactions:** a creature flies in, lands near the animal's prop and leaves; another crawls past; the animal ducks in and out of cover; creatures react in the same scene.
- Put all keyframes in one CSS block shared by all cards. Keep `@media (prefers-reduced-motion:reduce){*{animation:none!important}}` as the **last** rule.

### Stage 8 · A second, more creative set (non-habitat scenes)
Invent 8 scenes outside the animal's natural habitat, each with a story the animal acts out. Theme: `{story theme, e.g. mischief, friendship, seasons, travel}`. Ask me for the theme if I did not give one.
- Settings: pick 8 distinct places outside the habitat (indoors, urban, rural, festive, outdoors by night). Show me a numbered list first and ask which to build.
- Reusable acting kit: a small set of expression helpers (sweat drop, chewing or puffed cheeks, smears, a hat or costume piece) built once and reused across the 8 scenes.
- Each background is its own SVG layer (walls, floor, light glow, patterns defined in `<defs>`), built from a "plain" scene so the shared scene presets are not touched.
- Add distinct animation per scene: flickering light, stretching or dripping food, trembling while hiding, flames and smoke, passing creatures.
- Same catalogue steps as stage 2 (cards, phrases, `cards.js`, `SECTIONS`).

### Stage 9 · Verify and ship
1. Regenerate, then check XML validity (`xmllint --noout cards/NNN.svg`).
2. Look at a contact sheet (all cards, 4 columns) and zoomed views for faces, hands, props and overlaps.
3. `node --test` must pass.
4. Browsers cache SVG and JS: add `?v=N` to the preview URL or fetch with `cache:'reload'`.
5. Commit with a clear message per stage. Delete throwaway preview pages and stop any local server you started. Push only when I ask.
6. End with a short web-performance note if relevant (SVG sizes, inline CSS, no new libraries).

### Stage 10 · After the cards exist: review, improve, test (repeat as needed)
Run this loop whenever I say "check them", "improve them" or after any batch of edits. Fix what you find, then re-run the checks.

**A. Visual review (look, do not assume)**
- Contact sheet of all cards, then a zoomed view of every face, hand, prop and overlap.
- Anatomy: limbs joined, paws on props, tail attached, nothing floating or cut off.
- Layering: neck wear under the chin, headwear over the ears or crest, props in front of the body, creatures on a perch or the ground.
- Light: same direction on every card, shadows offset the same way, no bright object behind the face.
- Faces: friendly or as intended (embarrassed, sleepy, sly); never hostile unless asked.
- Composition: subject in the centre band, top and bottom quiet for the number and phrase, nothing important near the edges (tall and wide screens crop).
- Also check the MISTAKE list in `~/.claude/CLAUDE.md` and flag any hit plainly.

**B. Motion review**
- Each card: wind only where allowed (one per time of day), other cards calm.
- Motion looks physical: falling things fall, clouds drift one way, birds hop, breathing is slow and subtle.
- No two things moving in lockstep; delays and durations differ.
- Animation uses only `transform`, `translate`, `scale`, `rotate`, `opacity`; no layout or filter animation; the reduced-motion rule is the last rule in the `<style>`.

**C. Content review**
- Phrases in en, hu and it for every card; day vs night count word matches the scene; `\n` only between phrases that belong together.
- Check counts 0–30 in all three languages in the catalogue: no lone word on a line after the first.
- The card is in `cards.json`, `cards.js` is regenerated, and the number is in `SECTIONS` in `catalogue.html`.

**D. Automated checks**
- `xmllint --noout cards/NNN.svg` for every new card.
- `node --test` passes.
- Grep each SVG for forbidden things: `<text>`, external `href`/`url(http`, missing `viewBox`, ids that collide between cards.
- Size check: each card under about 40 KB; list the biggest and say why.
- Open the catalogue and `preview.html?day=N` in a browser at 375×812 and at a desktop width; read the console for errors.

**E. Improvement round**
- List every problem found as before → after values, fix them in the generator (not by hand-editing the SVG), regenerate, re-run A–D.
- Then propose 3 optional improvements (extra detail, interaction, particle, variation) and wait for my choice.
- Commit each round with a message that names the cards and the fix. Do not push until I ask.

---

## Technical notes (keep for any animal)

- Rigs are JS functions returning SVG strings. Compose: scene back → `behind` layer → deco (particles) → subject → over → scene front → top.
- The exporter evaluates the rig files in one `vm` context. Code that lives inside a JS template literal must not use backticks or `${}`; put helpers that need them in their own file.
- Pick head, body and prop as separate pieces so one rig can be reused across scenes (props swapped, accessories added).
- Draw order for a dressed animal: tail → body → neck wear → head → headwear → arms → prop → paws (adapt to the anatomy).
- Check for these classic mistakes before showing results: low contrast, text on art, floating elements, cropped limbs, mixed shadow blur between similar elements, tap or phrase area covered by art.
- Tall and wide screens crop the art: keep the subject in the centre band and all text in HTML.
- Hungarian nouns stay singular after numbers; English and Italian need singular and plural forms.

## Short checklist to paste at the end of any request

- [ ] every stage started with an explicit plan, optional checkbox questions, and ended with my approval
- [ ] moods and ages showcase built; I chose which tiles become cards
- [ ] animal designed in poses + cubs, gallery page section added
- [ ] 4 times of day × 4 cards exported, catalogue entries and phrases in en/hu/it
- [ ] anatomy, overlaps, scarves/hats and light fixed
- [ ] 1–2 secondary elements per card (animals, objects, sky)
- [ ] realistic moving elements; wind on one card per time of day only
- [ ] subtle idle animation on the animal (eyes, ears, nose, head, breathing, tail, props, interactions)
- [ ] 8 creative off-habitat scenes with a story and acting kit
- [ ] review loop (stage 10) run: visual, motion, content, automated checks, improvement round
- [ ] XML valid, tests pass, reduced-motion rule last, committed, not pushed
