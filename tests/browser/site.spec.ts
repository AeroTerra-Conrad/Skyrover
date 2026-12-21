import { test, expect, type Locator } from '@playwright/test';
import { readFile } from 'node:fs/promises';

async function loaded(image: Locator) {
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
}

test('the homepage shows three configurations and a seven-step delivery', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('header .wordmark')).toHaveAccessibleName(/AeroTerra/i);
  await expect(page.locator('h1')).toContainText('Skyrover');
  await expect(page.locator('header .sound')).toHaveAttribute('aria-pressed', 'false');
  const modes = page.locator('.hero [data-mode]');
  await expect(modes).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    await modes.nth(i).click();
    await expect(modes.nth(i)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.hero .plate').nth(i)).toHaveClass(/live/);
    await loaded(page.locator('.hero .plate').nth(i));
  }
  const steps = page.locator('[data-step]');
  await expect(steps).toHaveCount(7);
  for (const step of await steps.all()) {
    await step.click();
    await expect(step).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.steps p:visible')).toHaveCount(1);
  }
  await loaded(page.locator('.product-shot img'));
});

test('the concept film can pause, seek to the ground scene and close', async ({ page }) => {
  await page.goto('/en/');
  const trigger = page.locator('[data-action="film"]');
  await trigger.click();
  const film = page.locator('dialog.cinema');
  await expect(film).toBeVisible();
  await film.locator('.playback').click();
  await expect(film.locator('.playback')).toHaveAccessibleName('Play');
  await film.locator('.seek').fill('20');
  await expect(film.locator('.elapsed')).toHaveText('0:20');
  await expect(film.locator('.caption')).toContainText(/lab|door/i);
  await page.keyboard.press('Escape');
  await expect(film).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test('the expanded product viewer exposes all modes and keyboard controls', async ({ page }) => {
  await page.goto('/zh-cn/product/');
  await page.locator('[data-action="expand"]').click();
  const viewer = page.locator('dialog.viewer');
  await expect(viewer.locator('[data-mode]')).toHaveCount(4);
  for (const mode of await viewer.locator('[data-mode]').all()) {
    await mode.click();
    await expect(mode).toHaveAttribute('aria-pressed', 'true');
  }
  await page.keyboard.press('ArrowRight');
  await viewer.locator('[data-action="plus"]').click();
  await viewer.locator('[data-action="reset"]').click();
  await page.keyboard.press('Escape');
  await expect(viewer).not.toBeVisible();
  await expect(page.locator('.hero [data-mode="3"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.hero .tagline')).toContainText('货舱');
});

test('the product gallery, engineering video and team photos load', async ({ page, request }) => {
  await page.goto('/en/product/');
  const gallery = page.locator('[data-gallery]');
  await gallery.locator('[data-next]').first().click();
  await expect(gallery.locator('[data-count]').first()).toHaveText(/2\s*\/\s*4/);
  await gallery.locator('[data-open]').click();
  const lightbox = page.locator('dialog[open]');
  await expect(lightbox).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(lightbox.locator('[data-count]')).toHaveText(/3\s*\/\s*4/);
  await loaded(lightbox.locator('img:visible').first());
  await page.keyboard.press('Escape');
  await expect(lightbox).not.toBeVisible();
  await expect(page.locator('video[controls]')).toBeAttached();
  const video = await request.get('/videos/skyrover-exploded.mp4');
  expect(video.ok()).toBe(true);
  expect(video.headers()['content-type']).toContain('video/mp4');
  await page.goto('/zh-cn/about/');
  await loaded(page.locator('main img[alt]:not([alt=""])').first());
});

test('a mobile visitor can use the localized menu without horizontal overflow', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto('/zh-cn/');
    await expect(page.locator('.hero .motion')).toHaveAccessibleName(/恢复|播放|开启/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (width < 900) await page.locator('header .menu').click();
    await page.locator('header nav a[href="/zh-cn/business/"]').click();
    await expect(page.locator('#pilot-form')).toBeAttached();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test('without WebGL a usable image replaces the model in each mode', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value(this: HTMLCanvasElement, type: string, ...args: unknown[]) {
        return type.startsWith('webgl') ? null : Reflect.apply(original, this, [type, ...args]);
      },
    });
  });
  await page.goto('/en/');
  const image = page.locator('.hero .mount img');
  await loaded(image);
  const first = await image.getAttribute('src');
  await page.locator('[data-mode="2"]').click();
  await expect(image).not.toHaveAttribute('src', first!);
  await loaded(image);
});

for (const lang of ['en', 'zh-cn']) {
  test('pilot brief downloads locally with the selected partner and route in ' + lang, async ({ page }) => {
    await page.goto('/' + lang + '/business/');
    await page.locator('[data-role="1"]').click();
    const form = page.locator('#pilot-form');
    await expect(form.locator('select[name="role"]')).toHaveValue('1');
    await form.locator('input[name="org"]').fill('Test partner');
    await form.locator('input[name="route"]').fill('Assembly to Lab 7');
    const requests: string[] = [];
    page.on('request', r => { if (r.method() !== 'GET') requests.push(r.url()); });
    const downloaded = page.waitForEvent('download');
    await form.locator('button').click();
    const text = await readFile(await (await downloaded).path(), 'utf8');
    expect(text).toContain('Test partner');
    expect(text).toContain('Assembly to Lab 7');
    expect(text).toContain(lang === 'en' ? 'Logistics integrators' : '物流集成商');
    await expect(form.locator('[role="status"]')).not.toBeEmpty();
    expect(requests).toEqual([]);
  });
}
