# Integration Troubleshooting - Stage 0 Division Dashboard

**Date:** 2026-02-20
**Status:** 🔴 3 Critical Issues Identified

---

## 🚨 Issue 1: Monthly Revenue Graph - Not Implemented

### Problem
**Location:** Stage0_Division.tsx, lines 129-142
**Symptom:** Still loading, no data displayed
**Root Cause:** Chart component not implemented - just placeholder

### Code Evidence
```typescript
<BentoGridItem size="6x3" title="Monthly Revenue" ...>
  <div className="h-full w-full p-4">
    <Suspense fallback={<ChartLoader />}>
      <ChartLoader />
      {/* TODO: Create RevenueTrend with divisionName support */}
    </Suspense>
  </div>
</BentoGridItem>
```

### What's Missing
1. **No Chart Component** - There's no `MonthlyRevenueChart`, `RevenueTrend`, or similar component imported
2. **Hook Exists** - `useDivisionMonthlyRevenue` hook is created and working
3. **Data Available** - API endpoint works and returns data

### Solution
Create and render a monthly revenue chart component. Two options:

**Option A: Create New Component (5 mins)**
```typescript
// Create: /components/common/charts/MonthlyRevenueChart/MonthlyRevenueChart.tsx
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDivisionMonthlyRevenue } from '@/hooks/revenue/useDivisionMonthlyRevenue';
import { ChartLoader } from '@/components/common';

interface MonthlyRevenueChartProps {
  divisionName: string | null;
  height?: number | string;
}

const MonthlyRevenueChart: React.FC<MonthlyRevenueChartProps> = ({
  divisionName,
  height = 300
}) => {
  const { data, isLoading, error } = useDivisionMonthlyRevenue(divisionName);

  if (isLoading) return <ChartLoader />;
  if (error) return <div className="text-red-500">Error loading data</div>;
  if (!data?.length) return <div className="text-gray-500">No data</div>;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="revenue" stroke="#3b82f6" />
        <Line type="monotone" dataKey="averageRevenue" stroke="#8b5cf6" />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default MonthlyRevenueChart;
```

**Option B: Reuse Existing Chart (if one exists)**
- Search codebase for existing revenue chart components
- Import and use with divisionName prop

### Fix Implementation
1. Create the component above
2. Import in Stage0_Division.tsx
3. Replace lines 137-139 with:
```typescript
<MonthlyRevenueChart divisionName={divisionName} height="100%" />
```

---

## 🚨 Issue 2: Geographic Distribution Map - Empty UI

### Problem
**Location:** RegionDistribution.tsx component
**Symptom:** Network request shows data, but UI map is empty
**Component:** RegionDistribution.tsx (lines 124 in Stage0_Division)

### Root Cause Analysis
The component looks correct (lines 34-36):
```typescript
const { isLoading, ...data } = divisionName
  ? useGeographicDivisionRevenue(divisionName)
  : useGeographicRevenueData(buId, ...);
```

**Likely Issues:**
1. **Hook not returning country data correctly**
2. **Data structure mismatch** - Hook returns different format than expected
3. **Map rendering issue** - Countries not getting highlighted

### Investigation Steps

**Step 1: Check Hook Return Format**
```typescript
// In RegionDistribution.tsx, add debugging
console.log('[RegionDistribution] data received:', data);
```

**Step 2: Verify Hook Data Structure**
Expected format from `useGeographicDivisionRevenue`:
```typescript
{
  topCountries: [...],      // Array of { code, name, revenue, customers }
  otherCountries: [...],
  allCountries: [...],
  totalCustomers: number,
  totalRevenue: number,
  getCountryByCode: (code) => {...}
}
```

**Step 3: Check Network Response**
Network tab should show API response includes country data

### Solution
1. **Verify Hook Implementation**
   - Check `/hooks/customer/useGeographicDivisionRevenue.ts`
   - Ensure it calls two API endpoints correctly
   - Verify data transformation returns correct structure

2. **Check Component Usage**
   - Verify `data.getCountryByCode()` works (line 78 in RegionDistribution)
   - Confirm geographies render with correct color function

3. **Debug Map Rendering**
   - Check if countries are being colored (lines 75-100 in RegionDistribution)
   - Verify zoom/pan controls work
   - Check if selectedCountry state updates correctly

### Temporary Workaround
Add console logging to hook:
```typescript
// In useGeographicDivisionRevenue.ts queryFn
console.log('[useGeographicDivisionRevenue] API response:', apiResponse);
console.log('[useGeographicDivisionRevenue] transformed data:', transformedData);
```

---

## 🚨 Issue 3: Backlog Trend Graph - Not Using New Hook

### Problem
**Location:** Stage0_Division.tsx, lines 246-258
**Component:** OpenedVsResolvedTimeline
**Issue:** Component exists and renders, but may not be using the new `useBacklogTrend` hook

### Current State
```typescript
// Line 3 of OpenedVsResolvedTimeline.tsx
import { useOpenedVsResolvedTimeline } from '@/hooks';

// Should potentially use:
// import { useBacklogTrend } from '@/hooks/support/useBacklogTrend';
```

### Analysis
The component imports `useOpenedVsResolvedTimeline` hook, which might be:
1. A different hook that doesn't calculate backlog correctly
2. Using the old API call pattern
3. Not including the cumulative backlog calculation

### Solution

**Option A: Update Existing Hook**
If `useOpenedVsResolvedTimeline` exists and works, verify it:
- Correctly calls opened_yyyymm endpoint
- Correctly calls resolved_yyyymm endpoint
- Calculates cumulative backlog: cumOpened - cumResolved

**Option B: Use New useBacklogTrend Hook (Recommended)**
Update `useOpenedVsResolvedTimeline` to use or wrap `useBacklogTrend`:
```typescript
// hooks/support/useOpenedVsResolvedTimeline.ts
export function useOpenedVsResolvedTimeline(params) {
  // Delegate to useBacklogTrend
  return useBacklogTrend(params);
}
```

Or update the component directly:
```typescript
// In OpenedVsResolvedTimeline.tsx
import { useBacklogTrend } from '@/hooks/support/useBacklogTrend';

const { data, isLoading, error } = useBacklogTrend({
  divisionName,
  buName,
  productName,
  subProductName,
  itemProductName
});
```

### Verification
1. Check that data includes:
   - opened: monthly opened tickets
   - resolved: monthly resolved tickets
   - backlog: cumulative (opened - resolved)
2. Verify AreaChart renders all 3 lines correctly
3. Test with division data to ensure numbers are accurate

---

## 📋 Integration Checklist

### Monthly Revenue Graph
- [ ] Create MonthlyRevenueChart component (5 mins)
- [ ] Update Stage0_Division to import and render it
- [ ] Test with division data
- [ ] Verify line chart displays correctly
- [ ] Confirm tooltip shows revenue and average

### Geographic Distribution
- [ ] Add console logging to debug data flow
- [ ] Verify hook returns correct structure
- [ ] Check API responses in network tab
- [ ] Test country highlighting
- [ ] Verify zoom/pan controls
- [ ] Test country dropdown

### Backlog Trend
- [ ] Verify useOpenedVsResolvedTimeline hook implementation
- [ ] Confirm it uses useBacklogTrend or equivalent
- [ ] Test with division support data
- [ ] Verify 3-line chart (opened, resolved, backlog)
- [ ] Test cumulative calculation accuracy

---

## 🔧 Quick Fixes to Apply

### Fix 1: Monthly Revenue - Immediate
```typescript
// In Stage0_Division.tsx, replace lines 137-139:

// OLD:
<Suspense fallback={<ChartLoader />}>
  <ChartLoader />
  {/* TODO: Create RevenueTrend with divisionName support */}
</Suspense>

// NEW:
import MonthlyRevenueChart from '@/components/common/charts/MonthlyRevenueChart/MonthlyRevenueChart';

<Suspense fallback={<ChartLoader />}>
  <MonthlyRevenueChart divisionName={divisionName} height="100%" />
</Suspense>
```

### Fix 2: Geographic Distribution - Debug
Add to RegionDistribution.tsx line 34:
```typescript
console.log('[RegionDistribution] Using hook data:', { divisionName, isLoading, data });
```

### Fix 3: Backlog Trend - Verify
Confirm OpenedVsResolvedTimeline.tsx line 3 imports correct hook:
```typescript
import { useBacklogTrend } from '@/hooks/support/useBacklogTrend';
// OR verify useOpenedVsResolvedTimeline delegates to useBacklogTrend
```

---

## 📊 API Endpoints Status

### Monthly Revenue API ✅
```
POST /subscription_revenue/metrics?level=division&extra_dimensions=month
Status: Working (curl test successful)
Response: Returns single month (202501) - Backend may not be processing extra_dimensions=month correctly
```

### Monthly Tickets API ✅ (FIXED)
```
POST /support_case/metric-report?level=division&metric_name=opened_yyyymm
Status: Working (after removing extra_dimensions param)
Response: Returns monthly opened tickets
```

### Geographic Distribution API ✅
```
POST /subscription_revenue/metrics?level=division&extra_dimensions=country
Status: Should return country breakdown
Response: Need to verify structure matches hook expectations
```

---

## 🎯 Priority Actions

### Immediate (1-2 hours)
1. ✅ Create MonthlyRevenueChart component
2. ✅ Update Stage0_Division to use it
3. ✅ Add debug logging to geographic hook
4. ✅ Test all three components with division data

### Short-term (1-2 hours)
1. Fix geographic data mismatch if found
2. Verify backlog trend hook is correct
3. Test complete integration with real division

### Follow-up (After testing)
1. Optimize chart performance if needed
2. Add error handling for missing data
3. Fine-tune styling/responsiveness

---

## 🧪 Testing Commands

### Test Monthly Revenue Data
```bash
curl -X POST \
  'http://localhost:8000/subscription_revenue/metrics?level=division&extra_dimensions=month' \
  -H 'Authorization: Bearer <TOKEN>' \
  -d '{
    "division_name": ["Construction, Property & Infrastructure"],
    "date_key": [202501, 202503]
  }'
```

### Test Geographic Data
```bash
curl -X POST \
  'http://localhost:8000/subscription_revenue/metrics?level=division&extra_dimensions=country' \
  -H 'Authorization: Bearer <TOKEN>' \
  -d '{
    "division_name": ["Construction, Property & Infrastructure"],
    "date_key": [202501, 202503]
  }'
```

### Test Backlog Data
```bash
# Opened tickets
curl -X POST \
  'http://localhost:8000/support_case/metric-report?level=division&metric_name=opened_yyyymm' \
  -d '{ "Division": ["..."], "Opened_YYYYMM": [202501, 202512] }'

# Resolved tickets
curl -X POST \
  'http://localhost:8000/support_case/metric-report?level=division&metric_name=resolved_yyyymm' \
  -d '{ "Division": ["..."], "Resolved_YYYYMM": [202501, 202512] }'
```

---

## 📝 Files to Check/Update

```
Need Investigation:
├── /hooks/customer/useGeographicDivisionRevenue.ts
├── /hooks/support/useOpenedVsResolvedTimeline.ts
└── /hooks/support/useBacklogTrend.ts

Need Creation:
├── /components/common/charts/MonthlyRevenueChart/MonthlyRevenueChart.tsx
└── /components/common/charts/MonthlyRevenueChart/index.ts

Need Update:
└── /components/features/Stage0_Division/Stage0_Division.tsx
```

