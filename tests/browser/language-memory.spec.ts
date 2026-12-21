import { test, expect } from '@playwright/test';
test('root opens English even after selecting Chinese', async ({ page }) => {
 await page.goto('/zh-cn/about/');
 await page.locator('.language').click();
 await expect(page).toHaveURL(/\/en\/about\/$/);
 await page.goto('/');
 await expect(page).toHaveURL(/\/en\/$/);
 await page.locator('.language').click();
 await page.goto('/');
 await expect(page).toHaveURL(/\/en\/$/);
});