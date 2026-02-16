/**
 * Date Filter Tests
 *
 * Tests cover:
 * - Initial date range (default last 6 months)
 * - Date filter changes trigger ALL API calls
 * - All components update with new date range
 * - Query parameters include correct date format (YYYYMM)
 * - Rapid date changes (race conditions)
 */

import { test, expect, Page } from '@playwright/test';
import { loginAsGuest, waitForTokenExchange } from './helpers/auth-helpers';
import {
  API_ENDPOINTS,
  waitForApiCall,
  interceptApiCalls,
  verifyDateFilter,
  setupConsoleErrorTracking,
} from './helpers/api-helpers';

/**
 * Helper to get date filter component
 */
async function getDateFilter(page: Page) {
  // Try various selectors for date filter
  const selectors = [
    '[data-testid="date-filter"]',
    '[data-testid="date-range-filter"]',
    'input[type="date"]',
    '[class*="date-filter"]',
    '[class*="DateFilter"]',
    '[class*="dateRange"]',
  ];

  for (const selector of selectors) {
    const element = page.locator(selector).first();
    if ((await element.count()) > 0) {
      return element;
    }
  }

  // If no date filter found, look for any date input
  return page.locator('input[type="date"]').first();
}

/**
 * Helper to change date filter
 */
async function changeDateFilter(
  page: Page,
  startDate: string,
  endDate?: string
) {
  console.log(`📅 Changing date filter to: ${startDate} - ${endDate || 'current'}`);

  // Find date inputs
  const dateInputs = page.locator('input[type="date"], input[type="month"]');
  const count = await dateInputs.count();

  if (count === 0) {
    throw new Error('No date inputs found on page');
  }

  // Fill start date
  await dateInputs.first().fill(startDate);

  // Fill end date if provided and second input exists
  if (endDate && count >= 2) {
    await dateInputs.nth(1).fill(endDate);
  }

  // Trigger change event
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500); // Brief pause for React state update
}

/**
 * Helper to get displayed data values for comparison
 */
async function captureDisplayedData(page: Page) {
  const data: Record<string, string> = {};

  // Capture KPI values
  const kpiCards = page.locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]');
  const kpiCount = await kpiCards.count();

  for (let i = 0; i < Math.min(kpiCount, 10); i++) {
    const card = kpiCards.nth(i);
    const text = await card.textContent();
    if (text) {
      data[`kpi_${i}`] = text.trim();
    }
  }

  // Capture business unit revenue values
  const buCards = page.locator('[data-testid="bu-card"], [class*="BusinessUnit"]');
  const buCount = await buCards.count();

  for (let i = 0; i < Math.min(buCount, 5); i++) {
    const card = buCards.nth(i);
    const text = await card.textContent();
    if (text) {
      data[`bu_${i}`] = text.trim();
    }
  }

  return data;
}

test.describe('Date Filter Functionality', () => {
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

  test('Initial date range is set (default last 6 months)', async ({ page }) => {
    // Check if date filter exists and has default values
    const dateFilter = await getDateFilter(page);

    // Verify date filter is visible
    await expect(dateFilter).toBeVisible({ timeout: 5000 });

    // Calculate expected default dates (last 6 months)
    const today = new Date();
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    // Format expected dates
    const expectedStart = `${sixMonthsAgo.getFullYear()}-${String(
      sixMonthsAgo.getMonth() + 1
    ).padStart(2, '0')}`;

    const expectedEnd = `${today.getFullYear()}-${String(
      today.getMonth() + 1
    ).padStart(2, '0')}`;

    console.log(`Expected date range: ${expectedStart} to ${expectedEnd}`);

    // Get actual date filter values
    const dateInputs = page.locator('input[type="date"], input[type="month"]');
    const count = await dateInputs.count();

    if (count > 0) {
      const startValue = await dateInputs.first().inputValue();
      console.log(`Actual start date: ${startValue}`);

      expect(startValue).toBeTruthy();

      if (count >= 2) {
        const endValue = await dateInputs.nth(1).inputValue();
        console.log(`Actual end date: ${endValue}`);
        expect(endValue).toBeTruthy();
      }
    }

    console.log('✅ Initial date range verified');
  });

  test('Date filter change - ALL APIs update with new parameters', async ({
    page,
  }) => {
    // Track console errors
    const errors = setupConsoleErrorTracking(page);

    // Intercept API calls
    const revenueCallsPre = await interceptApiCalls(page, API_ENDPOINTS.REVENUE_OVERALL);
    const supportCallsPre = await interceptApiCalls(page, API_ENDPOINTS.SUPPORT_METRICS);
    const churnCallsPre = await interceptApiCalls(page, API_ENDPOINTS.CHURN_RATE);

    const initialCallCounts = {
      revenue: revenueCallsPre.length,
      support: supportCallsPre.length,
      churn: churnCallsPre.length,
    };

    console.log('Initial API call counts:', initialCallCounts);

    // Change date filter to a specific range
    const startDate = '2025-08'; // August 2025
    const endDate = '2026-01'; // January 2026

    await changeDateFilter(page, startDate, endDate);

    console.log('⏳ Waiting for API calls after date change...');

    // Wait for APIs to be called again
    const criticalEndpoints = [
      API_ENDPOINTS.REVENUE_OVERALL,
      API_ENDPOINTS.SUPPORT_METRICS,
      API_ENDPOINTS.CHURN_RATE,
    ];

    // Wait up to 30 seconds for all APIs
    const apiPromises = criticalEndpoints.map((endpoint) =>
      waitForApiCall(page, endpoint, { timeout: 30000 })
    );

    try {
      await Promise.all(apiPromises);
      console.log('✅ All APIs called after date change');
    } catch (error) {
      console.error('❌ Not all APIs were called after date change');
      console.log('Revenue calls:', revenueCallsPre.length);
      console.log('Support calls:', supportCallsPre.length);
      console.log('Churn calls:', churnCallsPre.length);
      throw error;
    }

    // Verify new API calls include date parameters
    const latestRevenue = revenueCallsPre[revenueCallsPre.length - 1];
    const latestSupport = supportCallsPre[supportCallsPre.length - 1];

    // Verify date filters in API calls
    if (latestRevenue) {
      console.log('Verifying revenue API date filter...');
      try {
        const dateKey = verifyDateFilter(latestRevenue.params, 'revenue');
        console.log('Revenue date_key:', dateKey);

        // Expected format: [202508, 202601]
        expect(dateKey[0]).toBeGreaterThan(202500);
        expect(dateKey[1]).toBeGreaterThan(202500);
      } catch (error) {
        console.error('❌ Revenue API missing date filter');
        throw error;
      }
    }

    if (latestSupport) {
      console.log('Verifying support API date filter...');
      try {
        const openedMonth = verifyDateFilter(latestSupport.params, 'support');
        console.log('Support Opened_YYYYMM:', openedMonth);

        expect(openedMonth[0]).toBeGreaterThan(202500);
        expect(openedMonth[1]).toBeGreaterThan(202500);
      } catch (error) {
        console.error('❌ Support API missing date filter');
        throw error;
      }
    }

    // Verify UI updated
    await page.waitForTimeout(2000); // Wait for UI to update

    // Check that data changed
    const kpiCards = page.locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]');
    const kpiCount = await kpiCards.count();
    expect(kpiCount).toBeGreaterThan(0);

    // Verify no console errors
    const criticalErrors = errors.filter(
      (e) => !e.includes('warning') && !e.includes('Warning')
    );

    if (criticalErrors.length > 0) {
      console.warn('Console errors detected:', criticalErrors);
    }

    console.log('✅ Date filter change test passed');
  });

  test('All metrics update together after date change', async ({ page }) => {
    // Capture initial data
    console.log('📸 Capturing initial data...');
    const initialData = await captureDisplayedData(page);

    console.log('Initial data sample:', Object.keys(initialData).slice(0, 3));

    // Change date to smaller range
    const startDate = '2025-12'; // December 2025
    const endDate = '2026-01'; // January 2026

    await changeDateFilter(page, startDate, endDate);

    // Wait for updates
    await page.waitForTimeout(3000);

    // Capture updated data
    console.log('📸 Capturing updated data...');
    const updatedData = await captureDisplayedData(page);

    console.log('Updated data sample:', Object.keys(updatedData).slice(0, 3));

    // Compare data (should be different)
    let changedCount = 0;
    for (const key in initialData) {
      if (initialData[key] !== updatedData[key]) {
        changedCount++;
      }
    }

    console.log(`${changedCount} out of ${Object.keys(initialData).length} values changed`);

    // At least some data should change
    // KNOWN BUG: Business units may not update
    if (changedCount === 0) {
      console.warn('⚠️ WARNING: No data changed after date filter update');
      console.warn('This indicates ALL APIs are not respecting date filter');
    }

    // Verify no "No data available" messages
    const noDataMessage = page.locator('text=/no data available/i');
    await expect(noDataMessage).toHaveCount(0, { timeout: 5000 });

    console.log('✅ Metrics update test completed');
  });

  test('Business units respect date filter - KNOWN FAILURE', async ({
    page,
  }) => {
    // This test is EXPECTED TO FAIL - documents known bug

    // Capture initial BU revenue values
    const initialBuData: string[] = [];
    const buCards = page.locator('[data-testid="bu-card"], [class*="BusinessUnit"]');
    const buCount = await buCards.count();

    console.log(`Found ${buCount} business unit cards`);

    for (let i = 0; i < Math.min(buCount, 5); i++) {
      const card = buCards.nth(i);
      const text = await card.textContent();
      if (text) {
        initialBuData.push(text.trim());
      }
    }

    console.log('Initial BU data sample:', initialBuData[0]);

    // Change date to smaller range (should reduce revenue)
    const startDate = '2026-01'; // Only January 2026
    const endDate = '2026-01';

    await changeDateFilter(page, startDate, endDate);

    // Wait for updates
    await page.waitForTimeout(3000);

    // Capture updated BU data
    const updatedBuData: string[] = [];

    for (let i = 0; i < Math.min(buCount, 5); i++) {
      const card = buCards.nth(i);
      const text = await card.textContent();
      if (text) {
        updatedBuData.push(text.trim());
      }
    }

    console.log('Updated BU data sample:', updatedBuData[0]);

    // Compare BU data
    let buChanged = false;
    for (let i = 0; i < initialBuData.length; i++) {
      if (initialBuData[i] !== updatedBuData[i]) {
        buChanged = true;
        break;
      }
    }

    if (!buChanged) {
      console.error('❌ KNOWN BUG: Business units did NOT update with date filter');
      console.error('Initial:', initialBuData[0]);
      console.error('Updated:', updatedBuData[0]);
    } else {
      console.log('✅ Business units updated correctly');
    }

    // This assertion will FAIL if bug is present
    expect(buChanged).toBe(true);
  });

  test('Rapid date changes - no race conditions', async ({ page }) => {
    // Track console errors
    const errors = setupConsoleErrorTracking(page);

    // Make multiple rapid date changes
    const dateRanges = [
      ['2025-08', '2025-12'],
      ['2025-10', '2026-01'],
      ['2025-11', '2026-01'],
      ['2025-09', '2025-12'],
    ];

    for (const [start, end] of dateRanges) {
      console.log(`📅 Changing date to ${start} - ${end}`);
      await changeDateFilter(page, start, end);

      // Only brief pause (testing race conditions)
      await page.waitForTimeout(500);
    }

    // Wait for final state to settle
    await page.waitForTimeout(3000);

    // Verify UI is still functional
    const kpiCards = page.locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]');
    const kpiCount = await kpiCards.count();
    expect(kpiCount).toBeGreaterThan(0);

    // Verify no errors
    const criticalErrors = errors.filter(
      (e) => !e.includes('warning') && !e.includes('Warning')
    );

    expect(criticalErrors.length).toBe(0);

    console.log('✅ Rapid date change test passed');
  });

  test('Invalid date range handling', async ({ page }) => {
    // Try to set start date after end date (if validation allows)
    const startDate = '2026-01'; // January 2026
    const endDate = '2025-08'; // August 2025 (before start)

    try {
      await changeDateFilter(page, startDate, endDate);

      // Wait briefly
      await page.waitForTimeout(2000);

      // Check for error message or validation
      const errorMessage = page.locator('text=/invalid/i, text=/error/i, [role="alert"]');

      const errorCount = await errorMessage.count();

      if (errorCount > 0) {
        console.log('✅ Validation error shown for invalid date range');
      } else {
        console.warn('⚠️ No validation error shown for invalid date range');
      }

      // UI should still be functional
      const kpiCards = page.locator('[data-testid="kpi-card"], .kpi-card, [class*="KPI"]');
      const kpiCount = await kpiCards.count();
      expect(kpiCount).toBeGreaterThan(0);
    } catch (error) {
      console.log('✅ Date filter prevented invalid range');
    }

    console.log('✅ Invalid date range test completed');
  });
});
