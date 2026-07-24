# Image Generation Prompts — Gourish Narang, Vol. I

Art concept: **Renaissance oil painting × AI/healthcare.** Classical figures, luminous
golden light, aged varnish — with exactly ONE modern object per scene rendered in
**hot pink (#FF2D9B)**. The pink object is the punchline; everything else stays period-accurate.
That contrast IS the taste.

> ⚠️ **LUMINOSITY IS THE #1 RULE.** The v1 images came out dark, dull, and flat — because
> the old prompt said "muted, chiaroscuro, deep greens, dark." We're reversing that. Every
> image must be **bright, luminous, high dynamic range**: brilliant highlights AND deep
> shadows in the same frame (full tonal range), warm golden-hour or dawn light flooding the
> scene. Think a sunlit Claude Lorrain / Turner sky, not a dim candlelit interior. If a render
> looks overcast, grey, or evenly mid-toned — reject it and add "brighter, more luminous,
> stronger sunlight, higher contrast."

---

## Rules (read once, they matter)

1. **One session.** Generate everything in a single Nano Banana Pro chat. After the first
   image lands, say *"keep this exact painting style for all following images"* and reference
   earlier images. This is how you get consistency across sections.
2. **The style block.** Every prompt below starts with `[STYLE]`. That means paste this:

   > Late-Renaissance oil painting in the manner of the old masters (Claude Lorrain, Turner),
   > **luminous golden light flooding the scene, bright radiant sky, high dynamic range with
   > brilliant highlights and deep rich shadows, full tonal range, sunlit, glowing atmosphere,**
   > warm bone and honey tones, visible brushwork, subtle aged craquelure varnish, cinematic
   > composition — colours rich and saturated, except one modern object in the purest, most
   > saturated hot pink (#FF2D9B), the single most vivid accent in frame. Bright and vivid,
   > NOT dark, NOT muddy, NOT overcast, NOT low-contrast. No text, no watermark, no signature.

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
> [STYLE] A wide luminous Italian landscape at golden hour: umbrella pines and cypress trees
> lit warmly by low sun, towering brilliant white-and-gold clouds in a radiant blue sky,
> distant sunlit classical ruins, brilliant golden light flooding the horizon. Bright, airy,
> high dynamic range. No people. The center of the composition is calm open sky — figures
> will be placed there later. Faint golden-ratio spiral construction lines etched over the
> sky, extremely subtle.

### `hero-figure-left.png` — ~1400×1800, cutout
> [STYLE] Full-body young figure in flowing white and pale-rose renaissance robes, brightly
> and warmly lit as if by golden sunlight, luminous glowing fabric, body floating mid-air as
> if leaping, angled toward the right, one arm fully extended right with index finger pointing,
> hair windswept, fabric billowing. In the other hand: a modern hot pink (#FF2D9B) smartphone.
> Radiant, high dynamic range, richly lit. Full figure entirely visible, nothing cropped,
> isolated on a solid flat neon green background.

### `hero-figure-right.png` — ~1400×1800, cutout
> [STYLE] Full-body young figure in warm bronze and oxblood renaissance robes, brightly and
> warmly lit by golden sunlight, luminous glowing fabric with rich highlights, floating
> mid-air, body angled toward the left, one arm fully extended left with index finger
> pointing, robes billowing dramatically. In the other hand: a hot pink (#FF2D9B) stethoscope
> hanging loosely. Radiant, high dynamic range. Full figure entirely visible, nothing cropped,
> isolated on a solid flat neon green background.

*(These two reach toward each other; the site draws the spark where fingers meet.
After you drop them in, open `js/main.js` and nudge `CONFIG.spark {x, y}` onto the fingertips.)*

### `hero-foliage.png` — 2560×900, foreground strip, cutout
> [STYLE] A foreground strip of lush treetops and flowering white shrubs seen from slightly
> below, dense at the bottom fading to nothing at the top, warmly lit greens catching golden
> light with bright blossoms, some rich shadow for depth. Isolated on a solid flat neon green
> background. This sits at the bottom edge of the hero scene as a foreground parallax layer.
> (Keep foliage greens clearly distinct from the neon key-green so it cuts out cleanly.)

---

## II — Who

### `about-bg.jpg` — 2560×1440
> [STYLE] A luminous painted twilight sky like a renaissance ceiling fresco: rich glowing
> blues deepening to indigo at the edges but bright and radiant toward the centre, brilliant
> hand-painted golden stars, luminous gilded clouds catching the last light, a faint
> constellation diagram in thin gold lines. Glowing, atmospheric, high contrast between the
> bright starlit centre and darker corners. No people, no ground.

### `about-figure.png` — ~1200×1600, cutout
> [STYLE] Brightly and warmly lit waist-up portrait (luminous, high dynamic range, rich
> highlights on face and fabric) of a young man in his early twenties with dark curly hair, in a
> deep violet renaissance doublet with white ruffled collar, looking directly at the viewer
> with calm confidence, holding a modern laptop open in his hands — the laptop lid is hot
> pink (#FF2D9B). Painted exactly like an old-master portrait. Full head and torso visible,
> nothing cropped, isolated on a solid flat neon green background.

*(Optional flex: give it a reference photo of yourself in the same chat — "paint this person
in that style." Nano Banana Pro handles likeness well. Then it's actually YOU as the portrait.)*

---

## III — Now (Prism)

### `now-bg.jpg` — 2560×1440
> [STYLE] Interior of a renaissance anatomical theatre: steep wooden circular galleries,
> marble floor, warm daylight pouring through a high oculus/skylight and flooding the space.
> In the center where the dissection table would be, a single modern hospital monitor on a
> stand glows hot pink (#FF2D9B), casting pink light onto the nearest rails. Bright, luminous,
> high dynamic range, awe-inspiring. Empty of people. Reverent, slightly surreal.

---

## IV — Projects (framed cards)

### `card-prism.jpg` — 1200×1500
> [STYLE] A vertical still-life: an illuminated medieval manuscript page, its margins
> decorated with gold leaf catching warm light — the manuscript's text area is a glowing
> modern patient-record interface in hot pink (#FF2D9B), with tiny painted angels examining
> it through magnifying glasses. Warm luminous background, rich light, gilded and glowing.

### `card-lab-01.jpg` — 1200×1500
> [STYLE] A vertical still-life: a classical marble bust wearing a modern VR headset painted
> hot pink (#FF2D9B), on a wooden table with scattered quills, brass instruments and a
> half-burned candle. Dark green drapery background. Vanitas painting mood.

### `card-lab-02.jpg` — 1200×1500
> [STYLE] A vertical still-life: an ornate gilded birdcage, inside it a small levitating hot
> pink (#FF2D9B) geometric orb emitting bright light rays that illuminate the scene, painted
> moths circling it. Warm glowing background, strong light from the orb. Luminous, high contrast.

*(When you know what Experiments 01/02 actually are, regenerate these with an object that
represents each project. The formula: classical still-life + one pink anachronism.)*

---

## V — Writing

### `writing-bg.jpg` — 2560×1440
> [STYLE] A sunlit renaissance scriptorium: long wooden desks, stacked manuscripts, ink pots,
> tall bookshelves, warm daylight streaming in through a large arched window and flooding the
> room. On the nearest desk, one modern mechanical keyboard in hot pink (#FF2D9B) among the
> quills. Bright golden daylight, luminous, rich warm tones with deep shadows, no people.

---

## VI — Signal (contact)

### `contact-bg.jpg` — 2560×1440
> [STYLE] A formal Italian garden under a luminous full moon: clipped hedges and a marble
> fountain lit silver-bright by brilliant moonlight, cypress trees, glowing mist catching the
> light, fireflies as points of warm light. One statue in the middle distance holds a softly
> glowing hot pink (#FF2D9B) rotary telephone. Luminous moonlit night, bright silvery
> highlights against deep shadow, high contrast — serene and a little funny. NOT murky.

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
