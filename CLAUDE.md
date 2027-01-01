# CLAUDE.md

Context for any agent working in this repo. Read this before touching anything.

## What this is

Yankun is a product designer becoming a design engineer: design craft plus enough CSS and React fluency to direct coding agents precisely. This folder runs a long-term learn-in-public program:

- **One term a day** across five tracks: motion, interaction, visual craft (type, color, space, surfaces), UI polish, and the CSS and React underneath. Taught designer-first.
- **Pixel & Prop**, a public glossary site (on Rednote the series is 设计工程词典) that documents every term with a live demo, a with-vs-without comparison, code and an agent prompt.
- **Daily posts** on X (English) and Rednote / 小红书 (Chinese), each with a short explainer video.

**Positioning** (2026-12-27): *Make AI-built products feel genuinely well-designed.* A Silicon Valley product designer turns design taste, interaction details and engineering knowledge into instructions AI can act on. The audience is wider than future design engineers: designers learning AI-assisted coding, people building with Cursor or Claude Code, indie developers, designers changing careers, vibe coders. Terms are the means and better products are the point, so content leads with the product problem. Read `social/positioning.md` (local) before writing any post, script, bio or site copy.

The craft standard is Emil Kowalski's design engineering skills (AI for UI course). When a skill covers the task, load it and follow it.

## Repo map

The folder `~/design-eng-learning` is a clone of the **public** GitHub repo `yankundesign/design-eng-learning`, which holds the website only. Production files live beside it but are git-ignored and never pushed.

```
In the GitHub repo (public)
  content/terms/NNN-slug/term.md   source of truth for each term (lesson, rules, code, prompt, demo spec)
  site/                            the website (v0-static = current prototype, SPEC.md = next build)
  DESIGN.md                        tokens and visual rules for site and videos
  scripts/, .github/               skill setup, issue and PR templates

Local only (git-ignored, on Yankun's Mac)
  studio/explainers/NNN-slug/      video explainer pages, rendered frame by frame, and cover.html
  studio/covers/                   the three cover styles: guide, template, render script, examples
  social/posts/NNN-slug/           post.md (status, schedule, links) + x.md + rednote.md + assets/
  social/positioning.md            audience, promise and point of view; read before writing any copy
  social/accounts.md, voice.md     handles, platform specs, credential policy, how posts sound
  program/                         charter, roadmap, curriculum, cadence, metrics, decisions (ADRs), retros
```

If you're working from a fresh GitHub clone, the local-only folders won't exist: stick to the site and `content/terms/`.

## Rules of the repo

1. **Content first.** A term exists when `content/terms/NNN-slug/term.md` exists. Site pages, videos and posts are derived from it. If they disagree, `term.md` wins; fix the derived thing.
2. **IDs are `NNN-slug`.** Three-digit number in learning order + the term's kebab-case name (`001-cubic-bezier`). The same ID names the content folder, the explainer folder, the post folder and the site route (`/terms/cubic-bezier`). Never renumber.
3. **Dates are ISO** (`2026-12-21`), times Pacific.
4. **Design follows `DESIGN.md`.** No new colors, fonts, radii or curves without adding them there first. Blue (`#002FA7`) marks what the term is about: the element that moves in a motion term, the property being changed in a visual one. Nothing else is blue, except the hover glow on home cards (see `DESIGN.md`).
5. **English is primary; Chinese is a full translation, not a summary.** Chinese copy lives next to the English, never in a separate tree: in `term.md` it's the `## 中文` section and the `_zh` front matter. On the site, English is the default and 中文 is a switch.
6. **Secrets never enter the repo.** Tokens go in `.env` (git-ignored). Social credentials live in Yankun's password manager, never in files.
7. **Paid skills never enter the repo.** `.claude/skills/` is git-ignored. Reinstall with `scripts/setup-skills.sh`. Don't copy their scripts or text into tracked files; reference them by name.
8. **Nothing is posted without approval.** A social agent may publish a post only when its `post.md` has `approved: true` and `status: ready` or `scheduled`.
9. **Record decisions.** Anything that would be expensive to reverse (stack, domain, repo visibility, visual identity) gets an ADR in `program/decisions/` (local only).
10. **The GitHub repo is public and holds the site only.** Never commit `social/`, `studio/` or `program/`, drafts, personal notes or anything from `.claude/skills/`. Run `git status` before every commit.
11. **Every cover comes as three options.** Whenever you make or redo a cover, make one in each style: side by side, full bleed, tilted. Show Yankun all three with the feed-size check, recommend one, and wait for the pick. Never deliver a single cover. Read `studio/covers/README.md` first.

## Which Emil skill to load

| Task | Skill |
| --- | --- |
| Deciding whether and how something animates | `emil-animate`, `emil-design-eng` |
| Naming a motion effect | `emil-animation-vocabulary` |
| Several elements animating together | `emil-choreograph` |
| Drag, swipe, sheets | `emil-gestures`, `emil-interaction-details` |
| Reviewing motion code | `emil-review-animations`, `emil-interrupt-ui` |
| Site typography, color, surfaces | `emil-typography`, `emil-color`, `emil-surfaces` |
| Final polish and generic-AI tells | `emil-ui-polish`, `emil-unslop-design` |
| Post copy, docs, READMEs | `emil-unslop-writing` |
| Explainer videos | `emil-package-my-work` |
| Design system / DESIGN.md tooling | `emil-design-system-setup` |
| Before launch | `emil-prep-for-prod` |
| Not sure | `emil-ask-emil` |

## Workflows

### Add a term (Definition of Done)
1. Copy `content/terms/_template/` to `content/terms/NNN-slug/` and fill every section. Check facts against Emil's skills and MDN.
2. Add it to the site from its `## Demo spec`: home tile, term page, logo motion, dropdown option, Chinese copy (`site/README.md` lists the steps).
3. Copy the closest explainer in `studio/explainers/`, adapt it, render stills, get Yankun's look approval, then render (`studio/README.md`). Make the three cover options from `studio/covers/template.html` and get a pick.
4. Copy `social/templates/post/` to `social/posts/NNN-slug/`, write `x.md` and `rednote.md` from the term, following `social/positioning.md` and `social/voice.md`, drop renders in `assets/`, set `status: ready`.
5. Update `program/curriculum.md` (status) and `social/calendar.md` (date).

### Build the site
Read `site/SPEC.md`. Until the stack decision (ADR 0002) is accepted, `site/v0-static/index.html` is the live reference for look and behavior; match it.

### Render a video
`studio/README.md`. Always stills first, full render after approval. Output goes to `studio/out/`, then into the post's `assets/`.

### Make a cover
`studio/covers/README.md`. Copy the template to `studio/explainers/NNN-slug/cover.html`, run `studio/covers/render.sh NNN-slug`, show all three options, then copy the pick to the post's `assets/rednote-cover.png`.

### Post (social agents)
`social/README.md`. Paste copy exactly as written in the fenced blocks. Record the post URL and time in `post.md`, then set `status: posted`.

## Motion defaults (from Emil's rules)

- Enter and exit: `cubic-bezier(0.23, 1, 0.32, 1)`; exits slightly faster than enters. Never `ease-in` for UI.
- On-screen movement: `cubic-bezier(0.77, 0, 0.175, 1)`. Drawers: `cubic-bezier(0.32, 0.72, 0, 1)`.
- UI durations under 300ms (modals and drawers up to 500ms). Press feedback: `scale(0.97)`, 160ms.
- Animate only `transform` and `opacity`. Never from `scale(0)`; start at 0.95.
- Popovers scale from their trigger (`transform-origin`); modals stay centered.
- Respect `prefers-reduced-motion`: keep fades, drop movement.

## Current status

Site: live at https://pixelandprop.dev from `site/v0-static/index.html` (Vercel publishes every push to `main`), terms 1–4: card grid, living-logo header, EN / 中文 switch. `site/SPEC.md` is the v1 brief for coding agents. Open decisions: v1 site stack (ADR 0002, local), social handles.
