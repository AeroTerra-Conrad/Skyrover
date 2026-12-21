import { test, expect } from '@playwright/test';
import sharp from 'sharp';
const pages = ['', 'product/', 'highlights/', 'applications/', 'specifications/', 'about/', 'contact/'];
test('default language, navigation and matching language paths', async ({ page }) => {
 await page.goto('/');
 await expect(page).toHaveURL(/\/en\/$/);
 for (const lang of ['zh-cn','en']) {
  for (const suffix of pages) {
   await page.goto('/' + lang + '/' + suffix);
   await expect(page.locator('h1')).toBeVisible();
   await expect(page.locator('.desktop-nav a')).toHaveCount(7);
   await expect(page.locator('.desktop-nav a[aria-current="page"]')).toHaveCount(1);
   await page.locator('.language').click();
   await expect(page).toHaveURL(new RegExp('/' + (lang === 'en' ? 'zh-cn' : 'en') + '/' + suffix + '$'));
   expect(await page.evaluate(() => localStorage.getItem('site-language'))).toBe(lang === 'en' ? 'zh-cn' : 'en');
  }
 }
});
test('gallery navigation and dialog', async ({ page }) => {
 await page.goto('/en/product/');
 const gallery = page.locator('[data-gallery]');
 await gallery.locator('[data-next]').first().click();
 await expect(gallery.locator('[data-count]').first()).toHaveText('2 / 2');
 await gallery.locator('[data-open]').click();
 await expect(page.locator('dialog')).toBeVisible();
 await page.keyboard.press('ArrowRight');
 await expect(page.locator('dialog [data-count]')).toHaveText('1 / 2');
 await page.keyboard.press('Escape');
 await expect(page.locator('dialog')).not.toBeVisible();
 await gallery.locator('[data-next]').first().click();
 await expect(gallery.locator('[data-count]').first()).toHaveText('2 / 2');
});
test('responsive layouts and reduced motion', async ({ page }) => {
 await page.emulateMedia({ reducedMotion: 'reduce' });
 for (const width of [390, 768, 1440]) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('/zh-cn/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.locator('.hero-visual img')).toBeAttached();
  expect(await page.locator('.observe').count()).toBe(0);
 }
});

test('AeroTerra and Skyrover content appears in both languages', async ({ page }) => {
 for (const lang of ['zh-cn', 'en']) {
  await page.goto('/' + lang + '/');
  await expect(page.locator('.brand')).toContainText('AeroTerra');
  await expect(page.locator('h1')).toContainText('Skyrover');
  await expect(page.locator('.form-card')).toHaveCount(2);
  for (const image of await page.locator('.form-card img').all()) {
   expect(await image.getAttribute('alt')).toContain('Skyrover');
  }
  await page.goto('/' + lang + '/applications/');
  await expect(page.locator('article.card')).toHaveCount(3);
 }
});
test('Skyrover preview images load on desktop and mobile', async ({ page }) => {
 for (const lang of ['zh-cn', 'en']) {
  for (const width of [390, 1440]) {
   await page.setViewportSize({ width, height: 900 });
   await page.goto('/' + lang + '/');
   const hero = page.locator('.hero-visual img');
   await expect(hero).toBeVisible();
   await expect.poll(() => hero.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
   await page.goto('/' + lang + '/product/');
   for (let i = 0; i < 2; i++) {
    const image = page.locator('[data-slide]:not([hidden]) img');
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    await page.locator('[data-next]').first().click();
   }
  }
 }
});
test('detailed narratives are present in both languages', async ({ page }) => {
 const checks = [
  { lang: 'zh-cn', home: '连接厂区与实验室', problem: '一件样品，为什么需要更直接的送达流程？', pilot: '从一条常用送样路线开始', product: '从生产楼到实验室，保持样品交接连续' },
  { lang: 'en', home: 'Connecting factories and labs', problem: 'Why does a small sample need a more direct route?', pilot: 'Start with one recurring sample route', product: 'From production building to laboratory, with continuity at the handoff' }
 ];
 for (const check of checks) {
  await page.goto('/' + check.lang + '/');
  await expect(page.locator('.hero-tagline')).toHaveText(check.home);
  await expect(page.getByRole('heading', { name: check.problem })).toBeAttached();
  await page.goto('/' + check.lang + '/product/');
  await expect(page.getByRole('heading', { name: check.product })).toBeVisible();
  await page.goto('/' + check.lang + '/contact/');
  await expect(page.getByRole('heading', { name: check.pilot })).toBeVisible();
 }
});

test('curated media, design highlights and pilot evaluation are available', async ({ page, request }) => {
 for (const lang of ['zh-cn', 'en']) {
  await page.goto('/' + lang + '/highlights/');
  await expect(page.locator('article.card')).toHaveCount(7);
  await page.goto('/' + lang + '/product/');
  const collection = page.locator('.media-collection img');
  await expect(collection).toHaveCount(4);
  for (const image of await collection.all()) {
   await image.scrollIntoViewIfNeeded();
   await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
   await expect(image).toHaveAttribute('alt', /.+/);
  }
  const player = page.locator('video[controls]');
  await expect(player).toBeAttached();
  await expect.poll(() => player.evaluate((video: HTMLVideoElement) => video.readyState >= 1)).toBe(true);
  await page.goto('/' + lang + '/about/');
  await expect(page.locator('.media-collection img')).toHaveCount(2);
  await page.goto('/' + lang + '/specifications/');
  await expect(page.locator('.validation-list li')).toHaveCount(8);
 }
 const video = await request.get('/videos/skyrover-exploded.mp4');
 expect(video.ok()).toBe(true);
 expect(video.headers()['content-type']).toContain('video/mp4');
});

test('application scene loads with localized accessible content', async ({ page }) => {
 const metadata = await sharp('src/assets/applications-scene.webp').metadata();
 expect([metadata.width, metadata.height]).toEqual([1920, 1080]);
 for (const lang of ['zh-cn', 'en']) {
  for (const width of [390, 1440]) {
   await page.setViewportSize({ width, height: 900 });
   await page.goto('/' + lang + '/');
   const scene = page.locator('.application-scene');
   const image = scene.locator('img');
   await expect(scene).toHaveCount(1);
   await scene.scrollIntoViewIfNeeded();
   await expect(image).toHaveAttribute('alt', lang === 'zh-cn' ? '电子制造园区送样场景示意' : 'Illustrative sample delivery scene on an electronics manufacturing campus');
   await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
   await expect(scene.locator('figcaption')).toBeVisible();
  }
 }
});

test('V1.7 product identity and highlight images work in both languages', async ({ page }) => {
 for (const lang of ['zh-cn', 'en']) {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto('/' + lang + '/');
  await expect(page.locator('.brand-symbol')).toBeAttached();
  await page.locator('.mobile-menu summary').click();
  await expect(page.locator('.mobile-menu nav')).toBeVisible();
  await page.locator('.mobile-menu nav a').filter({ hasText: lang === 'en' ? 'Highlights' : '亮点' }).click();
  await expect(page.locator('.feature-content img')).toHaveCount(7);
  for (const image of await page.locator('.feature-content img').all()) {
   await image.scrollIntoViewIfNeeded();
   await expect(image).toHaveAttribute('alt', /.+/);
   await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  }
 }
});

test('workflow and highlights use icons and distinct image sources', async ({ page }) => {
 for (const lang of ['en', 'zh-cn']) {
  await page.goto('/' + lang + '/');
  await expect(page.locator('.steps .site-icon')).toHaveCount(5);
  await expect(page.locator('.highlight-row .site-icon')).toHaveCount(7);
  await page.goto('/' + lang + '/highlights/');
  const sources = await page.locator('.feature-content img').evaluateAll(images => images.map(img => (img as HTMLImageElement).src));
  expect(new Set(sources).size).toBe(7);
 }
});
