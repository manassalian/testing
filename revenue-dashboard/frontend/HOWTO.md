# Stage Component Architecture - HOWTO Guide

> **Quick Reference:** How to build/refactor stage components following our architecture
>
> **Created:** 2026-02-11
> **Last Updated:** 2026-02-11

---

## 🎯 Goal

Build stage components that are:
- ✅ **Fast** - Lazy loaded, optimized with hooks
- ✅ **Maintainable** - Separation of concerns (data vs UI)
- ✅ **Reusable** - Shared components across stages
- ✅ **Backend-Ready** - Easy migration to real API

---

## 📋 The Process (5 Steps)

### Step 1: Create Custom Hooks for Data Logic

**Location:** `src/hooks/`

**What:** Extract ALL data fetching/processing logic into custom hooks.

**Example:**
```ts
// src/hooks/useRevenueTrend.ts
import { useMemo } from 'react';
import { MOCK_DATA } from '@mocks/data';

export const useRevenueTrend = () => {
  const data = useMemo(() => {
    // Process mock data here
    return transformedData;
  }, []);

  const derivedMetric = useMemo(() => {
    // Calculate metrics
    return calculatedValue;
  }, [data]);

  return { data, derivedMetric };
};
```

**Key Points:**
- ✅ Use `useMemo` for expensive calculations
- ✅ Add TODO comment for backend migration
- ✅ Export TypeScript types
- ✅ Return ready-to-render data

**TODO Comment Template:**
```ts
/**
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['revenue-trend'],
 *   queryFn: () => api.getRevenueTrend()
 * });
 */
```

---

### Step 2: Refactor Components to Use Hooks

**Before:**
```tsx
const MyChart = () => {
  const data = useMemo(() => {
    // 30 lines of data processing
  }, []);

  return <Chart data={data} />;
};
```

**After:**
```tsx
const MyChart = () => {
  const { data } = useMyChartData();
  return <Chart data={data} />;
};
```

**Benefits:**
- Component is now 3 lines instead of 30
- Data logic is testable separately
- Easy to swap to real backend (change 1 file, not 10)

---

### Step 3: Organize Components by Type

**Structure:**
```
src/components/common/
├── charts/              ← Data visualizations
│   ├── RevenueTrend/
│   ├── ChurnRisk/
│   └── RevenueScatter/
│
├── widgets/             ← UI components
│   ├── KPICard/
│   ├── Selector/
│   └── BusinessUnitCards/
│
└── layout/              ← Layout systems
    └── BentoGrid/
```

**Decision Tree:**
- **charts/** - Shows data patterns (graphs, maps, plots)
- **widgets/** - UI elements (buttons, cards, inputs)
- **layout/** - Arranges other components (grids, containers)

---

### Step 4: Lazy Load Heavy Components

**Why:** Stage0 had 10+ charts loading synchronously → 2-3 second freeze

**Solution:** Lazy load Stage AND individual charts

**A) Lazy Load Stage Component:**
```tsx
// InvestigationView.tsx
import { lazy, Suspense } from 'react';

const Stage0 = lazy(() => import('../Stage0_Portfolio/Stage0_Portfolio'));

const Stage0LoadingSkeleton = () => (
  <div className="animate-pulse">
    {/* Skeleton UI */}
  </div>
);

// In render:
<Suspense fallback={<Stage0LoadingSkeleton />}>
  <Stage0 onBUSelect={onBUSelect} />
</Suspense>
```

**B) Lazy Load Individual Charts:**
```tsx
// Stage0_Portfolio.tsx
import { lazy, Suspense } from 'react';

const RevenueTrend = lazy(() => import('@/components/common/charts/RevenueTrend/RevenueTrend'));
const ChurnRisk = lazy(() => import('@/components/common/charts/ChurnRisk/ChurnRisk'));

const ChartLoader = () => (
  <div className="flex items-center justify-center">
    <div className="animate-bounce">Loading...</div>
  </div>
);

// In render:
<Suspense fallback={<ChartLoader />}>
  <RevenueTrend />
</Suspense>
```

**When to Lazy Load:**
- ✅ Stage entry components
- ✅ Charts with Recharts/D3/maps
- ✅ Any component > 50KB
- ❌ Small UI components (buttons, cards)

---

### Step 5: Compose with BentoGrid

**Use BentoGrid for consistent layouts:**

```tsx
import { BentoGrid, BentoGridItem } from '@/components/common/layout/BentoGrid';

const MyStage = () => {
  return (
    <BentoGrid>
      {/* 6 columns wide, 2 rows tall */}
      <BentoGridItem size="6x2" title="Revenue Trend" showHeader>
        <Suspense fallback={<ChartLoader />}>
          <RevenueTrend />
        </Suspense>
      </BentoGridItem>

      {/* 3 columns wide, 2 rows tall */}
      <BentoGridItem size="3x2" noPadding>
        <BusinessUnitCards />
      </BentoGridItem>
    </BentoGrid>
  );
};
```

**Grid Sizes:** `3x2`, `6x2`, `6x3`, `12x4`, etc.

---

## ✅ Checklist for New Stage

When building a new stage component (e.g., Stage2_Product):

### Data Layer
- [ ] Create hooks in `src/hooks/`
  - [ ] `useProductKPIs.ts`
  - [ ] `useProductMetrics.ts`
  - [ ] etc.
- [ ] Add TODO comments for backend migration
- [ ] Export types from hooks
- [ ] Update `src/hooks/index.ts`

### Component Layer
- [ ] Create/reuse charts in `common/charts/`
- [ ] Create/reuse widgets in `common/widgets/`
- [ ] Refactor components to use hooks (no inline data logic)
- [ ] Remove `useMemo` from components (move to hooks)

### Performance Layer
- [ ] Lazy load stage component in `InvestigationView.tsx`
- [ ] Lazy load heavy charts (Recharts, maps)
- [ ] Wrap in `<Suspense>` with loading skeleton
- [ ] Add `React.memo` to pure components

### Layout Layer
- [ ] Use `BentoGrid` for layout
- [ ] Use consistent grid sizes
- [ ] Add proper spacing/padding

### Verification
- [ ] Component files < 150 lines
- [ ] No inline data processing
- [ ] Back button works smoothly
- [ ] Charts load progressively

---

## 🚀 Quick Command Reference

### Creating a New Hook
```bash
# Template location
cat src/hooks/useRevenueTrend.ts

# Create new hook
touch src/hooks/useMyNewData.ts

# Add to index
echo "export * from './useMyNewData';" >> src/hooks/index.ts
```

### Creating a New Chart
```bash
# Create chart folder
mkdir -p src/components/common/charts/MyChart

# Create files
touch src/components/common/charts/MyChart/MyChart.tsx
touch src/components/common/charts/MyChart/index.ts
```

### Lazy Loading Pattern
```tsx
// Quick copy-paste template
import { lazy, Suspense } from 'react';

const MyComponent = lazy(() => import('./MyComponent'));

const Loader = () => <div className="animate-pulse">Loading...</div>;

// Usage
<Suspense fallback={<Loader />}>
  <MyComponent />
</Suspense>
```

---

## 📊 Real Example: Stage0 Refactoring

### Before (❌ Bad)
- **Lines:** 380+ lines per component
- **Performance:** 2-3 second freeze on back button
- **Maintenance:** Duplicated logic across stages
- **Backend Ready:** Would need to update 10+ files

### After (✅ Good)
- **Lines:** 50 lines per component
- **Performance:** Instant back button, progressive chart loading
- **Maintenance:** Shared components, single hook update
- **Backend Ready:** Change 4 hooks, 0 component changes

### Changes Made:
1. Created 4 hooks:
   - `useRevenueTrend.ts` (53 lines)
   - `useChurnRisk.ts` (58 lines)
   - `useRevenueScatter.ts` (85 lines)
   - `useBusinessUnits.ts` (36 lines)

2. Refactored 4 components:
   - `RevenueTrend.tsx` (150 lines → 110 lines)
   - `ChurnRisk.tsx` (163 lines → 125 lines)
   - `RevenueScatter.tsx` (357 lines → 320 lines)
   - `BusinessUnitCards.tsx` (78 lines → 65 lines)

3. Lazy loaded:
   - Stage0 component
   - 4 heavy charts (RevenueTrend, ChurnRisk, RevenueScatter, RegionDistribution)

**Result:** Back button now instant, charts load progressively

---

## 🎓 Key Principles

### 1. Separation of Concerns
```
Data Logic (hooks/) ← → Presentation (components/)
```

### 2. Composition Over Duplication
```
Same component + Different hook = Different stage
```

### 3. Performance by Default
```
Lazy load → Suspense → Progressive rendering
```

### 4. Backend-Ready Architecture
```
Mock hook → Real hook (1 line change per component: none!)
```

---

## 🔗 Related Docs

- **Architecture Overview:** `src/components/common/ARCHITECTURE.md`
- **BentoGrid Reference:** `src/components/common/layout/BentoGrid/`
- **Hook Examples:** `src/hooks/usePortfolioKPIs.tsx`
- **Frontend Guidelines:** `.claude/skills/frontend-dev-guidelines/`

---

## 🐛 Troubleshooting

### "White screen / Stage won't load" ⚠️ CRITICAL
**Symptom:** Clicking to navigate to a stage shows white screen or blank page

**Root Cause:** Invalid BentoGrid sizes or missing default exports

**Common Errors:**
1. **Invalid BentoGrid size** (most common for Stage1+)
   ```tsx
   // ❌ WRONG - "9x3", "9x4", "8x2" don't exist
   <BentoGridItem size="9x3">...</BentoGridItem>
   <BentoGridItem size="9x4">...</BentoGridItem>

   // ✅ CORRECT - Use valid sizes only
   <BentoGridItem size="6x3">...</BentoGridItem>
   <BentoGridItem size="12x4">...</BentoGridItem>
   ```

2. **Missing/wrong default export in index.ts**
   ```ts
   // ❌ WRONG - Named export when expecting default
   export { default as ComponentName } from './ComponentName';

   // ✅ CORRECT - Default export
   export { default } from './ComponentName';
   ```

**Valid BentoGrid Sizes (REFERENCE):**
- **1-6, 12 columns** supported (not 7, 8, 9, 10, 11)
- **1-4 rows** supported
- Valid examples: `3x2`, `6x3`, `12x4`, `4x4`
- Invalid examples: `9x3` ❌, `8x2` ❌, `5x1` ❌

3. **Component import fails - module not found**
   ```
   Failed to resolve import "@/components/common/charts/MyChart"
   ```
   **Cause:** Missing index.ts or wrong import path
   ```bash
   # Check if index.ts exists
   ls src/components/common/charts/MyChart/index.ts

   # Fix: Create index.ts
   echo 'export { default } from "./MyChart";' > src/components/common/charts/MyChart/index.ts

   # OR: Use full path in import
   lazy(() => import('@/components/common/charts/MyChart/MyChart'))
   ```

**How to Fix:**
```bash
# 1. Check build errors
npm run build 2>&1 | grep -i "error.*BentoSize\|export\|resolve import"

# 2. Fix invalid sizes in Stage component
# Replace 9x3 → 6x3 or 12x3
# Replace 9x4 → 6x4 or 12x4
# Replace 5x2 → 4x2 or 6x2

# 3. Check all index.ts files have correct exports
find src/components -name "index.ts" -exec grep -L "export { default }" {} \;

# 4. Verify component paths exist
# If using: import('@/components/common/charts/MyChart')
# Check: src/components/common/charts/MyChart/index.ts exists

# 5. Test dev server
npm run dev
```

**Prevent This Error:**
- ✅ **ALWAYS check BentoSize type** before using new sizes
- ✅ **Valid columns only:** 1, 2, 3, 4, 6, 12 (NOT 5, 7, 8, 9, 10, 11)
- ✅ **All index.ts must have:** `export { default } from './ComponentName';`
- ✅ **Create index.ts immediately** when moving components to common/storage
- ✅ **Run build before testing** to catch TypeScript errors early
- ✅ **Use full import paths** if index.ts missing (safer during refactoring)

---

### "Back button still slow"
- ✅ Check if Stage component is lazy loaded
- ✅ Check if heavy charts are lazy loaded
- ✅ Verify Suspense boundaries exist
- ✅ Check for synchronous mock data processing

### "Component too complex"
- ✅ Extract data logic to hook
- ✅ Break into smaller components
- ✅ Use composition (BentoGrid + smaller pieces)

### "Hook causing re-renders"
- ✅ Wrap derived values in `useMemo`
- ✅ Wrap callbacks in `useCallback`
- ✅ Check dependency arrays

---

## 📝 Summary

**The Golden Rule:**
> Components should be **dumb** (just render props)
> Hooks should be **smart** (handle all logic)

**The Process:**
1. Create hook with data logic
2. Refactor component to use hook
3. Organize in correct folder (charts/widgets/layout)
4. Lazy load if heavy
5. Compose with BentoGrid

**The Result:**
- Fast, maintainable, backend-ready components
- Consistent design across all stages
- Easy to add new features

---

**Questions?** Check `ARCHITECTURE.md` or ask! 🚀
