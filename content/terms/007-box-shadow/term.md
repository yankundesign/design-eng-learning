---
id: 007-box-shadow
term: "`box-shadow`"
name: Shadows in three layers
name_zh: 分层阴影
module: 3
track: Visual
summary: "A good shadow is three faint ones stacked: one for the edge, one where it touches the page, and one for how high it floats."
summary_zh: "好看的阴影由三层很淡的阴影叠成：一层描边，一层贴地，一层表现浮得有多高。"
logo:
  origin: 50% 50%
  to: translateY(-12px)
  easing: cubic-bezier(0.77, 0, 0.175, 1)
status: ready
learned: 2026-12-31
related: []
sources:
  - Emil Kowalski, emil-surfaces (a ring, a tight layer and a soft layer; a white ring in dark mode)
  - MDN, box-shadow (layer order, blur and spread)
  - Shadows read from the home pages of 11 product sites, 2026-12-31
  - Edge darkness measured in Chrome at 4x, 2026-12-31
  - Prompts run on Claude Sonnet and Claude Haiku, 2026-12-31
---

## Lesson
Lay your hand flat on a desk under a lamp. Where it touches the wood there's a thin dark line. Now lift it. The line fades, and a wide pale shadow spreads out underneath. You can tell how high your hand is from the shadow alone.

Menus, cards and dialogs borrow that trick. The shadow tells people what sits on the page, what floats over it, and what floats highest.

The usual mistake is asking one shadow to do all of it. Take a white menu on a white page with a single dark layer, `0 4px 4px` at 25% black. This is how much darker the page gets right next to the menu:

| | One dark layer | Three faint layers |
| --- | --- | --- |
| Above the top edge | 0.4% | 7.5% |
| Beside it | 9% | 11% |
| Under the bottom edge | 24% | 16% |
| Gone after | 8px | 40px |

With one layer, the top of the menu disappears into the page and the bottom gets a hard grey band. That band is what people mean when they say a shadow looks dirty.

So split the work. Each layer has one job:

| Layer | Job | Value for a menu |
| --- | --- | --- |
| Ring | Draws the edge on all four sides | `0 0 0 1px`, 6% black |
| Contact | The thin dark line where it touches the page | `0 2px 4px`, 6% black |
| Soft | Shows the height | `0 16px 32px -8px`, 10% black |

Only the soft layer changes with height. Pick its blur, then work out the rest: move it down by half the blur, and pull it in by a quarter. That last number is the spread. Making it negative shrinks the shadow, so it stays underneath and doesn't leak out of the top.

| Height | Used for | Soft layer |
| --- | --- | --- |
| Low | Cards | `0 8px 16px -4px` |
| Middle | Menus, popovers | `0 16px 32px -8px` |
| High | Dialogs | `0 32px 64px -16px` |

Notice what stays at zero. The first number moves a shadow sideways, and it's 0 everywhere, because the light is straight above. One shadow leaning left and another leaning right means two suns.

In Figma this is three Drop shadow effects on the same layer, with the same numbers.

Dark mode needs a different answer. A 10% black shadow on a page that's already #111 takes it from 17 to 16 out of 255, and nobody can see that. Swap the whole stack for a 1px white ring at 10%, and make the floating surface a little lighter than the page.

Do you need to spell this out for an AI? Asked only for shadows that look "more premium", two Claude models gave decent ones, and every answer was different. Given the numbers, both gave nearly the same ones. A product has dozens of cards and menus, usually made in different chats. Numbers are how they end up matching.

## In plain words
The shadow around an element, which shows how high it floats above the page. Good ones are three faint shadows stacked: a thin edge, a tight one underneath, and a wide soft one that grows with height.

## Rules of thumb
| Situation | Do this |
| --- | --- |
| A card | Ring, contact, then `0 8px 16px -4px` at 10%. |
| A menu or popover | Ring, contact, then `0 16px 32px -8px` at 10%. |
| A dialog | Ring, contact, then `0 32px 64px -16px` at 10%. |
| A shadow looks dirty | Find any layer over 10% black and lower it. Add a layer before you add darkness. |
| The top edge disappears on white | The ring is missing. |
| Shadows lean different ways | Set every x offset to 0. |
| Dark mode | One ring, white at 10%, and a surface lighter than the page. |
| A divider, a table line or an input | Keep the border. It separates things, it doesn't lift them. |
| The shadow is cut off | A parent has `overflow: hidden`. Give it padding or move the shadow up to it. |

## Code
### CSS
```css
:root {
  --shadow-edge: 0 0 0 1px rgb(0 0 0 / 0.06), 0 2px 4px rgb(0 0 0 / 0.06);
  --shadow-low: var(--shadow-edge), 0 8px 16px -4px rgb(0 0 0 / 0.1);
  --shadow-mid: var(--shadow-edge), 0 16px 32px -8px rgb(0 0 0 / 0.1);
  --shadow-high: var(--shadow-edge), 0 32px 64px -16px rgb(0 0 0 / 0.1);
}

[data-theme="dark"] {
  --shadow-low: 0 0 0 1px rgb(255 255 255 / 0.1);
  --shadow-mid: 0 0 0 1px rgb(255 255 255 / 0.1);
  --shadow-high: 0 0 0 1px rgb(255 255 255 / 0.1);
}

.card   { box-shadow: var(--shadow-low); }
.menu   { box-shadow: var(--shadow-mid); }
.dialog { box-shadow: var(--shadow-high); }
```
The ring and the contact layer are the same at every height, so they live in one variable.

### Tailwind (v4)
```html
<!-- uses the variables above -->
<div class="rounded-2xl bg-white shadow-(--shadow-mid)">…</div>
```

## Say this to your agent
> Give raised surfaces a layered shadow, never one dark one. Light comes from straight above, so every x offset is 0. Each shadow has three layers: a 1px ring at 6% black for the edge, a tight layer at 6% where it touches the page (0 2px 4px), and a wide soft layer at 10% for height. Only the soft layer changes with height: blur 16px for cards, 32px for menus and popovers, 64px for dialogs. Its y offset is half the blur and its spread is minus a quarter of the blur. No layer goes above 10% black. Save them as --shadow-low, --shadow-mid and --shadow-high, and use those instead of writing new shadows. In dark mode, replace each one with a 1px ring of white at 10%, and make the surface itself lighter than the page.

## Demo spec
The product is the model menu of an AI chat app, the same one as the cover and the video. Real shadows are black. Blue appears only when a layer is pulled out to be looked at, and on the numbers that describe it.

- **Playground:** the white menu floating over a white page, enlarged 1.5 times with its shadow. One slider, Height, sets the soft layer's blur from 8px to 80px. The y offset and spread follow it, and those values update in blue. Three switches turn the ring, the contact layer and the soft layer on and off. A fourth, Show in blue, draws the layers in blue and much stronger than they are, so you can see where each one goes. What the reader learns: turn off the ring and the top edge vanishes. Drag Height and only the soft layer changes. Readouts: how much darker the page gets just above the top edge and just under the bottom edge, in whole percents, worked out from the layers and checked against screen pixels. A short line under them says what the current setting means ("The height of a menu"). The live CSS value has Copy. Shadows follow the slider directly, with no transition.
- **With and without:** the same menu twice on white, above the message bar it opens from. Without: `0 4px 4px` at 25%. With: the middle height. Both start open. One button closes and opens them together, 150ms and 200ms. Under each, close-ups of the top-left and bottom-left corners, because the real difference is a few pixels. Percents are rounded to match the playground, so the table's 7.5% reads 7% here. Caption starts: "Same menu, same page. One dark layer on the left".
- **Index specimen:** a white tile lifts off the page and settles back, and the number on it goes from 16px to 64px blur. Its shadows are blue, like the subject of every other tile. Two fixed shadows, low and high, cross-fade by opacity while the tile moves up, so the shadow itself is never animated.
- **Logo:** the "&" lifts 12px and comes back down. Its blue shadow on the ground goes from small and dark to wide and pale.
- **Dark mode:** the demo stages stay white, because black shadows can't be seen on a dark page.
- **Reduced motion:** the specimen rests at the high shadow. Menus fade without moving.

## Video plan
- **Problem (0–4.6s):** the model menu opens in a chat app with one dark layer. Push in. Two labels: the top edge is gone, the bottom has a black band.
- **Cause (4.6–7.4s):** the phone tilts as on the cover and the menu lifts off. Under it sits a single dark layer.
- **Fix (7.4–12.4s):** the same shot with three blue layers. Ring, contact and soft are named one at a time.
- **Rule (12.4–16.2s):** card, menu and dialog, each with its own soft layer. The higher it floats, the softer the shadow.
- **Before and after (16.2–20.6s):** the same menu twice. Whole first, then both push in on the left edge together.
- **Prompt (20.6–24.7s):** a short version of the instruction typed into the same chat app, held long enough to screenshot. The full one is in the post.
- **Rednote hook line:** 菜单的阴影为什么显脏？

## 中文

**名称：** 分层阴影

**一句话：** `box-shadow` 是元素周围的阴影，告诉人它浮得有多高。好看的阴影由三层很淡的阴影叠成：细细的描边，贴着底边的一层，还有一层又宽又软，浮得越高越大。

**讲解**

把手平放在台灯下的桌面上，手和桌子接触的地方有一条细细的黑线。现在把手抬起来，黑线变淡了，下面散开一片又宽又浅的影子。光看影子，你就知道手抬得有多高。

菜单、卡片和弹窗用的是同一个办法。阴影告诉人：什么贴在页面上，什么浮在上面，什么浮得最高。

常见的错误是让一层阴影把这些活全干了。白色页面上放一个白色菜单，只加一层很黑的阴影：`0 4px 4px`，25% 的黑。紧挨着菜单的地方，页面变暗了这么多：

| | 一层很黑的 | 三层很淡的 |
| --- | --- | --- |
| 上边 | 0.4% | 7.5% |
| 侧边 | 9% | 11% |
| 下边 | 24% | 16% |
| 多远以后看不见 | 8px | 40px |

只有一层时，菜单的上边融进了页面，下边多出一条硬硬的灰带。大家说阴影“脏”，说的就是这条带子。

所以把活分开，每一层只管一件事：

| 层 | 负责什么 | 菜单用的值 |
| --- | --- | --- |
| 描边 | 画清四条边 | `0 0 0 1px`，6% 的黑 |
| 贴地 | 接触页面的那条细黑线 | `0 2px 4px`，6% 的黑 |
| 扩散 | 表现高度 | `0 16px 32px -8px`，10% 的黑 |

高度变了，只改扩散这一层。先定模糊，其余的算出来：往下移模糊的一半，往里收模糊的四分之一。最后这个数叫扩展（spread），写成负数，阴影会缩小一圈，老老实实待在下面，不会从上边漏出来。

| 高度 | 用在哪 | 扩散层 |
| --- | --- | --- |
| 低 | 卡片 | `0 8px 16px -4px` |
| 中 | 菜单、浮层 | `0 16px 32px -8px` |
| 高 | 弹窗 | `0 32px 64px -16px` |

注意哪个数一直是 0。第一个数让阴影左右移动，这里全是 0，因为光在正上方。一个阴影往左偏，另一个往右偏，就等于有两个太阳。

在 Figma 里，就是给同一个图层加三个 Drop shadow，填一样的数字。

深色模式要换个办法。页面已经是 #111 了，再加 10% 的黑，亮度只是从 17 变成 16（满分 255），谁也看不出来。把三层都换成 1px 的白色描边，透明度 10%，再让浮起来的元素比页面亮一点。

跟 AI 也要说得这么细吗？只说“高级一点”，两个 Claude 模型给的阴影都还不错，但每次都不一样。把数字说清楚，两个模型给的几乎一样。一个产品里有几十个卡片和菜单，往往是在不同的对话里做出来的。有了数字，它们才能统一。

**经验法则**
| 场景 | 怎么做 |
| --- | --- |
| 卡片 | 描边 + 贴地，再加 `0 8px 16px -4px`，10%。 |
| 菜单、浮层 | 描边 + 贴地，再加 `0 16px 32px -8px`，10%。 |
| 弹窗 | 描边 + 贴地，再加 `0 32px 64px -16px`，10%。 |
| 阴影显脏 | 找出超过 10% 的那一层，调淡。宁可多加一层，也不要加黑。 |
| 白底上看不见上边 | 少了描边。 |
| 阴影朝不同方向歪 | x 偏移全部改成 0。 |
| 深色模式 | 只留一圈描边，10% 的白，元素比页面亮一点。 |
| 分割线、表格线、输入框 | 继续用边框。它们负责隔开，不负责浮起来。 |
| 阴影被切掉了 | 父元素有 `overflow: hidden`。给它加内边距，或者把阴影加到父元素上。 |

**代码说明**

描边和贴地在每个高度都一样，所以放进同一个变量 `--shadow-edge`，再各自加上扩散层，存成低、中、高三个变量。深色模式只换变量的值，组件不用改。Tailwind v4 里写 `shadow-(--shadow-mid)` 就能用。

**给 AI 的指令**
> 浮起来的元素用分层的阴影，不要只用一层很黑的。光从正上方来，所以 x 偏移都是 0。每个阴影三层：1px 描边，6% 的黑，负责边缘；贴地的一层，0 2px 4px，6% 的黑；又宽又软的一层，10% 的黑，负责高度。高度不同，只改最后这一层：卡片模糊 16px，菜单和浮层 32px，弹窗 64px；y 偏移是模糊的一半，扩展是模糊的负四分之一。任何一层都不超过 10% 的黑。存成 --shadow-low、--shadow-mid、--shadow-high 三个变量，以后都用它们，不要另写新的阴影。深色模式下，三个都换成 1px 的白色描边，透明度 10%，并且让元素本身比页面亮一点。

## Corrections
- 2026-12-31: The first sketch said a vague prompt gets you an ugly shadow. Tested on Claude, it doesn't. Vague prompts gave good shadows that differed every time. Copy should promise matching shadows, never claim that AI makes bad ones. Only Claude was tested, a few runs, and the test could also see this project's notes.
- 2026-12-31: "Good products use three layers" is a strong habit and not a law. Notion, Linear and shadcn/ui stack three or four, all at 10% or less. Airbnb and Stripe also use single darker ones.
- 2026-12-31: In real life the contact line fades as something rises. Here it stays the same at every height, to keep the recipe short.
