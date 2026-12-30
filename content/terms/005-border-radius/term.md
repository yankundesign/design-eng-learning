---
id: 005-border-radius
term: "`border-radius`"
name: Corners that share a center
name_zh: 同心圆角
module: 3
track: Visual
summary: "A rounded shape inside another one needs a smaller radius, so the gap between them stays even around the corner."
summary_zh: "圆角套圆角时，里面的圆角要小一点，中间的间距转过拐角时才能一样宽。"
logo:
  origin: 50% 50%
  to: scale(0.68)
  easing: cubic-bezier(0.77, 0, 0.175, 1)
status: ready
learned: 2026-12-29
related: []
sources:
  - Emil Kowalski, emil-surfaces and emil-design-foundations (inner radius = outer radius − padding; the 24px limit)
  - MDN, border-radius (literal negative values are invalid)
  - W3C, CSS Backgrounds and Borders 3 (inside edge of a border = outer radius − border width)
  - Corner gaps calculated on the 45° diagonal, then checked against a Chrome render, 2026-12-29
  - Negative calc() results tested in Chrome, 2026-12-29
---

## Lesson
Look at a running track from above. A lane is as wide in the bend as it is on the straight. That works because the inside line of the lane bends more tightly than the outside line, and both are drawn around the same center point.

A rounded card with a rounded image inside is the same drawing. The padding is the lane. For it to stay the same width around the corner, the inner corner has to be tighter than the outer one, by exactly the padding:

**inner radius = outer radius − padding**

You've probably broken this in Figma. The frame has a corner radius of 24 and a padding of 8, you drop an image in, and you type 24 again because matching numbers feel consistent. But nobody looking at the card sees the numbers. They see the gap.

Here is that card with three different images in it:

| Inner radius | Gap on the sides | Gap at the corner | What you see |
| --- | --- | --- | --- |
| 24px, copied | 8px | 11.3px | The gap swells at the corner |
| 16px, subtracted | 8px | 8px | One even band |
| 0, square | 8px | 1.4px | The image almost pokes through |

Copy the radius and the corner gap comes out 41% wider than the sides, whatever sizes you use. On this card that's about 3px. Most people can't say what's wrong, only that the card looks a bit cheap.

Coding agents copy radii all the time: one `rounded-2xl` on the card, and the same on everything in it.

You can also run the sum outward, and I think that's the more useful direction. Your buttons already have a radius. Add the padding and you know what the panel around them should be: a 12px button with 6px around it wants an 18px panel.

Sometimes it's done for you. Two pills nest perfectly at `999px` each, because a pill's radius is half its height, and the inner one is shorter by the padding on both sides. Borders work too: the browser subtracts the border's width to draw its inside edge.

The rule fades with distance. Once the gap passes 24px, the eye stops reading the two shapes as a pair, so pick each radius on its own.

## In plain words
How round a corner is. When one rounded shape sits inside another, make the inner radius smaller by the padding between them, and the gap stays even all the way around.

## Rules of thumb
| Situation | Do this |
| --- | --- |
| A rounded shape inside a rounded shape | Inner = outer − padding. 24px card, 8px padding, 16px image. |
| Dropdown menu | 14px menu, 6px padding, 8px rows. |
| The inner radius is already set, like a button | Go outward. Outer = inner + padding: 12px button, 6px padding, 18px panel. |
| The card has a border | Subtract it too: 24 − 1 − 8 = 15px. |
| Three layers | Do the sum again at each one: 28px, 8px padding, 20px, 6px padding, 14px. |
| An image that runs to the card's edge | No padding, nothing to subtract. Put `overflow: hidden` on the card. |
| Pills: toggles, segmented controls | `999px` on both. |
| The gap is over 24px, or bigger than the outer radius | Skip the sum. Keep the inner shape's usual radius, smaller than the outer one. |

## Code
### CSS
```css
.card {
  --radius: 24px;
  --padding: 8px;
  border-radius: var(--radius);
  padding: var(--padding);
}
.card-image {
  /* 24 - 8 = 16px. Change either number and the corner follows. */
  border-radius: calc(var(--radius) - var(--padding));
}
```
If the padding is bigger than the radius, the result drops below zero and the browser uses 0, so the inner corner turns square.

### Tailwind
```html
<div class="rounded-3xl p-2">              <!-- 24px, 8px padding -->
  <img class="rounded-2xl" src="…" alt="…"> <!-- 24 - 8 = 16px -->
</div>

<!-- Other pairs that work out:
     rounded-3xl p-3  >  rounded-xl   24 - 12 = 12px
     rounded-2xl p-2  >  rounded-lg   16 -  8 =  8px
     rounded-2xl p-1  >  rounded-xl   16 -  4 = 12px
     rounded-xl  p-1  >  rounded-lg   12 -  4 =  8px -->
```

## Say this to your agent
> Never copy a parent's border-radius onto its child. When one rounded element sits inside another, inner radius = outer radius − padding, and subtract the border width too if the parent has a border. Example: 24px card, 8px padding, 16px image. Write it as calc(var(--radius) - var(--padding)) so it stays right when either value changes. If the child's radius is already fixed, like a button, work outward: outer = inner + padding. Pills keep 999px on both layers. An image that runs to the card's edge gets no radius of its own; put overflow: hidden on the card. If the gap is over 24px or bigger than the outer radius, skip the formula and keep the child's usual radius, smaller than the parent's.

## Demo spec
Blue marks the inner shape, because its radius is what this term changes. The outer card is grey. The real difference is about 3px, so every demo has a close-up that says so on screen and labels the real values. The close-ups are 4×. The playground steps down in half steps on small screens and its label gives the actual zoom. The index specimen scales with its card, so it only says "Zoomed in".

- **Playground:** the top-left corner of a card, close up: grey outer shape, blue inner shape. Each corner's circle is drawn as a thin line with a dot at its center: dashed for the card, solid for the inner shape. Controls: outer radius (0–40px), padding (0–32px), and a three-way switch for the inner corner (Subtract, Same number, Square). It isn't called Copy because a Copy button sits right under it. Readouts: inner radius, gap on the sides, gap at the corner. What the reader learns: on Subtract the two dots sit on top of each other and the two gaps match. On Same number the dots drift apart by the padding, and the corner gap grows. When the padding passes the outer radius, the inner radius reads 0 and a line says "Nothing left to subtract." Past 24px the line says "Far enough apart to choose separately." When a square inner corner sticks out past the card, a line says that too. Shapes follow the sliders directly, with no transition. The switch slides the corner to its new radius in 300ms, so you can watch the dots meet or part. The drawing scales to fit on phones. The live CSS value has Copy.
- **With and without:** the same card twice, 24px outer radius and 8px padding, with a blue image inside. Without: 24px, copied. With: 16px, subtracted. A close-up of the top-left corner sits under each card. Readout under each: sides 8px / corner 11.3px, sides 8px / corner 8px. Caption: "Same card, same padding. Only the inner corner changed." No trigger, since nothing moves.
- **Index specimen:** one large nested corner. The blue inner shape cross-fades between 24px and 16px (opacity only, 200ms), holding each for about 1.2s, so the corner gap swells and settles. Two stacked shapes, not an animated `border-radius`.
- **Logo:** the "&" shrinks around its own center and back, because sharing a center is the whole idea.
- **Reduced motion:** the index specimen rests on the 16px version, and the switch changes the corner at once. Nothing else moves by itself.

## Video plan
- **Hook (0–7.4s):** the same coffee card twice, 24px outer radius. "Which card looks off?" Push in 4× on the top-left corner of both, measure the gaps (11.3px and 8px, 8px and 8px), then pull back out with the image radii named: 24px and 16px.
- **Explain (7.4–14.6s):** one corner at 10×. The circle behind each curve draws in, and the two centers sit apart: "Same number, two centers." The image radius drops from 24 to 16, the centers meet, and the corner gap goes from 11.3px to 8px: "Subtract 8, and they meet."
- **Rule (14.6–20.2s):** three pairs change from the copied radius to the right one, together: image in a card 24 − 8 = 16, row in a menu 14 − 6 = 8, panel around a button 12 + 6 = 18.
- **Rednote hook line:** 哪张卡片看着有点廉价？

## 中文

**名称：** 同心圆角

**一句话：** `border-radius` 决定一个角有多圆。圆角套圆角时，里面的圆角要减去两者之间的内边距，这样间距转过拐角时才能一样宽。

**讲解**

从上往下看操场的跑道：每条跑道在弯道上和在直道上一样宽。这是因为内侧那条线弯得更紧，而且内外两条线绕着同一个圆心。

圆角卡片里放一张圆角图片，也是同一个图形。内边距就相当于跑道。想让它转过拐角时宽度不变，里面的角就要弯得更紧，正好差一个内边距：

**内圆角 = 外圆角 − 内边距**

你在 Figma 里大概也犯过这个错。Frame 的圆角是 24，内边距是 8，放进一张图片，顺手又填了 24，因为数字一样看起来很统一。但看卡片的人看不到数字，只看得到那圈间距。

同一张卡片，放三种不同圆角的图片：

| 内圆角 | 四边的间距 | 拐角的间距 | 看起来 |
| --- | --- | --- | --- |
| 24px，照抄 | 8px | 11.3px | 拐角处的边突然变宽 |
| 16px，减过 | 8px | 8px | 一圈均匀的边 |
| 0，直角 | 8px | 1.4px | 图片快要戳出来了 |

只要照抄圆角，拐角的间距就会比四边宽 41%，跟具体尺寸无关。在这张卡片上，大约差 3px。大多数人说不出哪里不对，只觉得有点廉价。

AI 写代码时经常照抄：卡片上一个 `rounded-2xl`，里面的每个元素也都是 `rounded-2xl`。

这个公式也可以从里往外算，我觉得这样更实用。按钮的圆角通常早就定好了，加上内边距，就知道外面的面板该用多少：12px 的按钮，四周留 6px，面板就用 18px。

有时候不用你算。两个胶囊形都写 `999px` 就能套得刚刚好，因为胶囊的圆角是高度的一半，而里面那个的高度正好少了上下两份内边距。边框也是：浏览器会自动减去边框的宽度，画出边框的内侧。

离得越远，这条规则越不重要。间距超过 24px，眼睛就不会再把两个形状当成一对，各自选圆角就好。

**经验法则**
| 场景 | 怎么做 |
| --- | --- |
| 圆角里面套圆角 | 内圆角 = 外圆角 − 内边距。卡片 24px，内边距 8px，图片 16px。 |
| 下拉菜单 | 菜单 14px，内边距 6px，每一行 8px。 |
| 里面的圆角已经定好了，比如按钮 | 从里往外算，外圆角 = 内圆角 + 内边距：按钮 12px，内边距 6px，面板 18px。 |
| 卡片有边框 | 边框也要减掉：24 − 1 − 8 = 15px。 |
| 套了三层 | 每一层都重新算一次：28px，内边距 8px，20px，内边距 6px，14px。 |
| 图片贴着卡片边缘 | 没有内边距，不用减。在卡片上加 `overflow: hidden`。 |
| 胶囊形：开关、分段控件 | 两层都用 `999px`。 |
| 间距超过 24px，或者比外圆角还大 | 不用算。里面的元素保持平时的圆角，比外面的小就行。 |

**代码说明**

把圆角和内边距写成 CSS 变量，用 `calc()` 相减，改其中任何一个，里面的圆角都会跟着变。如果内边距比圆角还大，结果会小于零，浏览器按 0 处理，里面的角就变成直角。用 Tailwind 的话，`rounded-3xl p-2` 里面配 `rounded-2xl`（24 − 8 = 16px）。

**给 AI 的指令**
> 不要把父元素的 border-radius 照抄给子元素。圆角元素里面套圆角元素时，内圆角 = 外圆角 − 内边距；父元素有边框的话，边框宽度也要减掉。例如：卡片 24px，内边距 8px，图片 16px。写成 calc(var(--radius) - var(--padding))，这样改任何一个值都不会错。如果子元素的圆角已经定好了，比如按钮，就从里往外算：外圆角 = 内圆角 + 内边距。胶囊形两层都用 999px。贴着卡片边缘的图片不要单独设圆角，在卡片上加 overflow: hidden。如果间距超过 24px，或者比外圆角还大，就不用这个公式，子元素保持平时的圆角，比父元素的小就行。

## Corrections
- 2026-12-29: It's tempting to say a copied radius makes the gap pinch at the corner. Measured, the gap gets wider: 11.3px at the corner against 8px on the sides. Pinching is what a square inner corner does. Copy and demos should say "wider" or "swells".
- 2026-12-29: The advice for a gap bigger than the outer radius is our own judgment, not from a source. The formula gives 0 there, but a 12px card with 16px padding and an 8px button looks fine.
