# Playwright E2E Tests - Quick Start Guide

Get up and running with E2E tests in 5 minutes.

## Prerequisites

- Node.js 18+ installed
- Revenue Dashboard application running on `http://localhost:5173`
- Backend API accessible

## Installation

### Step 1: Install Dependencies

```bash
cd revenue-dashboard/frontend
npm install
```

### Step 2: Install Playwright Browsers

```bash
npm run playwright:install
```

This downloads Chromium, Firefox, and WebKit browsers (~300MB).

## Running Tests

### Quick Test Run (Headless)

```bash
npm run test:e2e
```

Runs all tests in headless mode across all browsers. Results appear in terminal.

### UI Mode (Recommended for First Run)

```bash
npm run test:e2e:ui
```

Opens Playwright's UI mode:
- Click test to run
- Watch test execute
- Inspect failures
- Time travel through test steps

### Run with Browser Visible

```bash
npm run test:e2e:headed
```

See tests running in real browser window.

## Understanding Test Results

### What to Expect (First Run)

**IMPORTANT:** These tests document CURRENT bugs. Some failures are EXPECTED.

#### Expected Test Results:

✅ **Should PASS:**
- Guest login flow
- Initial date range check
- Initial data load
- Network failure handling

❌ **Expected to FAIL (Known Bugs):**
- Business units date filter test
- Page reload authentication
- Some date filter updates

⚠️ **May Show Warnings:**
- Race condition detection
- Stale data checks

### Reading Test Output

```bash
Running 20 tests using 4 workers

  ✓ auth.spec.ts:10:5 › Guest login flow (5.2s)
  ✓ auth.spec.ts:45:5 › Page reload - verify data reloads (8.1s)
  ✕ date-filter.spec.ts:125:5 › Business units respect date filter (6.3s)

  1 failed
    date-filter.spec.ts:125:5 › Business units respect date filter

  19 passed (1.5m)
```

- ✓ = Test passed
- ✕ = Test failed
- Numbers in parentheses = Execution time

## Viewing Detailed Results

### HTML Report

After tests complete:

```bash
npm run test:e2e:report
```

Opens interactive report with:
- Screenshots of failures
- Videos of test runs
- Network logs
- Console output
- Stack traces

### Report Location

```
revenue-dashboard/frontend/playwright-report/index.html
```

## Running Specific Tests

### Single Test File

```bash
npm run test:e2e:auth          # Authentication tests only
npm run test:e2e:date          # Date filter tests only
npm run test:e2e:consistency   # Data consistency tests only
```

### Single Test Case

```bash
npx playwright test -g "Guest login"
npx playwright test -g "Page reload"
```

### Single Browser

```bash
npx playwright test --project=chromium
```

## Debugging Failed Tests

### Method 1: UI Mode (Easiest)

```bash
npm run test:e2e:ui
```

1. Click failed test
2. Watch execution
3. Click screenshot to see failure
4. Use timeline to inspect state

### Method 2: Debug Mode

```bash
npm run test:e2e:debug
```

Opens Playwright Inspector:
- Step through test line by line
- Inspect page at each step
- Run code in console

### Method 3: Headed Mode

```bash
npm run test:e2e:headed
```

Watch tests run in browser window. Helpful for visual debugging.

## Common Issues & Solutions

### Issue: "Error: browserType.launch: Executable doesn't exist"

**Solution:**
```bash
npm run playwright:install
```

### Issue: "Error: page.goto: net::ERR_CONNECTION_REFUSED"

**Solution:** Start the dev server first:
```bash
# Terminal 1
npm run dev

# Terminal 2
npm run test:e2e
```

### Issue: "Timeout 30000ms exceeded"

**Solutions:**
1. Check backend API is running
2. Check network connectivity
3. Increase timeout in test if expected

### Issue: "Multiple elements match selector"

**Solutions:**
1. Use more specific selector
2. Use `.first()` or `.nth(0)`
3. Add data-testid attributes to components

## Test Configuration

### Change Base URL

Edit `playwright.config.ts`:

```typescript
use: {
  baseURL: 'http://localhost:3000', // Your URL
}
```

Or set environment variable:

```bash
PLAYWRIGHT_BASE_URL=http://localhost:3000 npm run test:e2e
```

### Change Timeout

Edit `playwright.config.ts`:

```typescript
timeout: 120000, // 2 minutes
```

## Next Steps

### 1. Review Full Documentation

See `tests/README.md` for complete documentation.

### 2. Understand Test Structure

```
tests/
├── e2e/
│   ├── helpers/           # Reusable utilities
│   │   ├── auth-helpers.ts
│   │   └── api-helpers.ts
│   ├── auth.spec.ts       # Authentication tests
│   ├── date-filter.spec.ts # Date filtering tests
│   └── data-consistency.spec.ts # Data tests
└── README.md              # Full documentation
```

### 3. Run Tests in CI/CD

Add to GitHub Actions, GitLab CI, or Jenkins. See README.md for examples.

### 4. Track Bug Fixes

As bugs are fixed:
1. Run tests again
2. Verify expected failures now pass
3. Update expected results documentation

## Test Scenarios Covered

### Authentication (auth.spec.ts)
- ✅ Guest login and API calls
- ✅ Page reload authentication persistence
- ✅ Multiple reloads stress test
- ⚠️ Race condition detection
- ✅ Logout and re-login

### Date Filtering (date-filter.spec.ts)
- ✅ Initial 6-month date range
- ⚠️ Date filter triggers ALL API updates
- ✅ All metrics update together
- ❌ Business units respect date filter (KNOWN FAILURE)
- ✅ Rapid date changes
- ✅ Invalid date range handling

### Data Consistency (data-consistency.spec.ts)
- ✅ Initial load consistency
- ✅ Loading states
- ⚠️ No stale data after filter change
- ✅ All components show data or empty state
- ✅ Network failure handling
- ✅ Concurrent data updates
- ✅ Edge cases (empty range, large range)

## Getting Help

### Resources

- **Full Documentation:** `tests/README.md`
- **Playwright Docs:** https://playwright.dev/
- **Test API Reference:** https://playwright.dev/docs/api/class-test

### Tips

1. Start with UI mode for learning
2. Use headed mode for debugging
3. Check HTML report for failures
4. Look at screenshots and videos
5. Review network logs for API issues

## Summary

```bash
# Quick test run
npm run test:e2e

# Visual debugging
npm run test:e2e:ui

# View results
npm run test:e2e:report
```

**Remember:** Some tests are EXPECTED to fail initially. They document bugs that need fixing.

---

**Next:** Read `tests/README.md` for complete documentation and advanced usage.
