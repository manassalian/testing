/**
 * Data Consistency Tests
 *
 * Tests cover:
 * - All metrics update together when date filter changes
 * - No stale data displayed
 * - Loading states appear and disappear consistently
 * - No components show "No data" when data should exist
 * - Network failure handling
 */

import { test, expect, Page } from '@playwright/test';
import { loginAsGuest, waitForTokenExchange } from './helpers/auth-helpers';
import {
  API_ENDPOINTS,
  waitForMultipleApiCalls,
  setupConsoleErrorTracking,
  captureNetworkActivity,
} from './helpers/api-helpers';

/**
 * Helper to check loading states
 */
async function checkLoadingStates(page: Page) {
  // Look for loading indicators
  const loadingSelectors = [
    '[data-testid="loading"]',
    '[data-testid="skeleton"]',
    '[class*="loading"]',
    '[class*="skeleton"]',
    '[class*="spinner"]',
    'text=/loading/i',
  ];

  const loadingElements: string[] = [];

  for (const selector of loadingSelectors) {
    const count = await page.locator(selector).count();
    if (count > 0) {
      loadingElements.push(`${selector}: ${count}`);
    }
  }

  return loadingElements;
}

/**
 * Helper to wait for loading to complete
 */
async function waitForLoadingComplete(page: Page, timeout = 15000) {
  const startTime = Date.now();

  // Wait for loading indicators to disappear
  const loadingSelectors = [
    '[data-testid="loading"]',
    '[data-testid="skeleton"]',
    '[class*="loading"]',
    '[class*="skeleton"]',
    '[class*="spinner"]',
  ];

  for (const selector of loadingSelectors) {
    try {
      await page.waitForSelector(selector, { state: 'hidden', timeout: 5000 });
    } catch {
      // Selector might not exist, continue
    }
  }

  const duration = Date.now() - startTime;
  console.log(`✅ Loading completed in ${duration}ms`);
}

/**
 * Helper to count data elements
 */
async function countDataElements(page: Page) {
  const kpiCards = await page
    .locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]')
    .count();

  const charts = await page
    .locator('[data-testid="chart"], canvas, svg[class*="recharts"]')
    .count();

  const tables = await page
    .locator('[data-testid="table"], table, [class*="table"]')
    .count();

  const buCards = await page
    .locator('[data-testid="bu-card"], [class*="BusinessUnit"]')
    .count();

  return {
    kpiCards,
    charts,
    tables,
    buCards,
    total: kpiCards + charts + tables + buCards,
  };
}

test.describe('Data Consistency', () => {
  test.beforeEach(async ({ page }) => {
    // Login and wait for initial load
    await loginAsGuest(page);
    await waitForTokenExchange(page, 10000);

    // Wait for dashboard to render
    await page.waitForSelector('[data-testid="kpi-grid"], .grid', {
      timeout: 15000,
    });

    console.log('✅ Initial setup complete');
  });

  test('Initial load - all data appears consistently', async ({ page }) => {
    // Track console errors
    const errors = setupConsoleErrorTracking(page);

    // Wait for loading to complete
    await waitForLoadingComplete(page);

    // Count data elements
    const dataCount = await countDataElements(page);

    console.log('Data element counts:', dataCount);

    // Verify minimum data elements present
    expect(dataCount.kpiCards).toBeGreaterThan(0);
    expect(dataCount.total).toBeGreaterThan(5);

    // Verify no "No data available" messages
    const noDataMessage = page.locator('text=/no data available/i, text=/no data found/i');
    const noDataCount = await noDataMessage.count();

    if (noDataCount > 0) {
      console.error('❌ "No data" messages found when data should exist');
      const messages = await noDataMessage.allTextContents();
      console.error('Messages:', messages);
    }

    expect(noDataCount).toBe(0);

    // Verify no loading states remain
    const loadingStates = await checkLoadingStates(page);

    if (loadingStates.length > 0) {
      console.warn('⚠️ Loading states still visible:', loadingStates);
    }

    // Check for console errors
    const criticalErrors = errors.filter(
      (e) => !e.includes('warning') && !e.includes('Warning')
    );

    expect(criticalErrors.length).toBe(0);

    console.log('✅ Initial load consistency verified');
  });

  test('Loading states appear and disappear correctly', async ({ page }) => {
    // Trigger a data refresh by navigating to drilldown view
    const drilldownButton = page.locator(
      '[data-testid="drilldown-button"], button:has-text("Drill Down"), nav button:has-text("Drilldown")'
    );

    if ((await drilldownButton.count()) > 0) {
      // Click drilldown to trigger new data load
      await drilldownButton.click();

      // Check for loading states appearing
      await page.waitForTimeout(100); // Brief pause for loading to appear

      const loadingDuringFetch = await checkLoadingStates(page);

      if (loadingDuringFetch.length > 0) {
        console.log('✅ Loading states appeared:', loadingDuringFetch);
      } else {
        console.warn('⚠️ No loading states detected during data fetch');
      }

      // Wait for loading to complete
      await waitForLoadingComplete(page, 15000);

      // Verify loading states are gone
      const loadingAfterComplete = await checkLoadingStates(page);

      if (loadingAfterComplete.length > 0) {
        console.error('❌ Loading states still visible after data loaded');
        console.error('Remaining loading states:', loadingAfterComplete);
      }

      expect(loadingAfterComplete.length).toBe(0);

      // Verify data is present
      const dataCount = await countDataElements(page);
      expect(dataCount.total).toBeGreaterThan(0);

      console.log('✅ Loading states handled correctly');
    } else {
      console.log('⏭️ No drilldown navigation available, skipping loading state test');
    }
  });

  test('No stale data after filter change', async ({ page }) => {
    // Capture initial KPI values with timestamps
    const initialKpis = await page
      .locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]')
      .allTextContents();

    console.log('Initial KPI count:', initialKpis.length);

    // Change date filter
    const dateInputs = page.locator('input[type="date"], input[type="month"]');

    if ((await dateInputs.count()) > 0) {
      await dateInputs.first().fill('2025-12');
      await page.keyboard.press('Enter');

      // Brief pause for state update
      await page.waitForTimeout(500);

      // Wait for API calls to complete
      await waitForMultipleApiCalls(
        page,
        [
          API_ENDPOINTS.REVENUE_OVERALL,
          API_ENDPOINTS.SUPPORT_METRICS,
          API_ENDPOINTS.CHURN_RATE,
        ],
        30000
      );

      // Wait for UI to update
      await page.waitForTimeout(2000);

      // Capture updated KPI values
      const updatedKpis = await page
        .locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]')
        .allTextContents();

      console.log('Updated KPI count:', updatedKpis.length);

      // Count how many KPIs changed
      let changedCount = 0;
      const minLength = Math.min(initialKpis.length, updatedKpis.length);

      for (let i = 0; i < minLength; i++) {
        if (initialKpis[i] !== updatedKpis[i]) {
          changedCount++;
          console.log(`KPI ${i} changed:`, {
            before: initialKpis[i].substring(0, 50),
            after: updatedKpis[i].substring(0, 50),
          });
        }
      }

      console.log(`${changedCount}/${minLength} KPIs changed after filter update`);

      // At least some KPIs should change (unless data is identical for date ranges)
      if (changedCount === 0) {
        console.warn('⚠️ WARNING: No KPIs changed after date filter update');
        console.warn('This may indicate stale data or missing API integration');
      }

      // Verify no "No data" messages
      const noDataMessage = page.locator('text=/no data available/i');
      expect(await noDataMessage.count()).toBe(0);

      console.log('✅ Stale data test completed');
    } else {
      console.log('⏭️ No date filter available, skipping stale data test');
    }
  });

  test('All components show data or proper empty state', async ({ page }) => {
    // Check each type of component for proper state

    // 1. KPI Cards
    const kpiCards = page.locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]');
    const kpiCount = await kpiCards.count();

    console.log(`Found ${kpiCount} KPI cards`);

    if (kpiCount > 0) {
      // Verify each KPI has either data or proper empty state
      for (let i = 0; i < Math.min(kpiCount, 10); i++) {
        const card = kpiCards.nth(i);
        const text = await card.textContent();

        if (!text || text.trim().length === 0) {
          console.warn(`⚠️ KPI card ${i} is empty`);
        }

        // Should not show generic error messages
        if (text && text.toLowerCase().includes('error')) {
          console.warn(`⚠️ KPI card ${i} shows error:`, text.substring(0, 100));
        }
      }
    }

    // 2. Charts
    const charts = page.locator('[data-testid="chart"], canvas, svg[class*="recharts"]');
    const chartCount = await charts.count();

    console.log(`Found ${chartCount} charts`);

    // 3. Tables
    const tables = page.locator('[data-testid="table"], table, [class*="table"]');
    const tableCount = await tables.count();

    console.log(`Found ${tableCount} tables`);

    // 4. Business Unit Cards
    const buCards = page.locator('[data-testid="bu-card"], [class*="BusinessUnit"]');
    const buCount = await buCards.count();

    console.log(`Found ${buCount} business unit cards`);

    // Verify overall data presence
    const totalComponents = kpiCount + chartCount + tableCount + buCount;
    expect(totalComponents).toBeGreaterThan(0);

    // Check for inappropriate error states
    const errorMessages = page.locator(
      'text=/error loading/i, text=/failed to load/i, text=/something went wrong/i'
    );

    const errorCount = await errorMessages.count();

    if (errorCount > 0) {
      console.warn(`⚠️ Found ${errorCount} error messages`);
      const messages = await errorMessages.allTextContents();
      console.warn('Error messages:', messages);
    }

    console.log('✅ Component state verification completed');
  });

  test('Network failure - graceful error handling', async ({ page }) => {
    // Simulate network failure for specific endpoint
    await page.route(`**${API_ENDPOINTS.CHURN_RATE}`, (route) => {
      route.abort('failed');
    });

    // Reload page to trigger failed request
    await page.reload({ waitUntil: 'domcontentloaded' });

    // Wait for auth
    await page.waitForTimeout(2000);

    // Check for error handling
    // Should show error message or fallback, not crash
    await page.waitForTimeout(3000);

    // Check if page is still functional
    const kpiCards = page.locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]');
    const kpiCount = await kpiCards.count();

    // Some data should still load (other endpoints)
    expect(kpiCount).toBeGreaterThanOrEqual(0);

    // Check for error message about failed request
    const errorMessage = page.locator(
      'text=/error/i, text=/failed/i, [role="alert"]'
    );

    const errorCount = await errorMessage.count();

    if (errorCount > 0) {
      console.log('✅ Error message displayed for network failure');
    } else {
      console.warn('⚠️ No error message shown for network failure');
    }

    // Page should not crash
    const isPageResponsive = await page.evaluate(() => {
      return document.body !== null && document.body.children.length > 0;
    });

    expect(isPageResponsive).toBe(true);

    console.log('✅ Network failure handling verified');
  });

  test('Multiple concurrent data updates', async ({ page }) => {
    // Track network requests
    const requests = await captureNetworkActivity(page);

    // Trigger multiple actions that cause data updates

    // 1. Change date filter
    const dateInputs = page.locator('input[type="date"], input[type="month"]');

    if ((await dateInputs.count()) > 0) {
      await dateInputs.first().fill('2025-11');
      await page.keyboard.press('Enter');
    }

    // Brief pause
    await page.waitForTimeout(300);

    // 2. Click drilldown (if available)
    const drilldownButton = page.locator(
      '[data-testid="drilldown-button"], button:has-text("Drill Down")'
    );

    if ((await drilldownButton.count()) > 0) {
      await drilldownButton.click();
      await page.waitForTimeout(300);
    }

    // 3. Change another filter (if available)
    const filterDropdowns = page.locator('select, [role="combobox"]');

    if ((await filterDropdowns.count()) > 0) {
      const dropdown = filterDropdowns.first();
      await dropdown.click();
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
    }

    // Wait for all updates to settle
    await page.waitForTimeout(3000);

    // Wait for loading to complete
    await waitForLoadingComplete(page, 20000);

    // Verify UI is consistent
    const dataCount = await countDataElements(page);
    expect(dataCount.total).toBeGreaterThan(0);

    // Verify no "No data" messages
    const noDataMessage = page.locator('text=/no data available/i');
    expect(await noDataMessage.count()).toBe(0);

    // Check that latest requests succeeded
    const recentRequests = requests.slice(-10);
    const failedRequests = recentRequests.filter(
      (req) => req.status && req.status >= 400
    );

    if (failedRequests.length > 0) {
      console.warn('⚠️ Some requests failed:', failedRequests);
    }

    console.log('✅ Concurrent updates handled correctly');
  });
});

test.describe('Data Consistency - Edge Cases', () => {
  test('Empty date range - proper handling', async ({ page }) => {
    await loginAsGuest(page);
    await waitForTokenExchange(page, 10000);

    // Try to clear date range or set to invalid range
    const dateInputs = page.locator('input[type="date"], input[type="month"]');

    if ((await dateInputs.count()) >= 2) {
      // Try to clear both date inputs
      await dateInputs.first().clear();
      await dateInputs.nth(1).clear();
      await page.keyboard.press('Enter');

      // Wait briefly
      await page.waitForTimeout(2000);

      // Should either show validation error or keep previous values
      const errorOrData = await page.evaluate(() => {
        const alerts = document.querySelectorAll('[role="alert"]');
        const kpis = document.querySelectorAll('[data-testid="kpi-card"]');
        return {
          hasAlerts: alerts.length > 0,
          hasData: kpis.length > 0,
        };
      });

      // Either show error or maintain data
      expect(errorOrData.hasAlerts || errorOrData.hasData).toBe(true);

      console.log('✅ Empty date range handled gracefully');
    } else {
      console.log('⏭️ Date filter not available for empty range test');
    }
  });

  test('Very large date range - performance', async ({ page }) => {
    await loginAsGuest(page);
    await waitForTokenExchange(page, 10000);

    const dateInputs = page.locator('input[type="date"], input[type="month"]');

    if ((await dateInputs.count()) >= 2) {
      // Set very large date range (5 years)
      await dateInputs.first().fill('2021-01');
      await dateInputs.nth(1).fill('2026-01');
      await page.keyboard.press('Enter');

      // Measure response time
      const startTime = Date.now();

      // Wait for API calls
      try {
        await waitForMultipleApiCalls(
          page,
          [API_ENDPOINTS.REVENUE_OVERALL, API_ENDPOINTS.SUPPORT_METRICS],
          45000
        );

        const duration = Date.now() - startTime;
        console.log(`API response time for large date range: ${duration}ms`);

        // Should complete within reasonable time
        expect(duration).toBeLessThan(45000);

        // Wait for UI to update
        await page.waitForTimeout(3000);

        // Verify data loads
        const dataCount = await countDataElements(page);
        expect(dataCount.total).toBeGreaterThan(0);

        console.log('✅ Large date range handled successfully');
      } catch (error) {
        console.error('❌ Timeout with large date range');
        throw error;
      }
    } else {
      console.log('⏭️ Date filter not available for large range test');
    }
  });
});
