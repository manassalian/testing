# Type Organization Strategy - Comprehensive Guide

## Current State Analysis

### Problem
Types are scattered across the codebase in inconsistent locations:
- **Services** (services/types/) - Backend API types (snake_case)
- **Hooks** (hooks/**/*.ts) - Many custom hook types defined inline
- **Components** (components/**/*.tsx) - Component-specific types mixed with logic
- **Frontend Types** (types/) - Incomplete centralization
- **Config** (config/) - Configuration constants with types
- **Mapper** (services/mapper/) - Utility types

**Issues:**
- ❌ No single source of truth for types
- ❌ Duplicate type definitions across files
- ❌ Inconsistent naming conventions
- ❌ Difficult to find where types are defined
- ❌ Hard to reuse types across features
- ❌ Mixing concerns (types + logic/constants)

---

## Proposed Architecture

### Layer 1: Backend API Types (Snake_case)
```
services/types/
├── index.ts                    # Central export barrel
├── api.ts                      # Generic API types (ApiResponse, PaginatedResponse, etc.)
├── support.ts                  # Support/Case API types
├── revenue.ts                  # Revenue metrics API types
├── churn.ts                    # Churn analysis API types
├── risk.ts                     # Risk analysis API types
├── dimension.ts                # Dimension table types
└── [domain].ts                 # Domain-specific backend types
```

**Rules:**
- Only snake_case property names (matching backend API)
- Organize by domain/feature (not by type category)
- Include API request/response types and filters
- Export from services/types/index.ts barrel

### Layer 2: Frontend Domain Types (camelCase)
```
types/
├── index.ts                    # Central export barrel
├── api/                        # Frontend API contracts
│   ├── churn.ts               # Churn API response types (frontend normalized)
│   ├── revenue.ts             # Revenue API response types
│   ├── risk.ts                # Risk API response types
│   └── index.ts               # Barrel export
├── domain/                     # Business domain types
│   ├── churn.ts               # Churn analysis domain types
│   ├── revenue.ts             # Revenue domain types
│   ├── customer.ts            # Customer domain types
│   ├── risk.ts                # Risk analysis types
│   ├── hierarchy.ts           # Product/BU hierarchy types
│   └── index.ts               # Barrel export
├── ui/                         # UI component prop types
│   ├── charts.ts              # Chart component types
│   ├── tables.ts              # Table component types
│   ├── cards.ts               # Card component types
│   └── index.ts               # Barrel export
├── hooks/                      # Hook return types
│   ├── churn.ts               # Churn hook types
│   ├── revenue.ts             # Revenue hook types
│   ├── hierarchy.ts           # Hierarchy hook types
│   └── index.ts               # Barrel export
├── store/                      # Zustand store types
│   ├── churn.ts               # Churn store types
│   └── index.ts               # Barrel export
└── [feature].ts               # Feature-specific types
```

**Rules:**
- Only camelCase property names
- Organize by domain (churn, revenue, risk, hierarchy, customer, support)
- Separate API contracts from domain logic
- Separate UI prop types from business types
- Clear naming: input types suffix with Params/Request, output types with Response/Result
- Export everything from types/index.ts barrel

### Layer 3: Hook Return Types (In Hook Files)
```
hooks/
├── churn/
│   ├── useChurnData.ts
│   ├── useChurnTimeline.ts
│   └── index.ts
└── [domain]/
    └── [hook].ts
```

**Rules:**
- Define hook-specific return types ONLY in hook file
- Name convention: `use[Feature][Operation]Result` or `use[Feature][Operation]Data`
- Keep minimal - only what that hook returns
- Export from domain index.ts barrel
- DO NOT define component prop types in hooks
- DO NOT define API types in hooks

### Layer 4: Component Prop Types (In Component Files)
```
components/
├── common/
│   ├── charts/
│   │   └── [Chart]/
│   │       ├── [Chart].tsx      # Props interface inside file
│   │       └── index.ts
│   └── widgets/
│       └── [Widget]/
│           ├── [Widget].tsx      # Props interface inside file
│           └── index.ts
└── features/
    └── [Feature]/
        ├── [Component].tsx       # Props interface inside file
        └── index.ts
```

**Rules:**
- Define component props ONLY in component file
- Name convention: `[Component]Props`
- Do NOT export prop types (internal to component)
- Keep props focused and minimal

### Layer 5: Mapper Types (In Mapper Files)
```
services/mapper/
├── churn.ts                    # Churn mapper with input/output types
├── revenue.ts                  # Revenue mapper with input/output types
└── [domain].ts
```

**Rules:**
- Mappers are implementation utilities
- Do NOT export mapper types from services/index.ts
- Use types from services/types (input) and types (output)
- Document transformation logic in mapper files

---

## Type Naming Conventions

### API Request Types
- Suffix: `Request` or `Params`
- Example: `ChurnMetricsRequest`, `RevenueFilterParams`
- Location: `services/types/[domain].ts`

### API Response Types
- Suffix: `Response` or `ApiResponse`
- Example: `ChurnMetricsResponse`, `RevenueDataResponse`
- Location: `services/types/[domain].ts`

### API Filters
- Suffix: `Filter`
- Example: `ChurnFilter`, `RevenueFilter`
- Location: `services/types/[domain].ts`

### Hook Return Types
- Pattern: `use[Feature][Operation]Result` or `use[Feature][Operation]Data`
- Example: `useChurnDataResult`, `useRevenueTimelineData`
- Location: Hook file that defines it
- Export from: `hooks/[domain]/index.ts`

### Hook Return Interface Fields
- Results should have: `data`, `isLoading`, `error`
- Data interface: `[Domain]Data` or `[Domain][Operation]Point`
- Example: `ChurnData`, `RevenueTimelinePoint`
- Location: `types/hooks/[domain].ts`

### Component Prop Types
- Suffix: `Props`
- Example: `ChartProps`, `TableRowProps`
- Location: Component file (internal, no export)

### Domain Types
- No suffix needed
- Example: `ChurnMetric`, `RevenueBreakdown`, `RiskScore`
- Location: `types/domain/[domain].ts`

### UI Props (reusable)
- Suffix: `Props`
- Example: `ChartContainerProps`, `KPICardProps`
- Location: `types/ui/[component-type].ts`
- Export: YES (reused across components)

---

## Migration Path (Phased Approach)

### Phase 1: Establish Foundation (Week 1)
- [x] Create complete types/ directory structure
- [x] Consolidate services/types structure
- [x] Fix duplicate exports (already done)
- [ ] Document all existing types and their locations

### Phase 2: Migrate Services Types (Week 2)
- [ ] Audit all services/types files
- [ ] Organize by domain (already mostly done)
- [ ] Add missing API types
- [ ] Create comprehensive services/types/index.ts

### Phase 3: Migrate Hook Types (Week 3)
- [ ] Extract hook return types from services to types/hooks/
- [ ] Standardize naming (Result/Data suffix)
- [ ] Create types/hooks/index.ts barrel
- [ ] Update all hook imports

### Phase 4: Organize Domain Types (Week 4)
- [ ] Create types/domain/ structure
- [ ] Move business logic types to domain
- [ ] Consolidate duplicate domain types
- [ ] Create types/domain/index.ts barrel

### Phase 5: UI Component Types (Week 5)
- [ ] Identify shared component prop types
- [ ] Move to types/ui/
- [ ] Document component APIs
- [ ] Create types/ui/index.ts barrel

### Phase 6: Verify & Document (Week 6)
- [ ] Audit all type locations
- [ ] Create type import guide
- [ ] Document naming conventions
- [ ] Create TS configuration for path validation

---

## Directory Structure (Target State)

```
frontend/src/
├── services/
│   ├── types/
│   │   ├── index.ts           # Barrel: exports all backend API types
│   │   ├── api.ts             # ApiResponse, PaginatedResponse, etc.
│   │   ├── support.ts         # Support/Case types
│   │   ├── revenue.ts         # Revenue API types
│   │   ├── churn.ts           # Churn API types
│   │   ├── risk.ts            # Risk API types
│   │   └── dimension.ts        # Dimension types
│   ├── mapper/
│   │   ├── churn.ts           # Churn mappers (no exported types)
│   │   ├── revenue.ts         # Revenue mappers (no exported types)
│   │   └── [domain].ts
│   ├── churn.ts               # Churn API functions
│   ├── revenue.ts             # Revenue API functions
│   ├── [domain].ts
│   └── index.ts               # Service exports (no mappers, no duplicate types)
│
├── types/
│   ├── index.ts               # Barrel: exports everything (organized carefully)
│   ├── api/
│   │   ├── index.ts           # Normalized API response types
│   │   ├── churn.ts           # Churn API (frontend normalized)
│   │   ├── revenue.ts         # Revenue API (frontend normalized)
│   │   └── [domain].ts
│   ├── domain/
│   │   ├── index.ts           # Business domain types
│   │   ├── churn.ts           # Churn domain logic
│   │   ├── revenue.ts         # Revenue domain logic
│   │   ├── customer.ts        # Customer domain logic
│   │   ├── risk.ts            # Risk domain logic
│   │   ├── hierarchy.ts       # Hierarchy/navigation types
│   │   └── [feature].ts
│   ├── hooks/
│   │   ├── index.ts           # All hook return types
│   │   ├── churn.ts           # Churn hook results
│   │   ├── revenue.ts         # Revenue hook results
│   │   ├── hierarchy.ts       # Hierarchy hook results
│   │   └── [domain].ts
│   ├── ui/
│   │   ├── index.ts           # All reusable UI prop types
│   │   ├── charts.ts          # Chart prop types
│   │   ├── tables.ts          # Table prop types
│   │   ├── cards.ts           # Card prop types
│   │   └── [component].ts
│   └── store/
│       ├── index.ts           # All store types
│       ├── churn.ts           # Churn store state
│       └── [store].ts
│
├── hooks/
│   ├── [domain]/
│   │   ├── use[Hook].ts       # Define hook + its return interface
│   │   └── index.ts           # Barrel export
│   └── index.ts               # Central export barrel
│
├── components/
│   ├── common/
│   │   ├── charts/            # Define ChartProps inline
│   │   ├── widgets/           # Define WidgetProps inline
│   │   └── layout/            # Define LayoutProps inline
│   └── features/
│       └── [Feature]/         # Define ComponentProps inline
│
├── store/
│   ├── [domain]/
│   │   ├── store.ts           # Zustand store
│   │   └── index.ts
│   └── index.ts               # Central export barrel
│
└── config/
    ├── churnDefinition.ts     # Constants (no type exports)
    └── index.ts
```

---

## Type Import Hierarchy

```
Component (uses props defined inline)
    ↓
    Uses hooks from @/hooks/
        ↓
        Returns data typed with types/hooks/[domain].ts

Component receives hooks data
    ↓
    Displays with UI components using types/ui/[component].ts

Hooks use services
    ↓
    Call API functions from @/services/[domain].ts
        ↓
        Return data typed with services/types/[domain].ts
        ↓
        Mapper transforms to types/domain/[domain].ts or types/api/[domain].ts
            ↓
            Returns to hook (types/hooks/[domain].ts result)
```

---

## Key Principles

### 1. Single Source of Truth
- Each type defined in EXACTLY ONE location
- No duplicates across files
- Use barrel exports for organization

### 2. Clear Layer Boundaries
```
Layer 1 (Backend): services/types/ → snake_case → as-is from API
Layer 2 (Mapper):  services/mapper/ → transforms →
Layer 3 (Frontend): types/ → camelCase → organized by domain
Layer 4 (Hooks):   hooks/ → returns typed result →
Layer 5 (Render):  components/ → props inline → rendered
```

### 3. Import Rules
- **Never import types FROM hooks** (they're not a type library)
- **Never import types FROM components** (props are internal)
- **Always import from types/** for reusable types
- **Always import from services/types/** for API contracts
- **Hook return types in types/hooks/** (not in hook file)

### 4. Naming Clarity
- **Backend types**: Suffix with Response, Request, Filter, etc.
- **Frontend types**: Domain-focused, no suffix for domain objects
- **Hook types**: Suffix with Result, Data, Point (temporal data)
- **Component types**: Suffix with Props, only in component file
- **Constants**: snake_case or CONSTANT_CASE, not types

### 5. Organization by Domain, Not Type
- ✅ types/domain/churn.ts (all churn-related types)
- ✅ types/domain/revenue.ts (all revenue-related types)
- ❌ types/responses/ (scattered, hard to find)
- ❌ types/requests/ (scattered, scattered logic)

---

## Implementation Checklist

### For Each Domain (churn, revenue, risk, hierarchy, customer, support):

- [ ] **services/types/[domain].ts**
  - [ ] API Request types
  - [ ] API Response types
  - [ ] Filter types
  - [ ] All needed types from API

- [ ] **types/domain/[domain].ts**
  - [ ] Mapped versions of API types (camelCase)
  - [ ] Calculated/derived types
  - [ ] Business logic types
  - [ ] KPI calculation types

- [ ] **types/hooks/[domain].ts**
  - [ ] Hook return result interfaces
  - [ ] Data point types (timeline data, lists, etc.)
  - [ ] Loading/error structures

- [ ] **hooks/[domain]/index.ts**
  - [ ] Barrel export all hooks
  - [ ] No type exports (types in types/hooks/)

- [ ] **services/mapper/[domain].ts**
  - [ ] Map from services/types to types/domain
  - [ ] Map from types/domain to UI ready
  - [ ] No type exports (they're implementation details)

---

## Tools & Validation

### TypeScript Configuration
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/types/*": ["src/types/*"],
      "@/services/*": ["src/services/*"],
      "@/hooks/*": ["src/hooks/*"],
      "@/components/*": ["src/components/*"]
    }
  }
}
```

### Linting Rules to Add
- No `any` types in exported interfaces
- Types must have clear documentation
- Service types must be in services/types/
- Component props must be in component files only
- Hook return types must be in types/hooks/

---

## Benefits of This Strategy

✅ **Single source of truth** - Each type defined once
✅ **Maintainability** - Clear structure, easy to find types
✅ **Reusability** - Types centralized by domain
✅ **Type safety** - Proper layer boundaries
✅ **Scalability** - Adding new features is systematic
✅ **Developer experience** - Clear imports, predictable locations
✅ **Testing** - Easy to mock types
✅ **Documentation** - Self-documenting type organization

---

## Example: Churn Feature Complete Organization

### 1. Backend API Types
**services/types/churn.ts**
```typescript
export interface ChurnMetricResponse {
  churned_customers: number;
  active_customers: number;
  churn_rate_percent: number;
  // ... snake_case from backend
}

export interface ChurnFilter {
  Month?: number[];
  Division?: string[];
  // ... snake_case filter criteria
}

export interface ChurnRequest {
  filters?: ChurnFilter;
  // ... snake_case request body
}
```

### 2. Frontend Domain Types
**types/domain/churn.ts**
```typescript
export interface ChurnMetric {
  churnedCustomers: number;
  activeCustomers: number;
  churnRatePercent: number;
  // ... camelCase, business logic
}

export interface ChurnFilter {
  month?: number[];
  division?: string[];
  // ... camelCase, reusable filter
}
```

### 3. Hook Return Types
**types/hooks/churn.ts**
```typescript
export interface UseChurnDataResult {
  data: ChurnMetric;
  isLoading: boolean;
  error: Error | null;
}

export interface ChurnTimelinePoint {
  month: string;
  churnRate: number;
  // ... individual data point
}
```

### 4. Hook Implementation
**hooks/churn/useChurnData.ts**
```typescript
import { ChurnMetric } from '@/types/domain/churn';
import { UseChurnDataResult } from '@/types/hooks/churn';

export function useChurnData(): UseChurnDataResult {
  // implementation
  return { data, isLoading, error };
}
```

### 5. Component Usage
**components/common/charts/ChurnChart.tsx**
```typescript
interface ChurnChartProps {
  metric: ChurnMetric;
  onUpdate?: () => void;
}

export function ChurnChart({ metric, onUpdate }: ChurnChartProps) {
  // render using types from props
}
```

---

## Notes

- This strategy eliminates duplicate exports (already fixed)
- This strategy provides clear import paths (@ alias usage)
- This strategy enables team scalability
- This strategy makes refactoring safer
- Migration happens incrementally, no breaking changes

