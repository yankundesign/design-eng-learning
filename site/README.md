# Site · Pixel & Prop

The public glossary. One page per term, built from `content/terms/`.

## Now: v0
`v0-static/index.html` is the approved design, in one HTML file with its fonts, icons and share image (`og.png`) beside it. Open it in a browser.
- Bar with the blue "&" as home, Slow motion and an EN / 中文 switch (English by default).
- Living-logo header: the "&" demonstrates a term, picked from the "Applied to the logo" dropdown.
- A grid of cards, each a live demo of a term with a one-sentence summary, plus a teaser for the next term.
- Term pages (`#cubic-bezier`, `#transform`, `#transform-origin`, `#duration`, `#border-radius`, `#tabular-nums`, `#box-shadow`) built from cards: playground, with and without, rules, code, agent prompt.

## Next: v1
Build from `SPEC.md` once ADR 0002 (stack) is confirmed. Keep v0 until v1 matches it term for term, in both languages.

## Adding a term to v0 (until v1)
1. Add a tile `<li>` in `.grid` (number, track, media demo, token, summary with `data-zh`), and move the "next" teaser along.
2. Add a `<main data-view="slug" hidden>` term page following the others; give every piece of copy a `data-zh` with its Chinese.
3. Add the slug to `views` and `names` in the router, its demos to `enter()`, its tile loop to `startSpecs()`.
4. Add its logo motion to `AMP` and an option to the logo dropdown; make it the default if it's the newest term.
5. Run `node scripts/build-fonts.mjs` from the repo root. The Chinese font holds only the characters the page uses, so new copy needs a new file.

## Hosting
Live at https://pixelandprop.dev on Vercel. Every push to `main` publishes the site.
- Root directory `site/v0-static`, framework preset Other, no build command.
- Share terms as `/terms/cubic-bezier`, not `#cubic-bezier`. `vercel.json` sends them to the right place in v0, and v1 will use the same addresses.
- `pixelandprop.dev` is the main address; `www.pixelandprop.dev` redirects to it.
- The domain is written into the canonical and `og:` tags in `index.html`. Change it there if it ever moves.
