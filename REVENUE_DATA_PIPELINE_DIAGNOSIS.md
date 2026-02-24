# Division Monthly Revenue Data Pipeline - Diagnosis

## Current Status
User reported: "monthly revenue of division still giving 0" despite backend API returning valid data with `date_key`, `total_revenue`, and `average_revenue` values.

## Data Pipeline Trace

### 1. Backend API Response (Working ✅)
**Endpoint:** `POST /subscription_revenue/metrics?level=division&extra_dimensions=month&extra_metrics=total_revenue,average_revenue`

**Response Structure:**
```
[
  {"date_key": 202507, "total_revenue": 25196743.21, "average_revenue": 624.25},
  {"date_key": 202508, "total_revenue": 25300000.00, "average_revenue": 625.50},
  ...
]
```
Response Type: `List[RevenueMetricResponse]` (direct array, not wrapped)

### 2. Frontend API Client (apiFetch) ✅
**Location:** `services/api/client.ts` (line 47-95)

```typescript
export async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  // ... authentication setup ...
  const response = await fetch(url, { ...options, headers: {...} });
  const data = await response.json();
  return data;  // Returns response directly, no unwrapping
}
```
Status: Returns API response as-is (array of objects)

### 3. Revenue Service Layer ✅
**Location:** `services/revenue.ts` (line 42-60)

```typescript
export async function fetchRevenueMetrics(
  level: 'division',
  extraDimensions: ['month'],
  extraMetrics: ['total_revenue', 'average_revenue'],
  filters?: SubscriptionRevenueFilter
): Promise<RevenueMetricResponse[]> {
  const url = `/subscription_revenue/metrics?level=${level}&extra_dimensions=month&extra_metrics=total_revenue,average_revenue`;
  return apiFetch<RevenueMetricResponse[]>(url, {
    method: 'POST',
    body: JSON.stringify(filters),
  });
}
```
Status: Returns array of RevenueMetricResponse objects

### 4. Custom Hook Data Transformation ⚠️ POTENTIAL ISSUE
**Location:** `hooks/revenue/useDivisionMonthlyRevenue.ts` (line 73-85)

```typescript
const transformedData = useMemo(() => {
  if (!apiData || apiData.length === 0) {
    return [];
  }

  return apiData
    .map(item => ({
      month: item.date_key || 0,
      revenue: (item.total_revenue || 0) / 1000000,  // ⚠️ Division by 1 million
      averageRevenue: item.average_revenue || 0
    }))
    .sort((a, b) => a.month - b.month);
}, [apiData]);
```

**Critical Issue Found:**
- **Line 81**: `revenue: (item.total_revenue || 0) / 1000000`
- This divides by 1,000,000
- If backend `total_revenue` = 25,196,743.21 (in dollars or base units)
- After division: 25.196743 (millions)
- But if backend is already in millions: 25196743.21 / 1,000,000 = 25.196... ✅ Correct

**Unit Question:**
- Need to verify: Is backend `total_revenue` value in:
  - Option A: Raw currency units (e.g., 25,196,743.21 dollars) → Need division by 1,000,000 to get millions
  - Option B: Already in millions (e.g., 25.196743 million) → Should NOT divide
  - Option C: In thousands (e.g., 25196.74 thousand) → Need different divisor

### 5. Chart Component ✅
**Location:** `components/common/charts/MonthlyRevenueChart/MonthlyRevenueChart.tsx` (line 68-146)

```typescript
const chartData = data.map(item => ({
  ...item,
  monthLabel: `${item.month}`,
  month: item.month,
  revenue: Math.round(item.revenue),
  averageRevenue: Math.round(item.averageRevenue)
}));
```

Data flows correctly from hook to chart.

## Hypothesis: Unit Conversion Mismatch

### Evidence
1. Backend returns: `25,196,743.21`
2. Hook divides by: `1,000,000`
3. Result should be: `25.196743` (millions) or `$25.2M` formatted
4. User sees: `$0.0k` or similar

### Root Cause Options

**Option 1: Backend already returns millions**
- Backend: `total_revenue: 25196.74` (already millions)
- Frontend: divides by 1,000,000 → `0.025196` → rounds to `0` → Shows `$0`
- Fix: Remove division by 1,000,000

**Option 2: Frontend expects different divisor**
- Backend: returns in thousands (e.g., `25196743`)
- Frontend: divides by 1,000,000 → `25.196` → but if expected in thousands, should divide by 1,000 instead
- Fix: Change divisor to match backend units

**Option 3: Backend returns currency units correctly**
- Backend: `25,196,743.21` (dollars) → Frontend divides by 1,000,000 → `25.196` (millions) ✅ Correct
- But formatCurrency may still have issues
- Fix: Check chart formatting

## Action Items

1. **Verify Backend Unit Convention**
   - Check backend `total_revenue` field definition
   - Review database schema for revenue storage units
   - Check backend documentation or logs for unit specification

2. **Test with Sample Data**
   - Backend sample: `25196743.21`
   - Expected frontend display: Should be `$25.2M` or similar
   - Current display: `$0.0k` suggests value became 0 or very small

3. **Check Division by 1,000,000**
   - If backend already returns millions: `25196.74 / 1,000,000 = 0.025196` → rounds to 0 ❌
   - If backend returns dollars: `25,196,743.21 / 1,000,000 = 25.196` → displays as `$25M` ✅

## Proposed Fix

Change `useDivisionMonthlyRevenue.ts` line 81 based on backend unit verification:

### If backend returns MILLIONS (most likely):
```typescript
// Backend already returns millions, no division needed
revenue: item.total_revenue || 0
```

### If backend returns THOUSANDS:
```typescript
// Backend returns thousands, divide by 1000 to get millions
revenue: (item.total_revenue || 0) / 1000
```

### If backend returns DOLLARS (verify first):
```typescript
// Backend returns dollars, divide by 1,000,000 to get millions
revenue: (item.total_revenue || 0) / 1000000
```

## Next Steps

1. Check backend `subscription_revenue.py` to understand `total_revenue` field units
2. Trace backend SQL query to understand how revenue values are calculated/scaled
3. Run test with known backend values to verify the divisor
4. Update hook division factor once unit is confirmed
