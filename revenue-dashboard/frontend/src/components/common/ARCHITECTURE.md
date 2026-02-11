> **Document:** Common Components Architecture
> **Created:** 2026-02-10
> **Last Updated:** 2026-02-10 22:40
> **Status:** Active - Reorganized with charts/widgets/layout structure

# Common Components Architecture

## Overview

Production-ready, reusable components organized by type for scalability and clarity.

## 📁 Organized Structure

```
common/
├── charts/              ← Data Visualizations
│   └── RegionDistribution/
│
├── widgets/             ← UI Components
│   ├── KPICard/
│   └── Selector/
│
└── layout/              ← Layout Systems
    └── BentoGrid/
```

**Benefits:**
- ✅ Easy to navigate (organized by purpose)
- ✅ Scales to 50+ components
- ✅ Clear categorization
- ✅ Professional structure

---

## 📊 charts/ - Data Visualizations

**Purpose:** Components that visualize data through graphs, maps, plots

**Current:**
- **RegionDistribution/** - Interactive Europe map with zoom

**Coming Soon (from storage/):**
- RevenueTrend - Line/area chart
- ChurnRisk - Risk visualization
- RevenueScatter - Scatter plot
- TenureHistogram - Histogram
- GeoRiskHeatmap - Geographic heatmap

**When to use charts/:**
- ✅ Primary purpose is showing data patterns
- ✅ Uses visual encoding (colors, positions, shapes)
- ✅ Can have interactive controls (zoom, pan, filters)

---

## 🎨 widgets/ - UI Components

**Purpose:** Interactive UI elements (not primarily data viz)

**Current:**
- **KPICard/** - Metric display with expand/collapse
- **Selector/** - Enhanced dropdown with search

**Coming Soon:**
- MicroBar - Progress indicators
- DataTable - Tabular displays
- StatusBadge - Status indicators

**When to use widgets/:**
- ✅ Focus on UI/UX interaction
- ✅ Display info or enable actions
- ✅ Reusable UI patterns

---

## 📐 layout/ - Layout Systems

**Purpose:** Components that arrange other components

**Current:**
- **BentoGrid/** - 150px unit-based grid system

**Key principle:** Layout components don't have business logic, just arrangement.

---

### 2. **Custom Hooks** (Logic Layer)
Located in: `src/hooks/`

These hooks handle ONLY data fetching and business logic:
- **usePortfolioKPIs** - Portfolio stage KPIs
- **useBUKPIs** - Business Unit stage KPIs
- **useProductKPIs** - Product stage KPIs (to be created)
- **useCustomerKPIs** - Customer stage KPIs (to be created)

**Key principle:** Hooks return data in the format that components expect. No rendering logic here.

---

### 3. **Feature Components** (Composition Layer)
Located in: `src/components/features/StageX/`

These bring together shared components + hooks:

```tsx
// Stage 0 - Portfolio
const TopKPIs = () => {
  const kpis = usePortfolioKPIs();
  return <KPIGrid kpis={kpis} />;
};

// Stage 1 - Business Unit
const TopKPIs = ({ buId }) => {
  const kpis = useBUKPIs({ buId });
  return <KPIGrid kpis={kpis} />;
};
```

**Same design, different data!**

---

## Usage Examples

### Example 1: KPI Cards

```tsx
import { KPIGrid } from '@/components/common/widgets/KPICard';
import { usePortfolioKPIs } from '@/hooks/usePortfolioKPIs';

function PortfolioDashboard() {
  const kpis = usePortfolioKPIs();
  return <KPIGrid kpis={kpis} />;
}
```

### Example 2: Bento Grid Layout

```tsx
import BentoGrid, { BentoGridItem } from '@/components/common/layout/BentoGrid';
import RevenueTrend from './RevenueTrend';
import ChurnRisk from './ChurnRisk';

function Dashboard() {
  return (
    <BentoGrid>
      {/* Wide chart - takes 3 columns */}
      <BentoGridItem size="wide">
        <RevenueTrend />
      </BentoGridItem>

      {/* Small card - takes 1 column */}
      <BentoGridItem size="small">
        <ChurnRisk />
      </BentoGridItem>

      {/* Large card - takes 2x2 */}
      <BentoGridItem size="large">
        <CustomerMap />
      </BentoGridItem>
    </BentoGrid>
  );
}
```

### Example 3: Custom Hook for New Stage

```tsx
// src/hooks/useProductKPIs.ts
import { useMemo } from 'react';
import { KPICardProps } from '@/components/common/widgets/KPICard';

export function useProductKPIs({ productId }: { productId: string }): KPICardProps[] {
  // Fetch product-specific data
  // const { data } = useQuery(['product-kpis', productId], fetchProductKPIs);

  return useMemo(() => [
    {
      id: 'product-mrr',
      label: 'Product MRR',
      value: '$142k',
      trend: '+8.2%',
      trendUp: true,
      icon: DollarSign,
      color: 'emerald',
      chart: <YourChartComponent />
    },
    // ... more KPIs
  ], [productId]);
}
```

---

## Component Sizes (Fixed for Consistency)

### BentoGrid Sizes:
- `small`: 1x1 (250x200px)
- `medium`: 2x1 (500x200px)
- `large`: 2x2 (500x400px)
- `wide`: 3x1 (750x200px)
- `tall`: 1x2 (250x400px)
- `full`: 4x1 (1000x200px)

**Why fixed sizes?**
- Consistent visuals across all stages
- Easier to reason about layouts
- Better responsive behavior
- Prevents "layout shift" issues

---

## Benefits of This Architecture

### 1. **Design Consistency** ✅
Change the KPI design once → updates everywhere automatically

### 2. **Modularity** ✅
Each piece has one job:
- Components = Visual design
- Hooks = Data/logic
- Features = Composition

### 3. **Reusability** ✅
Use same components across all 5 stages with different data

### 4. **Maintainability** ✅
- 6 lines per stage vs 380 lines
- Single source of truth for design
- Easy to test (hooks and components separately)

### 5. **Flexibility** ✅
- Easy to add new stages
- Easy to add new component types
- Easy to swap data sources

---

## Migration Guide

### Migrating Existing Components:

1. **Identify reusable patterns**
   - What parts are the same across stages?
   - What parts are different?

2. **Extract shared component**
   - Create in `src/components/common/`
   - Accept data via props
   - Remove stage-specific logic

3. **Create custom hook**
   - Create in `src/hooks/`
   - Fetch/calculate stage-specific data
   - Return data in component's expected format

4. **Update feature components**
   - Import shared component + hook
   - Compose together
   - Delete old 380-line file 🎉

---

## Next Steps

### Components to Create:
- [ ] `ChartCard` - Shared chart wrapper
- [ ] `MetricCard` - Single metric display
- [ ] `TableCard` - Data table wrapper
- [ ] `MapCard` - Geographic visualization

### Hooks to Create:
- [ ] `useProductKPIs` - Product stage
- [ ] `useSubProductKPIs` - Sub-product stage
- [ ] `useCustomerKPIs` - Customer stage

### Layouts to Standardize:
- [ ] RegionDistribution
- [ ] RevenueTrend
- [ ] ChurnRisk
- [ ] All other charts

---

## Questions?

This architecture follows React best practices:
- **Separation of Concerns** (logic vs presentation)
- **Composition over Inheritance**
- **DRY Principle** (Don't Repeat Yourself)
- **Single Responsibility Principle**

Read more: https://react.dev/learn/reusing-logic-with-custom-hooks
