import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Configuration for Revenue Dashboard E2E Tests
 *
 * Tests document CURRENT bugs (expected failures):
 * - Business units don't update when date filter changes
 * - Page reload causes date range to not reinitialize
 * - APIs may not fire after Keycloak authentication (race condition)
 * - Some metrics update with date filter, others don't
 */

export default defineConfig({
  testDir: './tests/e2e',

  // Run tests in parallel for faster execution
  fullyParallel: true,

  // Fail the build if tests were accidentally marked .only
  forbidOnly: !!process.env.CI,

  // Retry on CI only (flaky network issues)
  retries: process.env.CI ? 2 : 0,

  // Parallel workers
  workers: process.env.CI ? 1 : undefined,

  // Reporter configuration
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['list']
  ],

  // Shared settings for all tests
  use: {
    // Base URL for tests
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173',

    // Capture trace on first retry for debugging
    trace: 'on-first-retry',

    // Screenshot on failure
    screenshot: 'only-on-failure',

    // Video recording on failure
    video: 'retain-on-failure',

    // Timeout for individual actions (30s)
    actionTimeout: 30000,

    // Navigation timeout
    navigationTimeout: 30000,
  },

  // Test timeout (90 seconds for auth flows)
  timeout: 90000,

  // Global timeout
  globalTimeout: 600000,

  // Projects for different browsers
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    // Mobile viewports
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },

    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 12'] },
    },
  ],

  // Web server configuration (optional - for local dev)
  webServer: process.env.CI ? undefined : {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
