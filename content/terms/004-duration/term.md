---
id: 004-duration
term: "`duration`"
name: Felt time vs. clock time
name_zh: 体感时间与实际时间
module: 1
track: Motion
summary: "How long a motion runs. With a steep curve it can run longer and still feel quick, because people notice when things arrive."
summary_zh: "动画持续多久。曲线够陡，动画就可以更长却依然感觉很快，因为人注意到的是东西什么时候到位。"
logo:
  origin: 50% 50%
  to: scale(0.84) rotate(-20deg)
  easing: cubic-bezier(0.32, 0.72, 0, 1)
status: ready
learned: 2026-12-21
related: [001-cubic-bezier, 002-transform]
sources:
  - Emil Kowalski, emil-animate (duration table; "duration and easing are inseparable")
  - Emil Kowalski, emil-design-eng (perceived performance, how often an action is used)
  - MDN, transition-duration
  - Motion docs, transitions (duration, visualDuration)
  - Arrival times calculated from the curves, 2026-12-21
---

## Lesson
Think of a kitchen drawer with a soft-close rail. You push it, it shoots most of the way in, then the rail catches it and eases it through the last few centimeters. You've already turned around by then. As far as you're concerned, the drawer closed when it got there, and the soft landing was a bonus.

Interface motion works the same way. `duration` is clock time, from the first frame to the last. What people feel is closer to arrival time, the moment the thing is basically where it's going. The easing curve decides how far apart those two are.

To put numbers on it, call 90% of the distance "arrived":

| Motion | Clock time | Arrives (90%) |
| --- | --- | --- |
| `ease-in` | 200ms | 188ms |
| `ease`, the CSS default | 300ms | 187ms |
| Drawer curve `cubic-bezier(0.32, 0.72, 0, 1)` | 500ms | 183ms |
| Strong ease-out `cubic-bezier(0.23, 1, 0.32, 1)` | 200ms | 72ms |

The first three arrive together, and one of them runs for more than twice as long as another. The 500ms drawer spends its last 317ms settling. The software takes longer and the experience gets better.

90% is a yardstick, not a law of perception. Up to about 190ms the 500ms drawer is ahead of the 300ms `ease` one. After that `ease` passes it and stops first. That's the trade: the same arrival, with a softer landing.

So "keep it under 300ms" is a good default for small UI, and it has a reason you can work with. Pick the curve first, then ask how much landing the element deserves. A long landing earns its time when four things are true:

1. **The curve is steep.** Stretch `ease-in` to 500ms and it arrives at 469ms. All you've added is waiting.
2. **The element travels far.** The last 10% of a 600px drawer is 60px, which you can watch settle. The last 10% of an 8px menu shift is less than a pixel, so nobody sees what you paid for.
3. **It doesn't block anyone.** People can click, type or close it while it lands.
4. **It's occasional.** A landing that's lovely twice a day is in the way at two hundred times a day.

## In plain words
How long a motion runs on the clock. People feel when something arrives, not when it stops, so a steep curve can take longer and still feel quick.

## Rules of thumb
| Situation | Do this |
| --- | --- |
| Any motion | Choose the curve first, then tune the duration to it. |
| Button press | 100–160ms |
| Tooltips and small popovers | 125–200ms |
| Dropdowns and selects | 150–250ms |
| Modals and drawers | 200–500ms. More distance earns more time. |
| Full-height drawer or sheet | 500ms, only with `cubic-bezier(0.32, 0.72, 0, 1)` |
| Exits | A quarter to a third shorter than the enter: 200ms in, 150ms out. |
| It feels slow | Steepen the curve before you cut the time. |
| Keyboard shortcuts and other actions repeated 100+ times a day | No animation. |

## Code
### CSS
```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
}

/* Small and close: short */
.menu {
  transition: transform 200ms var(--ease-out),
              opacity 200ms var(--ease-out);
}

/* Large and far: longer, on a steep curve */
.drawer {
  transform: translateX(100%);
  transition: transform 350ms var(--ease-drawer); /* closing */
}
.drawer[data-open] {
  transform: none;
  transition-duration: 500ms; /* opening */
}
```
The browser uses the duration from the state you're going to, so the open rule times the opening and the base rule times the closing. Close the drawer halfway through and CSS shortens the way back for you.

### React (Motion)
```jsx
<AnimatePresence>
  {open && (
    <motion.aside
      initial={{ x: "100%" }}
      animate={{ x: 0, transition: { duration: 0.5, ease: [0.32, 0.72, 0, 1] } }}
      exit={{ x: "100%", transition: { duration: 0.35, ease: [0.32, 0.72, 0, 1] } }}
    />
  )}
</AnimatePresence>
```
Motion has a name for felt time. `visualDuration` is when a spring looks like it has arrived, and the settling happens after that.
```jsx
<motion.div
  animate={{ scale: 1 }}
  transition={{ type: "spring", visualDuration: 0.3, bounce: 0 }}
/>
```

## Say this to your agent
> Pick the easing first, then the duration. Menus and popovers: 200ms in, 150ms out, cubic-bezier(0.23, 1, 0.32, 1). Drawers and sheets that cross a large part of the screen: 500ms in, 350ms out, cubic-bezier(0.32, 0.72, 0, 1). Enters and exits on plain ease stay at 300ms or less, and never use ease-in. Never wait for an animation to finish before accepting clicks, typing or focus, and use CSS transitions so a drawer can be closed while it's still opening. Don't animate keyboard shortcuts. Under prefers-reduced-motion, replace the slide with a 200ms opacity fade.

## Demo spec
Demo durations are lesson content, so they don't have to match the UI motion tokens in `DESIGN.md`.

- **Playground:** a blue block slides across a wide track, going to the other end on each run and starting from wherever it is, so it never jumps back. Controls: a duration slider (100–800ms, 10ms steps) and a curve picker (drawer, strong ease-out, `ease`, `ease-in`, `linear`). Under the track, a bar shows the clock time to scale: the part before 90% is blue, the landing after it is grey, and an ink hand sweeps across it at an even speed. Two live readouts, "Arrives" and "Stops". Changing a control replays the motion; a Replay button does it on demand. Starts on the drawer curve at 500ms. What the reader learns: on a steep curve, dragging the slider mostly grows the grey part; on `ease-in`, nearly all of it is blue. The live CSS value has Copy.
- **With and without:** two phone-sized frames, one Open button for both, a drawer covering most of the frame. Without: 300ms `ease`, 220ms out. With: 500ms `cubic-bezier(0.32, 0.72, 0, 1)`, 350ms out. Clicking mid-motion turns both around. They open once by themselves when scrolled into view, and stay side by side on phones so both are visible at once. Caption: "They arrive together. One of them lands." Readout under each: arrives 187ms / stops 300ms, arrives 183ms / stops 500ms.
- **Index specimen:** two stacked bars filling left to right, labelled 300ms (`ease`) and 500ms (drawer curve), reaching a shared 90% tick together. The 500ms bar is blue. Slowed to 4× so the tick is readable.
- **Reduced motion:** no autoplay. The bar, readouts and 90% mark still update with the controls, so the lesson survives without movement.

## Video plan
- **Hook (0–7.4s):** two drawers open together, 300ms `ease` vs 500ms custom curve. "Which one is slower?" Twice at speed, then 4× slower.
- **Explain (7.4–14.6s):** the two timelines as bars. A 90% marker drops on each at 187ms and 183ms, then the rest of the 500ms bar fills in as "landing".
- **Rule (14.6–20s):** three rows: small menu → 150–250ms, large drawer → 500ms on a steep curve, 500ms `ease-in` → struck, arrives at 469ms.
- **Rednote hook line:** 500ms的动画，为什么不觉得慢？

## 中文

**名称：** 体感时间与实际时间

**一句话：** `duration` 是动画从第一帧到最后一帧的实际时间。但人感觉到的是东西什么时候到位，而不是什么时候完全停下。所以曲线够陡，动画可以更长，却依然感觉很快。

**讲解**

想想带阻尼的厨房抽屉。你一推，它很快滑进去一大半，最后几厘米由阻尼接住，慢慢合上。这时候你早就转身了。对你来说，抽屉到位的那一刻就已经关上了，后面的缓冲是额外的舒服。

界面动画也一样。`duration` 是时钟上的时间，人感觉到的更接近“到位时间”。这两者差多少，由缓动曲线决定。

把走完 90% 的距离算作“到位”：

| 动画 | 实际时间 | 到位（90%） |
| --- | --- | --- |
| `ease-in` | 200ms | 188ms |
| `ease`（CSS 默认值） | 300ms | 187ms |
| 抽屉曲线 `cubic-bezier(0.32, 0.72, 0, 1)` | 500ms | 183ms |
| 强 ease-out `cubic-bezier(0.23, 1, 0.32, 1)` | 200ms | 72ms |

前三个几乎同时到位，其中最长的比最短的多花了一倍多的时间。500ms 的抽屉把最后 317ms 都用来缓缓落定。程序花的时间更长，体验反而更好。

90% 只是一把尺子，不是感知定律。大约 190ms 之前，500ms 的抽屉一直领先 300ms 的 `ease`；之后 `ease` 反超，先停下来。换来的就是：同样的到位时间，更柔和的落定。

所以“不超过 300ms”是小型 UI 的好默认值，而且背后有道理可循。先选曲线，再想这个元素值得多长的落定。满足这四点，长一点才值得：

1. **曲线够陡。** 把 `ease-in` 拉长到 500ms，它要到 469ms 才到位，多出来的全是等待。
2. **移动距离够长。** 600px 的抽屉，最后 10% 是 60px，看得见它落定。菜单只移动 8px，最后 10% 不到一个像素，没人看得出来。
3. **不挡用户。** 落定的过程中，用户可以点击、输入，也可以直接关掉。
4. **不常出现。** 一天看两次很舒服，一天看两百次就碍事了。

**经验法则**
| 场景 | 怎么做 |
| --- | --- |
| 任何动画 | 先选曲线，再按曲线调时长。 |
| 按钮按下 | 100–160ms |
| 提示气泡和小弹层 | 125–200ms |
| 下拉菜单和选择器 | 150–250ms |
| 弹窗和抽屉 | 200–500ms，移动距离越长，时间可以越长。 |
| 全高抽屉或底部弹层 | 500ms，只配 `cubic-bezier(0.32, 0.72, 0, 1)` |
| 退场 | 比进场短四分之一到三分之一：进场 200ms，退场 150ms。 |
| 感觉慢 | 先把曲线调陡，再考虑缩短时间。 |
| 键盘快捷键，以及一天用上百次的操作 | 不加动画。 |

**代码说明**

浏览器用的是目标状态上的时长：打开时用 `[data-open]` 里的 500ms，关闭时用基础规则里的 350ms。如果抽屉开到一半就关掉，CSS 会自动缩短返回的时间。Motion 里也有“体感时间”：`visualDuration` 设定的是弹簧动画看起来到位的时间，之后才是落定。

**给 AI 的指令**
> 先选缓动曲线，再定时长。菜单和 popover：进场 200ms，退场 150ms，用 cubic-bezier(0.23, 1, 0.32, 1)。横跨大半个屏幕的抽屉和底部弹层：进场 500ms，退场 350ms，用 cubic-bezier(0.32, 0.72, 0, 1)。进场和退场用普通 ease 时不要超过 300ms，任何时候都不用 ease-in。不要等动画结束才响应点击、输入或焦点；用 CSS transition，让抽屉在打开途中也能关闭。键盘快捷键不加动画。在 prefers-reduced-motion 下，把滑动换成 200ms 的透明度淡入淡出。

## Corrections
- 2026-12-21: The first pitch for this term was a list of limits ("UI motion stays under 300ms"). That missed the point: a longer motion on a strong curve can feel just as fast. The limits are now defaults, and the lesson is why they work.
