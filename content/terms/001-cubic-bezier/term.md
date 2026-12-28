---
id: 001-cubic-bezier
term: "`cubic-bezier()`"
name: The easing curve
name_zh: 缓动曲线
module: 1
track: Motion
summary: "The easing curve. It sets how a motion speeds up and slows down, which is most of how the motion feels."
summary_zh: "缓动曲线。它决定动画怎么加速、怎么减速，动画给人的感觉大多由它决定。"
logo:
  origin: 50% 50%
  to: translateY(-0.2em)
  easing: cubic-bezier(0.23, 1, 0.32, 1)
status: done
learned: 2026-12-20
related: [002-transform, 004-duration]
sources:
  - Emil Kowalski, emil-design-eng (easing decision tree, custom curves)
  - MDN, <easing-function>
---

## Lesson
`cubic-bezier(x1, y1, x2, y2)` controls *how* something moves over time, not *how long* it takes. It's the same curve you edit in Figma's custom easing panel or the After Effects graph editor. In CSS it goes in `transition-timing-function` or `animation-timing-function`.

The four numbers are two control points on a curve from (0,0) to (1,1). X is time and stays between 0 and 1. Y is progress and can leave that range: a steep start means the element jumps forward then settles; Y above 1 overshoots and comes back. The keywords `ease`, `ease-in`, `ease-out`, `ease-in-out` and `linear` are presets of this function.

## In plain words
It decides how a motion speeds up and slows down: not how long it takes, but how it feels.

## Rules of thumb
| Situation | Do this |
| --- | --- |
| Entering or leaving the screen | Strong ease-out `cubic-bezier(0.23, 1, 0.32, 1)`. Exit a little faster than the enter. |
| Moving from one spot to another | Ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)` |
| Drawers and sheets | iOS-like `cubic-bezier(0.32, 0.72, 0, 1)` |
| Hover and color changes | Plain `ease` |
| Never stops (spinners, progress) | `linear` |
| Ease-in | Skip it for UI. It starts slow at the moment the person is watching, so the interface feels late. |

The built-in keywords are too weak for UI; use the custom curves. Curve libraries: easing.dev, easings.co.

## Code
### CSS
```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
}

.panel {
  transition: transform 300ms var(--ease-out),
              opacity 300ms var(--ease-out);
}
```
### React (Motion)
```jsx
<motion.div
  initial={{ opacity: 0, y: 24 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
/>
```

## Say this to your agent
> Add easing tokens as CSS variables: --ease-out: cubic-bezier(0.23, 1, 0.32, 1) and --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1). Use --ease-out for every enter and exit, with exits slightly faster than enters. Use --ease-in-out only for things moving from one spot on screen to another. Don't use ease-in anywhere in the UI. In Motion, pass the same curve as ease: [0.23, 1, 0.32, 1].

## Demo spec
- **Playground:** a curve editor with two draggable handles (keyboard: arrow keys, Shift for bigger steps). X clamps to 0–1, Y to −0.6–1.7. A blue dot runs the curve on a track beside a grey linear dot for reference, 1s so the shape is readable. Presets: strong ease-out, ease, ease-in, ease-out, ease-in-out, strong ease-in-out, drawer, overshoot `(0.34, 1.56, 0.64, 1)`, linear. Live value with Copy.
- **With and without:** the same panel sliding up 24px over 300ms. Without: `ease`. With: `cubic-bezier(0.23, 1, 0.32, 1)`. Exit 220ms.
- **Index specimen:** a dot travelling a short track with strong ease-out, holding at each end.

## Video plan
- **Hook (0–7.4s):** two dropdown menus, Default `ease` vs Custom `cubic-bezier(.23,1,.32,1)`, 300ms. Twice at speed, then 4× slower.
- **Explain (7.4–14.6s):** both curves drawn with a dot riding each and a ball on a track below; once at 1s, then 2× slower.
- **Rule (14.6–20.2s):** three rows: enter & exit → ease-out, moving across → ease-in-out, never for UI → ease-in (struck).
- **Rednote hook line:** 同样 300ms，为什么右边感觉更快？

## 中文

**名称：** 缓动曲线

**一句话：** 它决定动画怎么加速、怎么减速：不是持续多久，而是给人什么感觉。它就是你在 Figma 自定义缓动或 After Effects 图表编辑器里调的那条曲线。

**经验法则**
| 场景 | 怎么做 |
| --- | --- |
| 进场或退场 | 用强 ease-out `cubic-bezier(0.23, 1, 0.32, 1)`。退场比进场稍快一点。 |
| 从一处移动到另一处 | Ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)` |
| 抽屉和底部弹层 | 类似 iOS 的曲线 `cubic-bezier(0.32, 0.72, 0, 1)` |
| 悬停和颜色变化 | 普通的 `ease` 就够了 |
| 一直在动的（加载圈、进度条） | `linear` |
| Ease-in | UI 里别用。它恰好在用户盯着看的那一刻起步缓慢，界面会显得迟钝。 |

**给 AI 的指令**
> 把缓动曲线设成 CSS 变量：--ease-out: cubic-bezier(0.23, 1, 0.32, 1) 和 --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)。所有进场和退场都用 --ease-out，退场比进场稍快。只有元素从屏幕一处移动到另一处时才用 --ease-in-out。UI 里任何地方都不要用 ease-in。在 Motion 里，用 ease: [0.23, 1, 0.32, 1] 传入同一条曲线。

## Corrections
- 2026-12-20: The first chat lesson said exits use ease-in. Emil's rule: never ease-in for UI; exits use ease-out, just faster than the enter.
