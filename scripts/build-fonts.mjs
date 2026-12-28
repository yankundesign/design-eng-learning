#!/usr/bin/env node
// Hosts the site's fonts with the site, so pages never wait on Google's servers.
// Run it after adding or changing any Chinese copy:   node scripts/build-fonts.mjs
//
// It downloads three families from Google Fonts into site/v0-static/fonts/:
//   Geist, Geist Mono   the latin files, variable weight
//   Noto Sans SC        only the characters the page uses
// then rewrites the @font-face rules and the preload in index.html (between the "fonts:" markers).
// File names carry a content hash, so they can be cached forever (see vercel.json).

import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const site = new URL('../site/v0-static/', import.meta.url);
const dir = new URL('fonts/', site);
const page = new URL('index.html', site);
// Google serves woff2 only to browsers it recognises.
const headers = { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36' };

// The few non-latin characters an English visitor sees (the 中文 button, the arrows on the curve editor).
// They get their own tiny file, or every English visitor would download the whole Chinese one.
const ALWAYS = '中文→';
const PER_FILE = 400; // characters per Chinese file: keeps the request URL within limits as terms are added

async function get(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}: ${url.slice(0, 120)}`);
  return res;
}

function parse(face) {
  const pick = re => face.match(re)?.[1].trim();
  return { url: pick(/url\((.+?)\)/), weight: pick(/font-weight:\s*(.+?);/), range: pick(/unicode-range:\s*(.+?);/) };
}

async function latin(family, weights) {
  const css = await (await get(`https://fonts.googleapis.com/css2?family=${family.replaceAll(' ', '+')}:wght@${weights}`)).text();
  const face = css.split('/* latin */')[1];
  if (!face) throw new Error(`No latin file for ${family}`);
  return { family, name: family.toLowerCase().replaceAll(' ', '-'), ...parse(face) };
}

async function chinese(chars, name) {
  const q = new URLSearchParams({ family: 'Noto Sans SC:wght@400..700', text: chars.join('') });
  const face = parse(await (await get(`https://fonts.googleapis.com/css2?${q}`)).text());
  const range = chars.map(c => `U+${c.codePointAt(0).toString(16).toUpperCase()}`).join(',');
  return { family: 'Noto Sans SC', name, ...face, range };
}

let html = await readFile(page, 'utf8');
// Everything Geist's latin file doesn't cover: Chinese, full-width punctuation, arrows.
const used = [...new Set(html.replace(/\/\* fonts:start[\s\S]*?fonts:end \*\//, ''))]
  .filter(c => c.codePointAt(0) > 0xff && !/[\u2000-\u206f\u2191\u2193\u2212]/.test(c) && !ALWAYS.includes(c))
  .sort();
const groups = [];
for (let i = 0; i < used.length; i += PER_FILE) groups.push(used.slice(i, i + PER_FILE));

const faces = await Promise.all([
  latin('Geist', '100..900'),
  latin('Geist Mono', '400..600'),
  chinese([...ALWAYS], 'noto-sans-sc-ui'),
  ...groups.map((g, i) => chinese(g, `noto-sans-sc-${i + 1}`)),
]);
await Promise.all(faces.map(async f => {
  f.data = Buffer.from(await (await get(f.url)).arrayBuffer());
  if (f.data.toString('latin1', 0, 4) !== 'wOF2') throw new Error(`${f.name}: not a woff2 file`);
  f.file = `${f.name}.${createHash('sha256').update(f.data).digest('hex').slice(0, 8)}.woff2`;
}));

// Everything downloaded and checked: only now touch the site.
const swap = (start, end, body) => {
  const a = html.indexOf(start), b = html.indexOf(end);
  if (a < 0 || b < a) throw new Error(`Marker missing in index.html: ${start}`);
  html = `${html.slice(0, a + start.length)}\n${body}\n${html.slice(b)}`;
};
swap('/* fonts:start (written by scripts/build-fonts.mjs) */', '/* fonts:end */', faces.map(f =>
  `@font-face{font-family:"${f.family}";font-weight:${f.weight};font-display:swap;src:url(fonts/${f.file}) format("woff2");unicode-range:${f.range.replaceAll(', ', ',')}}`).join('\n'));
swap('<!-- fonts:preload -->', '<!-- /fonts:preload -->', `<link rel="preload" href="fonts/${faces[0].file}" as="font" type="font/woff2" crossorigin>`);

await mkdir(dir, { recursive: true });
const keep = new Set(faces.map(f => f.file));
await Promise.all(faces.map(f => writeFile(new URL(f.file, dir), f.data)));
await writeFile(page, html);
for (const old of await readdir(dir)) if (old.endsWith('.woff2') && !keep.has(old)) await unlink(new URL(old, dir));

for (const f of faces) console.log(`${(f.data.length / 1024).toFixed(1).padStart(7)} KB  ${f.file}`);
console.log(`${used.length} Chinese characters in ${groups.length} file(s), written to ${fileURLToPath(dir)}`);
