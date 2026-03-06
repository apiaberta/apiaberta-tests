import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  reporter: [['list'], ['json', { outputFile: 'test-results.json' }]],
  use: {
    baseURL: 'https://api.apiaberta.pt',
    ignoreHTTPSErrors: false,
  },
  projects: [
    {
      name: 'api',
      testMatch: '**/api.test.mjs',
      use: {}
    },
    {
      name: 'chromium',
      testMatch: '**/ui.test.mjs',
      use: { ...devices['Desktop Chrome'], headless: true }
    }
  ]
});
