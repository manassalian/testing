# Revenue Dashboard E2E Tests

Comprehensive Playwright end-to-end tests for the Revenue Dashboard application.

## Overview

These tests document and verify critical user flows, including authentication, date filtering, and data consistency. **The tests are designed to FAIL initially**, establishing a baseline that documents current bugs before fixes are implemented.

## Test Suites

### 1. Authentication Tests (`auth.spec.ts`)

Tests authentication flows and token management:

- **Guest Login Flow** - Verifies guest login, API calls, and data loading
- **Page Reload Test** - Critical test for authentication persistence after reload
- **Multiple Reloads** - Stress test for auth stability
- **Race Condition Detection** - Checks if APIs fire before token is ready
- **Logout/Re-login** - Verifies full authentication cycle

**Known Issues to Document:**
- ❌ APIs may fire before token exchange completes (race condition)
- ❌ Page reload may cause authentication state issues

### 2. Date Filter Tests (`date-filter.spec.ts`)

Tests date range filtering across all components:

- **Initial Date Range** - Verifies default 6-month date range
- **Date Filter Changes** - Verifies ALL APIs update with new date parameters
- **All Metrics Update** - Ensures all components reflect date changes
- **Business Units Date Filter** - **KNOWN FAILURE** - BUs don't respect date filter
- **Rapid Date Changes** - Tests for race conditions with fast filter updates
- **Invalid Date Range** - Tests validation and error handling

**Known Issues to Document:**
- ❌ Business units do NOT update when date filter changes
- ❌ Some APIs may not include date parameters
- ❌ Date range may not reinitialize on page reload

### 3. Data Consistency Tests (`data-consistency.spec.ts`)

Tests data loading, consistency, and error handling:

- **Initial Load Consistency** - Verifies all data loads without errors
- **Loading States** - Tests loading indicators appear/disappear correctly
- **No Stale Data** - Ensures data updates after filter changes
- **Component States** - Verifies no inappropriate error messages
- **Network Failure Handling** - Tests graceful degradation
- **Concurrent Updates** - Tests multiple simultaneous data updates
- **Edge Cases** - Empty date ranges, large date ranges

**Known Issues to Document:**
- ❌ Some components may show stale data after filter changes
- ❌ Loading states may persist longer than expected
- ⚠️ "No data available" messages when data should exist

## Setup

### Install Dependencies

```bash
npm install
```

### Install Playwright Browsers

```bash
npm run playwright:install
```

Or manually:

```bash
npx playwright install --with-deps
```

## Running Tests

### Run All Tests

```bash
npm run test:e2e
```

### Run with UI Mode (Recommended for Development)

```bash
npm run test:e2e:ui
```

UI mode provides:
- Visual test runner
- Step-by-step execution
- Time travel debugging
- Watch mode

### Run Specific Test Suite

```bash
# Authentication tests only
npm run test:e2e:auth

# Date filter tests only
npm run test:e2e:date

# Data consistency tests only
npm run test:e2e:consistency
```

### Run with Browser Visible (Headed Mode)

```bash
npm run test:e2e:headed
```

### Debug Mode

```bash
npm run test:e2e:debug
```

Debug mode allows:
- Step through tests
- Inspect page state
- Use Playwright Inspector

### Run Specific Test

```bash
npx playwright test -g "Guest login flow"
npx playwright test auth.spec.ts:25  # Line number
```

### Run on Specific Browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Viewing Results

### HTML Report

After test run:

```bash
npm run test:e2e:report
```

Opens interactive HTML report with:
- Test results
- Screenshots of failures
- Video recordings
- Network logs
- Console output

### Test Results Location

```
playwright-report/       # HTML report
test-results/           # JSON results, screenshots, videos
```

## Configuration

### Environment Variables

Create `.env.test` file:

```bash
# Base URL for tests
PLAYWRIGHT_BASE_URL=http://localhost:5173

# Keycloak credentials (optional)
KEYCLOAK_USERNAME=testuser
KEYCLOAK_PASSWORD=testpass
```

### Playwright Config

Configuration in `playwright.config.ts`:

- **Timeout**: 90 seconds per test (for auth flows)
- **Retries**: 2 retries on CI (for flaky network)
- **Screenshots**: On failure only
- **Video**: Retained on failure
- **Trace**: On first retry
- **Browsers**: Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari

## Test Structure

### Helpers

`tests/e2e/helpers/` contains reusable utilities:

#### `auth-helpers.ts`
- `loginAsGuest()` - Perform guest login
- `loginWithKeycloak()` - Keycloak authentication
- `isAuthenticated()` - Check auth state
- `waitForTokenExchange()` - Wait for token ready
- `logout()` - Clear authentication

#### `api-helpers.ts`
- `waitForApiCall()` - Wait for specific API call
- `interceptApiCalls()` - Capture API calls for verification
- `verifyDateFilter()` - Validate date parameters in API calls
- `waitForMultipleApiCalls()` - Wait for multiple APIs
- `setupConsoleErrorTracking()` - Track console errors

### Test Patterns

```typescript
test('Test name', async ({ page }) => {
  // 1. Setup - Login and wait for initial load
  await loginAsGuest(page);
  await waitForTokenExchange(page, 10000);

  // 2. Action - Perform user action
  await changeDateFilter(page, '2025-08', '2026-01');

  // 3. Wait - Wait for APIs to respond
  await waitForMultipleApiCalls(page, [
    API_ENDPOINTS.REVENUE_OVERALL,
    API_ENDPOINTS.SUPPORT_METRICS,
  ]);

  // 4. Verify - Assert expected behavior
  const kpiCount = await page.locator('[data-testid="kpi-card"]').count();
  expect(kpiCount).toBeGreaterThan(0);

  // 5. Check errors
  expect(errors.length).toBe(0);
});
```

## Expected Failures (Baseline)

### Tests That WILL FAIL (Documenting Known Bugs)

1. **auth.spec.ts**
   - ✅ "Guest login flow" - Should PASS
   - ❌ "Page reload" - May FAIL (date range not reinitializing)
   - ⚠️ "Race condition" - May show warnings

2. **date-filter.spec.ts**
   - ✅ "Initial date range" - Should PASS
   - ⚠️ "Date filter change - ALL APIs update" - Some APIs may not update
   - ❌ "Business units respect date filter" - Will FAIL (known bug)
   - ✅ "Rapid date changes" - Should PASS

3. **data-consistency.spec.ts**
   - ✅ "Initial load" - Should PASS
   - ⚠️ "No stale data" - May show warnings
   - ✅ "Network failure handling" - Should PASS

### Test Results Interpretation

- **All tests PASS** = Bugs have been fixed!
- **Expected failures occur** = Baseline established, bugs documented
- **Unexpected failures** = New issues discovered
- **Unexpected passes** = Verify fix is actually working

## CI/CD Integration

### GitHub Actions Example

```yaml
name: E2E Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      with:
          node-version: '20'

      - name: Install dependencies
        run: npm ci

      - name: Install Playwright
        run: npx playwright install --with-deps

      - name: Run E2E tests
        run: npm run test:e2e

      - name: Upload test results
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: playwright-report
          path: playwright-report/
```

## Debugging Tests

### Common Issues

1. **Selector not found**
   ```typescript
   // Add timeout and better error message
   await page.waitForSelector('[data-testid="kpi-card"]', {
     timeout: 10000,
     state: 'visible'
   });
   ```

2. **API call timeout**
   ```typescript
   // Increase timeout or check network logs
   await waitForApiCall(page, endpoint, { timeout: 60000 });
   ```

3. **Console errors**
   ```typescript
   // Track and inspect errors
   const errors = setupConsoleErrorTracking(page);
   console.log('Errors:', errors);
   ```

### Debug Tips

1. **Use UI Mode** - Best for interactive debugging
   ```bash
   npm run test:e2e:ui
   ```

2. **Add Breakpoints**
   ```typescript
   await page.pause(); // Stops execution
   ```

3. **Inspect Page State**
   ```typescript
   console.log(await page.content()); // HTML
   console.log(await page.evaluate(() => localStorage)); // Storage
   ```

4. **Slow Down Tests**
   ```typescript
   test.use({ slowMo: 1000 }); // 1 second delay between actions
   ```

5. **Screenshots**
   ```typescript
   await page.screenshot({ path: 'debug.png', fullPage: true });
   ```

## Best Practices

### Test Isolation

- Each test starts fresh (clean storage)
- Tests don't depend on each other
- Can run in any order

### Stability

- Use `waitFor*` methods instead of fixed timeouts
- Wait for network calls to complete
- Wait for loading states to disappear

### Maintenance

- Use data-testid attributes for reliable selectors
- Extract common patterns to helpers
- Keep tests focused on single functionality

### Performance

- Run tests in parallel (default)
- Use test.describe.configure() for slow tests
- Skip tests that require specific setup

## Updating Tests

### When Adding New Features

1. Add new test cases to appropriate spec file
2. Add new helper functions if needed
3. Update this README with new test coverage
4. Document expected behavior

### When Fixing Bugs

1. Run existing tests to establish baseline
2. Implement fix
3. Verify tests now pass
4. Update expected failures list
5. Document the fix

## Support

### Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright Test API](https://playwright.dev/docs/api/class-test)
- [Selectors Guide](https://playwright.dev/docs/selectors)
- [Network Mocking](https://playwright.dev/docs/network)

### Common Commands

```bash
# Show available browsers
npx playwright --version

# Generate tests (recorder)
npx playwright codegen http://localhost:5173

# Trace viewer for failed tests
npx playwright show-trace trace.zip

# Update snapshots
npx playwright test --update-snapshots
```

---

## Test Checklist

Before marking tests as complete:

- [ ] All three test suites run successfully
- [ ] Tests document current bugs (baseline)
- [ ] Screenshots/videos captured for failures
- [ ] Console errors logged
- [ ] Network activity verified
- [ ] Test results report generated
- [ ] Known failures documented
- [ ] CI/CD integration configured (optional)

---

**Last Updated:** 2026-02-14
**Test Coverage:** Authentication, Date Filtering, Data Consistency
**Total Tests:** 20+
**Expected Pass Rate (Initial):** ~60% (documenting known bugs)
