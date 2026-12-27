import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { withAppRenderer } from './helpers/render-app.mjs';
import { publicPages } from '../src/data/publicPages.ts';
import { imageDimensions } from '../src/data/imageDimensions.ts';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const FONT_HREF = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';

function fileDimensions(file) {
  const bytes = readFileSync(new URL(`../public${file}`, import.meta.url));
  if (file.endsWith('.svg')) {
    const svg = bytes.toString('utf8').match(/<svg[^>]*>/)[0];
    return { width: Number(svg.match(/\bwidth="(\d+)"/)[1]), height: Number(svg.match(/\bheight="(\d+)"/)[1]) };
  }
  if (bytes.toString('ascii', 0, 4) === 'RIFF') {
    const chunk = bytes.toString('ascii', 8, 16);
    if (chunk === 'WEBPVP8 ') return { width: bytes.readUInt16LE(26) & 0x3fff, height: bytes.readUInt16LE(28) & 0x3fff };
    if (chunk === 'WEBPVP8X') return { width: 1 + bytes.readUIntLE(24, 3), height: 1 + bytes.readUIntLE(27, 3) };
    assert.equal(chunk, 'WEBPVP8L');
    const bits = bytes.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  assert.equal(bytes.toString('hex', 0, 8), '89504e470d0a1a0a');
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

test('Pretendard is fetched as a non-blocking dynamic subset instead of a render-blocking full variable font', () => {
  const css = read('src/index.css');
  assert.doesNotMatch(css, /@import\s+url\(\s*['"]?https:\/\//, 'remote @import blocks the first render');
  assert.doesNotMatch(css, /pretendardvariable\.css/);
  const html = read('index.html');
  assert.ok(html.includes(`<link rel="preload" as="style" href="${FONT_HREF}" onload="this.onload=null;this.rel='stylesheet'" />`));
  assert.ok(html.includes(`<noscript><link rel="stylesheet" href="${FONT_HREF}" /></noscript>`));
  const withoutNoScript = html.replace(/<noscript>[\s\S]*?<\/noscript>/g, '');
  assert.doesNotMatch(withoutNoScript, /<link[^>]+rel="stylesheet"[^>]+cdn\.jsdelivr\.net/, 'font CSS must not block rendering');
});

test('image dimension attributes match the shipped logo and mark files', () => {
  for (const [file, declared] of Object.entries(imageDimensions)) {
    assert.deepEqual(declared, fileDimensions(file), file);
  }
});

test('home, portfolio and business pages render explicit width and height on every image', async () => {
  await withAppRenderer((render) => {
    for (const path of ['/', '/portfolio', '/career/business-operations']) {
      const html = render({ initialPath: path, prerendered: true });
      const images = html.match(/<img\b[^>]*>/g) ?? [];
      assert.ok(images.length > 0, path);
      for (const tag of images) {
        assert.match(tag, /\swidth="(?:[1-9]\d*)"/, `${path}: ${tag}`);
        assert.match(tag, /\sheight="(?:[1-9]\d*)"/, `${path}: ${tag}`);
      }
    }
    const home = render({ initialPath: '/', prerendered: true });
    for (const [src, file] of [
      ['/assets/previews/designgraphy-cover-preview.webp', '/assets/previews/designgraphy-cover-preview.webp'],
      ['/assets/designpick.webp', '/assets/designpick.webp'],
    ]) {
      const { width, height } = fileDimensions(file);
      const tag = (home.match(/<img\b[^>]*>/g) ?? []).find((candidate) => candidate.includes(`src="${src}"`));
      assert.ok(tag, `missing ${src}`);
      assert.match(tag, new RegExp(`width="${width}"`));
      assert.match(tag, new RegExp(`height="${height}"`));
    }
  });
});

test('llms.txt follows the llmstxt.org structure and links only real public pages', () => {
  const llms = read('public/llms.txt');
  const lines = llms.split('\n');
  assert.equal(lines[0], '# 서주원 | Seopi');
  assert.match(lines[2] ?? '', /^> \S/);
  assert.equal(lines.filter((line) => /^# \S/.test(line)).length, 1, 'exactly one H1');
  const sections = lines.filter((line) => /^## /.test(line));
  assert.deepEqual(sections, ['## Pages', '## Projects', '## Career', '## Optional']);
  let inSection = false;
  for (const line of lines) {
    if (/^## /.test(line)) { inSection = true; continue; }
    if (!inSection || !line.trim()) continue;
    assert.match(line, /^- \[[^[\]\n]+\]\([^)\n]+\): \S.*$/, line);
  }
  const known = new Set([
    ...publicPages.filter((page) => page.indexable).map((page) => page.canonicalPath),
    '/sitemap.xml',
  ]);
  for (const match of llms.matchAll(/\]\((https:\/\/seoharo\.kro\.kr[^)]*)\)/g)) {
    const path = new URL(match[1]).pathname;
    assert.ok(known.has(path), `not a public page: ${match[1]}`);
  }
  assert.doesNotMatch(llms, /중학생|평택|디미고/);
});
