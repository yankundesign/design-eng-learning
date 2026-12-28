---
id: 003-transform-origin
term: "`transform-origin`"
name: The anchor point
name_zh: 变换原点
module: 1
track: Motion
summary: "The anchor point that scale and rotate pivot around, so a menu can grow out of the button that opened it."
summary_zh: "缩放和旋转围绕的锚点，让菜单能从打开它的按钮那里长出来。"
logo:
  origin: 12% 18%
  to: scale(0.6) rotate(-14deg)
  easing: cubic-bezier(0.77, 0, 0.175, 1)
  pin: true
status: done
learned: 2026-12-20
related: [002-transform]
sources:
  - Emil Kowalski, emil-design-eng (origin-aware popovers)
  - MDN, transform-origin
  - Radix UI and Base UI docs (transform-origin CSS variables)
---

## Lesson
If you've used After Effects, you know this: it's the anchor point. Picture a pin through a sheet of paper; spin or resize the paper and it moves around the pin. `transform-origin` is where the pin goes. It decides where `scale()` grows from and what `rotate()` spins around.

The default is the exact center, which is why agent-built menus often feel off: they swell from their own middle instead of from the button you clicked. The fix is one line: move the pin to the edge that touches the trigger.

## In plain words
The pin that scale and rotate pivot around. By default it's the exact center.

## Rules of thumb
| Situation | Do this |
| --- | --- |
| Dropdown under a button | `top`, or `top left` when it lines up with the button's left edge |
| Menu from an avatar in the top-right corner | `top right` |
| Tooltip above an icon | `bottom` |
| Modal | Keep `center`. It isn't attached to anything. |
| Menus that flip above their trigger | The origin must flip too. Radix and Base UI calculate it: use their CSS variable. |

## Code
### CSS
```css
.dropdown {
  transform-origin: top left;
  transition: transform 200ms var(--ease-out),
              opacity 200ms var(--ease-out);
}
.dropdown[data-closed] {
  transform: scale(0.95);
  opacity: 0;
}

/* Radix (shadcn) */
.popover { transform-origin: var(--radix-popover-content-transform-origin); }
/* Base UI */
.popover { transform-origin: var(--transform-origin); }
```

## Say this to your agent
> Every popover, dropdown and tooltip scales in from 0.95 with opacity, and its transform-origin sits on the edge that touches its trigger. With Radix, use its transform-origin CSS variable (for example var(--radix-popover-content-transform-origin)); with Base UI, use var(--transform-origin), so the origin flips when the menu flips. Modals stay centered.

## Demo spec
- **Playground:** a blue square with a fixed outline and nine pin buttons (corners, edges, center). Clicking a pin moves `transform-origin`; the square loops scale 0.55 + rotate −12° around it. Live value with Copy.
- **With and without:** two dropdowns under an "Options" trigger. Without: `center`. With: `top left`. Scale from 0.85 (exaggerated so it's visible; real menus use 0.95), 260ms in, 200ms out. A black dot marks each pin.
- **Index specimen:** a small square scaling and tilting from its top-left corner, pin dot visible.

## Video plan
- **Hook (0–7.4s):** two dropdowns, Default `center` vs Anchored `top left`, pin dots shown; twice at speed, then 4× slower.
- **Explain (7.4–14.6s):** big square with nine rings; the pin jumps top left → center → bottom right and the square scales and rotates around each; value label updates.
- **Rule (14.6–20s):** 2×2 grid: dropdown → `top`, avatar menu → `top right`, tooltip → `bottom`, modal → `center`, all opening together.
- **Rednote hook line:** 菜单应该从哪里“长”出来？

## 中文

**名称：** 变换原点（锚点）

**一句话：** 想象一枚图钉穿过一张纸。你旋转或缩放这张纸时，它都绕着图钉动。`transform-origin` 就是图钉的位置，就像 After Effects 里的锚点。默认在正中心。

**经验法则**
| 场景 | 怎么做 |
| --- | --- |
| 按钮下方的下拉菜单 | `top`，和按钮左边缘对齐时用 `top left` |
| 右上角头像弹出的菜单 | `top right` |
| 图标上方的提示气泡 | `bottom` |
| 弹窗 | 保持 `center`，它不依附任何东西。 |
| 会翻转的菜单 | 原点也要跟着翻转。Radix 和 Base UI 会帮你算好：用它们的 CSS 变量。 |

**给 AI 的指令**
> 所有 popover、下拉菜单和 tooltip 都从 0.95 加透明度缩放进场，transform-origin 放在靠近触发按钮的那一边。用 Radix 的话，用它的 transform-origin CSS 变量（比如 var(--radix-popover-content-transform-origin)）；用 Base UI 的话，用 var(--transform-origin)，这样菜单翻转时原点也会跟着翻转。弹窗保持居中。

## Corrections
None yet.
