import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { getPageMetadata } from '../src/data/siteSeo.ts';
import { publicPages } from '../src/data/publicPages.ts';
import { renderHead } from '../scripts/seo-html.mjs';
import { readPngDimensions } from '../scripts/seo-artifacts.mjs';

test('a bare home link supplies a complete personal sharing description without replacing the browser title', () => {
  for (const path of ['/', '/about/']) {
    const head = renderHead(getPageMetadata(path, 'ko'));
    const title = head.match(/property="og:title" content="([^"]+)"/)?.[1] ?? '';
    assert.match(title, /서주원/);
    assert.ok(title.length <= 70, 'A shared home link needs a concise personal title');
    const description = head.match(/property="og:description" content="([^"]+)"/)?.[1] ?? '';
    assert.ok(description.trim().length > 0, 'The initial sharing HTML must include the introduction, not an empty fallback');
    assert.match(head, /<title>서주원 \| Seopi<\/title>/);
    assert.ok(description.length >= 60 && description.length <= 120, 'The shared introduction should be concise but informative');
  }
  assert.match(getPageMetadata('/portfolio/one-to-z', 'ko').socialTitle, /1 to Z/);
});

test('sharing introduces the person briefly without changing the browser title or promising availability', () => {
  for (const language of ['ko', 'en']) {
    for (const path of ['/', '/about/', '/portfolio/']) {
      const metadata = getPageMetadata(path, language);
      assert.ok(metadata.socialTitle?.length > 0 && metadata.socialTitle.length <= 70, 'Sharing needs a short title, not the long browser title');
      assert.notEqual(metadata.socialTitle, metadata.title);
      assert.match(metadata.socialTitle, language === 'ko' ? /서주원/ : /Seo Juwon/);
      assert.ok(metadata.socialDescription?.length > 0);
      assert.doesNotMatch(`${metadata.socialTitle} ${metadata.socialDescription}`, /중학생|학교|학년|평일|주말|주당|근무|즉시 채용|available for hire/i);
    }
    assert.equal(getPageMetadata('/', language).title, '서주원 | Seopi');
  }
});

test('project shares retain the specific work and prototype scope while aliases resolve consistently', () => {
  for (const language of ['ko', 'en']) {
    const prototype = getPageMetadata('/portfolio/one-to-z/', language);
    assert.match(prototype.socialTitle, /1 to Z/);
    assert.match(prototype.socialDescription, language === 'ko' ? /시안/ : /prototypes/i);
    assert.equal(getPageMetadata('/portfolio/typolab/', language).socialTitle, getPageMetadata('/portfolio/naratmalsami/', language).socialTitle);
    assert.equal(getPageMetadata('/about/', language).socialTitle, getPageMetadata('/', language).socialTitle);
  }
});

test('public sharing titles omit long dash separators across pages and compatibility paths', () => {
  for (const language of ['ko', 'en']) {
    for (const page of publicPages) {
      const metadata = getPageMetadata(page.path, language);
      assert.doesNotMatch(metadata.socialTitle, /[\u2013\u2014]/);
      const head = renderHead(metadata);
      assert.doesNotMatch(head.match(/<meta (?:property|name)="(?:og:title|twitter:title)"[^>]*>/g).join(''), /[\u2013\u2014]/);
    }
  }
});

test('initial crawler HTML publishes one wide card, matching OG and X content and escaped image descriptions', () => {
  for (const language of ['ko', 'en']) {
    for (const page of publicPages) {
      const metadata = getPageMetadata(page.path, language);
      const head = renderHead(metadata);
      assert.equal((head.match(/name="twitter:card" content="summary_large_image"/g) ?? []).length, 1);
      for (const key of ['og:title', 'og:description', 'og:image', 'og:image:alt', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) {
        assert.equal((head.match(new RegExp(`(?:name|property)="${key}"`, 'g')) ?? []).length, 1, `${key} must not be missing or duplicated`);
      }
      assert.ok(head.includes(`property="og:image" content="https://seoharo.kro.kr/assets/share/seopi-${language}-v1.png"`));
      assert.ok(head.includes('property="og:image:width" content="1200"'));
      assert.ok(head.includes('property="og:image:height" content="630"'));
      assert.ok(head.includes('property="og:image:type" content="image/png"'));
      assert.ok(metadata.imageAlt?.length > 0);
    }
    const head = renderHead({ ...getPageMetadata('/', language), socialTitle: 'A & B < C', imageAlt: '"description" <script>' });
    assert.ok(head.includes('content="A &amp; B &lt; C"'));
    assert.ok(head.includes('content="&quot;description&quot; &lt;script&gt;"'));
    assert.ok(!head.includes('content=""description"'));
  }
});

test('both sharing images are real, lightweight 1200 by 630 PNG assets', async () => {
  for (const language of ['ko', 'en']) {
    const metadata = getPageMetadata('/', language);
    assert.equal(metadata.imageUrl, `https://seoharo.kro.kr/assets/share/seopi-${language}-v1.png`);
    const bytes = await readFile(new URL(`../public/assets/share/seopi-${language}-v1.png`, import.meta.url));
    assert.deepEqual(readPngDimensions(bytes), { width: 1200, height: 630 });
    assert.ok(bytes.length < 5_000_000);
  }
});

test('Seopi brand assets include a small-detail favicon, touch icon and corrected logo history', async () => {
  const favicon = await readFile(new URL('../public/favicon.svg', import.meta.url), 'utf8');
  assert.doesNotMatch(favicon, /opacity="0\.64"/);
  assert.match(favicon, /stroke-width="2\.4"/);
  const ico = await readFile(new URL('../public/favicon.ico', import.meta.url));
  assert.equal(ico.readUInt16LE(0), 0);
  assert.equal(ico.readUInt16LE(2), 1);
  assert.equal(ico.readUInt16LE(4), 1);
  const appleIcon = await readFile(new URL('../public/apple-touch-icon.png', import.meta.url));
  assert.deepEqual(readPngDimensions(appleIcon), { width: 180, height: 180 });
  const history = await readFile(new URL('../src/components/BrandHistory.tsx', import.meta.url), 'utf8');
  assert.ok(history.indexOf("name: '서하루'") < history.indexOf("name: 'Seoharo'") && history.indexOf("name: 'Seoharo'") < history.indexOf("name: 'Seopi'"));
  assert.match(history, /직접 기획하고 여러 의견을 나누는 토론을 거쳐 만든 첫 로고입니다/);
  assert.match(history, /직접 만든 캐릭터는 아닙니다/);
  assert.match(history, /메타버스 관련 플랫폼에서 활동할 때/);
  assert.match(history, /<h1 id="brand-history-heading"/);
  for (const file of ['brand-history-01.webp', 'brand-history-02.webp', 'brand-history-03.webp']) {
    assert.ok((await readFile(new URL(`../public/assets/${file}`, import.meta.url))).length < 100_000);
  }
  const llms = await readFile(new URL('../public/llms.txt', import.meta.url), 'utf8');
  assert.match(llms, /\[Nully AI\]\(https:\/\/seoharo\.kro\.kr\/portfolio\/nully-ai\/\): 개발 중인 개인 AI 프로젝트/);
  assert.doesNotMatch(llms, /중학생/);
  assert.match(llms, /학교명, 나이, 거주지 등 비공개 신상 정보는 제공하지 않습니다/);
});
