import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
 testDir: './tests/browser',
 use: { baseURL: 'http://127.0.0.1:4377', ...devices['Desktop Chrome'] },
 webServer: { command: 'npm run preview -- --host 127.0.0.1 --port 4377', port: 4377, reuseExistingServer: false },
});
