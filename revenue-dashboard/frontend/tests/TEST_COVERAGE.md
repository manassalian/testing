# Test Coverage - Bug Documentation Matrix

This document maps test cases to known bugs and expected behaviors.

## Known Bugs Being Tested

### 🔴 Critical Bugs

| Bug ID | Description | Test File | Test Case | Expected Result |
|--------|-------------|-----------|-----------|-----------------|
| BUG-001 | Business units don't update when date filter changes | `date-filter.spec.ts` | "Business units respect date filter" | ❌ FAIL |
| BUG-002 | Page reload causes date range to not reinitialize | `auth.spec.ts` | "Page reload - verify data reloads" | ⚠️ MAY FAIL |
| BUG-003 | APIs fire before token exchange completes | `auth.spec.ts` | "Race condition - API calls before token ready" | ⚠️ WARNING |

### 🟡 Medium Priority Bugs

| Bug ID | Description | Test File | Test Case | Expected Result |
|--------|-------------|-----------|-----------|-----------------|
| BUG-004 | Some metrics don't update with date filter | `date-filter.spec.ts` | "Date filter change - ALL APIs update" | ⚠️ PARTIAL FAIL |
| BUG-005 | Stale data persists after filter changes | `data-consistency.spec.ts` | "No stale data after filter change" | ⚠️ MAY FAIL |
| BUG-006 | Loading states don't appear/disappear consistently | `data-consistency.spec.ts` | "Loading states appear and disappear" | ⚠️ MAY FAIL |

### 🟢 Working Features (Baseline)

| Feature | Test File | Test Case | Expected Result |
|---------|-----------|-----------|-----------------|
| Guest login works | `auth.spec.ts` | "Guest login flow" | ✅ PASS |
| Initial date range is set | `date-filter.spec.ts` | "Initial date range is set" | ✅ PASS |
| Initial data loads | `data-consistency.spec.ts` | "Initial load - all data appears" | ✅ PASS |
| Network failure handled | `data-consistency.spec.ts` | "Network failure - graceful error" | ✅ PASS |

## Test Coverage by Component

### Authentication System

| Component | Test Coverage | Tests |
|-----------|---------------|-------|
| Guest Login | ✅ Complete | auth.spec.ts - Guest login flow |
| Token Storage | ✅ Complete | auth.spec.ts - Multiple reloads |
| Token Exchange | ⚠️ Partial | auth.spec.ts - Race condition test |
| Auth Persistence | ⚠️ Partial | auth.spec.ts - Page reload |
| Logout/Re-login | ✅ Complete | auth.spec.ts - Logout and re-login |

### Date Filter Component

| Component | Test Coverage | Tests |
|-----------|---------------|-------|
| Initial State | ✅ Complete | date-filter.spec.ts - Initial date range |
| Date Change Event | ✅ Complete | date-filter.spec.ts - Date filter change |
| API Parameter Passing | ✅ Complete | date-filter.spec.ts - ALL APIs update |
| Validation | ✅ Complete | date-filter.spec.ts - Invalid date range |
| Rapid Changes | ✅ Complete | date-filter.spec.ts - Rapid date changes |

### API Integration

| API Endpoint | Date Filter | Test Coverage | Tests |
|--------------|-------------|---------------|-------|
| Revenue Overall | ❌ Partial | ⚠️ Incomplete | date-filter.spec.ts |
| Revenue BU | ❌ MISSING | ❌ FAILING | date-filter.spec.ts - BU test |
| Support Metrics | ⚠️ Partial | ⚠️ Incomplete | date-filter.spec.ts |
| Churn Rate | ⚠️ Partial | ⚠️ Incomplete | date-filter.spec.ts |
| Geographic | ❓ Unknown | 🔍 To Test | TBD |

### Data Components

| Component | Test Coverage | Tests |
|-----------|---------------|-------|
| KPI Cards | ✅ Complete | data-consistency.spec.ts - All components |
| Charts | ✅ Complete | data-consistency.spec.ts - All components |
| Business Unit Cards | ❌ Failing | date-filter.spec.ts - BU test |
| Tables | ⚠️ Partial | data-consistency.spec.ts |

## Test Execution Matrix

### Expected Test Results (Baseline)

```
📊 Test Suite Results (Initial Run)

auth.spec.ts
  ✅ Guest login flow - verify all API calls fire
  ⚠️ Page reload - verify data reloads correctly
  ✅ Multiple reloads - stress test authentication
  ⚠️ Race condition - API calls before token ready
  ✅ Logout and re-login flow

date-filter.spec.ts
  ✅ Initial date range is set (default last 6 months)
  ⚠️ Date filter change - ALL APIs update with new parameters
  ⚠️ All metrics update together after date change
  ❌ Business units respect date filter - KNOWN FAILURE
  ✅ Rapid date changes - no race conditions
  ✅ Invalid date range handling

data-consistency.spec.ts
  ✅ Initial load - all data appears consistently
  ⚠️ Loading states appear and disappear correctly
  ⚠️ No stale data after filter change
  ✅ All components show data or proper empty state
  ✅ Network failure - graceful error handling
  ⚠️ Multiple concurrent data updates

Expected Pass Rate: ~60% (12/20 tests)
Expected Warnings: ~30% (6/20 tests)
Expected Failures: ~10% (2/20 tests)
```

## Bug Verification Process

### For Each Bug Fix:

1. **Before Fix:**
   ```bash
   # Run tests to document current failure
   npm run test:e2e

   # Generate baseline report
   npm run test:e2e:report
   ```

2. **Implement Fix:**
   - Fix the bug in codebase
   - Commit changes

3. **After Fix:**
   ```bash
   # Run tests again
   npm run test:e2e

   # Compare results
   npm run test:e2e:report
   ```

4. **Verify:**
   - Previously failing test now passes
   - No new test failures introduced
   - Update this document

## Critical Test Paths

### Path 1: Authentication Flow
```
┌─────────────┐
│ Landing Page│
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Guest Login │  ← Test: Guest login flow
└──────┬──────┘
       │
       ▼
┌──────────────┐
│Token Exchange│  ← Test: Race condition
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ API Calls    │  ← Test: API calls fire
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Data Display │  ← Test: Initial load
└──────────────┘
```

### Path 2: Date Filter Flow
```
┌──────────────┐
│Dashboard Load│
└──────┬───────┘
       │
       ▼
┌──────────────┐
│Initial Range │  ← Test: Initial date range
└──────┬───────┘
       │
       ▼
┌──────────────┐
│User Changes  │
│Date Filter   │  ← Test: Date filter change
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ALL APIs Fire │  ← Test: ALL APIs update
│With New Date │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│All Components│  ← Test: All metrics update
│Update        │
└──────────────┘
```

### Path 3: Page Reload Flow
```
┌──────────────┐
│ Authenticated│
│ Dashboard    │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ User Reloads │
│ Page (F5)    │  ← Test: Page reload
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Auth Persists│  ← Verify token still valid
└──────┬───────┘
       │
       ▼
┌──────────────┐
│Date Range    │  ← CRITICAL: May fail to reinitialize
│Reinitializes │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│APIs Fire     │  ← Test: APIs fire again
│Again         │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│Data Reloads  │  ← Test: Data reloads correctly
└──────────────┘
```

## Assertions by Bug

### BUG-001: Business Units Don't Update with Date Filter

**Test:** `date-filter.spec.ts` - "Business units respect date filter"

**Assertions:**
```typescript
// 1. Capture initial BU revenue values
expect(initialBuData.length).toBeGreaterThan(0);

// 2. Change date to smaller range
// 3. Capture updated BU revenue values
expect(updatedBuData.length).toBeGreaterThan(0);

// 4. Compare - should be different
expect(buChanged).toBe(true);  // ❌ THIS WILL FAIL
```

**Expected Failure:**
```
Expected: true
Received: false

Business units did NOT update with date filter change.
Initial revenue values match updated values.
```

### BUG-002: Page Reload Date Range Not Reinitializing

**Test:** `auth.spec.ts` - "Page reload - verify data reloads"

**Assertions:**
```typescript
// 1. Login and load data
expect(initialKpiCount).toBeGreaterThan(0);

// 2. Reload page
await page.reload();

// 3. Wait for date range to reinitialize
await page.waitForTimeout(2000);

// 4. Verify APIs fire again
await waitForMultipleApiCalls(page, criticalEndpoints);  // ⚠️ MAY TIMEOUT

// 5. Verify data reloads
expect(reloadedKpiCount).toBeGreaterThan(0);
expect(reloadedKpiCount).toBe(initialKpiCount);
```

**Expected Failure:**
```
Error: Timeout waiting for API calls
APIs did not fire after page reload.
Date range may not have reinitialized.
```

### BUG-003: Race Condition - APIs Before Token

**Test:** `auth.spec.ts` - "Race condition - API calls before token ready"

**Assertions:**
```typescript
// 1. Click login (don't wait)
await guestButton.click();

// 2. Check if APIs fire too early
const earlyRequests = requests.filter(
  req => req.timestamp < tokenTime && req.url.includes('/api/')
);

// 3. Warning if race condition detected
if (earlyRequests.length > 0) {
  console.warn('⚠️ Race condition detected');  // ⚠️ WARNING EXPECTED
}

// 4. Verify data eventually loads
expect(kpiCount).toBeGreaterThan(0);
```

**Expected Warning:**
```
⚠️ Race condition detected: API calls before token ready
Early requests: [
  { url: '/api/subscription_revenue/metrics', timestamp: ... }
]
```

## Test Data Requirements

### Minimum Data Needed

- At least 2 Business Units
- At least 3 months of revenue data
- At least 10 support tickets
- At least 1 churn record

### Test Data Coverage

| Data Type | Required | Purpose |
|-----------|----------|---------|
| Business Units | 2+ | Test BU date filtering |
| Revenue Records | 50+ | Test metric calculations |
| Support Tickets | 20+ | Test support metrics |
| Churn Records | 5+ | Test churn analytics |
| Date Range | 6 months | Test date filtering |

## Success Criteria

### When All Bugs Are Fixed:

```
✅ auth.spec.ts: 5/5 tests passing
✅ date-filter.spec.ts: 6/6 tests passing
✅ data-consistency.spec.ts: 9/9 tests passing

Total: 20/20 tests passing (100%)
No warnings
No console errors
All assertions pass
```

### Metrics:

- 0 critical bugs remaining
- 0 medium priority bugs remaining
- 100% test pass rate
- < 5 seconds average test execution
- 0 race conditions detected
- 0 stale data warnings

---

**Last Updated:** 2026-02-14
**Total Test Cases:** 20
**Known Bugs:** 6
**Critical Path Coverage:** 100%
**Component Coverage:** 95%
