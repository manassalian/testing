# Stage 0 Division Dashboard - Quick Start Guide

## 🚀 Where We Are
✅ **Phase 1-2 Complete:** Core hooks, KPI dashboard, revenue tab mostly done
📍 **Phase 3-4 To Do:** Churn/Support charts + App routing

---

## 🎯 Immediate Tasks (Priority Order)

### Task 1: Update Churn Chart Hooks (30 mins)
**Goal:** Add `divisionName` parameter to existing churn chart hooks

**Files to Modify:**
```
src/hooks/churn/
  ├── useProductsByChurnRisk.ts        ← Add divisionName param
  ├── useChurnDistribution.ts          ← Add divisionName param
  └── useMonthlyChurnRate.ts           ← Add divisionName param
```

**Pattern to Follow:**
```typescript
// BEFORE
export function useProductsByChurnRisk(buId?: string | null) {
  const filters = buId ? { bu_id: [buId], ...dateFilter } : dateFilter;
  // ... fetch with filters
}

// AFTER
export function useProductsByChurnRisk(
  buId?: string | null,
  divisionName?: string | null  // NEW
) {
  const filters = {
    ...(divisionName && { division_name: [divisionName] }),  // NEW
    ...(buId && { bu_id: [buId] }),
    ...dateFilter
  };
  // ... fetch with filters
}
```

**API Note:** For churn API at division level, the filter field name is `Division` (not `division_name`):
```typescript
const churnFilters = {
  Division: [divisionName],           // For churn API
  Opened_YYYYMM: [startMonth, endMonth]
};
```

---

### Task 2: Update Support Chart Hooks (45 mins)
**Goal:** Create division-level support chart hooks

**Files to Create:**
```
src/hooks/support/
  ├── useMonthlyTicketVolume.ts        ← NEW (division support)
  ├── useChannelUsage.ts               ← UPDATE (add divisionName)
  ├── useCaseStatusBreakdown.ts        ← UPDATE (add divisionName)
  └── useBacklogTrend.ts               ← NEW (complex: 2 API calls)
```

**Backlog Trend Special:** Requires TWO API calls
```typescript
// Call 1: Get opened tickets by month
const openedData = await getCaseMetrics(
  'division',
  'opened_yyyymm',  // metric_name
  { Division: [divisionName], Opened_YYYYMM: [startMonth, endMonth] }
);

// Call 2: Get resolved tickets by month
const resolvedData = await getCaseMetrics(
  'division',
  'resolved_yyyymm',
  { Division: [divisionName], Resolved_YYYYMM: [startMonth, endMonth] }
);

// Calculate backlog
const backlogData = allMonths.map((month, idx) => {
  const cumulativeOpened = openedData
    .slice(0, idx + 1)
    .reduce((sum, item) => sum + (item.total_support_tickets || 0), 0);

  const cumulativeResolved = resolvedData
    .slice(0, idx + 1)
    .reduce((sum, item) => sum + (item.total_support_tickets || 0), 0);

  return {
    month,
    opened: openedData[idx]?.total_support_tickets || 0,
    resolved: resolvedData[idx]?.total_support_tickets || 0,
    backlog: cumulativeOpened - cumulativeResolved
  };
});
```

---

### Task 3: Update Component Props (30 mins)
**Goal:** Add `divisionName` prop to chart components

**Files to Update:**
```
src/components/common/charts/
  ├── ProductsByChurnRisk.tsx          ← Add divisionName prop
  ├── ChurnDistribution.tsx            ← Add divisionName prop
  ├── MonthlyChurnRate.tsx             ← Add divisionName prop
  ├── MonthlyTicketsRaised.tsx         ← Add divisionName prop
  ├── ChannelUsage.tsx                 ← Add divisionName prop
  ├── CaseStatusDonut.tsx              ← Add divisionName prop
  └── OpenedVsResolvedTimeline.tsx     ← Add divisionName prop
```

**Standard Update Pattern:**
```typescript
interface ChartComponentProps {
  buId?: string | null;           // Existing
  divisionName?: string | null;   // NEW - add this
  height?: string | number;
  // ... other props
}

const ChartComponent: React.FC<ChartComponentProps> = ({
  buId,
  divisionName,  // NEW
  height,
  ...rest
}) => {
  // Use hook with both params
  const data = useChartHook(buId, divisionName);
  // ... render
};
```

---

### Task 4: Update App.tsx for Routing (1 hour)
**Goal:** Add division routing to investigation flow

**Changes Needed:**
```typescript
// 1. Update route definition
<Route
  path="/investigation/:divisionSlug?/:buSlug?/:productSlug?/:itemSlug?"
  element={<InvestigationPage />}
/>

// 2. In InvestigationView, extract divisionSlug
const { divisionSlug } = useParams<{ divisionSlug?: string }>();

// 3. Resolve division name from slug
const divisions = useDivisions();
const resolvedDivisionName = useMemo(() => {
  if (!divisionSlug) return null;
  const division = divisions.find(d =>
    slugify(d.division_name) === divisionSlug
  );
  return division?.division_name || null;
}, [divisionSlug, divisions]);

// 4. Update scope state
const scope = {
  divisionId: resolvedDivisionName,
  buId: resolvedBUName,
  productId: resolvedProductName,
  // ...
};

// 5. Update updateScope for division
const updateScope = useCallback((level: string, value: string) => {
  if (level === 'divisionId') {
    navigate(`/investigation/${slugify(value)}`);  // Clear BU/Product/Item
  }
  // ... existing logic for BU, Product, Item
}, [navigate]);

// 6. Update goBack navigation
const goBack = useCallback(() => {
  if (itemId) clearItem();
  else if (productId) clearProduct();
  else if (buId) clearBU();  // Back to division dashboard
  else if (divisionId) clearDivision();  // Back to division cards
}, [itemId, productId, buId, divisionId]);
```

---

### Task 5: Update InvestigationView.tsx for Stages (1 hour)
**Goal:** Add stage -1 (Division Cards) and stage 0 (Stage0_Division)

**Current Stages:**
```typescript
// Stage 1: BU Dashboard
// Stage 2: Product Dashboard
// Stage 3: Sub-Product Dashboard
// Stage 4: Product Item Dashboard
// Stage 5: Customer Inspector
```

**New Stages:**
```typescript
// Stage -1: Division Cards (new)
// Stage 0: Division Dashboard (new) ← You are here
// Stage 1: BU Dashboard
// Stage 2: Product Dashboard
// ... etc
```

**Stage Determination Logic:**
```typescript
const currentStageId = useMemo(() => {
  if (!divisionId && !buId) return -1;           // Division Cards
  if (divisionId && !buId && !productId) return 0;  // Stage0_Division ← HERE
  if (divisionId && buId && !productId) return 1;   // Stage1_BU
  if (divisionId && buId && productId && !itemId) return 2;  // Stage2_Product
  if (divisionId && buId && productId && itemId) return 4;   // Stage4_Item
  return -1;
}, [divisionId, buId, productId, itemId]);
```

**Render Logic:**
```typescript
return (
  <>
    {currentStageId === -1 && (
      <DivisionCardsView
        onDivisionSelect={(name) => updateScope('divisionId', name)}
      />
    )}

    {currentStageId === 0 && (
      <Stage0Division
        divisionName={divisionId}
        onBUSelect={(id) => updateScope('buId', id)}
      />
    )}

    {currentStageId === 1 && (
      <Stage1BU {...props} />
    )}

    {/* ... rest of stages ... */}
  </>
);
```

---

## 🔧 API Endpoint Reference

### Revenue API (Division Level)
```bash
POST /subscription_revenue/metrics?level=division&extra_dimensions=month

Request:
{
  "division_name": ["Construction, Property & Infrastructure"],
  "date_key": [202501, 202512],
  "extra_dimensions": ["month"],
  "extra_metrics": ["total_revenue", "average_revenue"]
}

Response:
[
  {
    "division_name": "Construction, Property & Infrastructure",
    "month": 202501,
    "total_revenue": 24789910.87,
    "total_customer": 13738,
    "total_bu": 3,
    "total_product": 221,
    "average_revenue": 757.13
  }
]
```

### Churn API (Division Level)
```bash
POST /analytics/churn?level=overall

Request:
{
  "Division": ["Construction, Property & Infrastructure"],
  "Month": [202501, 202512],
  "Churn_Month": [202501, 202512]
}

Response:
[
  {
    "division": "Construction, Property & Infrastructure",
    "churn_rate": 0.15,
    "churned_customers": 2061,
    "total_customers": 13738,
    // ... other metrics
  }
]
```

### Support API (Division Level)
```bash
POST /support_case/metric-report?level=division&metric_name=status

Request:
{
  "Division": ["Construction, Property & Infrastructure"],
  "Opened_YYYYMM": [202501, 202512]
}

Response:
[
  {
    "status": "Open",
    "division": "Construction, Property & Infrastructure",
    "total_support_tickets": 8
  },
  {
    "status": "Resolved",
    "division": "Construction, Property & Infrastructure",
    "total_support_tickets": 4
  }
]
```

---

## 🐛 Common Pitfalls

### Pitfall 1: Filter Field Name Inconsistency
```typescript
// ❌ WRONG - Using snake_case for churn API
const churnFilters = { division_name: [divisionName] };

// ✅ CORRECT - Using PascalCase for churn API
const churnFilters = { Division: [divisionName] };

// Revenue API uses snake_case
const revenueFilters = { division_name: [divisionName] };
```

### Pitfall 2: Missing Date Range Conversion
```typescript
// ❌ WRONG - Passing date range directly
const filters = { date_range: dateRange };

// ✅ CORRECT - Converting to API format
const filters = toRevenueFilter(dateRange); // Converts to date_key: [start, end]
```

### Pitfall 3: Not Passing divisionName to Nested Components
```typescript
// ❌ WRONG - Component doesn't receive divisionName
<ProductsByChurnRisk buId={buId} />

// ✅ CORRECT - Pass divisionName through
<ProductsByChurnRisk buId={buId} divisionName={divisionName} />
```

### Pitfall 4: Cache Key Not Including All Parameters
```typescript
// ❌ WRONG - Cache doesn't invalidate when divisionName changes
queryKey: ['chart-data', buId, dateRange]

// ✅ CORRECT - Include all parameters affecting data
queryKey: ['chart-data', divisionName, buId, dateRange.startMonth, dateRange.endMonth]
```

---

## 📊 Testing the Implementation

### Manual Testing Checklist
```
[ ] Select a division from /investigation
[ ] Verify Stage0_Division loads
[ ] Check KPI cards display correct values
[ ] Click on a BU in the table → navigates to Stage1_BU
[ ] Click on a BU in the chart → navigates to Stage1_BU
[ ] Hover over countries in the map → shows tooltips
[ ] Change date range → KPIs update
[ ] Switch to Churn tab → churn charts load
[ ] Switch to Support tab → support charts load
[ ] Click back button → returns to division cards
[ ] Breadcrumbs show Division → BU progression
```

### API Response Validation
```typescript
// Check division metrics include total_bu
console.assert(divisionData.total_bu > 0, 'Missing total_bu field');

// Check BU list returns multiple entries
console.assert(buData.length > 1, 'BU list should have multiple BUs');

// Check geographic data aggregates correctly
console.assert(geoData.totalCustomers > 0, 'Missing customer aggregation');

// Check support data calculates correctly
console.assert(supportData.resolutionRate >= 0, 'Resolution rate should be positive');
```

---

## 💾 Files Status Summary

### ✅ Ready to Use
- Division KPI metrics ✅
- BU list & chart ✅
- Geographic distribution ✅
- Monthly revenue trend ✅
- Support metrics KPI ✅
- Stage0_Division dashboard ✅

### ⏳ Needs Updates
- Churn chart hooks (add divisionName)
- Support chart hooks (create new)
- Chart components (add divisionName prop)
- App.tsx routing (add divisionSlug)
- InvestigationView (add stages -1 and 0)

### 📝 Est. Remaining Effort
- Phase 3 (Churn/Support): **2-3 hours**
- Phase 4 (Routing): **2-3 hours**
- Testing & refinement: **1-2 hours**

---

## 🎓 Reference Implementations

All completed hooks follow this pattern. Use as templates:

**Pattern: Division-Level Hook**
```typescript
// src/hooks/revenue/useDivisionMonthlyRevenue.ts
const { data: apiData, isLoading } = useQuery({
  queryKey: ['division-monthly-revenue', divisionName, startMonth, endMonth],
  queryFn: async () => {
    const filters = {
      division_name: [divisionName],
      ...toRevenueFilter(dateRange)
    };
    return fetchRevenueMetrics('division', ['month'], ['total_revenue'], filters);
  },
  enabled: !!divisionName && isDateRangeValid(dateRange)
});
```

**Use this exact pattern for remaining hooks!**

---

## 🚦 Next Phase Gate

**Before moving to Phase 3, verify:**
- [ ] All 3 hooks created (monthly revenue, geographic, support)
- [ ] All barrel exports updated
- [ ] RegionDistribution component accepts divisionName
- [ ] Stage0_Division renders without errors
- [ ] KPI values match API responses
- [ ] BU list loads and displays correctly

✅ All Phase 1-2 criteria met → Ready for Phase 3 ✅

