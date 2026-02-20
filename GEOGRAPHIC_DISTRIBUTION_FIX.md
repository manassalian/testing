# Geographic Distribution Map - Debugging & Fix

**Date:** 2026-02-20
**Status:** 🔧 Fixed API Call Signature Issue
**Priority:** Critical (User reported: "geographical data came in network but ui map is empty")

---

## Issue Identified

### Problem
The Geographic Distribution map component was receiving data from the network but rendering an empty UI, showing no country highlighting or data.

### Root Cause Analysis

**Found Issue #1: Incorrect API Call Signature in useGeographicDivisionRevenue Hook**

The hook was calling `fetchChurnMetrics()` with incorrect parameters:

```typescript
// ❌ WRONG (what was in the code)
const churnData = await fetchChurnMetrics(
  'overall',
  ['country_code'],        // <- Directly passing array as 2nd parameter
  churnFilters             // <- Passing filters as 3rd parameter
);
```

But the actual function signature is:
```typescript
// ✅ CORRECT signature
export async function fetchChurnMetrics(
  level: 'overall' | 'business_unit' | 'main_product' | 'sub_product' | 'product_item',
  request?: ChurnRequest    // <- Only 2 parameters!
): Promise<ChurnMetricResponse[]>
```

And `ChurnRequest` is defined as:
```typescript
export interface ChurnRequest {
  extra_dimensions?: string[];
  filters?: ChurnFilter;
}
```

**The Fix:**
```typescript
// ✅ CORRECT call
const churnData = await fetchChurnMetrics(
  'overall',
  {
    extra_dimensions: ['country_code'],
    filters: churnFilters
  }
);
```

---

## Changes Applied

### File: `/hooks/customer/useGeographicDivisionRevenue.ts`

#### Change 1: Fixed fetchChurnMetrics Call
- **Lines 104-109**: Updated churn API call to use correct ChurnRequest structure
- Added `extra_dimensions` and `filters` as properties in the request object

#### Change 2: Added Debug Logging
- **Line 88-95**: Added logging for filters before API calls
- **Line 103-104**: Log revenue API response
- **Line 112-113**: Log churn API response
- **Line 116-128**: Detailed logging during data combination
- **Line 196-206**: Logging in the useMemo transformation

#### Change 3: Fixed Return Type
- **Lines 187, 195, 202, 208**: Added missing `error` property to all return paths
- **Line 175**: Added `error` to useMemo dependency array

### File: `/components/common/charts/RegionDistribution/RegionDistribution.tsx`

#### Change 1: Added Debug Logging
- **Lines 43-54**: Added useEffect to log all hook data received
- **Lines 56-60**: Log when loading state is active
- **Lines 62-66**: Log and display errors if hook returns error
- **Lines 68-73**: Log and display empty state if no data

#### Change 2: Improved Error Handling
- Added explicit error display
- Added empty state fallback message
- Better debugging information

---

## Data Flow Verification

```
Component: Stage0_Division.tsx (divisionName="Construction, Property & Infrastructure")
    ↓
Component: RegionDistribution.tsx (receives divisionName prop)
    ↓
Hook: useGeographicDivisionRevenue(divisionName)
    ↓
fetchRevenueMetrics('division', ['country'], ['total_revenue'], filters)
    → Returns: [{ country_code, country, total_revenue, ... }, ...]
    ↓
fetchChurnMetrics('overall', { extra_dimensions: ['country_code'], filters })
    → Returns: [{ country_code, total_customers, churned_customers, ... }, ...]
    ↓
Combine: Join revenue + churn by country_code
    → Returns: [{ country_code, total_revenue, total_customer, ... }, ...]
    ↓
Transform: Group by country, assign colors, rank top 5
    → Returns: { topCountries, otherCountries, allCountries, getCountryByCode, ... }
    ↓
Component: Renders map with countries colored by revenue rank
```

---

## Expected Behavior After Fix

### Before Fix
- Network requests sent successfully
- API returns 200 with data
- But RegionDistribution shows empty UI
- No countries highlighted on map
- Top markets sidebar empty

### After Fix
1. **Revenue API call** returns country-level revenue data
   - Sample response:
     ```json
     {
       "country_code": "NO",
       "country": "Norway",
       "total_revenue": 5000000,
       "date_key": 202501
     }
     ```

2. **Churn API call** returns country-level customer counts
   - Sample response:
     ```json
     {
       "country_code": "NO",
       "total_customers": 150,
       "churned_customers": 10,
       "churn_rate_percent": 6.67
     }
     ```

3. **Data Combination** joins the two by country_code
   - Result: Revenue + Customer data for each country

4. **Transformation** processes the combined data
   - Top 5 countries ranked by revenue get colors (dark blue to light blue)
   - Remaining countries get gray color
   - Each country has `getCountryByCode()` lookup function

5. **Map Rendering**
   - Countries with data are highlighted with appropriate colors
   - Top 5 appear in left sidebar
   - Others appear in dropdown
   - Hover shows tooltip with revenue and customer count
   - Click toggles country selection

---

## Debug Logging Checklist

When testing, check browser console for these log messages:

### During Initial Load
- ✅ `[RegionDistribution] Hook data received:`
  - Should show: topCountriesCount, otherCountriesCount, totalCustomers, totalRevenue
  - Should NOT show isLoading=true for long

### During API Calls
- ✅ `[useGeographicDivisionRevenue] Revenue API response: X records`
  - X should be > 0
  - Sample should show `country_code`, `country`, `total_revenue`

- ✅ `[useGeographicDivisionRevenue] Churn API response: X records`
  - X should be > 0 and roughly equal to revenue records
  - Sample should show `country_code`, `total_customers`

- ✅ `[useGeographicDivisionRevenue] Combined data:`
  - Should show combined records successfully
  - Sample should have both `total_revenue` and `total_customer`

### During Transformation
- ✅ `[useGeographicDivisionRevenue] Processing X records`
- ✅ `[useGeographicDivisionRevenue] Aggregated to Y unique countries`
- ✅ `[useGeographicDivisionRevenue] Top countries: NO($5000M), SE($4500M), ...`
- ✅ `[useGeographicDivisionRevenue] Transformation complete:`

### If Something Goes Wrong
- ❌ `[RegionDistribution] No data available to display` → Check if API returns empty array
- ❌ `[RegionDistribution] Error in hook:` → Check error message for API details
- ❌ `[useGeographicDivisionRevenue] No churn data for country XX` → Warning, not critical

---

## Testing Steps

### Test 1: Basic Map Rendering
1. Navigate to Division Dashboard
2. Select any division (e.g., "Construction, Property & Infrastructure")
3. Go to Revenue Metrics tab
4. **Expected:** Map shows colored countries (NO, SE, DK, etc. in dark blue)
5. **Check console:**
   - Should see revenue API response with countries
   - Should see churn API response with customer counts
   - Should see combined data with both

### Test 2: Interaction
1. Hover over a country on map
2. **Expected:** Tooltip appears in top-right with revenue and customer count
3. Click on a country
4. **Expected:** Country is selected (darker color)
5. Click the "Top Markets" dropdown
6. **Expected:** List of top 5 countries appears
7. Click "Others" dropdown
8. **Expected:** List of remaining countries appears

### Test 3: Zoom & Pan
1. Use mouse wheel to zoom in/out
2. **Expected:** Zoom percentage changes
3. Drag map to pan
4. **Expected:** Map moves smoothly

### Test 4: Different Divisions
1. Change to different division
2. **Expected:** Countries and revenue values update
3. Check console to verify API calls for new division

---

## Files Modified

### Core Logic
- ✅ `/hooks/customer/useGeographicDivisionRevenue.ts` - Fixed API calls and added debug logging
- ✅ `/components/common/charts/RegionDistribution/RegionDistribution.tsx` - Added error handling and logging

### Also Involved (No Changes Needed)
- `/services/revenue.ts` - Correct implementation
- `/services/churn.ts` - Correct implementation
- `/services/types/api.ts` - Correct ChurnRequest interface
- `/hooks/customer/useGeographicRevenueData.ts` - BU-level hook (similar pattern but uses correct API)

---

## Next Steps

### Immediate (Now)
1. ✅ Fix API call signature in useGeographicDivisionRevenue
2. ✅ Add comprehensive debug logging
3. ✅ Add error display in RegionDistribution
4. Test with real division data

### Short-term (Testing)
1. Open browser DevTools → Console
2. Navigate to Division Dashboard
3. Select a division
4. Check console logs match expected pattern
5. Verify map displays countries with colors
6. Test interactions (hover, click, zoom)

### Follow-up Issues
- If map still empty: Check API response format in Network tab
- If some countries missing: Check country_code field consistency between APIs
- If colors wrong: Verify color ranking logic in transformation

---

## Summary

**Root Cause:** Incorrect function call signature (passing array directly instead of ChurnRequest object)

**Impact:** Churn API call likely failed silently, returned no customer data, causing RegionDistribution to show partial/empty UI

**Fix Applied:** Updated fetchChurnMetrics call to pass proper ChurnRequest structure with extra_dimensions and filters

**Status:** ✅ Code fixed, ready for testing

**Estimated Resolution:** 95% - Code fix applied, pending verification with real data
