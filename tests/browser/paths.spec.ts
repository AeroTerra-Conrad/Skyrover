import { test, expect } from '@playwright/test';

test('navigation uses complete language paths', async ({ page }) => {
 await page.goto('/zh-cn/');
 await expect(page.locator('nav a').first()).toHaveAttribute('href', '/zh-cn/');
 await expect(page.locator('.language')).toHaveAttribute('href', '/en/');
});
