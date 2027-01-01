# Changelog

Site and program changes worth remembering. Newest first.

## 2026-12-31
- Term 007, `box-shadow`, added to the site: home tile, term page, logo motion and Chinese. The angle is three faint layers instead of one dark one: a ring for the edge, a contact layer where it touches the page, and a soft layer for height.
  - The playground has a height slider and a switch for each layer. It reads out how much darker the page gets above and below the menu, and can draw the layers in blue.
  - With and without shows the same chat menu twice, with close-ups of its top and bottom edges. The demo stages stay white in dark mode, because black shadows need a light page.
  - The logo's "&" now casts a shadow while this term is picked.
  - The teaser is now 008, `text-wrap`.
  - Chinese font files rebuilt for the new copy.
- Term 006, `tabular-nums`, added to the site: home tile, term page, logo motion and Chinese. The angle is numbers that hold still: when digits have different widths, a countdown pushes the words beside it on every tick.
  - The playground has a slider for the time left and a Default / Tabular switch. It draws a box around each digit and reads out how far the words have moved.
  - Play counts the same line down twice, with default digits and with tabular ones. Under it, three prices show the same problem in a column.
  - The teaser is now 007, `:active`.
  - Chinese font files rebuilt for the new copy.

## 2026-12-29
- Term 005, `border-radius`, added to the site: home tile, term page, logo motion and Chinese. The angle is corners that share a center: inner radius = outer radius − padding. It's the first term about looks instead of motion.
  - The playground has two sliders and a three-way switch, and measures the gap at the corner as you go.
  - The teaser is now 006, `:active` (first in the curriculum's Next list). It used to say type scale.
  - Chinese font files rebuilt for the new copy.
- `README.md` rebuilt around pictures. It opens on two menus with different `transform-origin` values, then tells the story from what looks off to the prompt that fixes it.
  - The moving pictures are SVGs with CSS inside, drawn by `scripts/build-readme-art.mjs` into `assets/readme/`, in light and dark, with still versions for reduced motion. Run the script again when a demo changes or a term is added.
  - Border-radius has a tile there too, and the logo at the top now acts out all five terms.

## 2026-12-28
- The site is live at https://pixelandprop.dev, on Vercel. Pushes to `main` publish it, and `www` redirects to the main address.

## 2026-12-27
- New positioning: make AI-built products feel genuinely well-designed. The site tagline (English and Chinese), search and link preview descriptions, share image and `README.md` now say so. Before, they described a designer's glossary with one term a day.
  - Chinese font files rebuilt for the new tagline.

## 2026-12-21
- Term 004, `duration`, added to the site: home tile, term page, logo motion and Chinese. The angle is felt time vs. clock time: a 500ms drawer on a steep curve covers 90% of its distance as soon as a 300ms `ease` one does.
  - Its page has one extra card, "When longer is worth it", because the conditions are the lesson.
  - The old teaser said "500ms feels broken", the opposite of this lesson. The teaser is now 005, type scale (first in the curriculum's Next list).
  - Chinese is now split over two font files (112 KB and 16 KB), written by `scripts/build-fonts.mjs`.
- v0 prepared for launch on Vercel at pixelandprop.dev:
  - Fonts are hosted with the site instead of loaded from Google (`scripts/build-fonts.mjs`). English readers download about 54 KB of fonts; the 108 KB Chinese file loads only when Chinese is shown. No visual change.
  - Added the description, favicon and touch icon (the blue "&"), share image, browser bar color and `vercel.json` (font caching, `/terms/<slug>` links).
  - Section and card headings are now second level (`h2`), so screen readers no longer skip a level. Code blocks that scroll sideways can be reached by keyboard.
  - With reduced motion on, the `transform-origin` square no longer plays by itself on load.
- Card hover is now a blue glow that circles the card, decided from a prototype with a control panel (since deleted):
  - Subject blue, 40% opacity, 6px blur, 0px spread, arc 180° with a 10% full ring under it, starts top left, clockwise, hairline kept.
  - First lap 1200ms easing out to loop speed (kick 4), then 5s per lap at even speed along the outline; 200ms fade.
  - Rejected: a darker ring and drop shadow on hover (no solid border); a 300ms first lap (the first idea; changed to 1200ms after seeing it); a standard ease-out for the first lap (it stops dead, then lurches into the loop); turning at a constant angle (about twice as fast through corners as along the sides).
  - `DESIGN.md` and `CLAUDE.md` rule 4 now allow this one non-subject use of blue.
- UI and motion pass on v0 (review against Emil's skills): sliding thumb on the language switch; logo dropdown moved from keyframes to interruptible transitions; hover and press states on every button, link and card; Copy cross-fades to "Copied" without changing width; 44px hit areas on the small controls and the curve handles; ink focus rings; reduced motion keeps fades; pages cross-fade.
- Muted grey darkened from `#76767A` to `#6E6E73` so small grey text passes 4.5:1 on the grey ground (`DESIGN.md` updated).
- Site redesigned: living-logo header (the blue "&" demonstrates a term, picked from a dropdown), card grid with live demos, fewer lines, light grey ground (ADR 0009).
- EN / 中文 switch, English by default; Chinese added to every term (`## 中文` sections, `summary_zh`).
- Tile descriptions are now full sentences (`summary` in each term).
- Typefaces switched to Geist and Geist Mono on the site (ADR 0008).

## 2026-12-20
- GitHub repo `yankundesign/design-eng-learning` (public) holds the site only; social, studio and program stay local (ADR 0007).
- Renamed to Pixel & Prop; Rednote series 设计工程词典 (ADR 0006).
- Scope widened from motion to five tracks: motion, interaction, visual craft, UI polish, CSS and React.
- Program set up: repo structure, charter, roadmap, curriculum, cadence.
- Terms 1–3 written: `cubic-bezier()`, `transform`, `transform-origin`.
- Site prototype v0 (single HTML file) with live demos for terms 1–3.
- Accent changed from signal red to Klein Blue `#002FA7`.
- Explainer videos for terms 1–3 rendered for X (1:1) and Rednote (3:4).
