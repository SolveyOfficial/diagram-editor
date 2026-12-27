import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  forbidOnly: !!process.env.CI,
  fullyParallel: true,
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ],
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  retries: process.env.CI ? 2 : 0,
  testDir: './tests',
  use: {
    baseURL: 'http://localhost:3000',
    browserName: 'chromium',
    permissions: ['clipboard-read', 'clipboard-write'],
    // The editor opens dark, like solvey.in. The tests that switch between light and dark run as
    // somebody who has chosen to follow the device (themes.spec.ts checks the first visit).
    storageState: {
      cookies: [],
      origins: [
        {
          localStorage: [{ name: 'mode-watcher-mode', value: 'system' }],
          origin: 'http://localhost:3000'
        }
      ]
    },
    trace: 'retain-on-failure',
    viewport: { width: 1920, height: 1080 }
  },
  webServer: {
    command: `pnpm ${process.env.CI ? 'preview' : 'dev'}`,
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI
  },
  workers: process.env.CI ? 3 : undefined
});
