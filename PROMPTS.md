# Image Generation Prompts — Gourish Narang, Vol. I

Art concept: **Renaissance oil painting × AI/healthcare.** Classical figures, dramatic
chiaroscuro, aged varnish — with exactly ONE modern object per scene rendered in
**hot pink (#FF2D9B)**. The pink object is the punchline; everything else stays period-accurate.
That contrast IS the taste.

---

## Rules (read once, they matter)

1. **One session.** Generate everything in a single Nano Banana Pro chat. After the first
   image lands, say *"keep this exact painting style for all following images"* and reference
   earlier images. This is how you get consistency across sections.
2. **The style block.** Every prompt below starts with `[STYLE]`. That means paste this:

   > Late-Renaissance oil painting in the manner of the old masters, dramatic chiaroscuro
   > lighting, deep verdant greens, sepia and warm bone tones, visible brushwork, subtle aged
   > craquelure varnish texture, cinematic composition, muted palette — except one modern
   > object rendered clean and saturated in hot pink (#FF2D9B), the only vivid color in frame.
   > No text, no watermark, no signature.

3. **Cutouts (the PNG files).** Nano Banana can't output transparency. For any `.png` asset:
   generate on a **solid flat neon-green background**, then remove the background with
   remove.bg (free), Figma's "remove background", or Photoshop. Export as PNG.
4. **Sizes.** Generate at the largest size available, minimum the size listed. Backgrounds are
   16:9. Figures are portrait 3:4-ish. Downscale is fine; upscale is not.
5. **Filenames are the contract.** Save each result over the placeholder in `assets/img/`
   with the exact filename. Zero code changes needed.
6. **Reject freely.** If a render has muddy light, a second saturated color, or mangled hands
   — regenerate. Hands matter in this site (the hero is literally about fingertips).

---

## I — Hero (Overture)

### `hero-bg.jpg` — 2560×1440, background layer
> [STYLE] A wide dreamlike Italian landscape at dusk: umbrella pines and tall dark cypress
> trees, towering silver clouds in a hazy blue-green sky, distant classical ruins, soft golden
> light on the horizon. No people. The center of the composition is calm and open sky —
> figures will be placed there later. Faint golden-ratio spiral construction lines etched over
> the sky like an old diagram, extremely subtle.

### `hero-figure-left.png` — ~1400×1800, cutout
> [STYLE] Full-body young figure in flowing white and pale-rose renaissance robes, floating
> mid-air as if leaping, body angled toward the right, one arm fully extended to the right
> with index finger pointing, hair windswept, fabric billowing. In the other hand: a modern
> hot pink (#FF2D9B) smartphone. Full figure entirely visible, nothing cropped, isolated on a
> solid flat neon green background.

### `hero-figure-right.png` — ~1400×1800, cutout
> [STYLE] Full-body young figure in dark bronze and oxblood renaissance robes, floating
> mid-air, body angled toward the left, one arm fully extended to the left with index finger
> pointing, robes billowing dramatically. In the other hand: a hot pink (#FF2D9B) stethoscope
> hanging loosely. Full figure entirely visible, nothing cropped, isolated on a solid flat
> neon green background.

*(These two reach toward each other; the site draws the spark where fingers meet.
After you drop them in, open `js/main.js` and nudge `CONFIG.spark {x, y}` onto the fingertips.)*

### `hero-foliage.png` — 2560×900, foreground strip, cutout
> [STYLE] A foreground strip of dark treetops and flowering white shrubs seen from slightly
> below, dense at the bottom fading to nothing at the top, painted in near-silhouette dark
> greens. Isolated on a solid flat neon green background. This sits at the bottom edge of a
> hero scene as a foreground parallax layer.

---

## II — Who

### `about-bg.jpg` — 2560×1440
> [STYLE] A vast painted night sky like a renaissance ceiling fresco: deep indigo and
> near-black blues, hand-painted golden stars of varying brightness, wisps of dark cloud, a
> faint constellation diagram etched in thin gold lines like an antique star chart. No people,
> no ground. Mysterious and quiet.

### `about-figure.png` — ~1200×1600, cutout
> [STYLE] Waist-up portrait of a young man in his early twenties with dark curly hair, in a
> deep violet renaissance doublet with white ruffled collar, looking directly at the viewer
> with calm confidence, holding a modern laptop open in his hands — the laptop lid is hot
> pink (#FF2D9B). Painted exactly like an old-master portrait. Full head and torso visible,
> nothing cropped, isolated on a solid flat neon green background.

*(Optional flex: give it a reference photo of yourself in the same chat — "paint this person
in that style." Nano Banana Pro handles likeness well. Then it's actually YOU as the portrait.)*

---

## III — Now (Prism)

### `now-bg.jpg` — 2560×1440
> [STYLE] Interior of a renaissance anatomical theatre: steep wooden circular galleries, warm
> candlelight, marble floor. In the center where the dissection table would be, a single
> modern hospital monitor on a stand glows hot pink (#FF2D9B), casting pink light onto the
> nearest wooden rails. Empty of people. Dramatic, reverent, slightly surreal.

---

## IV — Projects (framed cards)

### `card-prism.jpg` — 1200×1500
> [STYLE] A vertical still-life: an illuminated medieval manuscript page floating in dark
> space, its margins decorated with gold leaf — but the manuscript's text area is a glowing
> modern patient-record interface in hot pink (#FF2D9B), with tiny painted angels examining
> it through magnifying glasses. Dark background, single dramatic light source.

### `card-lab-01.jpg` — 1200×1500
> [STYLE] A vertical still-life: a classical marble bust wearing a modern VR headset painted
> hot pink (#FF2D9B), on a wooden table with scattered quills, brass instruments and a
> half-burned candle. Dark green drapery background. Vanitas painting mood.

### `card-lab-02.jpg` — 1200×1500
> [STYLE] A vertical still-life: an ornate gilded birdcage, inside it a small levitating hot
> pink (#FF2D9B) geometric orb emitting thin light rays, painted moths circling it. Dark
> umber background, single candle off-frame. Mysterious.

*(When you know what Experiments 01/02 actually are, regenerate these with an object that
represents each project. The formula: classical still-life + one pink anachronism.)*

---

## V — Writing

### `writing-bg.jpg` — 2560×1440
> [STYLE] A candlelit renaissance scriptorium seen from a low angle: long wooden desks,
> stacked manuscripts, ink pots, tall shadowed bookshelves vanishing into darkness. On the
> nearest desk, one modern mechanical keyboard in hot pink (#FF2D9B) among the quills.
> Warm amber candlelight, heavy shadow, no people.

---

## VI — Signal (contact)

### `contact-bg.jpg` — 2560×1440
> [STYLE] A formal Italian garden at night: dark clipped hedges, a marble fountain, cypress
> silhouettes, moonlit fog low on the ground, fireflies as tiny points of warm light. One
> statue in the middle distance holds a softly glowing hot pink (#FF2D9B) rotary telephone.
> Deep greens and blacks, serene and a little funny.

---

## Texture

### `tear-edge.png` — 2560×300, cutout
> Macro photograph of a horizontal torn paper edge, thick cream cotton paper (#EDE8DC),
> ragged fibrous tear running across the full width, photographed straight-on, the area above
> the tear is a solid flat neon green background, the paper fills everything below the tear.
> Soft even light, high detail of paper fibers.

*(Remove the green → transparent top. This is the "page rip" transition into the Projects section.)*

---

## 3D — already handled

The rotating DNA helix in section VI is **generated in code** (Three.js) — no asset needed.
If you later want a real 3D statue/object: generate views in Nano Banana → build in
[Meshy.ai](https://meshy.ai) or [Spline](https://spline.design) → export GLB → I'll wire it in.

## Upscaling (optional, worth it)

Before final deploy, run the five 2560-wide backgrounds through an upscaler
(Magnific, Topaz, or even Nano Banana's own upscale) and re-save. Retina screens will thank you.
