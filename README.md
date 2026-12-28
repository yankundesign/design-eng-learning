# Pixel & Prop

**Make AI-built products feel genuinely well-designed.** Live at [pixelandprop.dev](https://pixelandprop.dev).

AI gets a product working quickly. The details are where it feels off: a menu that swells from its own middle instead of growing out of the button, a panel that hesitates before it opens. Pixel & Prop takes one detail at a time and gives you a live demo, a with-and-without comparison, the code, and the exact words to give your coding agent.

It's for designers learning to build with AI or changing careers, people making products with tools like Cursor and Claude Code, indie developers, and vibe coders who want more polished work. You don't need to know CSS to start.

Made by Yankun, a product designer in Silicon Valley. The site reads in English or 中文; on Rednote the series is called 设计工程词典.

## Terms so far
| # | Term | Plain name |
| --- | --- | --- |
| 1 | `cubic-bezier()` | The easing curve |
| 2 | `transform` | Move it without moving the layout |
| 3 | `transform-origin` | The anchor point |
| 4 | `duration` | Felt time vs. clock time |

## What's here
| Path | What it is |
| --- | --- |
| `site/v0-static/index.html` | The current site: one HTML file, with its fonts and images beside it. Open it in a browser. |
| `site/SPEC.md` | What v1 builds next. |
| `content/terms/` | One folder per term. The site is built from these. |
| `DESIGN.md` | Colors, type, spacing and motion tokens. |
| `CLAUDE.md`, `AGENTS.md` | Context and rules for coding agents. |

## Working on it with agents
```bash
cp .env.example .env          # add your aiforui.dev token (never commit it)
./scripts/setup-skills.sh     # installs Emil Kowalski's skills into .claude/skills (git-ignored)
```

## Credits
Craft rules follow Emil Kowalski's design engineering skills (AI for UI). Type: Geist and Geist Mono.
