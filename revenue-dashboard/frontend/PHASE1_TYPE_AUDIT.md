# Phase 1: Type Organization - Comprehensive Audit

**Objective**: Establish the foundation for systematic type organization across the frontend codebase.

**Status**: In Progress

---

## 1. Current Type Inventory

### 1.1 Backend API Types (services/types/) - SNAKE_CASE
All types representing API contracts from the backend. Located in `/services/types/`

**services/types/api.ts** (6342 bytes)
- `ApiResponse<T>` - Base response model wrapper
- `PaginatedResponse<T>` - Pagination response wrapper
- `BusinessUnit`, `BusinessUnitCreate`, `BUResponse` - Business Unit models
- `Product`, `ProductCreate`, `ProductResponse`, `ProductItem` - Product hierarchy models
- `Customer`, `CustomerCreate` - Customer models
- `Geography`, `GeographyCreate` - Geography models
- `UserAccount`, `UserAccountCreate`, `UserAccountUpdate` - User models
- `UserBUMapping` - User-BU mapping
- `LoginRequest`, `AuthTokenResponse` - Authentication models
- `RevenueMetricResponse`, `SubscriptionRevenueFilter` - Revenue metric types
- `CaseMetricResponse`, `CaseStatusFilter` - Support case types
- `ChurnRiskResponse`, `ChurnRiskFilter`, `RiskPredictionFilterRequest` - Risk/churn types

**services/types/churn.ts** (1905 bytes)
- `ChurnMetricResponse` - Churn metric data response
- `ChurnFilter` - Churn filter parameters
- `ChurnRequest` - Churn API request payload
- `ChurnTimelineResponse` - Churn timeline data

**services/types/dimension.ts** (875 bytes)
- `GeographyDimension`, `BUDimension`, `BUDimensionResponse` - Dimension models
- `DateDimension` - Date dimension model (moved from api.ts)
- `ProductDimension`, `ProductItemDimensionData` - Product dimension models
- `Division`, `DivisionCreate` - Division models (moved from api.ts)

**services/types/revenue.ts** (891 bytes)
- `RevenueMetricsResponse` - Revenue metrics response
- `SubscriptionRevenueItem` - Subscription revenue data point
- `RevenueFilterRequest` - Revenue filter request

**services/types/risk.ts** (1127 bytes)
- `RiskPredictionResponse` - Risk prediction response (moved from api.ts)
- `RiskAnalysisResponse` - Risk analysis response wrapper
- `RiskBucketResponse` - Risk bucket aggregation response

**services/types/support.ts** (358 bytes)
- `SupportMetricsResponse` - Support metrics response
- `SupportFilterRequest` - Support filter request

**services/types/index.ts** (326 bytes)
- Barrel export of all backend types
- Documentation comments showing consolidation

### 1.2 Frontend Types (types/) - CAMELCASE
Frontend domain types organized by feature/domain. Located in `/types/`

**types/churn.ts** (1260 bytes)
- `ChurnRateMetrics` - Frontend churn metrics (camelCase)
- `ChurnDistributionData` - Churn distribution for charts
- `MonthlyChurnData` - Monthly churn timeline data
- `ChurnFilter` - Frontend churn filter (duplicates services/types/churn.ts)

**types/revenue.ts** (204 bytes)
- `MonthlyRevenueDataPoint` - Revenue timeline data point

**types/filters.ts** (1287 bytes)
- `FilterOption` - Generic filter option interface
- `FiltersState` - Filter state management
- `Period` - Time period type
- Other filter-related types

**types/models/** (subdirectory)
- `BusinessUnit.ts` - Business unit frontend model
- `Customer.ts` - Customer frontend model
- `Metrics.ts` - Metric-related frontend types
- `Scope.ts` - Navigation scope types
- `index.ts` - Barrel export

**types/index.ts** (27 bytes)
- Only exports from './models'
- Missing exports for churn.ts, revenue.ts, filters.ts

### 1.3 Scattered Types in Hooks
Types defined within hook files instead of centralized types directory

**Need to Inventory**:
- Hook return types currently embedded in hook definitions
- Should be moved to types/hooks/[domain].ts
- Examples from SESSION NOTES:
  - useChurnData result interface
  - useProductsInBU result interface
  - useRiskPredictions result interface

### 1.4 Scattered Types in Components
Prop interfaces currently defined inline in component files

**Need to Inventory**:
- Component-specific prop interfaces
- Currently mixed with component logic
- Should stay inline (not centralized per architecture rules)

---

## 2. Issues & Gaps Identified

### 2.1 Type Organization Issues
✅ **RESOLVED** (Session 14c):
- Duplicate ChurnFilter in types/churn.ts and services/types/churn.ts
- Duplicate Division in services/types/api.ts and services/types/dimension.ts
- Duplicate DateDimension in services/types/api.ts and services/types/dimension.ts
- Duplicate RiskPredictionResponse in services/types/api.ts and services/types/risk.ts

❌ **PENDING**:
- types/index.ts doesn't export churn.ts, revenue.ts, filters.ts
- types/models/* should be reorganized by domain, not by type
- No types/api/ subdirectory for normalized API responses
- No types/domain/ subdirectory for business logic types
- No types/hooks/ subdirectory for hook return types
- No types/ui/ subdirectory for reusable UI component types

### 2.2 Naming Inconsistencies
- Backend types use snake_case consistently ✅
- Frontend types use camelCase but inconsistently exported
- ChurnFilter exists in both backend and frontend (different purposes)
  - Backend: API request parameter filters
  - Frontend: UI state for filter selection
- Various metric response types don't follow naming convention

### 2.3 Documentation Gaps
- types/index.ts missing documentation
- No clear mapping of backend types to frontend transformations
- No documentation of hook return type locations
- No guide for where new types should be created

---

## 3. Target Directory Structure

Based on TYPE_ORGANIZATION_STRATEGY.md, the target structure should be:

```
src/types/
├── index.ts                    # Barrel: exports everything (organized carefully)
├── api/                        # Normalized API response types
│   ├── index.ts
│   ├── churn.ts               # Churn API (frontend normalized, camelCase)
│   ├── revenue.ts             # Revenue API (frontend normalized, camelCase)
│   ├── risk.ts                # Risk API (frontend normalized, camelCase)
│   ├── support.ts             # Support API (frontend normalized, camelCase)
│   └── dimension.ts           # Dimension API (frontend normalized, camelCase)
├── domain/                     # Business domain types
│   ├── index.ts
│   ├── churn.ts               # Churn domain logic
│   ├── revenue.ts             # Revenue domain logic
│   ├── customer.ts            # Customer domain logic
│   ├── risk.ts                # Risk domain logic
│   ├── hierarchy.ts           # Product/BU hierarchy types
│   ├── support.ts             # Support domain types
│   └── filters.ts             # Filter domain types (MOVE from root)
├── hooks/                      # Hook return types
│   ├── index.ts
│   ├── churn.ts               # Churn hook results
│   ├── revenue.ts             # Revenue hook results
│   ├── risk.ts                # Risk hook results
│   ├── hierarchy.ts           # Hierarchy hook results
│   ├── support.ts             # Support hook results
│   └── customer.ts            # Customer hook results
├── ui/                         # UI component prop types (reusable)
│   ├── index.ts
│   ├── charts.ts              # Chart component types
│   ├── tables.ts              # Table component types
│   ├── cards.ts               # Card component types
│   ├── filters.ts             # Filter UI types
│   └── layout.ts              # Layout component types
└── models/                     # DEPRECATED - will be removed
    ├── BusinessUnit.ts
    ├── Customer.ts
    ├── Metrics.ts
    ├── Scope.ts
    └── index.ts
```

---

## 4. Phase 1 Migration Checklist

### Step 1: Create Directory Structure
- [ ] Create src/types/api/ subdirectory
- [ ] Create src/types/domain/ subdirectory
- [ ] Create src/types/hooks/ subdirectory
- [ ] Create src/types/ui/ subdirectory

### Step 2: Organize Backend API Types
- [ ] Move/consolidate churn types to types/api/churn.ts
- [ ] Move/consolidate revenue types to types/api/revenue.ts
- [ ] Move/consolidate risk types to types/api/risk.ts
- [ ] Move/consolidate support types to types/api/support.ts
- [ ] Move/consolidate dimension types to types/api/dimension.ts
- [ ] Create types/api/index.ts barrel export

### Step 3: Consolidate Frontend Domain Types
- [ ] Move types/filters.ts → types/domain/filters.ts
- [ ] Move types/churn.ts → types/domain/churn.ts
- [ ] Move types/revenue.ts → types/domain/revenue.ts
- [ ] Move types/models/* → appropriate domain files
- [ ] Create types/domain/ subdirectory structure
- [ ] Create types/domain/index.ts barrel export

### Step 4: Create Hook Return Types Structure
- [ ] Create types/hooks/ subdirectory with domain organization
- [ ] Identify all hook return interfaces
- [ ] Inventory hook types from hooks/ directory
- [ ] Create types/hooks/index.ts barrel export

### Step 5: Create UI Component Types Structure
- [ ] Create types/ui/ subdirectory
- [ ] Identify reusable UI component prop types
- [ ] Create types/ui/index.ts barrel export

### Step 6: Update Main Barrel Export
- [ ] Update types/index.ts to export all subdirectories
- [ ] Add documentation comments

---

## 5. Hook Types Inventory Task

**Pending Research**:
Hooks needing type documentation and potential consolidation:

| Hook | Location | Returns | Hook Return Type Location (Pending) |
|------|----------|---------|-------------------------------------|
| useBUsInDivision | hooks/ | Array + loading | types/hooks/hierarchy.ts |
| useProductsInBU | hooks/ | Array + loading | types/hooks/hierarchy.ts |
| useProductItems | hooks/ | Array + loading | types/hooks/hierarchy.ts |
| useChurnData | hooks/ | ChurnMetrics | types/hooks/churn.ts |
| useRiskPredictions | hooks/ | Array + loading | types/hooks/risk.ts |
| useTopCustomers | hooks/ | Array + loading | types/hooks/customer.ts |
| useRevenueMetrics | hooks/ | RevenueMetrics | types/hooks/revenue.ts |
| useMonthlyChurnRate | hooks/ | Array + loading | types/hooks/churn.ts |
| (and 80+ more hooks...) | | | |

---

## 6. Services/Types Validation

**Current State** ✅ VALIDATED:

- [x] services/types/api.ts - Consolidated, no duplicates
- [x] services/types/churn.ts - Domain-specific, clean
- [x] services/types/dimension.ts - Division + DateDimension + dimension models
- [x] services/types/revenue.ts - Revenue-specific types
- [x] services/types/risk.ts - Risk-specific types
- [x] services/types/support.ts - Support-specific types
- [x] services/types/index.ts - Proper barrel export with documentation
- [x] No duplicate exports (TS2308 errors resolved)
- [x] All service files import from correct locations

**Actions Completed**:
- Fixed 8 TS2308 duplicate export errors
- Consolidated types to single source locations
- Updated all import paths in service files
- Removed type re-exports from service layer

---

## 7. Next Steps

**Immediate (Ready to Start)**:
1. Create types/ subdirectory structure (api/, domain/, hooks/, ui/)
2. Create index.ts barrel files for each subdirectory
3. Update types/index.ts to export all subdirectories

**In-Progress**:
4. Inventory all hook return types
5. Document hook type locations
6. Consolidate scattered types from hooks

**Following Phase 1**:
7. Implement Phase 2 (Migrate Services Types) - Already done
8. Implement Phase 3 (Migrate Hook Types)
9. Implement Phase 4 (Organize Domain Types)
10. Implement Phase 5 (UI Component Types)
11. Implement Phase 6 (Verify & Document)

---

## 8. Impact Analysis

### Files to be Created
- src/types/api/index.ts
- src/types/api/churn.ts
- src/types/api/revenue.ts
- src/types/api/risk.ts
- src/types/api/support.ts
- src/types/api/dimension.ts
- src/types/domain/index.ts
- src/types/domain/churn.ts
- src/types/domain/revenue.ts
- src/types/domain/customer.ts
- src/types/domain/risk.ts
- src/types/domain/hierarchy.ts
- src/types/domain/support.ts
- src/types/domain/filters.ts
- src/types/hooks/index.ts
- src/types/hooks/churn.ts
- src/types/hooks/revenue.ts
- src/types/hooks/risk.ts
- src/types/hooks/hierarchy.ts
- src/types/hooks/customer.ts
- src/types/hooks/support.ts
- src/types/ui/index.ts
- src/types/ui/charts.ts
- src/types/ui/tables.ts
- src/types/ui/cards.ts
- src/types/ui/filters.ts
- src/types/ui/layout.ts

### Files to be Updated
- src/types/index.ts (update barrel export)
- Multiple service files (minor import updates)
- Multiple hook files (when moving hook types)

### Backward Compatibility
- types/models/ will be deprecated but can stay during migration
- All imports will continue to work via updated barrel exports
- No breaking changes to external consumers

---

## References

- **TYPE_ORGANIZATION_STRATEGY.md** - Comprehensive strategy document
- **Session 14c** - Top N limits and cache optimization work
- **Session 14** - Race condition fixes and sequential blocking
- **Session 13** - Customer count KPI validation
- **Session 12** - Race condition fixes verification
- **Session 11** - Cache consolidation for churn data
