import { test, expect } from '@playwright/test';

const routes = ['', 'about/', 'product/', 'business/'];
test('four primary destinations retain their paths when switching languages', async ({ page }) => {
  for (const suffix of routes) {
    await page.goto('/en/' + suffix);
    const nav = page.locator('header nav');
    await expect(nav.locator('a')).toHaveCount(4);
    await expect(nav.locator('[aria-current="page"]')).toHaveAttribute('href', '/en/' + suffix);
    for (const lang of ['zh-cn', 'en']) {
      await page.locator('.language > button').click();
      await page.locator(lang === 'en' ? '[data-lang="en"]' : '[data-lang="zh"]').click();
      const path = '/' + lang + '/' + suffix;
      await expect(page).toHaveURL(path);
      await expect(nav.locator('[aria-current="page"]')).toHaveAttribute('href', path);
      await expect(page.locator('h1')).toBeVisible();
    }
  }
});

test('previously shared URLs still lead to the matching section', async ({ page }) => {
  const legacy = {highlights: 'product/', specifications: 'product/', applications: '', contact: 'business/'};
  for (const lang of ['en', 'zh-cn']) {
    for (const [old, destination] of Object.entries(legacy)) {
      await page.goto('/' + lang + '/' + old + '/');
      await expect(page.locator('header nav [aria-current="page"]')).toHaveAttribute('href', '/' + lang + '/' + destination);
    }
  }
});
