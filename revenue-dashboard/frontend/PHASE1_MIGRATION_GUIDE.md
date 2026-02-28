# Phase 1 Migration Guide: Type Import Updates

**Status**: Required for full Phase 1 completion

**Purpose**: Guide for updating existing code to use new type locations established in Phase 1

---

## Overview

Phase 1 reorganized types into 5 layers. This guide shows which imports need to be updated.

### Key Changes:
- Types moved from `@/types/` root to `@/types/domain/`
- Types moved from `@/types/` root to `@/types/hooks/`
- All imports should use new subdirectory paths

---

## Import Path Updates

### From `@/types/churn` → `@/types/domain/churn`

**Old:**
```typescript
import { ChurnRateMetrics, MonthlyChurnData, ChurnFilter } from '@/types/churn'
```

**New:**
```typescript
import { ChurnRateMetrics, MonthlyChurnData, ChurnFilter } from '@/types/domain/churn'
```

**Files to Update:**
- `hooks/churn/*.ts` files
- `components/**/churn/*.tsx` files
- Any other file importing from `@/types/churn`

### From `@/types/revenue` → `@/types/domain/revenue`

**Old:**
```typescript
import { MonthlyRevenueDataPoint } from '@/types/revenue'
```

**New:**
```typescript
import { MonthlyRevenueDataPoint, RevenueMetrics } from '@/types/domain/revenue'
```

**Files to Update:**
- `hooks/revenue/*.ts` files
- `components/**/revenue/*.tsx` files
- Any file importing from `@/types/revenue`

### From `@/types/filters` → `@/types/domain/filters`

**Old:**
```typescript
import { SupportCaseFilters, Level, MetricGrouping } from '@/types/filters'
```

**New:**
```typescript
import { SupportCaseFilters, Level, MetricGrouping } from '@/types/domain/filters'
```

**Files to Update:**
- `components/common/widgets/FilterPanel/*.tsx`
- Any file importing from `@/types/filters`

---

## Hook Return Type Imports

### New Hook Type Locations

Hook return types are now in `@/types/hooks/[domain].ts`

**Examples:**

```typescript
// Churn hooks
import type { UseChurnDataResult } from '@/types/hooks/churn'
import type { UseMonthlyChurnRateResult } from '@/types/hooks/churn'

// Revenue hooks
import type { UseRevenueMetricsResult } from '@/types/hooks/revenue'
import type { UseMonthlyRevenueResult } from '@/types/hooks/revenue'
import type { UseTopCustomersByRevenueResult } from '@/types/hooks/revenue'

// Risk hooks
import type { UseRiskPredictionsResult } from '@/types/hooks/risk'

// Support hooks
import type { UseSupportMetricsResult } from '@/types/hooks/support'

// Hierarchy hooks
import type { UseBUsInDivisionResult } from '@/types/hooks/hierarchy'
import type { UseProductsInBUResult } from '@/types/hooks/hierarchy'

// Customer hooks
import type { UseTopCustomersResult } from '@/types/hooks/customer'
import type { UseAtRiskCustomersResult } from '@/types/hooks/customer'
```

**When to Use:**
- Type hook return values in component files
- Define hook result types in hook implementations
- Pass typed results between functions

---

## Specific Files Requiring Updates

### Priority 1 - Import Path Errors (Must Fix)

These files have import errors that prevent compilation:

1. **components/common/widgets/FilterPanel/SupportCaseFilters.tsx**
   ```typescript
   // OLD
   import { Level, MetricGrouping } from '@/types/filters'
   import { SupportCaseFilters } from '@/types/filters'

   // NEW
   import { Level, MetricGrouping, SupportCaseFilters } from '@/types/domain/filters'
   ```

2. **hooks/churn/useChurnData.ts**
   ```typescript
   // OLD
   import type { ChurnRateMetrics } from '@/types/churn'

   // NEW
   import type { ChurnRateMetrics } from '@/types/domain/churn'
   ```

3. **hooks/churn/useMonthlyChurnRate.ts**
   ```typescript
   // OLD
   import type { MonthlyChurnData } from '@/types/churn'

   // NEW
   import type { MonthlyChurnData } from '@/types/domain/churn'
   ```

4. **hooks/index.ts**
   ```typescript
   // OLD
   export * from '../types/revenue'

   // NEW
   export * from '../types/domain/revenue'
   ```

5. **hooks/revenue/*.ts** (all revenue hook files)
   ```typescript
   // OLD
   import type { MonthlyRevenueDataPoint } from '@/types/revenue'

   // NEW
   import type { MonthlyRevenueDataPoint } from '@/types/domain/revenue'
   ```

6. **services/mapper/churn.ts**
   ```typescript
   // OLD
   import type { ChurnRateMetrics } from '@/types/churn'

   // NEW
   import type { ChurnRateMetrics } from '@/types/domain/churn'
   ```

### Priority 2 - Type Reference Updates

These files reference types that may need verification:

1. **hooks/churn/useChurnTimeline.ts**
   - Check ChurnFilter properties against domain/churn.ts definition

2. **hooks/hierarchy/useBUsInDivision.ts**
   - Check division_name vs divisionName in API contracts

3. **hooks/revenue/useProductItemRevenueInSubProduct.ts**
   - Check product_item vs productItem naming

---

## Import Organization Best Practice

After Phase 1 migration, import organization should follow this pattern:

```typescript
// 1. External dependencies
import React, { useState, useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'

// 2. Backend API types (services layer)
import type { ChurnMetricResponse } from '@/services/types/churn'

// 3. Frontend domain types (business logic)
import type { ChurnRateMetrics, MonthlyChurnData } from '@/types/domain/churn'

// 4. Hook return types (for typing hook results)
import type { UseChurnDataResult } from '@/types/hooks/churn'

// 5. UI types (reusable component types)
import type { MetricCardData } from '@/types/ui/cards'

// 6. Services and utilities
import { fetchChurnMetrics } from '@/services/churn'
import { mapChurnResponse } from '@/services/mapper/churn'

// 7. Components
import { ChurnChart } from '@/components/common/charts/ChurnChart'

// 8. Hooks
import { useChurnData } from '@/hooks/churn'
```

---

## Backward Compatibility

### Barrel Export Re-exports

For compatibility, main barrel exports still available via:

```typescript
// Still works (but not recommended)
import { ChurnRateMetrics } from '@/types'
```

**However**, this may have issues with duplicate exports. **Recommended approach**:

```typescript
// Preferred - direct subdirectory imports
import { ChurnRateMetrics } from '@/types/domain/churn'
```

---

## Testing Import Changes

After updating imports, verify with:

```bash
# Check for import errors
npm run build

# Verify no import cycles
npm run lint

# Run type checking
npx tsc --noEmit
```

---

## Rollout Strategy

### Phase 1.1: Core Framework (immediate)
- Fix import errors in:
  - components/common/widgets/FilterPanel/SupportCaseFilters.tsx
  - hooks/**/*.ts files
  - services/mapper/*.ts files
  - hooks/index.ts

### Phase 1.2: Propagation (follow-up)
- Update all consuming files:
  - components/**/*.tsx files using domain types
  - Store files using domain types
  - Utility files using domain types

### Phase 1.3: Cleanup (optional)
- Remove imports from old barrel export once migration complete
- Update TypeScript path mapping if needed

---

## FAQ

### Q: Should I import from `@/types` or `@/types/domain/...`?
**A:** Prefer direct subdirectory imports (`@/types/domain/churn`). The barrel export has duplicate name conflicts.

### Q: What about types/models/ - should I still use those?
**A:** No, types/models is deprecated. Use domain types instead:
- models/BusinessUnit.ts → types/domain/hierarchy.ts
- models/Customer.ts → types/domain/customer.ts
- models/Metrics.ts → types/domain/[revenue|risk|support].ts

### Q: Can I import from types/api/?
**A:** Only in hooks and mappers. Components should use domain types, not API types. Services should use services/types.

### Q: What about hook return types - where should they be?
**A:** Hook return types should be in types/hooks/[domain].ts, not in the hook files themselves.

---

## Common Migration Patterns

### Pattern 1: Hook Using Domain Types

```typescript
// Before
import { ChurnRateMetrics } from '@/types/churn'

export function useChurnData() {
  // ... implementation
  return data as ChurnRateMetrics
}

// After
import type { ChurnRateMetrics } from '@/types/domain/churn'
import type { UseChurnDataResult } from '@/types/hooks/churn'

export function useChurnData(): UseChurnDataResult {
  // ... implementation
  return { data, isLoading, error, refetch }
}
```

### Pattern 2: Component Using Hook Type

```typescript
// Before
function MyComponent() {
  const { data, isLoading } = useChurnData()
  // ...
}

// After
import type { UseChurnDataResult } from '@/types/hooks/churn'

interface MyComponentProps {
  churnData: UseChurnDataResult['data']
}

function MyComponent({ churnData }: MyComponentProps) {
  // ...
}
```

### Pattern 3: Mapper Transformation

```typescript
// Before
import { ChurnRateMetrics } from '@/types/churn'
import type { ChurnMetricResponse } from '@/services/types/churn'

// After
import type { ChurnMetricResponse } from '@/services/types/churn'
import type { ChurnRateMetrics } from '@/types/domain/churn'

export class ChurnMapper {
  static toFrontend(response: ChurnMetricResponse): ChurnRateMetrics {
    return {
      churnedCustomers: response.churned_customers,
      activeCustomers: response.active_customers,
      totalCustomers: response.total_customers,
      churnRatePercent: response.churn_rate_percent,
      activeCustomerPercent: 100 - response.churn_rate_percent,
    }
  }
}
```

---

## Validation Checklist

After updating imports:

- [ ] All import statements updated to new locations
- [ ] No imports from root `@/types` (except through barrel)
- [ ] Hook files import from `@/types/hooks/`
- [ ] Components import from `@/types/domain/`
- [ ] Mappers import from both `@/services/types/` and `@/types/`
- [ ] No circular imports
- [ ] TypeScript build passes without errors
- [ ] All existing tests still pass
- [ ] Code search confirms all old import paths updated

---

## Next Steps

1. **Immediately**: Fix Priority 1 import path errors
2. **Soon**: Update Priority 2 type reference files
3. **Next Phase**: Create import update script for automated refactoring
4. **Phase 2**: Implement hook type extraction from hook files

---

## References

- PHASE1_TYPE_AUDIT.md - Detailed inventory
- PHASE1_COMPLETION_REPORT.md - What was created
- TYPE_ORGANIZATION_STRATEGY.md - Overall strategy
