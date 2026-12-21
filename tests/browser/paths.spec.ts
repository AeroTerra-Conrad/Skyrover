import { test, expect } from '@playwright/test';

test('root defaults to English and remembers Chinese', async ({ page }) => {
 await page.goto('/');
 await expect(page).toHaveURL(/\/en\/$/);
 await expect(page.locator('.desktop-nav a').first()).toHaveAttribute('href', '/en/');
 await expect(page.locator('.language')).toHaveAttribute('href', '/zh-cn/');
 await page.locator('.language').click();
 await page.goto('/');
 await expect(page).toHaveURL(/\/zh-cn\/$/);
});
