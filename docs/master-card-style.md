# Master card style

How the cards look and speak, so new ones feel like part of the same set. It is drawn from the cards used most (the four defaults 133–136, plus 86, 98, 116, 137, 189, 193, 194, 199) and from the squirrel and woodpecker series.

Read it as "what usually works", not as law. The numbers are typical values to start from, and trying new ideas is welcome. When a card breaks a habit, it should be on purpose.

The technical rules (file per card, viewBox, no text, catalogue steps) are in `AGENTS.md`.

---

## 1. Drawing style

**Flat, soft, storybook vector.** Shapes are filled, with no outlines around bodies or objects. Depth comes from layered tones, gradients and glow, never from filters, blur or textures. Strokes are used only for things that really are lines: limbs, twigs, fur ticks, highlights, rain, rays. They nearly always have `stroke-linecap="round"`.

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

**Light and palette.** Each scene has one mood and one dominant hue family, and that family decides the time of day: lime and green for dawn, pink for sunrise, orange-plum for an autumn sunset, pale blue for frost and winter, navy or ink for night. The edges are always darker than the centre, so the eye lands on the subject. The subject keeps its own warm colours, which only lean a little toward the scene light. Glows are radial gradients that fade to opacity 0: candle, lamp, moon, fireflies. Highlights are lighter strokes at opacity .5–.8 laid along a shape, and shadows are simply a darker copy of a shape. Black is never pure: the darkest tones are tinted (`#140a05`, `#050c12`, `#1a1a1a`).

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

Repeated elements get negative `animation-delay`s so they never move in step. Ambient motion is slow and small creatures are quick. One "character moment" per card (a blink, a smile, a peck with flying chips, rising zZz) is what makes it feel alive. Every file ends its `<style>` with the reduced-motion rule.

**Composition.** The art is cropped on every screen (`slice`), so the subject stays near the centre. In the squirrel cards it sits around x 130–300 and y 270–420, with the sky above it left fairly quiet. Supporting characters go to the sides of the ledge (around x 76 and x 318), smaller and simpler than the subject.

**Supporting cast.** Small round birds (an ellipse body, a circle head, a triangle beak and a dot eye), snails, an owl, fireflies and moths. Built from even fewer shapes than the subject, they add a second story to the scene, often a joke the phrase picks up.

---

## 2. The subject

The subject is a recurring character, not a new drawing every time. Keep its rig and proportions identical across cards. Vary the pose only a little, and tell the story through the **prop, the expression, the weather on it, an accessory, and the scene around it**.

### Squirrel (the main character)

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

Raccoons, a deer and people appear in older cards. A new subject should follow the same recipe:
- a few large rounded shapes
- 2–3 tones of one hue plus a cream accent
- a profile or three-quarter view
- one expressive eye with a catchlight
- warmer than the scene around it
- an action you can read from far away (holding, sleeping, peeking)

Design it once as a reusable rig, then vary it.

---

## 3. The phrase

**Voice:** the animal speaks in the first person to "you", the person being counted down to. It is witty and funny, with light puns (never more than one per phrase), and some phrases are romantic or dreamy. One phrase per card, and it belongs to *that* picture: it mentions what is in the scene (the snails, the snowman, the wet tail, the candle, the owl).

**Shape:**
1. **The count first,** in its own short sentence:
   - EN: `[{n} day|{n} days].` (or nights)
   - HU: `Még {n} nap.` (or éjszaka)
   - IT: `Ancora [un giorno|{n} giorni].` or `[Un giorno|{n} giorni].`

   Night scenes count nights, the others days. Sometimes the count *is* the joke ("{n} acorns left to gather", "{n} leaves left", "{n} more days of cold hands"). Rarely a card skips the count (137); keep that for special cases.
2. **One or two short sentences** about the scene, around 40–90 characters in all.
3. **Often a twist at the end:** a short punchline or a tender turn. For example, "So am I.", "Probably.", "I'd rather have you.", "Dreaming in your direction.", "Ready to sail."

**Ingredients that work:**
- understatement: "Nobody has noticed."
- deadpan asides in brackets: "(The tree is not handling it well)."
- sounds: "Awoo.", "Nyam nyam nyam", "Shhh.."
- the scene mirroring a feeling: "The sky is blushing. So am I."

**Translations are adaptations, not word for word.** Each language gets its own pun or rhythm (EN "Unbe-leaf-able", HU "Fa-ntasztikus", IT "Che foglia di arrivare!"). Each also keeps its own typography: curly apostrophe ’, HU „…”, IT «…».

**Mechanics** (full rules in `AGENTS.md`):
- `{n}` is the day word, and `[one|many]` follows the count.
- Hungarian stays singular after numbers.
- English and Italian need both forms.
- Add a manual `\n` so that no word stands alone on a line, in any language, at any count from 0 to 30. Check this in the catalogue.
