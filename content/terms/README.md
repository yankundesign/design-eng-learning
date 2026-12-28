# Terms

One folder per term: `NNN-slug/term.md`. This is the source of truth. The site page, the explainer video and the posts are built from it.

## Front matter
| Key | Meaning |
| --- | --- |
| `id` | `NNN-slug`, never changes |
| `term` | The token as written in code, e.g. `cubic-bezier()` |
| `name` / `name_zh` | Plain name in English and Chinese |
| `track` | Motion, Interaction, Visual, UI craft or Code |
| `module` | Curriculum module number |
| `summary` / `summary_zh` | One full sentence for the home tile, in English and Chinese |
| `logo` | How the logo's blue "&" demonstrates the term: `origin`, `to` (target transform), `easing`, optional `pin` |
| `status` | `draft` → `ready` → `done` (see `program/cadence.md`) |
| `learned` | Date of the lesson |
| `related` | IDs of related terms |
| `sources` | Where the rules were checked |

## Sections, in order
Lesson · In plain words · Rules of thumb · Code · Say this to your agent · Demo spec · Video plan · 中文 · Corrections

The `## 中文` section holds the Chinese the site shows behind the 中文 switch: name, one-line lead, rules and the agent prompt. Code stays in English.

Start from `_template/term.md`.
