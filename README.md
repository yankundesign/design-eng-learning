<div align="center">

<a href="https://pixelandprop.dev">
<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/readme/logo-dark-still.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/logo-light-still.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/logo-dark.svg">
  <img src="assets/readme/logo-light.svg" width="520" alt="Pixel & Prop. The blue ampersand acts out each term in turn: it rises, grows, pivots around a pin, turns as it shrinks, then shrinks around its own center.">
</picture>
</a>

**Make AI-built products feel genuinely well-designed.**

[See it live](https://pixelandprop.dev) · [The terms](#five-details-so-far) · [Design system](DESIGN.md) · [Run it](#run-it)

</div>

<a href="https://pixelandprop.dev/terms/transform-origin">
<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/readme/menus-dark-still.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/menus-light-still.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/menus-dark.svg">
  <img src="assets/readme/menus-light.svg" width="100%" alt="Two identical dropdown menus open under an Options button. The left one swells from its own middle. The right one grows out of the corner that touches the button. Then both play again in slow motion.">
</picture>
</a>

<p align="center"><i>The same menu, opened twice. The left one swells from its own middle. The right one grows out of its button.</i><br><sub>Both start at 85% size so you can see it. A real menu starts at 95%.</sub></p>

## The left one is what you usually get

AI gets a product working quickly. The details are where it feels off.

Nothing in that left menu is broken. Both menus open in 260ms, on the same curve. The left one still looks like it has nothing to do with the button you clicked, and you can see that without knowing any CSS.

Saying it is harder. "Make the menu feel nicer" gives a coding agent nothing to act on.

There is a word for it, though. In After Effects it's the anchor point. In CSS it's `transform-origin`, and the browser puts it in the exact center unless someone moves it. Once you have the word, the fix is one line:

```css
.dropdown { transform-origin: top left; }
```

Next time, you can ask for it before the menu gets built. This is the prompt from the lesson, ready to copy:

```text
Every popover, dropdown and tooltip scales in from 0.95 with opacity, and its
transform-origin sits on the edge that touches its trigger. With Radix, use its
transform-origin CSS variable (for example
var(--radix-popover-content-transform-origin)); with Base UI, use
var(--transform-origin), so the origin flips when the menu flips. Modals stay
centered.
```

Pixel & Prop does this one detail at a time. You see what's off, learn what it's called, and leave with words an agent can follow.

It's for designers learning to build with AI, people making products with tools like Cursor and Claude Code, indie developers, and vibe coders who want more polished work. You don't need to know CSS to start.

## Five details so far

Each one starts with something you've probably said about your own product.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://pixelandprop.dev/terms/cubic-bezier">
        <picture>
          <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/readme/cubic-bezier-dark-still.svg">
          <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/cubic-bezier-light-still.svg">
          <source media="(prefers-color-scheme: dark)" srcset="assets/readme/cubic-bezier-dark.svg">
          <img src="assets/readme/cubic-bezier-light.svg" width="100%" alt="Two dots cross a track in the same time. The grey one moves evenly. The blue one covers most of the distance early, then settles.">
        </picture>
      </a><br>
      <b>"It hesitates before it opens."</b><br>
      <a href="https://pixelandprop.dev/terms/cubic-bezier"><code>cubic-bezier()</code></a> is the easing curve. Both dots take the same time. The blue one does most of its traveling early, so it feels faster.
    </td>
    <td width="50%" valign="top">
      <a href="https://pixelandprop.dev/terms/transform">
        <picture>
          <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/readme/transform-dark-still.svg">
          <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/transform-light-still.svg">
          <source media="(prefers-color-scheme: dark)" srcset="assets/readme/transform-dark.svg">
          <img src="assets/readme/transform-light.svg" width="100%" alt="Three squares in a row. The blue middle one grows and shrinks while the grey ones beside it stay still.">
        </picture>
      </a><br>
      <b>"It stutters when the page is busy."</b><br>
      <a href="https://pixelandprop.dev/terms/transform"><code>transform</code></a> changes how something is drawn, not where it sits. The blue square grows and its neighbors never notice.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://pixelandprop.dev/terms/transform-origin">
        <picture>
          <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/readme/transform-origin-dark-still.svg">
          <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/transform-origin-light-still.svg">
          <source media="(prefers-color-scheme: dark)" srcset="assets/readme/transform-origin-dark.svg">
          <img src="assets/readme/transform-origin-light.svg" width="100%" alt="A blue square shrinks and tilts around a black pin. The pin moves from the top left corner to the center to the bottom right.">
        </picture>
      </a><br>
      <b>"The menu opens from the wrong place."</b><br>
      <a href="https://pixelandprop.dev/terms/transform-origin"><code>transform-origin</code></a> is the pin that scaling and turning happen around. Move the pin and the same motion comes from somewhere else.
    </td>
    <td width="50%" valign="top">
      <a href="https://pixelandprop.dev/terms/duration">
        <picture>
          <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/readme/duration-dark-still.svg">
          <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/duration-light-still.svg">
          <source media="(prefers-color-scheme: dark)" srcset="assets/readme/duration-dark.svg">
          <img src="assets/readme/duration-light.svg" width="100%" alt="Two bars fill up, one labeled 300ms ease and one labeled 500ms drawer curve. They cross a 90% mark together.">
        </picture>
      </a><br>
      <b>"It feels slow, make it shorter."</b><br>
      <a href="https://pixelandprop.dev/terms/duration"><code>duration</code></a> is clock time, and people feel arrival time. The 500ms bar passes 90% just ahead of the 300ms one. Shown at quarter speed.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://pixelandprop.dev/terms/border-radius">
        <picture>
          <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/readme/border-radius-dark-still.svg">
          <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/border-radius-light-still.svg">
          <source media="(prefers-color-scheme: dark)" srcset="assets/readme/border-radius-dark.svg">
          <img src="assets/readme/border-radius-light.svg" width="100%" alt="A close-up of a grey card's corner with a blue shape inside it. At a 24px inner radius the gap swells to 11.3px at the corner. At 16px it stays an even 8px.">
        </picture>
      </a><br>
      <b>"The card looks a bit cheap."</b><br>
      <a href="https://pixelandprop.dev/terms/border-radius"><code>border-radius</code></a> is how round a corner is. Give a card and the image inside it the same number and the gap swells at the corner. Subtract the padding and it stays even.
    </td>
    <td width="50%" align="center">
      <b>Next: <code>:active</code></b><br>
      A button that shrinks a little under your finger, so every press gets an answer.
    </td>
  </tr>
</table>

None of these are recordings. Each picture is an SVG running the lesson's real numbers in plain CSS. [Open one](assets/readme/transform-light.svg), switch to the code view, and you can read how it moves.

The logo is a demo too. Its blue "&" acts out a term, and on the site you pick which one.

## What's on a term page

You get something to play with, a with-and-without comparison, rules of thumb, the code, and a prompt to paste into your agent. If a motion goes by too fast, the Slow motion switch plays every demo four times slower.

<a href="https://pixelandprop.dev/terms/cubic-bezier">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/page-curve-dark.png">
  <img src="assets/readme/page-curve-light.png" width="100%" alt="The cubic-bezier page: a curve editor with two draggable handles, a blue dot running the curve beside a linear one, and preset curves to try.">
</picture>
</a>

<p align="center"><i>Drag the two handles, or pick a preset. The blue dot runs whatever curve you make.</i></p>

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://pixelandprop.dev/terms/duration">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="assets/readme/page-compare-dark.png">
          <img src="assets/readme/page-compare-light.png" width="100%" alt="Two phone frames with a blue drawer sliding up in each. The 500ms drawer on the right is higher than the 300ms drawer on the left.">
        </picture>
      </a><br>
      <sub>110ms after both drawers start opening. The 500ms one is ahead of the 300ms one.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://pixelandprop.dev/terms/transform-origin">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="assets/readme/page-chinese-dark.png">
          <img src="assets/readme/page-chinese-light.png" width="100%" alt="The transform-origin page in Chinese, with a blue square pivoting around a pin you can move.">
        </picture>
      </a><br>
      <sub>Every page also reads in 中文. On Rednote the series is called 设计工程词典.</sub>
    </td>
  </tr>
</table>

## How a term gets made

Every term starts as one Markdown file, checked against its sources. Everything else is made from that file, and if they disagree, the file wins.

```text
content/terms/003-transform-origin/term.md
│   lesson, rules of thumb, code, agent prompt, Chinese, sources
│
├──►  the site     a home tile, a term page, and a motion for the logo's "&"
└──►  the video    a short explainer, drawn from code like the pictures above
```

## Run it

```bash
git clone https://github.com/yankundesign/design-eng-learning.git
cd design-eng-learning
python3 -m http.server 4322 --directory site/v0-static
```

Then open http://localhost:4322. The site is one HTML file with its fonts and images beside it, so there's nothing to install or build.

### With a coding agent

[`CLAUDE.md`](CLAUDE.md) and [`AGENTS.md`](AGENTS.md) tell an agent how this project works. The craft rules come from Emil Kowalski's skills. The AI for UI ones are paid, so you'll need your own token from [aiforui.dev](https://aiforui.dev).

```bash
cp .env.example .env          # add your token here, and never commit it
./scripts/setup-skills.sh     # installs the skills into .claude/skills (git-ignored)
```

## What's here

| Path | What it is |
| --- | --- |
| [`content/terms/`](content/terms) | One folder per term. Start here if you want to read the lessons as text. |
| [`site/v0-static/`](site/v0-static) | The site that's live now. |
| [`site/SPEC.md`](site/SPEC.md) | What the next version of the site needs to do. |
| [`DESIGN.md`](DESIGN.md) | Colors, type, spacing and motion tokens, and the rules for using them. |
| [`scripts/`](scripts) | Builds the fonts and the pictures in this README, and installs the skills. |
| [`CHANGELOG.md`](CHANGELOG.md) | What changed, and why. |

## Credits

Made by Yankun, a product designer in Silicon Valley.

The craft rules follow Emil Kowalski's design engineering skills ([AI for UI](https://aiforui.dev)). The type is Geist, Geist Mono and Noto Sans SC, all under the SIL Open Font License.
