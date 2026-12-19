import { test, expect } from '@playwright/test';
const pages = ['', 'product/', 'highlights/', 'specifications/', 'about/', 'contact/'];
test('default language, navigation and matching language paths', async ({ page }) => {
 await page.goto('/');
 await expect(page).toHaveURL(/\/zh-cn\/$/);
 for (const lang of ['zh-cn','en']) {
  for (const suffix of pages) {
   await page.goto('/' + lang + '/' + suffix);
   await expect(page.locator('h1')).toBeVisible();
   await expect(page.locator('nav a')).toHaveCount(6);
   await expect(page.locator('nav a[aria-current="page"]')).toHaveCount(1);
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
 await expect(gallery.locator('[data-count]').first()).toHaveText('2 / 3');
 await gallery.locator('[data-open]').click();
 await expect(page.locator('dialog')).toBeVisible();
 await page.keyboard.press('ArrowRight');
 await expect(page.locator('dialog [data-count]')).toHaveText('3 / 3');
 await page.keyboard.press('Escape');
 await expect(page.locator('dialog')).not.toBeVisible();
 await gallery.locator('[data-next]').first().click();
 await expect(gallery.locator('[data-count]').first()).toHaveText('1 / 3');
});
test('responsive layouts and reduced motion', async ({ page }) => {
 await page.emulateMedia({ reducedMotion: 'reduce' });
 for (const width of [390, 768, 1440]) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('/zh-cn/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.locator('.video-placeholder')).toBeAttached();
  expect(await page.locator('.observe').count()).toBe(0);
 }
});
