---
id: 006-tabular-nums
term: "`tabular-nums`"
name: Numbers that hold still
name_zh: 等宽数字
module: 3
track: Visual
summary: "Give every digit the same width, so a number can change without pushing the text beside it."
summary_zh: "让每个数字都一样宽，数字怎么变，旁边的字都不会动。"
logo:
  origin: 50% 50%
  to: scaleX(0.6)
  easing: cubic-bezier(0.77, 0, 0.175, 1)
status: ready
learned: 2026-12-30
related: []
sources:
  - Emil Kowalski, emil-typography and emil-ui-polish (tabular-nums on any number that updates; the named property before font-feature-settings)
  - MDN, font-variant-numeric (what tabular-nums does, inherited, in all browsers since January 2020)
  - MDN, font (the shorthand resets font-variant-numeric to normal)
  - MDN, length (ch is the width of the font's 0)
  - Tailwind CSS docs, font-variant-numeric (tabular-nums, normal-nums)
  - type.today, Typography in Figma (where Figma keeps the setting; Figma's own help page doesn't name it)
  - Digit widths, timer, price column, buttons and ch measured in Chrome 159 on macOS, 2026-12-30; widths and inheritance repeated in Safari's engine
---

## Lesson
Think of the old split-flap board at a train station. Every character has its own flap, and all the flaps are the same size. When 1:12 turns into 1:11, one flap turns over and the rest of the row stays where it is.

Text on a screen doesn't work like that. In many fonts, each digit takes only the space it needs. In Geist, the font on this site, a 1 is 38px wide at 100px type and a 0 is 66px. That's nice in a headline, where 2011 comes out evenly spaced. It's a problem when the number changes, because the number gets wider or narrower and pushes whatever comes after it.

Here's a countdown with "left at this price" beside it, in Geist Medium at 16px:

| The timer says | Default width | With `tabular-nums` |
| --- | --- | --- |
| 1:12 | 27.7px | 34.2px |
| 1:11 | 23.7px | 34.2px |
| 1:10 | 28.4px | 34.2px |
| 1:09 | 31.8px | 34.2px |
| 1:08 | 32.1px | 34.2px |

From 1:12 to 1:11 the words jump 4px to the left. Over the next three seconds they drift 8px back to the right. In a centered line, both sides move by half as much. People won't tell you the digits have different widths. They'll say the timer looks shaky.

The fix is already inside the font. Many fonts carry a second set of digits that are all equally wide, called tabular figures because they were drawn for tables. One line turns them on:

**`font-variant-numeric: tabular-nums`**

Only the digits change. Letters, the colon and the currency sign keep their usual widths.

It fixes columns too. Right-align $1,171.11, $4,820.96 and $2,640.00 at 16px and the decimal points are up to 10.6px out of line. With `tabular-nums` they stack exactly.

You won't catch this in Figma, and an agent checking a screenshot won't either. A still shows one number, and one number looks fine. You have to watch it change. (Figma has the setting as well: Type settings, Details, Numbers.)

Three things trip people up:

- **It holds the digits, not the digit count.** Going from 9 to 10 still adds a digit. Reserve the room with `min-width`.
- **The font has to have tabular digits.** Georgia and PingFang SC don't, so the line does nothing there. Arial, Helvetica Neue and every monospace font are equal-width already.
- **Buttons and inputs miss out in Chrome.** Chrome resets the setting inside them and Safari doesn't, so set it on the control itself.

And leave it off numbers that never change. At equal width, a 1 gets extra space on both sides. Geist even swaps in a different 1, with a foot, to fill it. In a small timer you don't notice. In a 64px headline, 2011 grows from 140px to 163px and looks gappy.

## In plain words
In many fonts a 1 is narrow and a 0 is wide. This switches to digits that are all the same width, so a number can change without moving the text around it, and numbers in a column line up.

## Rules of thumb
| Situation | Do this |
| --- | --- |
| A number that changes in place: timer, price, counter, percentage | `tabular-nums` on the number. |
| Numbers in a column: tables, receipts, leaderboards | `tabular-nums`, right-aligned, same number of decimals in every row. |
| The number of digits can change: 9, 10, 100 | Reserve room too: `min-width: 3ch` for three digits, `text-align: end`. |
| A number inside a button or an input | Set it on the button or input itself. Chrome doesn't pass it down. |
| Your CSS uses the `font` shorthand | Put `font-variant-numeric` after it. The shorthand switches it off. |
| Nothing changed when you added it | The font has no tabular digits. Put one that does first: `Geist, "PingFang SC"`. |
| A big number that never changes, a year, a phone number | Leave the default. Equal widths leave gaps around each 1. |

## Code
### CSS
```css
/* A number that changes while people look at it */
.timer {
  font-variant-numeric: tabular-nums;
}

/* The digit count changes too: 9, 10, 100 */
.count {
  display: inline-block; /* min-width needs this on a span */
  min-width: 3ch;        /* room for three digits */
  text-align: end;
  font-variant-numeric: tabular-nums;
}

/* Prices in a column */
.price {
  text-align: end;
  font-variant-numeric: tabular-nums;
}

/* Chrome resets it inside controls, so hand it back */
button, input, select, textarea {
  font-variant-numeric: inherit;
}
```
`ch` is the width of the font's normal 0, not the tabular one, so `3ch` is close, not exact. In Geist it leaves a little spare room. In Inter it can be 3% short, which is under a pixel for three digits at 16px.

### Tailwind
```html
<!-- Timer -->
<p><span class="tabular-nums">1:12</span> left at this price</p>

<!-- Up to three digits -->
<span class="inline-block min-w-[3ch] text-end tabular-nums">9</span>

<!-- Price column -->
<td class="text-end tabular-nums">$1,171.11</td>

<!-- Button: put the class on the button itself -->
<button class="tabular-nums">Pay $1,171.11</button>
```

## Say this to your agent
> Add font-variant-numeric: tabular-nums to every number that changes in place (timers, prices, counters, percentages) and to every number in a column (tables, receipts, leaderboards). Right-align number columns and keep the same number of decimals in every row. Set it on buttons and inputs directly, because Chrome doesn't pass it down to them, and after any font shorthand, which resets it. If the number of digits can change, like 9 to 10, also reserve room: display: inline-block, min-width in ch for the longest value, text-align: end. Check that the font has tabular digits. Geist, Inter and Apple's system font do. Georgia and PingFang SC don't, so put a font that does before them in font-family. Leave years, phone numbers and big static numbers at the default. Don't use font-feature-settings: "tnum", and don't switch to a monospace font just to stop the movement.

## Demo spec
Blue marks the digits, because their width is what this term changes. The words beside them are ink, and every guide is a thin grey line. Nothing is exaggerated: the shift grows with the type size, so big type shows it at its true proportion. Readouts give the real pixels at the size on screen. A digit changes instantly, never with a transition, or the demo would be about the animation.

- **Playground:** one line of large type, a blue timer with "left at this price" right after it. Each digit sits in a faint outlined box, as wide as the space it takes in the line. A thin vertical line marks where the words started. Controls: a slider for the time left (2:00 to 0:00, starting at 1:12) and a two-way switch, Default and Tabular. Readouts: width of the number, and how far the words have moved. What the reader learns: on Default the boxes keep changing size and the words slide off the line as you drag. On Tabular all the boxes match and "moved" stays at 0. Starting point for both is 1:12, so switching sets the line again. The type is sized to the card, so the line fits any screen and never wraps. A wrapped line would hide the movement. The live CSS value has Copy.
- **With and without:** the same line twice, stacked, so one vertical line can run through both. Play counts both down together, one tick a second, from 1:12 to 1:08. Without: default digits. With: `tabular-nums`. Below them, side by side, the same three prices, right-aligned ($1,171.11, $4,820.96, $2,640.00), with a thin line through the decimal points: stepped without, straight with. The prices make the point even before anyone presses Play. Caption starts: "Same font, same size, same second. Only the digit widths changed."
- **Index specimen:** a large blue timer with a grey bar right after it, standing in for the words. It counts 1:12 to 1:08 at 600ms a tick with default digits, so the bar jumps, then counts again with `tabular-nums` and the bar stays put. A small label says which one is on.
- **Logo:** the "&" narrows to 60% of its width and back, around its own center, while "Pixel" and "Prop" stay where they are. That's about the difference between Geist's 1 and its 0. The letter changes width and its neighbors don't move.
- **Slow motion:** ticks are four times further apart.
- **Reduced motion:** the index specimen rests on 1:08 with `tabular-nums`. Play still works, because the reader asked for it.

## Video plan
- **Hook (0–5.2s):** the same line twice, one above the other, counting down together in real time from 1:12 to 1:07. "Which line is shaking?" The words on top jump on every tick and the words below don't move. The names, "Default digits" and "Equal-width digits", come in at 2.9s, once people have seen it.
- **Stack (5.2–10s):** every second stays on screen as a row, in both versions. Then a line draws down the edge where the words start: stepped on the left, straight on the right. This is the cover's picture.
- **Explain (10–15.2s):** 1:08 with a box around each digit, at Geist's real widths: "A 1 is narrow. A 0 is wide." 38px, 66px and 60px per 100px of type. Then every box moves to 60px: "Give every digit the same box." The CSS line appears under it.
- **Rule (15.2–21.4s):** a countdown, a column of prices and a Pay button, all updating with default digits. Then all three switch to `tabular-nums` and hold still.
- **Cover:** the five ticks from 1:12 to 1:08 stacked in rows, default on one side and `tabular-nums` on the other. The words start on a ragged edge on one side and a straight one on the other, so a still shows what the timer does over time.
- **Rednote hook line:** 上面和下面，哪一行在抖？

## 中文

**名称：** 等宽数字

**一句话：** 很多字体里，1 很窄，0 很宽。`tabular-nums` 会换上一套宽度完全相同的数字，这样数字变化时，旁边的字不会跟着动，一列数字也能上下对齐。

**讲解**

想想老火车站里那种翻牌式的时刻表。每个字符都有自己的一格，每一格一样大。1:12 变成 1:11 的时候，只翻动一格，整行的其他字都待在原地。

屏幕上的文字不是这样。很多字体里，每个数字只占自己需要的宽度。以本站用的 Geist 为例，字号 100px 时，1 宽 38px，0 宽 66px。放在大标题里很好看，2011 的字距很匀称。可一旦数字会变，麻烦就来了：数字忽宽忽窄，后面的内容就跟着被推来推去。

下面是一个倒计时，后面跟着一句“后涨价”，字体是 Geist Medium，字号 16px：

| 倒计时 | 默认宽度 | 用 `tabular-nums` |
| --- | --- | --- |
| 1:12 | 27.7px | 34.2px |
| 1:11 | 23.7px | 34.2px |
| 1:10 | 28.4px | 34.2px |
| 1:09 | 31.8px | 34.2px |
| 1:08 | 32.1px | 34.2px |

从 1:12 到 1:11，后面的字往左跳了 4px；接下来的三秒，又慢慢往右挪了 8px。如果整行居中，左右两边各移动一半。用户不会说“数字宽度不一样”，只会觉得这个倒计时一直在抖。

解决办法就在字体里。很多字体都带着第二套数字，每个都一样宽，英文叫 tabular figures，因为本来就是给表格（table）画的。用一行代码就能打开：

**`font-variant-numeric: tabular-nums`**

变的只有数字。字母、冒号和货币符号的宽度都不变。

它也能解决对不齐的问题。把 $1,171.11、$4,820.96、$2,640.00 右对齐，字号 16px，小数点最多会错开 10.6px。加上 `tabular-nums`，小数点就上下对齐了。

这个问题在 Figma 里看不出来，让 AI 看截图也发现不了。静止的画面里只有一个数字，单看一个数字没有任何问题，要看着它变才会发现。（Figma 里也有这个设置：Type settings → Details → Numbers。）

有三个地方容易踩坑：

- **它管的是数字的宽度，不是位数。** 从 9 变成 10，还是会多出一位。要用 `min-width` 提前留好位置。
- **字体里得有这套数字。** 苹方（PingFang SC）和 Georgia 都没有，加了这行也没用。苹方里 1 和 7 比其他数字窄，所以照样会抖。Arial、Helvetica Neue 和所有等宽字体的数字本来就一样宽。
- **Chrome 里的按钮和输入框不会继承。** Chrome 会在这些控件里把它重置，Safari 不会，所以要直接写在控件上。

不会变的数字就别用了。宽度统一以后，1 的两边会多出空隙，Geist 甚至换了一个带底横的 1 来填。小字号的倒计时里看不出来，但在 64px 的大标题里，2011 会从 140px 变成 163px，看着很松散。

**经验法则**
| 场景 | 怎么做 |
| --- | --- |
| 会在原地变化的数字：倒计时、价格、计数、百分比 | 给数字加 `tabular-nums`。 |
| 排成一列的数字：表格、账单、排行榜 | 加 `tabular-nums`，右对齐，每一行的小数位数保持一致。 |
| 位数会变：9、10、100 | 还要留好位置：三位数用 `min-width: 3ch`，再加 `text-align: end`。 |
| 按钮或输入框里的数字 | 直接写在按钮或输入框上，Chrome 不会往里传。 |
| CSS 里用了 `font` 简写 | 把 `font-variant-numeric` 写在它后面，因为简写会把它关掉。 |
| 加了却没有变化 | 字体里没有等宽数字。把带等宽数字的字体放在前面：`Geist, "PingFang SC"`。 |
| 不会变的大数字、年份、电话号码 | 保持默认。宽度统一以后，1 的两边会有空隙。 |

**代码说明**

会变的数字加一行 `font-variant-numeric: tabular-nums` 就够了。位数也会变的话，再加 `min-width: 3ch`，留出三位数的位置；写在 `span` 上时要配合 `display: inline-block` 才有效。`ch` 是字体里默认的 0 的宽度，不是等宽数字的宽度，所以只是接近，不是完全相等：用 Geist 会稍微宽一点，用 Inter 最多会窄 3%，16px 的三位数差不到 1 个像素。Chrome 会重置按钮和输入框里的设置，用 `font-variant-numeric: inherit` 可以恢复。用 Tailwind 的话，类名就是 `tabular-nums`。

**给 AI 的指令**
> 所有会在原地变化的数字（倒计时、价格、计数、百分比），以及所有排成一列的数字（表格、账单、排行榜），都加上 font-variant-numeric: tabular-nums。数字列要右对齐，每一行的小数位数保持一致。按钮和输入框要直接写在元素上，因为 Chrome 不会把它传进去；如果用了 font 简写，要写在简写后面，因为简写会重置它。如果位数会变，比如从 9 到 10，还要留好位置：display: inline-block，min-width 用 ch 按最长的数值来定，再加 text-align: end。先确认字体里有等宽数字：Geist、Inter 和苹果系统字体有，苹方（PingFang SC）和 Georgia 没有，要在 font-family 里把有等宽数字的字体放在它们前面。年份、电话号码和不会变的大数字保持默认。不要用 font-feature-settings: "tnum"，也不要只为了不抖就换成等宽字体。

## Corrections
- 2026-12-30: The usual advice is to add `tabular-nums` and move on. In PingFang SC and Georgia it changes nothing, because neither font has tabular digits (checked in Chrome, in Safari's engine, and for PingFang in the font's own feature list). Copy aimed at Chinese readers has to say so.
- 2026-12-30: Chrome and Safari disagree about buttons and inputs. Chrome resets `font-variant-numeric` to `normal` inside them and Safari's engine lets it inherit. Testing only in Safari hides the bug.
- 2026-12-30: The token is `tabular-nums`, a value of `font-variant-numeric`, for the same reason the first term is `cubic-bezier()`: it's the word people search for, and the Tailwind class.
