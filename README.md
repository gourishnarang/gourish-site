# Gourish Narang — Vol. I

A one-page scroll-story portfolio. Renaissance oil painting × AI/healthcare, one hot-pink
accent, full-viewport sections, smooth scroll, cursor parallax, a finger-spark, and a
Three.js DNA helix. No framework, no build step.

## Preview right now

Double-click `index.html`. That's it. (Animations need internet once, for the GSAP/Lenis CDNs.)

## The 4-step path to "done"

1. **Generate the art.** Open `PROMPTS.md`, run the prompts through Nano Banana Pro,
   save results over the placeholders in `assets/img/` — **same filenames**. The site
   updates itself.
2. **Edit the words.** Open `index.html`, search for `EDIT` — every link and placeholder
   text is marked with an HTML comment. Projects 2 & 3 need real names + descriptions.
   Writing section needs your real essay links. Check the email address.
3. **Aim the spark.** Open `js/main.js`, top of file: `CONFIG.spark = { x: 0.50, y: 0.42 }`.
   Nudge x/y (fractions of the screen) until the spark sits exactly on your figures'
   fingertips. Everything else in CONFIG is tweakable too (burst size, frequency).
4. **Deploy — no terminal needed.** Go to [app.netlify.com/drop](https://app.netlify.com/drop),
   drag the whole `gourish-site` folder onto the page. Live URL in ~20 seconds.
   Custom domain: Netlify → Domain settings → add yours (~₹800/yr for a .in/.dev at
   Cloudflare or GoDaddy).

## What's where

```
index.html            all content & structure (edit text here)
css/style.css         all styling — accent color is --pink in :root, change once
js/main.js            all motion — CONFIG block at top is yours to tweak
assets/img/           13 images (currently placeholders, see PROMPTS.md)
tools/                the script that made the placeholders (safe to delete)
```

## How the effects work (so you can tweak them)

- **Smooth scroll** — Lenis, loaded from CDN. Falls back to native scroll if offline.
- **"3D" scenes** — they're layered images. Each `.layer` has `data-depth`; higher = closer
  to camera = moves more with the cursor and scroll. Add layers to any section by copying
  the pattern.
- **Finger spark** — a `<canvas>` particle system + a blurred pink radial glow with
  `mix-blend-mode: screen`. Continuous shimmer + random bursts.
- **Giant section words** — `.giant-word` elements that drift horizontally on scroll
  (`data-drift`). The Who-section figure overlaps its word because of z-index — that
  "text behind the person" trick is just stacking order.
- **Projects** — the section pins for 2 extra screen-heights (GSAP ScrollTrigger) while
  cards & text swap. To add a 4th project: copy a `.proj-card` + `.proj-text` pair, done —
  the JS counts them.
- **DNA helix** — pure Three.js code in `main.js` (`startHelix`), no 3D file. Colors come
  from CONFIG.
- **Grain** — an inline SVG noise texture in CSS, animated 4 steps/sec. Opacity in
  `#grain`.

## Accessibility & performance notes

- Respects `prefers-reduced-motion` (parallax/spark/smooth-scroll switch off).
- If CDNs are blocked, the site degrades to a static, fully readable page.
- Keep backgrounds ≤ ~500KB each after generation (export JPG quality ~80). If the final
  images are heavy, tinypng.com them.

## Later, if you want

- A blog → that's the moment to move to Astro/Next; all GSAP code ports as-is.
- Real 3D statues → Meshy/Spline GLB, ask and I'll wire a loader.
- OG image + favicon → generate a 1200×630 crop of the hero art, add two meta tags.
