# Site spec · v1

What a coding agent builds next. Read `CLAUDE.md` and `DESIGN.md` first. `v0-static/index.html` is the approved design: match it for look, behavior and copy, then make it maintainable.

## Stack (ADR 0002, still proposed: confirm with Yankun before starting)
Next.js App Router + TypeScript. Content from `../content/terms/*/term.md` (front matter + sections). Plain CSS with variables taken from `DESIGN.md` (names as in v0: `--bg`, `--card`, `--inner`, `--ink`, `--grey`, `--faint`, `--line`, `--blue`, `--ease-out`). Fonts: Geist, Geist Mono, Noto Sans SC. Motion (Framer Motion) only where CSS and the Web Animations API can't do it. Deployed on Vercel from GitHub: preview per pull request, `main` to production.

## Pages
| Route | Content |
| --- | --- |
| `/` | Bar, living-logo header, grid of term tiles, next-term teaser tile, footer |
| `/terms/[slug]` | Bar, term page (anatomy below), footer |
| `/rss.xml` | One item per term |

Language: English by default; 中文 through the switch. Put it in the URL for v1 (`/zh/...`) so Chinese pages can be shared, and remember the visitor's choice.

## Bar (every page)
Sticky, 64px, translucent with backdrop blur. Left: the blue "&" as the home link. Right: GitHub, Slow motion switch, EN / 中文 switch. On phones hide GitHub and the Slow motion label (keep the label for screen readers).

## Home
1. **Living logo:** "Pixel" and "Prop" at 70% of the "&" size, baseline-aligned, one line. The "&" loops the selected term's logo motion from its `logo` front matter (`origin`, `to`, `easing`): 2.6s loop with holds. Show a small ink pin at the origin when the term is `transform-origin`.
2. **Tagline** on the left; **"Applied to the logo" dropdown** on the right, defaulting to the newest term. Listbox pattern: button with `aria-haspopup="listbox"`, options showing the token and plain name, arrows / Home / End / Enter / Esc, outside click closes. Opens with scale 0.95 → 1 and opacity in 200ms ease-out from its top-right corner (top-left on phones); closes in 150ms.
3. **Tiles:** two columns at 760px and up, one below. Each tile: number and track above; a 4:3 inset with the term's live tile demo and a faint P&P watermark; the token as title and the one-sentence `summary` below. The whole tile is the link. The next term appears as a muted, non-link teaser tile.

## Term page (in order)
1. Header: faint big number in the left column; token as title; plain name; lead (`## In plain words`, or the Chinese section).
2. Playground card (from `## Demo spec`).
3. With and without: two cards, same trigger and duration, Replay button, caption under each.
4. Rules of thumb in one card.
5. In code: CSS and React blocks, each with Copy.
6. Say this to your agent: dark card with Copy.
7. Previous / next as two cards.

## Demos (one set per term)
`components/demos/<slug>/Playground.tsx`, `Compare.tsx`, `Tile.tsx`, plus the logo motion in front matter. Current set (see v0 for exact behavior):
- **001 cubic-bezier():** curve editor with draggable handles and presets · panel enter with `ease` vs strong ease-out · tile: linear vs ease-out race.
- **002 transform:** `left` vs `transform` lanes with a "make the browser busy" button · width vs scale with neighbors · tile: middle square scales, neighbors stay.
- **003 transform-origin:** nine-pin playground · dropdown from center vs top left · tile: square scales and rotates around a pin moving corner → center → corner.
- **004 duration:** duration slider and curve picker, with a clock bar split into arrival (blue, to 90% of the distance) and landing (grey) · two drawers on one Open / Close button, 300ms `ease` vs 500ms drawer curve, interruptible CSS transitions, side by side on phones too · extra rules card "When longer is worth it" · tile: two bars reaching a shared 90% tick together.

Shared: `SlowMotionProvider` (global 4× via `playbackRate`), `CopyButton`, `CodeBlock`, `ComparePair`, `Tile`, `LogoAmpersand`, `LogoDropdown`, `LanguageSwitch`.

## Content and translation
All copy comes from `content/terms/NNN-slug/term.md`: front matter (`summary`, `summary_zh`, `name`, `name_zh`, `track`, `logo`) and sections, with Chinese in the `## 中文` section. Captions and labels inside demos currently live in v0 as `data-zh` attributes; move them into the content files or a small dictionary per demo. Code stays in English in both languages.

## Where things are in v0
One HTML file. CSS in section blocks (bar and header, home tiles, term pages). Script: `startSpecs()` tile loops (paused off-screen by an IntersectionObserver) · `AMP` and `ampPlay()` logo motion · `ddShow` / `ddHide` / `choose` dropdown · `setLang()` swaps every `[data-zh]` element and remembers the choice · `route()` hash routes (`#cubic-bezier`, `#transform`, `#transform-origin`) · curve editor, comparisons, busy lanes and pins per term.

## Requirements
- Works at 360px with no sideways scroll; 44px targets; visible focus.
- `prefers-reduced-motion`: no autoplay loops; demos and the logo play on press only; fades only.
- Tile loops pause off-screen. Lighthouse performance ≥ 95; no layout shift from fonts.
- OG image per term. Run `emil-review-animations` and `emil-prep-for-prod` before launch.

## Done when
Every term in `content/terms/` renders in both languages, every v0 demo and interaction is reproduced, it's deployed on the chosen domain, and pull requests get preview links.
