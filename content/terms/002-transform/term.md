---
id: 002-transform
term: "`transform`"
name: Move it without moving the layout
name_zh: 变换
module: 1
track: Motion
summary: "Move, scale and rotate an element without touching the layout, so it animates smoothly and its neighbors stay put."
summary_zh: "在不改变布局的前提下移动、缩放和旋转元素，所以动画流畅，旁边的元素也不会被挤动。"
logo:
  origin: 50% 50%
  to: scale(1.3)
  easing: cubic-bezier(0.23, 1, 0.32, 1)
status: done
learned: 2026-12-20
related: [001-cubic-bezier, 003-transform-origin]
sources:
  - Emil Kowalski, emil-design-eng (performance rules, CSS transform mastery)
  - MDN, transform; MDN, CSS performance
---

## Lesson
`transform` changes how an element is *drawn* without changing where it *sits* in the layout. `translate()` moves, `scale()` resizes, `rotate()` spins. Modern CSS also has them as separate properties (`translate`, `scale`, `rotate`) so you can animate one without overwriting the others.

The browser draws each frame in four steps: Style → Layout → Paint → Composite. Animating `top`, `left`, `width`, `height` or `margin` redoes Layout and Paint every frame, often for the neighbors too, on the same thread as your scripts. That's where jank comes from. `transform` and `opacity` skip straight to Composite on the GPU, so they stay smooth when the page is busy.

## In plain words
It changes how an element is drawn, not where it sits, so its neighbors never notice.

## Rules of thumb
| Situation | Do this |
| --- | --- |
| Any animation | Only `transform` and `opacity`. Treat `top`, `left`, `width`, `height`, `margin`, `padding` as things you set, not things you animate. |
| Something entering | Small distance: `translateY(8px)` → `0`, with opacity. |
| Scaling in | Never from `scale(0)`. Start at `scale(0.95)` with opacity 0. |
| Hiding off-screen | Percentages are the element's own size: `translateY(100%)` moves it by its own height (drawers, toasts). |
| Pressed button | `scale(0.97)`; it scales the label and icon too, which is the point. |
| Real size change (accordion, reorder) | Motion's `layout` prop: fakes it with transforms (FLIP). |
| Checking an agent's work | Chrome DevTools → Rendering → Paint flashing. Green flashes during an animation mean the wrong property. |

## Code
### CSS
```css
.button {
  transition: transform 160ms var(--ease-out);
}
.button:active {
  transform: scale(0.97);
}

.toast {
  transition: transform 300ms var(--ease-out),
              opacity 300ms var(--ease-out);
  @starting-style {
    opacity: 0;
    transform: translateY(8px);
  }
}
```
### React (Motion)
```jsx
<motion.li
  layout
  transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
/>
```

## Say this to your agent
> Animate only transform and opacity. Never animate top, left, width, height, margin or padding. Enters go from opacity 0 and translateY(8px) to their resting place. Pressed buttons scale to 0.97. Nothing starts from scale(0); use 0.95. When an element's real size or position has to change, like an accordion or a reordered list, use Motion's layout prop instead of animating width or height.

## Demo spec
- **Playground:** two lanes with a blue block sliding back and forth (ease-in-out, 1.4s). Top animates `left`, bottom animates `transform`. A button blocks the main thread in 220ms chunks for 2s: the `left` block stutters, the `transform` block keeps gliding. Below, the four drawing steps for each group, with Layout and Paint struck for `transform`.
- **With and without:** three cards, the middle one grows 1.33×. Without: `width` and `height` (neighbors shoved). With: `transform: scale()` (neighbors stay put).
- **Index specimen:** a blue square sliding away from a dashed outline that marks its layout box, which never moves.

## Video plan
- **Hook (0–7s):** two lanes, "Page is busy…" from 0.6s; `left` jumps, `transform` glides.
- **Explain (7–14.2s):** width vs scale with neighbors, twice at speed, then 4× slower.
- **Rule (14.2–19.4s):** Style / Layout / Paint / Composite rows; a blue step runs through all four for `left`, only Style and Composite for `transform`.
- **Rednote hook line:** 页面一卡，为什么只有一个还在动？

## 中文

**名称：** 变换：移动它，但不移动布局

**一句话：** 它改变的是元素怎么被画出来，而不是它在布局里的位置，所以旁边的元素毫无察觉。`translate()` 负责移动，`scale()` 负责缩放，`rotate()` 负责旋转。

**经验法则**
| 场景 | 怎么做 |
| --- | --- |
| 任何动画 | 只对 `transform` 和 `opacity` 做动画。`top`、`left`、`width`、`height`、`margin`、`padding` 只用来设定，不用来做动画。 |
| 进场 | 位移要小：从 `translateY(8px)` 到 `0`，加透明度。 |
| 缩放进场 | 不要从 `scale(0)` 开始，从 `scale(0.95)` 加透明度 0 开始。 |
| 藏到屏幕外 | 百分比指的是它自己的尺寸：`translateY(100%)` 移动它自身的高度（抽屉、提示条）。 |
| 按下的按钮 | `scale(0.97)`，文字和图标也一起缩小，这正是想要的效果。 |
| 尺寸真的要变（手风琴、列表重排） | 用 Motion 的 `layout` 属性，它用 transform 模拟尺寸变化（FLIP）。 |
| 检查 AI 写的代码 | Chrome DevTools → Rendering → Paint flashing。动画时闪绿色，说明动错了属性。 |

**给 AI 的指令**
> 只对 transform 和 opacity 做动画，不要动 top、left、width、height、margin 或 padding。进场从透明度 0、translateY(8px) 回到原位。按下的按钮缩放到 0.97。不要从 scale(0) 开始，用 0.95。元素的尺寸或位置真的要变时（比如手风琴或列表重排），用 Motion 的 layout 属性，不要直接动 width 或 height。

## Corrections
None yet.
