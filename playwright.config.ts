import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
 testDir: './tests/browser',
 use: { baseURL: 'http://127.0.0.1:4321', ...devices['Desktop Chrome'] },
 webServer: { command: 'npm run preview -- --host 127.0.0.1 --port 4321', port: 4321, reuseExistingServer: !process.env.CI },
});