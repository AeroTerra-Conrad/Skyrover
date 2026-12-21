import { test, expect } from '@playwright/test';

test('the root always opens in English, even after choosing Chinese', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/en\/$/);
  await page.locator('.language > button').click();
  await page.locator('[data-lang="zh"]').click();
  await expect(page).toHaveURL(/\/zh-cn\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', /^zh-cn$/i);
  await page.goto('/');
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
