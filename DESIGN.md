---
version: alpha
name: Pixel & Prop
description: A design engineering glossary. Light grey ground, white cards, Geist type, and one Klein Blue for the subject of each term. The blue ampersand is the logo and demonstrates a term.
colors:
  primary: "#0B0B0B"
  subject: "#002FA7"
  light:
    background: "#F4F4F4"
    surface: "#FFFFFF"
    surface-inset: "#F6F6F6"
    on-surface: "#0B0B0B"
    on-surface-muted: "#6E6E73"
    faint: "#E6E6E6"
    line: "#E6E6E6"
    subject: "#002FA7"
  dark:
    background: "#0B0B0B"
    surface: "#151515"
    surface-inset: "#1C1C1C"
    on-surface: "#F0F0EE"
    on-surface-muted: "#9A9A9E"
    faint: "#1D1D1D"
    line: "#262626"
    subject: "#4D74FF"
typography:
  logo:
    fontFamily: Geist
    fontSize: clamp(72px, 13vw, 196px)
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: -0.05em
  title:
    fontFamily: Geist
    fontSize: clamp(36px, 6.4vw, 84px)
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.035em
  heading:
    fontFamily: Geist
    fontSize: clamp(22px, 2.4vw, 28px)
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.035em
  card-title:
    fontFamily: Geist
    fontSize: clamp(20px, 2vw, 24px)
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.02em
  body:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  lead:
    fontFamily: Geist
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
  caption:
    fontFamily: Geist
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  code:
    fontFamily: Geist Mono
    fontSize: 0.9em
    fontWeight: 400
    lineHeight: 1.6
  cjk:
    fontFamily: Noto Sans SC
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: 8px
  md: 12px
  inset: 20px
  card: 28px
  pill: 999px
spacing:
  gutter: max(4vw, 16px)
  content-max: 1320px
  bar-height: 64px
  grid-gap: 14px
  card-padding: 10px
  section: clamp(40px, 6vw, 64px)
motion:
  press:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  move:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
  drawer:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.32, 0.72, 0, 1)
  hover:
    duration: 200ms
    delay: 0ms
    timingFunction: ease
  toggle:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  card-glow-first-lap:
    duration: 1200ms
    delay: 0ms
    timingFunction: ease-out that ends at loop speed, not at zero (kick 4; see Motion)
  card-glow-loop:
    duration: 5000ms
    delay: 1200ms
    timingFunction: linear along the card's outline (constant distance per second)
components:
  tile:
    backgroundColor: "{colors.light.surface}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  tile-media:
    backgroundColor: "{colors.light.surface-inset}"
    rounded: "{rounded.inset}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.light.surface}"
    rounded: "{rounded.md}"
    padding: 0 18px
  dropdown:
    backgroundColor: "{colors.light.surface}"
    rounded: "{rounded.md}"
  agent-prompt:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.light.surface}"
    rounded: "{rounded.card}"
---

## Overview

A field guide for designers, not a marketing site. White cards on a light grey ground, each one a live demo of a term. Everything is black or grey except the subject of each term, which is Klein Blue, so a reader always knows where to look. The logo is a big blue ampersand between "Pixel" and "Prop", and it demonstrates a term: by default the newest one, or any term picked from the dropdown under it.

Reference implementation: `site/v0-static/index.html`. CSS variables there: `--bg` (background), `--card` (surface), `--inner` (surface-inset), `--ink`, `--grey`, `--faint`, `--line`, `--blue` (subject), `--ease-out`.

## Colors

- `primary` is near-black ink for text and primary buttons.
- `subject` (Klein Blue `#002FA7`) marks the subject of the term: the element that moves in a motion term, the property being changed in a visual or UI term. It is also the logo ampersand. Never use it for decoration or ordinary text. One exception, decided 2026-12-21: the soft glow that circles a home card on hover is blue.
- `background` is the light grey page; `surface` is the white card; `surface-inset` is the field inside a card that holds a demo.
- `on-surface-muted` is `#6E6E73`, not lighter: it has to hold 4.5:1 for small text on the grey ground as well as on white cards.
- Neutral shapes in a demo (the card around the blue one, an empty bar) are `line` mixed with 14% ink, `--shape` in the CSS.
- `faint` is for very quiet type: the big term number on a term page and the P&P watermark in tile media.
- Dark mode keeps the same idea at night; the subject blue lifts to `#4D74FF` for contrast.

## Typography

- Geist for all text. Titles at weight 700 with tight tracking (−0.035em to −0.05em); body at 400–600.
- The logo: "Pixel" and "Prop" at 70% of the ampersand's size, so the blue "&" leads.
- Geist Mono only for code, values and term tokens. No uppercase or tracked mono labels.
- Chinese uses Noto Sans SC; Geist has no Chinese glyphs, so the browser falls back to it per character.

## Layout

- Content up to 1320px, gutters `max(4vw, 16px)`. Works at 360px with no sideways scroll.
- Bar (64px, sticky, translucent): the "&" home icon on the left; on the right GitHub, Slow motion and the EN / 中文 switch. No term count.
- Home: living-logo header, then a two-column grid of tiles (one column under 760px).
- Term page: faint number in a left column, title, plain name and lead, then cards: playground, with-and-without pair, rules, code, agent prompt, previous / next.

## Elevation & Depth

Flat. Cards are separated from the ground by a 1px `line` ring (box-shadow `0 0 0 1px`, `--ring`), not drop shadows. On hover the ring darkens (`--ring-hover`: `line` mixed with 18% ink); that one change is the hover for every white control: the dropdown trigger, the Slow motion pill, ghost buttons, previous / next. Home cards are the exception: their outline never changes on hover, and a blue glow circles them instead (see Components, Tile). Filled grey controls (chips, Copy) darken their fill by 7% ink instead. Only floating UI (dropdowns, demo menus, panels) gets a soft shadow, as the real component would.

Two z steps only: popovers (`--z-pop`) sit under the sticky bar (`--z-bar`).

## Shapes

Cards 28px, insets 20px, buttons 12px, small elements 8px, toggles and chips as pills. Inner radius = outer radius − padding.

## Motion & Micro-interaction

- The tokens above are the only curves and durations. Enter and exit use ease-out; never ease-in.
- Animate `transform` and `opacity` only. Press feedback `scale(0.97)` (cards `0.99`).
- Popovers scale from 0.95 with `transform-origin` on the edge that touches their trigger (the logo dropdown opens from its top-right, top-left on phones).
- Tile demos loop and pause when off-screen. Every demo respects `prefers-reduced-motion` (no autoplay loops; play on demand) and the Slow motion switch (4× slower).
- Hover effects sit behind `@media (hover: hover) and (pointer: fine)`. Every pressable thing has both a hover and a press state.
- UI that can be clicked again mid-motion (dropdown, switches, Copy) uses CSS transitions, not keyframes, so it turns around from where it is.
- Thumbs that slide (the language switch, the Slow motion knob) use `toggle`: ease-out, because the person just tapped it.
- Pages cross-fade for 200ms (opacity only) instead of cutting.
- The card glow has two rules of its own. The first lap eases out to the loop's speed, never to zero, or it stalls at the corner before the loop starts. And it moves at a constant distance per second along the card's outline, not a constant angle, or it races through the corners.
- Reduced motion keeps colour and opacity fades and drops everything that travels.
- Focus rings are ink, never blue.

## Voice & Content Strategy

Designer-first: analogy (Figma, After Effects, physical objects), then the real value, then "say this to your agent". Plain words, short sentences, no hype. Every tile has a one-sentence summary. English is the default; 中文 is a full translation behind the switch, never mixed into English text. Code stays in English in both.

## Components

- **Living logo:** "Pixel & Prop" with a blue "&" that loops a term's motion (origin, target transform and easing come from the term's `logo` front matter). A pin dot shows when the term is about an origin.
- **Logo dropdown:** "Applied to the logo" listbox; each option shows the token and its plain name. Keyboard: arrows, Home/End, Enter, Esc; closes on outside click.
- **Language switch:** two equal halves (EN / 中文) with one ink thumb that slides between them; remembered per visitor, and restored without sliding on load.
- **Slow motion switch:** a pill button with a small track and knob; the track is blue when on. On phones the label is visually hidden, not removed, so it keeps its name.
- **Copy button:** "Copy" and "Copied" are stacked in one cell, so the button never changes width; the labels cross-fade with a 4px vertical shift.
- **Home icon:** the blue "&" at the top left; tilts slightly on hover, and the press scales on top of the tilt.
- **Tile:** number and track above, a large live demo in an inset with a faint P&P watermark, token and one-sentence summary below. The upcoming term shows as a muted teaser tile.
  - Hover (and keyboard focus): no border or shadow change. A blurred blue arc behind the card starts at the top-left corner, runs one clockwise lap in 1200ms, then keeps circling at 5s per lap. Subject blue at 40% opacity, 6px blur, no spread past the card edge, arc half the outline long with a bright leading edge, plus a full ring at 10% under it. Fades in and out over 200ms; coming back mid fade keeps the current angle. Reduced motion: the arc rests at the corner and only fades. Not on touch, not on the teaser tile.
- **Agent prompt:** a dark card with Copy.

## Covers

Every cover is made as three options, one per style: **side by side** (two devices, the same action, the left one goes wrong and the right one works), **full bleed** (one component filling the canvas and running off the bottom) and **tilted** (one device in perspective with its layers lifted apart).

- Ground is `background`. The subject is solid `subject` blue with white content on it. Everything else is ink, white and grey.
- Show real product UI with invented content, never grey placeholder bars. A simple drawn product picture, like a cup seen from above, stands in for a photo.
- Earlier positions of a moving part are the same shape in `subject` at 10–28%. White at 13% makes wells inside a blue surface. The page behind an overlay is dimmed with ink at 32%, less as the overlay leaves.
- Device frames are ink, 10px thick, with corners of 62px outside and 52px inside. The finger is a white disc with a soft shadow, the one shadow on a cover; a tap adds two thin white rings. Arrows are ink.
- Headline: Noto Sans SC 900, 124px on a 1080×1440 canvas, two lines.

## Do's and Don'ts

- Do let the demos be the pictures. Don't add illustrations, gradients, glass or emoji.
- Do keep one accent. Don't color headlines or add a second hue.
- Don't bring back thick black rules; separate things with space and cards.
- Don't use a giant pale wordmark, a centered badge nav or superscript counts; they read as a copy of other galleries.
- Don't use numbered eyebrows, uppercase mono labels or cream-and-serif styling.
