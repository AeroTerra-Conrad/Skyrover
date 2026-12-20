import { test, expect } from '@playwright/test';

test('root deployment redirects to the selected language', async ({ page }) => {
 await page.goto('/');
 await expect(page).toHaveURL(/\/zh-cn\/$/);
 await expect(page.locator('nav a').first()).toHaveAttribute('href', '/zh-cn/');
 await expect(page.locator('.language')).toHaveAttribute('href', '/en/');
 await page.locator('.language').click();
 await page.goto('/');
 await expect(page).toHaveURL(/\/en\/$/);
});
