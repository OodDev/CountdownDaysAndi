# Master card style

How the cards look and speak, so new ones feel like part of the same set. It is drawn from the cards used most (the four defaults 133–136, plus 86, 98, 116, 137, 189, 193, 194, 199) and from the squirrel and woodpecker series.

Read it as "what usually works", not as law. The numbers are typical values to start from, and trying new ideas is welcome. When a card breaks a habit, it should be on purpose.

The technical rules (file per card, viewBox, no text, catalogue steps) are in `AGENTS.md`.

---

## 1. Drawing style

**Flat, soft, storybook vector.** Shapes are filled, with no outlines around bodies or objects. Depth comes from layered tones, gradients and glow, not from textures. Strokes are used only for things that really are lines: limbs, twigs, fur ticks, highlights, rain, rays. They nearly always have `stroke-linecap="round"`.

**Blur is for glows only.** About 20 cards, among them the default night card 136, soften big glows with CSS `style="filter:blur(5–14px)"`: a moon glow, a lamp halo, light pooling on the ground. That is part of the night look. Use it on a few large shapes, not on dozens: cards with many blurred shapes (108, 114) can stutter on phones. Card 53 once tried a painterly noise filter for brush-stroke edges. It was an early test, and the flat style replaced it.

**Lettering is drawn, never typed.** Sometimes the art needs a mark that looks like letters: a sleepy zZz, a sign, a heart with initials. Draw it as paths, like the woodpecker zigzag `M0,0 h8 l-8,9 h8`, not as `<text>`. Cards load as images, so `<text>` falls back to each device's default font and looks different everywhere. Real words never go in the art (see `AGENTS.md`). Card 137 still uses `<text>` for its zZz; that one stays as it is.

**Built from simple primitives.** Ellipses, circles and smooth curved paths (`Q`/`C`) make up the bodies. Leaves are lens shapes, stars are dots or four-point sparkles, and petals are small ellipses. Hand-made curves sit next to script-generated scatter (stars, leaves, rain, foreground foliage), with its seeded positions and staggered delays.

**Layering, back to front** (the usual squirrel scene):
1. A vertical sky gradient with 3–5 stops, mostly dark at the bottom.
2. A large soft radial glow (sunbeam, ember or moonglow), then the sun or moon with its own breathing halo.
3. Light rays: five translucent wedges fanning from the top, fading in and out.
4. Faint vertical trunk stripes in the distance (opacity around .45).
5. A frame: dark tree silhouettes on the left and right edges and a canopy along the top. They are almost black, tinted to the scene.
6. The branch ledge the subject sits on, across the middle (around y 400–440): a dark wood band under a coloured top (moss, snow, autumn gold).
7. The subject and its prop.
8. A foreground of overlapping lens-shaped leaves along the bottom edge, in 2–3 near-black tones of the scene colour.
9. Weather on top (rain, snow, falling leaves, petals, mist), and sometimes a light colour wash or a dark gradient at the bottom to settle the mood.

**Woodpecker layout.** A vertical trunk about 75 wide stands left of centre (around x 80–157) and runs the full height. The bird clings to its right side in the upper half (roughly y 60–270). Layered rolling hills fill the bottom, and the sky above carries the moon, sun or weather.

**Light and palette.** Each scene has one mood and one dominant hue family, and that family decides the time of day: lime and green for dawn, pink for sunrise, orange-plum for an autumn sunset, pale blue for frost and winter, navy or ink for night. The edges are always darker than the centre, so the eye lands on the subject. The subject keeps its own warm colours, which only lean a little toward the scene light. Glows are radial gradients that fade to opacity 0: candle, lamp, moon, fireflies. Highlights are lighter strokes at opacity .5–.8 laid along a shape, and shadows are simply a darker copy of a shape. Visible black is never pure: the darkest tones are tinted (`#140a05`, `#050c12`, `#1a1a1a`). Pure `#000` appears only inside masks and in a bottom shading gradient at partial opacity.

**Motion.** Everything breathes a little, nothing rushes. These are the common loops:

| What | Class | Typical timing |
|---|---|---|
| Stars and fireflies | `twinkle`, `glow`, `float` | 3–6 s |
| Tail sway | `sway` | 3.5 s, 5° |
| Glows and halos | `breathe` | 6 s |
| Light rays | `ray` | 7 s |
| Sun or moon entrance | `rise` / `set` | 14 s, once |
| Mist, clouds, boats | `drift`, `sail` | 18–60 s |
| Leaves, snow, petals | `fall`, `gust` | 6–11 s, varied |
| Small birds | `hop`, `peck`, `flap` | 5–7 s |
| Flames | `flick` | 1.6–3.4 s |
| Character life | `blink`, smile, `sleep`, `zz` | 4–16 s |

**Moving decoration, almost always (important).** Nearly every card should have a layer of small things drifting through the air. Pick one kind, or two that belong together, and match it to the season and the light:
- leaves blown sideways by the wind (autumn, windy days)
- petals falling and twirling (blossom, spring, romantic cards)
- dust motes or golden specks floating in the light rays (forest, morning)
- snowflakes falling, slow and wobbly (winter)
- rain streaks, with drips from edges and the subject (rainy cards)
- fireflies wandering and glowing (summer nights)
- dandelion seeds or cotton fluff drifting up (meadows, dawn)
- maple seeds spinning down like little helicopters (autumn)
- embers rising from a candle, lamp or campfire (cosy night cards)
- sparkles that pop in and out (magic, dawn, celebrations)
- pollen or tiny bubbles rising (lime, green, water scenes)
- a feather or a butterfly crossing the scene now and then

Keep them small and translucent, vary their size, speed and delay, and let them pass behind and in front of the subject so the scene has depth. They should never hide the subject's face or the prop.

Repeated elements get negative `animation-delay`s so they never move in step. Ambient motion is slow and small creatures are quick. One "character moment" per card (a blink, a smile, a peck with flying chips, rising zZz) is what makes it feel alive. Every file ends its `<style>` with the reduced-motion rule.

A handy technique from the woodpecker cards: one keyframe serves many pieces when each piece sets its own path with CSS variables, e.g. `translate:var(--dx) var(--dy)` and `rotate:var(--rt,200deg)`, with `style="--dx:-30px;--dy:34px"` on each chip or leaf.

**Composition.** The art is cropped on every screen (`slice`), so the subject stays near the centre. In the squirrel cards it sits around x 130–300 and y 270–420, with the sky above it left fairly quiet. Supporting characters go to the sides of the ledge (around x 76 and x 318), smaller and simpler than the subject.

**Bottom fifth (y > 512 of 640).** The number and the phrase cover it, so never put the most interesting or important elements of the scene there: the writings would hide the best part. Partial overlay is accepted. Secondary elements may sit there, but simple ones, fitting the mood, the composition and the topic of the scene. Darker ones are a good fit, as long as they match the scene's colours.

**Supporting cast.** Small round birds (an ellipse body, a circle head, a triangle beak and a dot eye), snails, an owl, fireflies and moths. Built from even fewer shapes than the subject, they add a second story to the scene, often a joke the phrase picks up.

---

## 2. The subject

The subject is a recurring character, not a new drawing every time. Keep its rig and proportions identical across cards. Vary the pose only a little, and tell the story through the **prop, the expression, the weather on it, an accessory, and the scene around it**.

### Squirrel (the main character)

**Copy the rig, never redraw it.** All 76 squirrel cards use exactly the same body paths. A new scene moves or scales the whole squirrel group (for example `transform="translate(190 408) scale(0.9) translate(-195 -414)"`) and changes only the colours, the prop, the face details and what sits around it. Start from a default card (133–136).

- **Pose:** sits on the branch ledge in profile, facing left. The big S-shaped tail curls up behind it on the right and sways from its base.
- **Shapes and colours:** a rust-orange family. Body `#b8602a`, tail and haunch `#a9541f`, head `#bf672e`, darker limbs `#8e431a`, cream belly and muzzle `#f3dcb8`. Two pointed ears. The tail has a lighter highlight stroke along its inner curve and a fringe of short fur ticks.
- **Face:** one dark round eye (r ≈ 4.6) with a white catchlight up and to the right. A dark nose dot at the snout tip. The expression comes from small additions: a brow line, a closed or smiling arc, a blink loop.
- **Paws and prop:** the two front paws are thick round-capped strokes holding something in front of the chest (around x 139, y 360). The default is an acorn; others are a candle, a lantern, a walnut and a paper boat. The prop is usually the heart of the card and often a light source.
- **Weather on the character:** rain means a bluish sheen on the tail, drips and beads falling from it, and a droopy brow. Snow or frost tints the highlights cooler. Fur colour moves a little toward the scene light but stays recognisably orange.

### Woodpecker (the L4 base)

- **Pose:** clings upright to a vertical tree trunk, beak pointing left, tail braced against the bark. Gently bobs or pecks, with wood chips flying.
- **Look:** chubby charcoal body `#2b2a2e` with a cream chest. The wing has a grid of cream dots, and the tail has cream bars. A red crest of 6 spikes, a red nape and a red patch under the tail (`#c2412d`). A cream cheek with a dark stripe, a grey wedge beak, and three small cream dots on the head.
- **Face:** awake is a dark dot with a catchlight. Surprised or wide-eyed adds a white ring. Asleep is a closed arc.
- **Variation:** accessories (nightcap, scarf, hat, petals on the head), the trunk (birch, saguaro, palm, blossom), sky and season.

### Other or new subjects

A deer and people appear in older cards. The raccoons (122–132) are disliked: don't use them as a reference or bring them back. A new subject should follow the same recipe:
- a few large rounded shapes
- 2–3 tones of one hue plus a cream accent
- a profile or three-quarter view
- one expressive eye with a catchlight
- warmer than the scene around it
- an action you can read from far away (holding, sleeping, peeking)

Design it once as a reusable rig, then vary it.

---

## 3. The phrase

**Voice:** two voices, used about equally. Sometimes the animal speaks in the first person ("I'm saving this acorn. Probably."), often to "you", the person being counted down to. Sometimes it is a narrator's remark about the scene ("Even the pond is holding its breath."). About a quarter of the phrases mention "you", and about a quarter say "I" or "my". It is witty and funny, with light puns (never more than one per phrase), and some phrases are romantic or dreamy. One phrase per card, and it belongs to *that* picture: it mentions what is in the scene (the snails, the snowman, the wet tail, the candle, the owl).

**Shape:**
1. **The count first,** in its own short sentence:
   - EN: `[{n} day|{n} days].` (or nights)
   - HU: `Még {n} nap.` (or éjszaka)
   - IT: `Ancora [un giorno|{n} giorni].` or `[Un giorno|{n} giorni].`

   Night scenes count nights, the others days. Sometimes the count *is* the joke ("{n} acorns left to gather", "{n} leaves left", "{n} more days of cold hands").
2. **One or two short sentences** about the scene, around 40–90 characters in all.
3. **Often a twist at the end:** a short punchline or a tender turn. For example, "So am I.", "Probably.", "I'd rather have you.", "Dreaming in your direction.", "Ready to sail."

**Ingredients that work:**
- understatement: "Nobody has noticed."
- the scene mirroring a feeling: "The sky is blushing. So am I."

**Translations are adaptations, not word for word.** Each language gets its own pun or rhythm (EN "Unbe-leaf-able", HU "Fa-ntasztikus", IT "Che foglia di arrivare!"). Each also keeps its own quotation marks: HU „…”, IT «…». Apostrophes are currently mixed, straight `'` and curly `’` about half and half; there is no rule yet.

**Punctuation is calm.** Full stops and commas carry almost everything, and most phrases fit in one or two lines. The rarer touches are listed under *Occasional touches* in section 4.

**Italian opening.** `[Un giorno|{n} giorni].` is a little more common (82 cards) than `Ancora [un giorno|{n} giorni].` (51). Both are fine.

**Mechanics** (full rules in `AGENTS.md`):
- `{n}` is the day word, and `[one|many]` follows the count.
- Hungarian stays singular after numbers.
- English and Italian need both forms.
- Line breaks: see *Lines and line breaks* below. The old rule (a manual `\n` so no word stands alone) is replaced by line units.

**Lines and line breaks.** A `\n` in a phrase does not mean "start a new line here". It marks the end of a *unit*, a piece that belongs together and is never split by the layout unless it is wider than the card. Units share a line when they fit, so the same phrase shows as 1, 2 or 3 lines depending on the count and the screen. Write phrases with that in mind:
1. **Break between thoughts, not inside them.** Put a `\n` after the count sentence and after each full sentence or clause that stands on its own ("One day.\nI'm saving this acorn. Probably."). Never inside a short phrase, a name, a number with its noun, or a pun that needs its words together ("Bee-low sea level,").
2. **Keep units short enough to sit on one line.** About 25–35 characters. A unit longer than that will wrap inside itself, and then it can leave a single word alone. If it does, shorten it or split it in two units at a comma or a natural pause.
3. **If a new line is needed, the count is what stands alone.** The first unit (the count) is kept apart from the rest. When the whole phrase fits on one line it all shares that line ("One day. The moon is counting with me."). When it does not, the count stays alone on line 1 ("Seventeen days.") and the rest goes below, wrapping on its own. So the count never shares a line with half of the next sentence.
4. **No lone word after the first line**, at any count from 0 to 30, in any language. In the catalogue check counts 0, 1, 2 and the longest number words in all three languages. The text scales with the card, so it wraps the same at any size.
5. **Do not force line counts.** Never add a `\n` just to get a balanced shape or three lines. The layout balances the lines itself (`text-wrap: balance`).
6. **Each language is broken on its own.** Hungarian and Italian run longer than English, so their units usually need a break in a different place. Inside `[one|many]` a break goes in each variant.
7. **Short, shaped lines are the exception.** For a poem, a sound effect or comic timing where the author decides every break (card 245, "Coooold dayyy!"), set `"breaks": "manual"` on the card in `cards.json`. Every `\n` is then a hard line break, the layout never merges or moves them, and rule 4 is not checked for you: look at every count by eye.

---

## 4. When asked for variations

A variation set should spread out, not repeat itself. Each card in the set differs from the others in one or two clear ways, and together they cover several of the directions below. Everything in sections 1–3 still applies: the same character rig, moving decoration, the phrase rules.

**Directions to explore** (mix them across the set):
- **Funny:** the scene or the animal does something silly (a snail race, a stolen acorn, a slide down the trunk).
- **Quirky and odd:** a surreal or unexplained detail that makes you look twice (a teacup on a branch, a moon you can sit on, a squirrel in a paper boat).
- **Cute and tender:** sharing, cuddling, holding something precious, a blush, two animals close together.
- **Baby animals:** a baby next to the main character (the same rig scaled down, with a bigger head and eye for its body), chicks peeking from a hole, an egg being watched.
- **Expressions:** not only the default open eye. Smiling (a curved eye arc), sleepy (closed arc, zZz), surprised (white ring around the eye), grumpy (a low flat brow), shy (a pink cheek), cheeky (a wink), droopy and wet, proud.
- **Accessories:** scarf, hat, nightcap, petals on the head, dressed up for an occasion.
- **Prop:** a different thing to hold, often a light source.
- **Setting, light and season:** time of day, palette, weather, and the type of moving decoration.

**Funny extras.** In some cards of the set (not all), add a small animal or object, drawn smaller than the subject and off to the side (the ledge ends or a corner), that makes the scene funny. Let the phrase pick up the joke when it fits. Examples:
- a snail racing with a tiny headband, or a snail with a "turbo" leaf on its shell
- a small bird trying to steal the acorn, or wearing the squirrel's scarf
- a grumpy owl woken up by the noise, or a mouse holding an umbrella
- a frog on a lily pad looking unimpressed
- a ladybug sliding down the tail
- a single sock or a teacup on a branch, with no explanation
- a hedgehog that brought a cake

**Occasional touches.** These work because they are rare. Use them in a few cards, never in most:
- **Another setting instead of the branch-and-trees frame:** rolling hills with a river (198, Balloon valley), a giant crescent moon to sit on (106, Moon rider), a cosy room with a round window (109, Sleepy burrow). Keep something dark along the bottom (a shading gradient or tree trunks) and the warm subject in the middle.
- **A phrase without the count** (137), when the picture tells a little story of its own.
- **A sound in the phrase:** "Awoo.", "Nyam nyam nyam", "Shhh.."
- **A deadpan aside in brackets:** "(The tree is not handling it well)."
- **A question, an exclamation, a smiley ":)" or ".."** in the phrase.
- **A three-line phrase** on purpose.

## Saved effect: Snowstorm

Reference: `cards/239.svg`. Ask for it by name ("add the snowstorm to card N").

Wind blows left to right, the same way as scarves and anything else loose. Two layers of white circles, each looping around its own centre as it travels.

CSS (inside the card's `<style>`, before the reduced-motion rule):

```css
.blow{animation:blow linear infinite}@keyframes blow{from{translate:0 -30px}to{translate:var(--dx) 670px}}
.storm{animation:storm linear infinite}@keyframes storm{from{translate:-60px 0}to{translate:430px var(--dy)}}
.spin{animation:spin linear infinite;transform-origin:0 0}@keyframes spin{to{rotate:360deg}}
```

One flake (the `cx` is the radius of the loop):

```xml
<g class="blow" style="animation-duration:8s;animation-delay:-3s;--dx:390px">
  <g transform="translate(X 0)">
    <g class="spin" style="animation-duration:1.8s;animation-delay:-1s">
      <circle cx="16" r="2.2" fill="#fff" opacity=".85"/>
    </g>
  </g>
</g>
```

A sideways flake is the same with `class="storm"`, `--dy` and `translate(0 Y)`.

| | Falling (`blow`) | Sideways (`storm`) |
|---|---|---|
| Count | 130 | 40 |
| Start | X from -390 to 360 | Y from 10 to 600 |
| Travel time | 6–10s | 2.6–5s |
| Drift | `--dx` 320–460px | `--dy` -70 to 110px |
| Loop radius | 7–26 | 14–40 |
| Loop time | 1.1–2.6s, one in three reversed | 0.8–1.7s |
| Flake radius | 1.4–3.4 | 1.2–2.6 |
| Opacity | .7–1 | .6–.95 |

Give every flake a random negative delay so the storm is already running when the card opens.

## Saved effect: Gusting wind

Reference: `cards/382.svg` (autumn branch, leaves and dust), earlier `cards/313.svg`. Ask for it by name ("add the full wind to card N"). First draft, to be refined.

**What it looks like.** Wind blows left to right, the same way as scarves and the snowstorm. A calm breeze runs all the time and three gusts rise and fade in a seamless 24 s loop. In a gust the pieces are dragged fast, some circle a little, and they sink again when the wind softens. Nothing is drawn for the wind itself, only what it carries.

**How it is built.** Cards load as images, so no script can run. The wind is *baked*: `bakeWindLayer(spec, seed, prefix)` in `prototypes/hedgehog/wind.js` (Node, local and git-ignored: copy it before the prototypes folder is ever cleaned) simulates each piece for one loop and writes CSS `@keyframes` for it. It returns `{back, front, css}`:
- `back`: SVG for the pieces behind the subject. Insert it after the branch and before the subject.
- `front`: the pieces in front. Insert it before the foreground leaves, so the dark foliage still covers them.
- `css`: put it inside the card's `<style>`, before the reduced-motion rule. Remove the card's own drifting leaves first.

Spec: a list of `[kind, count, colours, big]`. Kinds: `leaf`, `petal`, `snow`, `dust`, `spark`, `fly`. The seed picks the random scatter. Pieces alternate between back and front.

**Starting mix (card 382).** 11 autumn leaves (reds, gold, orange), 10 green leaves, 3 more autumn leaves, 7 cream dust specks: 31 pieces, 211 KB. About 25 pieces give the same feel at a smaller size.

**Sizes learned.**
- The `big` flag makes leaves scale 1.5–2.3 on screen: too big. After baking, cap autumn leaves at about 1.2 (scale of the 18 × 12 leaf shape) and keep green leaves at 0.5–0.8, so they read as small flecks.
- Edit the `scale(...)` on the baked leaf paths, not the keyframes. Card 382 ends with autumn leaves at 0.45–0.83 (raw sizes above 0.7 are squeezed into 0.7–0.83) and green at 0.17–0.8.
- Calm breeze: leaves fall steeply (about 20–35° from vertical). Bake with `bakeWindLayer(spec, seed, prefix, {vertical: true})`: the sideways drift never stops: about 14 px/s (times the piece's depth) in calm, rising to over 200 px/s in gusts, and the sink speed is 24–38 px/s. Without the option the older drifting-sideways behaviour stays.
- Dust specks: the baker makes them radius 1.5–2.1, which looks like blobs. Reset them after baking to a mix of tiny radii from 0.18 to 0.63 (one size per piece, all its vertical copies the same). Card 382 uses 0.18, 0.23, 0.25, 0.33, 0.4, 0.5, 0.63; radii of 0.35–1.25 were still too big.

**Rules.**
- One windy card per time of day (forest, winter, autumn, night). The other cards stay calm. 382 is the autumn one for now, together with 313.
- Colours come from the scene's own palette. Add green leaves only on autumn and forest cards, a few and small.
- Pieces never cover the subject's face or prop, and nothing important sits in the bottom fifth.
- Keep the file under about 250 KB. Each piece is copied vertically so the loop wraps, which is where the weight comes from. Fewer pieces is the first fix.
- Everything stops under `prefers-reduced-motion` (the card's last CSS rule does it).
- Check a gust (around 3, 12 and 18 s) and a calm moment, on a phone-size and a desktop-size screen.

**To refine.** Gust strength and timing, how far leaves circle, the vertical wrap copies (weight), whether the subject's tail, ears or scarf sway with the same wind (`gw` keyframes exist in the baker for ears), and a lighter way to bake fewer pieces.
