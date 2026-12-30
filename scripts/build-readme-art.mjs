#!/usr/bin/env node
// Draws the moving pictures in README.md. Run it from the repo root after changing a demo, or to add a term:
//   npm install --no-save --prefix . fontkit && node scripts/build-readme-art.mjs
//
// Each picture is an SVG with plain CSS keyframes inside, so GitHub plays it like an image and it stays sharp.
// Motion, colors and sizes copy the home tiles and comparisons in site/v0-static/index.html. If the site
// changes, change this too. Text is drawn as outlines because an SVG in an <img> can't load fonts.
// Every picture is written four times, light and dark, moving and still, and README.md picks one with
// <picture>. The still ones are for people who ask for less motion: Chrome doesn't tell an SVG in an <img>
// about that setting, so the media query inside the moving files only works when you open one by itself.
// To add a term: write a tile function, add it to ART at the bottom, then add its cell to the README table.

import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import * as fontkit from 'fontkit';

const fontDir = new URL('../site/v0-static/fonts/', import.meta.url);
const outDir = new URL('../assets/readme/', import.meta.url);

// ---------- tokens (DESIGN.md) ----------
const EO = 'cubic-bezier(0.23, 1, 0.32, 1)';
const EIO = 'cubic-bezier(0.77, 0, 0.175, 1)';
const DRAWER = 'cubic-bezier(0.32, 0.72, 0, 1)';
const THEMES = {
  light: { bg: '#F4F4F4', card: '#FFFFFF', inner: '#F6F6F6', ink: '#0B0B0B', grey: '#6E6E73', faint: '#E6E6E6', line: '#E6E6E6', blue: '#002FA7', block: '#D7D7D7', shape: '#C3C3C3', off: '#B5B5B7' },
  dark: { bg: '#0B0B0B', card: '#151515', inner: '#1C1C1C', ink: '#F0F0EE', grey: '#9A9A9E', faint: '#262626', line: '#262626', blue: '#4D74FF', block: '#303030', shape: '#3E3E3E', off: '#515153' },
};

// ---------- text as outlines ----------
const files = await readdir(fontDir);
const open = start => fontkit.openSync(fileURLToPath(new URL(files.find(f => f.startsWith(start) && f.endsWith('.woff2')), fontDir)));
const FONT = { sans: open('geist.'), mono: open('geist-mono.') };
const cuts = {};
const cut = (family, weight) => (cuts[family + weight] ??= FONT[family].getVariation({ wght: weight }));

const n = v => String(Math.round(v * 100) / 100);

/** Lays out one line of text. Returns its width and a function that draws it at x, y (the baseline). */
function line(str, { size, weight = 400, family = 'sans', track = 0 }) {
  const run = cut(family, weight).layout(str);
  const k = size / 1000;
  let pen = 0;
  const glyphs = run.glyphs.map((g, i) => {
    const at = pen;
    pen += run.positions[i].xAdvance * k + track * size;
    return { g, at };
  });
  const draw = (x, y, fill) => {
    const d = glyphs.map(({ g, at }) => g.path.commands.map(({ command, args }) => {
      const pts = args.map((v, i) => n(i % 2 ? y - v * k : x + at + v * k)).join(' ');
      return { moveTo: 'M', lineTo: 'L', quadraticCurveTo: 'Q', bezierCurveTo: 'C', closePath: 'Z' }[command] + pts;
    }).join('')).join('');
    return `<path fill="${fill}" d="${d}"/>`;
  };
  return { width: pen, draw };
}
const text = (str, x, y, fill, o) => {
  const l = line(str, o);
  return l.draw(o.anchor === 'middle' ? x - l.width / 2 : o.anchor === 'end' ? x - l.width : x, y, fill);
};

// ---------- motion ----------
/** @keyframes from [percent, declarations] pairs. */
const keyframes = (name, frames) => `@keyframes ${name}{${frames.map(([p, css]) => `${n(p * 100)}%{${css}}`).join('')}}`;
const tf = (transform, ease, extra = '') => `transform:${transform};${extra}${ease ? `animation-timing-function:${ease}` : ''}`;
/** Go to b, wait, come back: the loop every home tile uses. */
const hold = (a, b, ease, on = .38, off = .5, back = .88) => [[0, tf(a, ease)], [on, tf(b)], [off, tf(b, ease)], [back, tf(a)], [1, tf(a)]];

/** Returns the moving picture and the still one. `still` is the CSS that poses the still. */
function svg(w, h, title, { css, still, body }) {
  const file = style => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
<title>${title}</title>
<style>
.m{transform-box:fill-box}
${style}
</style>
${body}
</svg>
`;
  const resting = css.split('\n').filter(l => !l.startsWith('@keyframes')).join('\n').replace(/;?animation:[^;}]*/g, '');
  return {
    moving: file(`${css}\n@media (prefers-reduced-motion:reduce){*{animation:none!important}${still}}`),
    still: file(`${resting}\n${still}`),
  };
}

// ---------- the living logo ----------
function logo(c) {
  const W = 640, H = 236, S = 160, base = 150, step = 2600;
  const word = { size: S * .7, weight: 700, track: -.05 };
  const pixel = line('Pixel', word), prop = line('Prop', word), amp = line('&', { size: S, weight: 700 });
  const total = pixel.width + S * .06 + amp.width + S * .04 + prop.width;
  const x0 = (W - total) / 2, ax = x0 + pixel.width + S * .06, top = base - S * .805, boxH = S * .9;

  // Same origin, target and timing as AMP in the site's logo.
  const terms = [
    ['cubic-bezier()', '50% 50%', `translateY(${n(-.2 * S)}px)`, EO, .3, .5, .8],
    ['transform', '50% 50%', 'scale(1.3)', EO, .25, .55, .8],
    ['transform-origin', '12% 18%', 'scale(.6) rotate(-14deg)', EIO, .35, .5, .85],
    ['duration', '50% 50%', 'scale(.84) rotate(-20deg)', DRAWER, 500 / step, .55, .55 + 350 / step],
    ['border-radius', '50% 50%', 'scale(.68)', EIO, .35, .5, .85],
  ];
  const T = step * terms.length;
  const frames = [], css = [];
  let labels = '';
  terms.forEach(([name, origin, to, ease, on, off, back], i) => {
    const at = p => (i + p) / terms.length, o = `transform-origin:${origin};`;
    frames.push([at(0) + (i ? .0001 : 0), tf('none', ease, o)], [at(on), tf(to, '', o)], [at(off), tf(to, ease, o)], [at(back), tf('none', '', o)], [at(1), tf('none', '', o)]);
    // The label cross-fades in 200ms as each term takes over.
    const f = 100 / T, show = [[at(0) - f, 0], [at(0) + f, 1], [at(1) - f, 1], [at(1) + f, 0]];
    const loop = i === 0 ? [[0, .5], [f, 1], [at(1) - f, 1], [at(1) + f, 0], [1 - f, 0], [1, .5]]
      : i === terms.length - 1 ? [[0, .5], [f, 0], [at(0) - f, 0], [at(0) + f, 1], [1 - f, 1], [1, .5]]
      : [[0, 0], ...show, [1, 0]];
    css.push(keyframes(`l${i}`, loop.map(([p, v]) => [p, `opacity:${v}`])), `.l${i}{opacity:${i ? 0 : 1};animation:l${i} ${T}ms linear infinite}`);
    labels += `<g class="l${i}">${text(name, W / 2, H - 14, c.grey, { size: 18, family: 'mono', anchor: 'middle' })}</g>\n`;
  });
  css.push(keyframes('amp', frames), `.amp{animation:amp ${T}ms infinite}`);
  // The pin shows only while the logo is on transform-origin.
  const a = 2 / terms.length, z = 3 / terms.length, f = 100 / T;
  css.push(keyframes('pin', [[0, 'opacity:0'], [a - f, 'opacity:0'], [a + f, 'opacity:1'], [z - f, 'opacity:1'], [z + f, 'opacity:0'], [1, 'opacity:0']]), `.pin{opacity:0;animation:pin ${T}ms linear infinite}`);
  return svg(W, H, 'Pixel &amp; Prop', {
    css: css.join('\n'),
    still: '.l0{opacity:0}',
    body: `${pixel.draw(x0, base, c.ink)}
${prop.draw(ax + amp.width + S * .04, base, c.ink)}
<g class="m amp"><rect x="${n(ax)}" y="${n(top)}" width="${n(amp.width)}" height="${n(boxH)}" fill="none"/>${amp.draw(ax, base, c.blue)}</g>
<circle class="pin" cx="${n(ax + amp.width * .12)}" cy="${n(top + boxH * .18)}" r="5.6" fill="${c.ink}"/>
${labels}`,
  });
}

// ---------- the opening comparison: one menu, two origins ----------
function menus(c, dark) {
  const W = 840, cardW = 402, cardH = 372, pad = 12, H = pad + cardH + 8 + 44 + 8, T = 8000, k = 1.25;
  const p = ms => ms / T;
  // Once at real speed (260ms in, 200ms out), then again with Slow motion on, four times slower.
  const shut = 'opacity:0;transform:scale(.85);', openCss = 'opacity:1;transform:none;', ease = `animation-timing-function:${EO}`;
  const css = [
    keyframes('menu', [[0, shut], [p(700), shut + ease], [p(960), openCss], [p(2200), openCss + ease], [p(2400), shut], [p(3700), shut + ease], [p(4740), openCss], [p(6000), openCss + ease], [p(6800), shut], [1, shut]]),
    keyframes('press', [[0, tf('none')], [p(540), tf('none', EO)], [p(700), tf('scale(.97)', EO)], [p(860), tf('none')], [p(3060), tf('none', EO)], [p(3700), tf('scale(.97)', EO)], [p(4340), tf('none')], [1, tf('none')]]),
    keyframes('knob', [[0, tf('none')], [p(2700), tf('none', EO)], [p(2900), tf('translateX(12px)')], [p(7200), tf('translateX(12px)', EO)], [p(7400), tf('none')], [1, tf('none')]]),
    keyframes('on', [[0, 'opacity:0'], [p(2700), 'opacity:0;animation-timing-function:ease'], [p(2900), 'opacity:1'], [p(7200), 'opacity:1;animation-timing-function:ease'], [p(7400), 'opacity:0'], [1, 'opacity:0']]),
    `.menu{animation:menu ${T}ms infinite}`,
    `.btn{transform-origin:50% 50%;animation:press ${T}ms infinite}`,
    `.knob{animation:knob ${T}ms infinite}`,
    `.on{opacity:0;animation:on ${T}ms infinite}`,
    '.a{transform-origin:center}',
    '.b{transform-origin:top left}',
  ];
  const pane = (x, name, value, cls, pin) => {
    const sx = x + 10, sy = pad + 52, sw = cardW - 20, sh = cardH - 62;
    const mx = sx + (sw - 200 * k) / 2, my = sy + (sh - 172 * k) / 2;
    const label = line(name, { size: 18, weight: 600 });
    const rows = ['Edit', 'Duplicate', 'Archive'].map((r, i) => text(r, 16, 52 + 6 + 36 * i + 23.5, c.ink, { size: 15 })).join('');
    return `<rect x="${x + .5}" y="${pad + .5}" width="${cardW - 1}" height="${cardH - 1}" rx="28" fill="${c.card}" stroke="${c.line}"/>
${label.draw(x + 22, pad + 34, c.ink)}${text(value, x + 22 + label.width + 12, pad + 34, c.grey, { size: 15, family: 'mono' })}
<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="18" fill="${c.inner}"/>
<g transform="translate(${n(mx)} ${n(my)}) scale(${k})">
<g class="m btn"><rect x=".5" y=".5" width="131" height="43" rx="11.5" fill="${c.card}" stroke="${c.line}"/>${text('Options', 14, 27.5, c.ink, { size: 15, weight: 600 })}<path d="M107.5 19.5l5.5 5.5 5.5-5.5" fill="none" stroke="${c.ink}" stroke-width="2"/></g>
<g class="m menu ${cls}"><rect y="52" width="200" height="120" rx="14" fill="#000" opacity="${dark ? .5 : .1}" filter="url(#soft)"/><rect y="52" width="200" height="120" rx="14" fill="${c.card}" stroke="${c.line}" stroke-width=".8"/><rect x="6" y="58" width="188" height="36" rx="8" fill="${c.inner}"/>${rows}</g>
<circle cx="${pin[0]}" cy="${pin[1]}" r="6.5" fill="${c.ink}" stroke="${c.inner}" stroke-width="3"/>
</g>`;
  };
  const slow = line('Slow motion', { size: 16 }), pillW = 16 + slow.width + 12 + 28 + 16, px = (W - pillW) / 2, py = pad + cardH + 8, tx = px + 16 + slow.width + 12;
  return svg(W, H, 'The same menu with two transform-origin values', {
    css: css.join('\n'),
    still: '.menu{transform:scale(.85)}', // where each menu starts: the left one floats, the right one touches its button
    body: `<defs><filter id="soft" x="-30%" y="-30%" width="160%" height="180%"><feOffset dy="8"/><feGaussianBlur stdDeviation="10"/></filter></defs>
<rect width="${W}" height="${H}" rx="40" fill="${c.bg}"/>
${pane(pad, 'Without', 'transform-origin: center', 'a', [100, 112])}
${pane(pad + cardW + 12, 'With', 'transform-origin: top left', 'b', [0, 52])}
<rect x="${n(px)}" y="${py + .5}" width="${n(pillW)}" height="43" rx="21.5" fill="${c.card}" stroke="${c.line}"/>
${slow.draw(px + 16, py + 27.5, c.ink)}
<rect x="${n(tx)}" y="${py + 14}" width="28" height="16" rx="8" fill="${c.off}"/><rect class="on" x="${n(tx)}" y="${py + 14}" width="28" height="16" rx="8" fill="${c.blue}"/>
<circle class="m knob" cx="${n(tx + 8)}" cy="${py + 22}" r="6" fill="#fff"/>`,
  });
}

// ---------- the home tiles ----------
const TW = 480, TH = 360, q = TW / 100; // q is the tiles' cqw
const mono = { size: 16.5, family: 'mono' };
const tile = (c, title, { css, still, body }) => svg(TW, TH, title, {
  css, still,
  body: `<rect width="${TW}" height="${TH}" rx="20" fill="${c.inner}"/>
${text('P&P', TW - 4 * q, TH - 3.6 * q, c.faint, { size: 7 * q, weight: 800, track: -.06, anchor: 'end' })}
${body}`,
});

function cubicBezier(c) {
  const x = 10 * q, w = 80 * q, y1 = 31 * q, y2 = 52 * q, r = 3.5 * q, to = `translateX(${n(w)}px)`;
  const track = y => `<rect x="${x}" y="${n(y - 1.2)}" width="${w}" height="2.4" rx="1.2" fill="${c.line}"/>`;
  return tile(c, 'cubic-bezier(): linear and ease-out over the same time', {
    css: `${keyframes('lin', hold('none', to, 'linear'))}
${keyframes('out', hold('none', to, EO))}
.g{animation:lin 2600ms infinite}
.b{animation:out 2600ms infinite}`,
    still: `.g{transform:translateX(${n(w * .38)}px)}.b{transform:translateX(${n(w * .92)}px)}`,
    body: `${text('linear', x, y1 - 7 * q, c.grey, mono)}${track(y1)}<circle class="g" cx="${x}" cy="${n(y1)}" r="${n(r - 1.4)}" fill="${c.card}" stroke="${c.grey}" stroke-width="2.8"/>
${text('ease-out', x, y2 - 7 * q, c.grey, mono)}${track(y2)}<circle class="b" cx="${x}" cy="${n(y2)}" r="${n(r)}" fill="${c.blue}"/>`,
  });
}

function transform(c) {
  const s = 17 * q, gap = 6 * q, x = (TW - 3 * s - 2 * gap) / 2, y = (TH - s) / 2, r = 4 * q;
  const sq = (i, attrs) => `<rect x="${n(x + i * (s + gap))}" y="${n(y)}" width="${n(s)}" height="${n(s)}" rx="${n(r)}" ${attrs}/>`;
  return tile(c, 'transform: one square grows and its neighbors stay put', {
    css: `${keyframes('grow', hold('scale(1)', 'scale(1.35)', EO, .25, .55, .8))}
.b{transform-origin:50% 50%;animation:grow 2400ms infinite}`,
    still: '.b{transform:scale(1.35)}',
    body: `${sq(0, `fill="${c.block}"`)}${sq(2, `fill="${c.block}"`)}${sq(1, `class="m b" fill="${c.blue}"`)}
${sq(1, `fill="none" stroke="${c.card}" stroke-opacity=".55" stroke-width="2" stroke-dasharray="5 5"`)}`,
  });
}

function transformOrigin(c) {
  const s = 30 * q, x = (TW - s) / 2, y = (TH - s) / 2, T = 6.6, small = 'scale(.55) rotate(-12deg)';
  const frames = [], pins = [];
  ['0% 0%', '50% 50%', '100% 100%'].forEach((o, i) => {
    const at = i * 2.2, origin = `transform-origin:${o};`;
    frames.push([(at + (i ? .001 : 0)) / T, tf('none', '', origin)], [(at + .3) / T, tf('none', EIO, origin)], [(at + 1) / T, tf(small, '', origin)], [(at + 1.3) / T, tf(small, EIO, origin)], [(at + 2) / T, tf('none', '', origin)]);
    const seen = [0, 1, 2].map(j => [j / 3, `opacity:${j === i ? 1 : 0};animation-timing-function:steps(1,end)`]);
    pins.push(`${keyframes(`p${i}`, [...seen, [1, `opacity:${i === 2 ? 1 : 0}`]])}\n.p${i}{opacity:${i ? 0 : 1};animation:p${i} ${T}s infinite}`);
  });
  frames.push([1, tf('none', '', 'transform-origin:0% 0%;')]);
  let rings = '';
  for (const fy of [0, .5, 1]) for (const fx of [0, .5, 1]) rings += `<circle cx="${n(x + fx * s)}" cy="${n(y + fy * s)}" r="5.2" fill="${c.card}" stroke="${c.grey}" stroke-opacity=".7" stroke-width="2.1"/>`;
  return tile(c, 'transform-origin: the pin a square scales and turns around', {
    css: `${keyframes('pivot', frames)}
.b{transform-origin:0% 0%;animation:pivot ${T}s infinite}
${pins.join('\n')}`,
    still: `.b{transform:${small}}`,
    body: `<rect x="${n(x)}" y="${n(y)}" width="${n(s)}" height="${n(s)}" rx="${n(4 * q)}" fill="none" stroke="${c.grey}" stroke-opacity=".5" stroke-width="2"/>
<rect class="m b" x="${n(x)}" y="${n(y)}" width="${n(s)}" height="${n(s)}" rx="${n(4 * q)}" fill="${c.blue}"/>
${rings}
${[0, .5, 1].map((f, i) => `<circle class="p${i}" cx="${n(x + f * s)}" cy="${n(y + f * s)}" r="10.3" fill="${c.ink}" stroke="${c.card}" stroke-width="3.4"/>`).join('')}`,
  });
}

function duration(c) {
  const x = 12 * q, w = 76 * q, h = 3 * q, y1 = 31 * q, y2 = 47 * q, T = 3800, tick = x + w * .9;
  // Slowed to 4x, like the tile on the site, so the 90% mark is readable.
  const bar = (ms, ease) => [[0, tf('scaleX(0)', ease)], [ms * 4 / T, tf('scaleX(1)')], [.8, tf('scaleX(1)', EO)], [.88, tf('scaleX(0)')], [1, tf('scaleX(0)')]];
  const row = (y, label, cls, fill, i) => `${text(label, x, y - 2.4 * q, c.grey, mono)}
<clipPath id="c${i}"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(h / 2)}"/></clipPath>
<g clip-path="url(#c${i})"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${c.line}"/><rect class="m ${cls}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(h / 2)}" fill="${fill}"/></g>`;
  return tile(c, 'duration: 300ms and 500ms reach the 90% mark together', {
    css: `${keyframes('short', bar(300, 'ease'))}
${keyframes('long', bar(500, DRAWER))}
.g{transform-origin:0 50%;animation:short ${T}ms infinite}
.b{transform-origin:0 50%;animation:long ${T}ms infinite}`,
    still: '.g,.b{transform:scaleX(.9)}',
    body: `${row(y1, '300ms ease', 'g', c.off, 1)}
${row(y2, '500ms drawer curve', 'b', c.blue, 2)}
<rect x="${n(tick - 1)}" y="${n(y1 - 4 * q)}" width="2" height="${n(y2 - y1 + h + 5.4 * q)}" rx="1" fill="${c.ink}"/>
${text('90%', tick, y2 + h + 5.6 * q, c.ink, { ...mono, anchor: 'middle' })}`,
  });
}

function borderRadius(c) {
  // The corner of a 24px card with 8px padding, drawn at u per px. The copied radius sits underneath and the
  // subtracted one fades in over it. The line across the gap runs under the blue, so each shape trims it to its own gap.
  const u = 1.4 * q, x = 14 * q, y = 10 * q, right = TW - x, bottom = y + 52 * q, T = 2800;
  const corner = (inset, r) => `M${n(x + inset * u)} ${n(bottom)}V${n(y + (inset + r) * u)}a${n(r * u)} ${n(r * u)} 0 0 1 ${n(r * u)} ${n(-r * u)}H${n(right)}V${n(bottom)}Z`;
  const fade = (a, b) => [[0, a], [1200 / T, a], [1400 / T, b], [2600 / T, b], [1, a]].map(([p, v]) => [p, `opacity:${v};animation-timing-function:ease`]);
  const big = { size: 6.6 * q, weight: 700, track: -.04 }, reach = 24 * u * Math.SQRT1_2;
  const read = (at, label, copied, subtracted) => `${text(label, x + at * q, bottom - 13.6 * q, '#fff', { size: 16.5 })}
<g class="c">${text(copied, x + at * q, bottom - 6.4 * q, '#fff', big)}</g><g class="s">${text(subtracted, x + at * q, bottom - 6.4 * q, '#fff', big)}</g>`;
  return tile(c, 'border-radius: a copied radius swells the gap at the corner, a subtracted one keeps it even', {
    css: `${keyframes('in', fade(0, 1))}
${keyframes('out', fade(1, 0))}
.s{animation:in ${T}ms infinite}
.c{opacity:0;animation:out ${T}ms infinite}`,
    still: '',
    body: `<clipPath id="card"><path d="${corner(0, 24)}"/></clipPath>
<path d="${corner(0, 24)}" fill="${c.shape}"/>
<path d="M${n(x)} ${n(y)}l${n(reach)} ${n(reach)}" stroke="${c.ink}" stroke-width="${n(.6 * q)}" clip-path="url(#card)"/>
<path d="${corner(8, 24)}" fill="${c.blue}"/>
<path class="s" d="${corner(8, 16)}" fill="${c.blue}"/>
${read(17, 'Inner radius', '24px', '16px')}
${read(42, 'Corner gap', '11.3px', '8px')}
${text('Zoomed in', x, 68.2 * q, c.grey, mono)}`,
  });
}

// ---------- write ----------
const ART = { logo, menus, 'cubic-bezier': cubicBezier, transform, 'transform-origin': transformOrigin, duration, 'border-radius': borderRadius };
await mkdir(outDir, { recursive: true });
for (const [name, draw] of Object.entries(ART)) {
  for (const [theme, colors] of Object.entries(THEMES)) {
    const { moving, still } = draw(colors, theme === 'dark');
    await writeFile(new URL(`${name}-${theme}.svg`, outDir), moving);
    await writeFile(new URL(`${name}-${theme}-still.svg`, outDir), still);
  }
}
console.log(`Wrote ${Object.keys(ART).length * 4} files to assets/readme/`);
