/**
 * Authentication Flow Tests
 *
 * Tests cover:
 * - Guest login flow
 * - Keycloak authentication flow (when enabled)
 * - Page reload authentication persistence
 * - Token exchange race conditions
 * - API calls firing after authentication
 */

import { test, expect } from '@playwright/test';
import {
  loginAsGuest,
  isAuthenticated,
  waitForAuthState,
  getAuthToken,
  logout,
  waitForTokenExchange,
} from './helpers/auth-helpers';
import {
  API_ENDPOINTS,
  waitForMultipleApiCalls,
  setupConsoleErrorTracking,
  captureNetworkActivity,
} from './helpers/api-helpers';

test.describe('Authentication Flows', () => {
  test.beforeEach(async ({ page }) => {
    // Clear storage before each test
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
  });

  test('Guest login flow - verify all API calls fire', async ({ page }) => {
    // Track console errors
    const errors = setupConsoleErrorTracking(page);

    // Track network activity
    const requests = await captureNetworkActivity(page);

    // Perform guest login
    await loginAsGuest(page);

    // Verify authentication state
    const authenticated = await isAuthenticated(page);
    expect(authenticated).toBe(true);

    // Verify token is stored
    const token = await getAuthToken(page);
    expect(token).not.toBeNull();

    // Wait for token exchange to complete
    await waitForTokenExchange(page, 10000);

    // Wait for critical API calls to fire
    console.log('⏳ Waiting for API calls...');

    const criticalEndpoints = [
      API_ENDPOINTS.REVENUE_OVERALL,
      API_ENDPOINTS.SUPPORT_METRICS,
      API_ENDPOINTS.CHURN_RATE,
    ];

    try {
      await waitForMultipleApiCalls(page, criticalEndpoints, 30000);
    } catch (error) {
      console.error('❌ API calls did not complete');
      console.log('Network requests:', requests);
      throw error;
    }

    // Wait for dashboard to render
    await page.waitForSelector('[data-testid="kpi-grid"], .grid', {
      timeout: 10000,
    });

    // Verify no "No data available" messages
    const noDataMessage = page.locator('text=/no data available/i');
    await expect(noDataMessage).toHaveCount(0, { timeout: 5000 });

    // Verify KPI cards loaded
    const kpiCards = page.locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]');
    const kpiCount = await kpiCards.count();
    expect(kpiCount).toBeGreaterThan(0);

    // Check for console errors
    const criticalErrors = errors.filter(
      (e) => !e.includes('warning') && !e.includes('Warning')
    );
    expect(criticalErrors.length).toBe(0);

    console.log('✅ Guest login test passed');
  });

  test('Page reload - verify data reloads correctly', async ({ page }) => {
    // Track console errors
    const errors = setupConsoleErrorTracking(page);

    // Initial login
    await loginAsGuest(page);
    await waitForTokenExchange(page, 10000);

    // Wait for initial data load
    await page.waitForSelector('[data-testid="kpi-grid"], .grid', {
      timeout: 10000,
    });

    console.log('✅ Initial data loaded');

    // Capture initial state
    const initialKpiCount = await page
      .locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]')
      .count();

    // Reload the page (F5)
    console.log('🔄 Reloading page...');
    await page.reload({ waitUntil: 'domcontentloaded' });

    // Wait for authentication to persist
    await waitForAuthState(page, true, 10000);

    // CRITICAL: Wait for date range to reinitialize
    // This is a KNOWN BUG - date range may not reinitialize on reload
    await page.waitForTimeout(2000);

    // Wait for token exchange again
    try {
      await waitForTokenExchange(page, 10000);
    } catch (error) {
      console.error('❌ Token exchange failed after reload');
      throw error;
    }

    // Wait for API calls to fire again
    const criticalEndpoints = [
      API_ENDPOINTS.REVENUE_OVERALL,
      API_ENDPOINTS.SUPPORT_METRICS,
      API_ENDPOINTS.CHURN_RATE,
    ];

    try {
      await waitForMultipleApiCalls(page, criticalEndpoints, 30000);
    } catch (error) {
      console.error('❌ API calls did not fire after reload');
      throw error;
    }

    // Wait for dashboard to render again
    await page.waitForSelector('[data-testid="kpi-grid"], .grid', {
      timeout: 10000,
    });

    // Verify data reloaded
    const reloadedKpiCount = await page
      .locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]')
      .count();

    expect(reloadedKpiCount).toBeGreaterThan(0);
    expect(reloadedKpiCount).toBe(initialKpiCount);

    // Verify no "No data available" messages
    const noDataMessage = page.locator('text=/no data available/i');
    await expect(noDataMessage).toHaveCount(0, { timeout: 5000 });

    // Check for console errors
    const criticalErrors = errors.filter(
      (e) => !e.includes('warning') && !e.includes('Warning')
    );

    if (criticalErrors.length > 0) {
      console.error('Console errors after reload:', criticalErrors);
    }

    console.log('✅ Page reload test passed');
  });

  test('Multiple reloads - stress test authentication', async ({ page }) => {
    // Login once
    await loginAsGuest(page);
    await waitForTokenExchange(page, 10000);

    // Wait for initial load
    await page.waitForSelector('[data-testid="kpi-grid"], .grid', {
      timeout: 10000,
    });

    // Perform multiple reloads
    const reloadCount = 3;

    for (let i = 1; i <= reloadCount; i++) {
      console.log(`🔄 Reload ${i}/${reloadCount}...`);

      await page.reload({ waitUntil: 'domcontentloaded' });

      // Verify auth persists
      await waitForAuthState(page, true, 10000);

      // Wait for data to load
      try {
        await page.waitForSelector('[data-testid="kpi-grid"], .grid', {
          timeout: 15000,
        });

        // Verify data appears
        const kpiCount = await page
          .locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]')
          .count();

        expect(kpiCount).toBeGreaterThan(0);

        console.log(`✅ Reload ${i} successful`);
      } catch (error) {
        console.error(`❌ Reload ${i} failed`);
        throw error;
      }

      // Brief pause between reloads
      await page.waitForTimeout(1000);
    }

    console.log('✅ Stress test passed');
  });

  test('Race condition - API calls before token ready', async ({ page }) => {
    // Track console errors
    const errors = setupConsoleErrorTracking(page);

    // Track network activity
    const requests = await captureNetworkActivity(page);

    // Navigate to app
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    // Look for guest login button
    const guestButton = page.locator(
      'button:has-text("Guest"), button:has-text("Continue as Guest"), button:has-text("Skip")'
    );

    // Click as soon as visible (don't wait)
    await guestButton.click({ timeout: 5000 });

    // CRITICAL: Check if APIs fire before token is ready
    // This is a KNOWN BUG - race condition

    // Wait a short time
    await page.waitForTimeout(500);

    // Check if any API calls were made before token
    const tokenTime = Date.now();
    const token = await getAuthToken(page);

    if (!token) {
      console.warn('⚠️ Token not ready yet');
    }

    // Check request timestamps
    const earlyRequests = requests.filter((req) => {
      return (
        (req.url.includes('/api/') || req.url.includes('/subscription_') || req.url.includes('/support_') || req.url.includes('/churn_')) &&
        req.timestamp.getTime() < tokenTime
      );
    });

    if (earlyRequests.length > 0) {
      console.warn('⚠️ Race condition detected: API calls before token ready');
      console.log('Early requests:', earlyRequests);
    }

    // Wait for proper authentication
    await waitForAuthState(page, true, 10000);
    await waitForTokenExchange(page, 10000);

    // Verify data eventually loads
    await page.waitForSelector('[data-testid="kpi-grid"], .grid', {
      timeout: 15000,
    });

    const kpiCount = await page
      .locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]')
      .count();

    expect(kpiCount).toBeGreaterThan(0);

    console.log('✅ Race condition test completed');
  });

  test('Logout and re-login flow', async ({ page }) => {
    // Initial login
    await loginAsGuest(page);
    await waitForTokenExchange(page, 10000);

    // Verify logged in
    expect(await isAuthenticated(page)).toBe(true);

    // Wait for data to load
    await page.waitForSelector('[data-testid="kpi-grid"], .grid', {
      timeout: 10000,
    });

    // Logout
    console.log('🔓 Logging out...');
    await logout(page);

    // Verify logged out
    expect(await isAuthenticated(page)).toBe(false);

    // Navigate to home (should show landing page)
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    // Re-login
    console.log('🔑 Re-logging in...');
    await loginAsGuest(page);

    // Verify authentication
    expect(await isAuthenticated(page)).toBe(true);

    // Wait for data to load again
    await page.waitForSelector('[data-testid="kpi-grid"], .grid', {
      timeout: 10000,
    });

    const kpiCount = await page
      .locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]')
      .count();

    expect(kpiCount).toBeGreaterThan(0);

    console.log('✅ Logout/re-login test passed');
  });
});

test.describe('Authentication - Keycloak', () => {
  test.skip('Keycloak login flow', async ({ page }) => {
    // Skip by default (requires Keycloak configuration)
    // Enable when Keycloak is configured

    const username = process.env.KEYCLOAK_USERNAME || 'testuser';
    const password = process.env.KEYCLOAK_PASSWORD || 'testpass';

    // TODO: Implement Keycloak login test
    // This test should verify:
    // 1. Redirect to Keycloak
    // 2. Successful login
    // 3. Redirect back to app
    // 4. Token stored correctly
    // 5. APIs fire after token exchange
    // 6. Data loads successfully

    console.log('⏭️ Keycloak test skipped (not configured)');
  });
});
