# Phases 1-2 Implementation Roadmap

**Date:** 2026-02-20
**Status:** 🚀 Ready for Implementation
**Scope:** Stage 1 (Business Unit) & Stage 2 (Product) Dashboards

---

## Overview

After successfully implementing Stage 0 (Division), this roadmap covers:
- **Stage 1:** Business Unit (BU) Dashboard
- **Stage 2:** Product Deep-Dive Dashboard

Both stages follow the same pattern as Stage 0 with hierarchical filtering and additional metrics.

---

## Stage 1: Business Unit (BU) Dashboard

### Current Status
- ✅ Component structure exists: `Stage1_BU.tsx`
- ✅ KPI hooks exist: `useBUKPIs`
- ✅ Monthly revenue chart: `RevenueTrend` (exists but needs verification)
- ⏳ Churn hooks: `useChurnData` exists (needs division + BU support)
- ❌ Churn rate timeline: `useChurnTimeline` (TODO - needs implementation)
- ❌ Product-level hooks: Need to create

### Implementation Tasks

#### Task 1.1: Verify Monthly Revenue Chart Works
**Files:**
- `RevenueTrend.tsx` - Existing, needs testing
- `useBUMonthlyRevenue.ts` - Hook that needs to exist

**What to do:**
1. Check if `useBUMonthlyRevenue` hook exists
2. If not, create it (similar to `useDivisionMonthlyRevenue`)
3. Verify it returns data in correct format:
   ```typescript
   {
     month: "Jan 2026",
     revenue: 5000000,
     formattedMonth: "Jan"
   }
   ```
4. Test Stage1_BU dashboard displays the chart
5. Verify no average revenue line (user wants just total revenue)

**Estimated Time:** 15 minutes

---

#### Task 1.2: Implement Churn Data Hooks (Division & BU Level)
**Files:**
- `hooks/churn/useChurnData.ts` - Already exists, needs enhancement
- `hooks/churn/useBUChurnData.ts` - Needs creation
- `hooks/churn/useDivisionChurnData.ts` - Needs creation

**What to do:**
1. Review existing `useChurnData.ts`
2. Add support for division-level filtering
   - Current: Supports BU, product, sub_product, product_item
   - Add: Division level support
3. Create specialized hooks for cleaner component usage:
   ```typescript
   // Division level
   export function useDivisionChurnData(divisionName: string) {
     return useChurnData({ divisionName });
   }

   // BU level
   export function useBUChurnData(buId: string) {
     return useChurnData({ buId });
   }
   ```

**Estimated Time:** 20 minutes

---

#### Task 1.3: Implement Churn Timeline Hook
**Files:**
- `hooks/churn/useChurnTimeline.ts` - Currently returns empty, needs implementation

**What to do:**
1. Replace TODO with actual API calls
2. Call: `POST /analytics/churn/rate/timeline?level={level}`
3. Add filtering by Division, BU, Month, etc.
4. Calculate:
   - Average churn rate
   - Max churn in period
   - Trend (up/down from first to last month)
5. Return data in expected format:
   ```typescript
   {
     data: [
       { month: "Jan 2026", monthKey: 202601, churned: 10, retained: 140, churnRate: 6.67 },
       { month: "Feb 2026", monthKey: 202602, churned: 15, retained: 135, churnRate: 10 }
     ],
     avgChurnRate: 8.3,
     maxChurn: 15,
     churnTrend: +3.3
   }
   ```

**Estimated Time:** 25 minutes

---

#### Task 1.4: Create Churn Distribution Chart Component
**Files:**
- `components/common/charts/ChurnDistribution/ChurnDistribution.tsx` - Needs update for BU level

**What to do:**
1. Check if component already exists
2. If it exists, verify it accepts `buId` prop
3. Create component to show:
   - Donut chart with Churned vs Active customers
   - Color coding: Red for churned, Green for active
   - Percentage labels
4. Use `useChurnData` hook for data
5. Display: "X churned, Y active" summary

**Estimated Time:** 20 minutes

---

#### Task 1.5: Create Monthly Churn Rate Timeline Chart
**Files:**
- `components/common/charts/MonthlyChurnRate/MonthlyChurnRate.tsx` - May need BU support

**What to do:**
1. Check if component exists and supports BU level
2. If not, update/create it
3. Shows line chart with:
   - Churn rate over time (percentage)
   - Trend line
   - Hover tooltip
4. Use `useChurnTimeline` hook

**Estimated Time:** 20 minutes

---

### Stage 1 Success Criteria
- ✅ Monthly Revenue chart displays in Revenue Metrics tab
- ✅ Top Products list/chart displays
- ✅ Geographic distribution shows (reuse from Stage 0)
- ✅ Churn Distribution donut chart shows
- ✅ Monthly Churn Rate timeline shows
- ✅ Support metrics display (reuse from Stage 0)
- ✅ All KPIs calculate correctly
- ✅ Filtering by BU works correctly
- ✅ Date range filtering works

---

## Stage 2: Product Deep-Dive Dashboard

### Component Structure
**File:** `Stage2_Product.tsx`

### Implementation Tasks

#### Task 2.1: Create Product-Level Revenue Hook
**Files:**
- `hooks/revenue/useProductMonthlyRevenue.ts` - May need updates

**What to do:**
1. Hook already exists but verify it works
2. Should accept `productName` parameter
3. Returns monthly revenue data for product
4. API call: `POST /subscription_revenue/metrics?level=product&extra_dimensions=month`

**Estimated Time:** 10 minutes

---

#### Task 2.2: Create Product-Level Churn Hooks
**Files:**
- `hooks/churn/useProductChurnData.ts` - Needs creation
- `hooks/churn/useProductChurnTimeline.ts` - Needs creation

**What to do:**
1. Create specialized hooks for product level
   ```typescript
   export function useProductChurnData(productName: string) {
     return useChurnData({ productName });
   }
   ```
2. Create timeline hook for product
3. Both accept `productName` parameter
4. Filter at API level: `Main_Product_Name: [productName]`

**Estimated Time:** 15 minutes

---

#### Task 2.3: Create Sub-Product Level Hooks
**Files:**
- `hooks/churn/useSubProductChurnData.ts` - Needs creation

**What to do:**
1. Create hooks for sub-product level
2. Accept `subProductName` and `productName` parameters
3. Use API filters:
   - `Main_Product_Name: [productName]`
   - `Sub_Product_Name: [subProductName]`

**Estimated Time:** 10 minutes

---

#### Task 2.4: Create Product Item Level Hooks
**Files:**
- `hooks/churn/useProductItemChurnData.ts` - Needs creation

**What to do:**
1. Create hooks for product item level
2. Accept all hierarchy parameters
3. Use API filter: `Product_Item_Name: [itemProductName]`

**Estimated Time:** 10 minutes

---

### Stage 2 Success Criteria
- ✅ Product monthly revenue chart displays
- ✅ Sub-product list shows with drill-down
- ✅ Churn metrics by product display
- ✅ Product-level KPIs calculate
- ✅ Geographic distribution by product shows
- ✅ All churn charts work at product level
- ✅ Filtering by product/sub-product/item works

---

## Backend Verification Checklist

### Churn Analysis Endpoint
**Endpoint:** `POST /analytics/churn?level={level}`

**Verify:**
- ✅ Accepts `level` query parameter:
  - `overall` - Global metrics
  - `business_unit` - By BU
  - `main_product` - By product
  - `sub_product` - By sub-product
  - `product_item` - By product item
  - `division` - By division (may need to add)

- ✅ Request body supports:
  ```typescript
  {
    extra_dimensions?: ['country_code'],
    filters?: {
      Division?: string[],
      Business_Unit?: string[],
      Main_Product_Name?: string[],
      Sub_Product_Name?: string[],
      Product_Item_Name?: string[],
      Month?: number[],
      Customer_Country_Code?: string[]
    }
  }
  ```

- ✅ Response includes:
  ```typescript
  {
    churned_customers: number,
    active_customers: number,
    total_customers: number,
    churn_rate_percent: number,
    active_customer_percent: number,
    // Dynamic fields based on level:
    division?: string,
    business_unit?: string,
    main_product?: string,
    sub_product?: string,
    product_item?: string,
    country_code?: string (if extra_dimensions)
  }
  ```

### Churn Timeline Endpoint
**Endpoint:** `POST /analytics/churn/rate/timeline?level={level}`

**Verify:**
- ✅ Accepts `level` query parameter (same as above)
- ✅ Request body: `ChurnFilter` with Month, Business_Unit, etc.
- ✅ Response includes:
  ```typescript
  {
    churn_month?: number,
    churned_count?: number,
    active_count?: number,
    churn_rate_percent: number,
    // Other fields based on level
  }
  ```

---

## Implementation Sequence

### Phase 1 Implementation Order
1. **Monday Morning (15 mins)** - Verify RevenueTrend works in Stage 1
2. **Monday Mid-morning (20 mins)** - Enhance useChurnData for division support
3. **Monday Late morning (25 mins)** - Implement useChurnTimeline
4. **Monday Afternoon (20 mins)** - Update/Create ChurnDistribution
5. **Monday Late afternoon (20 mins)** - Create MonthlyChurnRate component

**Stage 1 Total:** ~2 hours

### Phase 2 Implementation Order
1. **Tuesday Morning (10 mins)** - Verify product revenue hooks
2. **Tuesday Mid-morning (15 mins)** - Create product churn data hooks
3. **Tuesday Late morning (10 mins)** - Create sub-product hooks
4. **Tuesday Early afternoon (10 mins)** - Create product item hooks
5. **Tuesday Afternoon** - Testing & verification

**Stage 2 Total:** ~1 hour + testing

---

## Testing Strategy

### Stage 1 Testing
```
Division Selection
  ↓
Business Unit Selection
  ↓
Stage 1 Component Loads
  ↓
Verify each tab:
  - Revenue Metrics: MonthlyRevenue, Geographic, Products
  - Churn Analysis: Distribution, Timeline, Risk
  - Support: Tickets, Channels, Status, Backlog
  ↓
Test drill-down to Products (Stage 2)
```

### Stage 2 Testing
```
Product Selection
  ↓
Stage 2 Component Loads
  ↓
Verify metrics by product
  ↓
Drill-down to Sub-product (Stage 3)
```

---

## Known Dependencies

### From Stage 0 (Can Reuse)
- ✅ `RegionDistribution` - Works for any level with proper filtering
- ✅ `MonthlyTicketsRaised` - Works for BU level
- ✅ `ChannelUsage` - Works for BU level
- ✅ `CaseStatusDonut` - Works for BU level
- ✅ `OpenedVsResolvedTimeline` - Works for BU level

### New Requirements
- ❌ Product list/selection UI
- ❌ Sub-product list/selection UI
- ❌ Product item list/selection UI
- ⏳ Monthly revenue at product level (hook exists, needs verification)
- ⏳ Churn metrics at product/sub-product/item levels

---

## Risk Assessment

### Low Risk
- Monthly revenue charts (pattern established in Stage 0)
- Churn distribution donut (simple data visualization)
- Reusing existing components from Stage 0

### Medium Risk
- Multiple hook implementations (similar pattern, needs testing)
- Backend endpoint consistency for all levels
- Data filtering at different hierarchy levels

### High Risk
- None identified - patterns well established

---

## Success Metrics

### Code Quality
- ✅ All hooks follow established pattern
- ✅ All components follow established pattern
- ✅ Comprehensive error handling
- ✅ Debug logging for troubleshooting
- ✅ TypeScript strict mode compliance

### Performance
- ✅ Component load time < 500ms
- ✅ Chart render time < 300ms
- ✅ No unnecessary re-renders
- ✅ Proper memoization where needed

### User Experience
- ✅ Smooth transitions between stages
- ✅ Responsive design on all sizes
- ✅ Clear loading states
- ✅ Helpful error messages

---

## Estimated Total Time

| Phase | Tasks | Est. Time | Notes |
|-------|-------|-----------|-------|
| 1 | 5 tasks | 2 hours | Implementation + testing |
| 2 | 4 tasks | 1 hour | Implementation + testing |
| **Total** | **9 tasks** | **~3 hours** | Can be parallelized |

---

## Next Steps

1. ✅ Review this roadmap
2. ⏳ Create task list in project management
3. ⏳ Begin Stage 1 implementation (Task 1.1)
4. ⏳ Test Stage 1 with real data
5. ⏳ Begin Stage 2 implementation
6. ⏳ Complete end-to-end testing

---

## Notes

- **User Request:** Monthly revenue for Stage 1 like Stage 0 (just total, no average)
- **Current Status:** RevenueTrend exists but needs verification it shows properly
- **Churn Implementation:** Leverage existing backend endpoint and create specialized hooks
- **Reusability:** Geographic, support, and churn charts can be reused with proper filtering
- **Scalability:** Pattern supports up to 5 hierarchy levels seamlessly

