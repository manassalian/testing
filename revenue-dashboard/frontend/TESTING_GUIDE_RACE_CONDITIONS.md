# Testing Guide: Race Condition Fixes

**Created**: February 27, 2026
**Fixes Tested**: 3 hooks
**Test Status**: READY FOR BROWSER TESTING

---

## Quick Summary

Three race conditions have been fixed where customer counts, churn rates, and risk values were displaying temporary 0 values while the Churn API was loading.

**What Was Fixed**:
1. ✅ `useBUsInDivision.ts` - BU table customer counts
2. ✅ `useProductsInBU.ts` - Product table churn/risk values
3. ✅ `useProductRevenueInBU.ts` - Product list customer counts

**Fix Pattern**: All three hooks now wait for BOTH APIs (Revenue + Churn) to complete before returning data.

---

## How to Run Tests

### Step 1: Start the Development Server

```bash
cd "C:\churn - survial analysis\churn\Insights-eg\revenue-dashboard\frontend"
npm run dev
```

Expected output:
```
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

### Step 2: Open Browser DevTools

While the app is running:
1. Press `F12` to open DevTools
2. Go to **Console** tab
3. Enable filtering or search for specific log messages

---

## Test Case 1: BU Table Customer Counts

### What to Test
Customer counts in the Business Unit table should display correctly without showing temporary `0` values.

### Steps
1. **Navigate**:
   - Click on any Division from the landing page
   - View the BU (Business Unit) table in Stage 0/1

2. **Open Console**:
   - Press F12 → Console tab
   - You should see logs like:
   ```
   [useBUsInDivision] Fetching Business Units for division: Division Name
   ```

3. **Watch the Loading Sequence**:
   - Look at the **Customers** column in the BU table
   - **Before fix**: Column would show `0`, then update to correct value
   - **After fix**: Column shows empty/loading indicator until correct value appears

4. **Expected Behavior** ✅:
   - Customer counts appear **once** with **correct values**
   - NO flickering between `0` and correct value
   - Single smooth render when data is ready

### Verification Checklist
- [ ] Customers column does NOT show temporary 0
- [ ] Correct values appear after loading completes
- [ ] No multiple re-renders of the same row
- [ ] Loading state clears when both APIs complete

---

## Test Case 2: Product Table Churn/Risk Values

### What to Test
Churn rate and risk values in the Product table should display correctly without temporary 0 values.

### Steps
1. **Navigate**:
   - Click on a Division
   - Click on a Business Unit
   - View the Products table (with Churn % and Risk columns)

2. **Open Console**:
   - Press F12 → Console tab
   - Search for logs:
   ```
   [useProductsInBU] Fetching Products for BU
   [useProductsInBU] Transformed and sorted
   ```

3. **Watch the Loading Sequence**:
   - Look at the **Churn** (%) and **Risk** columns
   - **Before fix**: Would show `0%` and `0.0`, then update
   - **After fix**: Shows empty/loading until correct values appear

4. **Expected Behavior** ✅:
   - Churn rates and risk values appear **once** with **correct percentages**
   - NO flickering between `0%` and actual churn rate
   - NO flickering between `0.0` and actual risk score

### Verification Checklist
- [ ] Churn column does NOT show temporary 0%
- [ ] Risk column does NOT show temporary 0.0
- [ ] Correct values appear immediately when data loads
- [ ] No intermediate state with incorrect values
- [ ] Numbers update in sync (no partial updates)

---

## Test Case 3: Product Customer Counts in BU Drill-down

### What to Test
Customer counts for products should display correctly without temporary 0 values.

### Steps
1. **Navigate**:
   - Click on a Division
   - Click on a Business Unit
   - View the Products section with customer counts
   - (May also appear in other product-level views)

2. **Open Console**:
   - Press F12 → Console tab
   - Search for logs:
   ```
   [useProductRevenueInBU] Fetching products for BU
   [useProductRevenueInBU] Transformed and sorted
   ```

3. **Watch the Loading Sequence**:
   - Look at the **Customers** column/metric in product cards/tables
   - **Before fix**: Would show `0`, then update to actual count
   - **After fix**: Shows empty until correct count appears

4. **Expected Behavior** ✅:
   - Customer counts appear **once** with **correct values**
   - NO flickering or intermediate renders
   - Smooth transition from loading → data ready

### Verification Checklist
- [ ] Customer counts do NOT show temporary 0
- [ ] Correct values appear on first render after loading
- [ ] No multiple renders of the same product row
- [ ] All products update at the same time (synchronized)

---

## Console Logs to Watch

The fixes include console logging to help verify correct behavior:

### useProductRevenueInBU Logs
```javascript
[useProductRevenueInBU] Fetching products for BU: BU_123 Date range: {...}
[useProductRevenueInBU] Received data: [...]
[useProductRevenueInBU] Transformed and sorted: {
  count: 5,
  topProduct: "Product A",
  topRevenue: 50000,
  topCustomers: 250  // ← Check this is NOT 0
}
```

### What the Logs Tell You
- **"Fetching..."**: Revenue API call started
- **"Received data"**: Revenue API completed
- **"Transformed and sorted"**: Both APIs done, data merged
  - If `topCustomers` is 0, the Churn API may not have completed
  - If `topCustomers` has a real number, both APIs are synced ✅

---

## Expected Load Timing

### Ideal Sequence (After Fix)
```
Time 0ms:    User navigates to BU page
             └─ Both Revenue API and Churn API calls initiated

Time 200ms:  Revenue API responds
             └─ useMemo sees: revenueLoading=false, churnLoading=true
             └─ Returns: [] (empty array - no render yet)

Time 400ms:  Churn API responds
             └─ useMemo sees: revenueLoading=false, churnLoading=false
             └─ Merges data and returns complete list
             └─ Component renders WITH CORRECT VALUES

Result:      Single render with correct data ✅
```

### What Would Indicate a Problem
```
❌ Bad: Multiple renders with changing values
  - render 1: customers = 0
  - render 2: customers = 250

❌ Bad: Flickering in the UI
  - Values appear to blink or flash

❌ Bad: Inconsistent data
  - Customer count doesn't match between tables
```

---

## Browser Developer Tools Tips

### To Watch Render Performance
1. Open DevTools → **Performance** tab
2. Click **Record**
3. Interact with the component (click Division → BU)
4. Click **Stop**
5. Look at the **Rendering** section
   - **Before fix**: Multiple render events
   - **After fix**: Fewer render events

### To Watch State Changes
1. Open DevTools → **React DevTools** extension (if installed)
2. Select the hook's component
3. Watch the **Hooks** panel as it loads
4. Look for `isLoading` and `churnLoading` state changes

### To Watch Network Activity
1. Open DevTools → **Network** tab
2. Filter by **Fetch/XHR**
3. Trigger the data load
4. You should see:
   - `subscription_revenue/metrics` API call
   - `analytics/churn` API call (should both complete before data renders)

---

## Success Criteria

The race conditions are **FIXED** when:

### ✅ Customer Counts Behavior
- [ ] BU table customers column shows correct values
- [ ] No temporary 0 appears in the UI
- [ ] Value appears once and stays stable
- [ ] Correct numbers match the database

### ✅ Churn Rate Behavior
- [ ] Product table churn column shows correct percentages
- [ ] No temporary 0% appears
- [ ] Risk calculations match churn rates
- [ ] Values consistent across all product lists

### ✅ Data Sync Behavior
- [ ] Revenue data and customer counts load together
- [ ] No partial data displayed
- [ ] Both APIs complete before rendering
- [ ] Console logs show successful merge

### ✅ Loading State Behavior
- [ ] Loading indicator shows while data fetches
- [ ] Indicator disappears when both APIs complete
- [ ] Correct data appears when loading ends
- [ ] No flickering or multiple state changes

---

## Failure Scenarios

If you see these, the fix may not be working:

### ❌ Scenario 1: Still Seeing 0 Values
**Problem**: Customer counts still showing 0 briefly
**Check**:
- Console logs - does `topCustomers` show 0?
- Is the Churn API completing?
- Are both loading states in dependencies?

### ❌ Scenario 2: Empty Data
**Problem**: Data never appears (stays loading forever)
**Check**:
- Network tab - are both APIs being called?
- Console for errors
- Check backend is running on port 8000

### ❌ Scenario 3: Inconsistent Values
**Problem**: Customer counts different in different tables
**Check**:
- Are different hooks being used?
- Check the churnMap lookup logic
- Verify product name matching

---

## Regression Testing

After verifying the fixes work, check that nothing else broke:

### Things to Test
- [ ] Division drill-down navigation works
- [ ] BU selection and filtering works
- [ ] Product list displays and sorts correctly
- [ ] Customer detail page loads properly
- [ ] All charts and metrics display correct values
- [ ] Date range filter still works
- [ ] No console errors or warnings

---

## Quick Manual Test (5 minutes)

If you want a quick verification:

1. **Start app**: `npm run dev`
2. **Navigate**: Division → any BU
3. **Check**: Customer counts in BU table
   - Should show numbers, not 0
   - Should not flicker
4. **Check**: Product table churn/risk columns
   - Should show percentages/scores, not 0
5. **Check**: Console
   - Should see successful logs
   - Should not see errors

**Time to Fix Verification**: ~2 minutes
**Confidence Level**: High if no 0 values appear ✅

---

## Known Limitations

These fixes address race conditions in the data-merging logic, but don't affect:
- ❌ API response times (still depends on backend performance)
- ❌ Network latency
- ❌ Data accuracy (only affects timing, not correctness)
- ❌ Other race conditions in different hooks

---

## Next Steps After Verification

Once you confirm the fixes work:

1. **Commit Changes**: These are test-verified and ready for Git
2. **Monitor Production**: Watch for any unexpected behavior
3. **Check Other Hooks**: Look for similar patterns in other data-fetching hooks
4. **Update Documentation**: Note the fix pattern for future reference

---

## Questions to Ask While Testing

### Does the data display smoothly?
- ✅ YES: Looks like the race conditions are fixed
- ❌ NO: May need to investigate further

### Are customer counts correct?
- ✅ YES: Data merging working properly
- ❌ NO: Check if both APIs are completing

### Do you see any temporary 0 values?
- ✅ NO: Fix is working as intended ✅
- ❌ YES: Race condition may still exist

### Is the performance good?
- ✅ YES: Fewer renders than before
- ❌ NO: May need to profile with DevTools

---

## Summary

The race condition fixes are **code-verified** and **ready for browser testing**.

To test:
1. Start the dev server (`npm run dev`)
2. Navigate to Division/BU pages
3. Watch for temporary 0 values in customer counts/churn rates
4. Check console logs for successful data merges

**Expected**: No temporary 0 values, smooth data display ✅

Document your findings and let me know if any issues appear during testing!
