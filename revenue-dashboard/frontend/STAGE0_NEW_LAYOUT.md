# Stage0 Portfolio - New Bento Grid Layout

> **Document:** Stage0 Layout Documentation
> **Created:** 2026-02-10
> **Last Updated:** 2026-02-10
> **Status:** Active

---

## ✅ Migration Complete!

Stage0 Portfolio now uses the **new Bento Grid system** with unit-based sizing.

---

## 📐 New Layout Structure

### Grid Configuration:
- **System:** 12-column Bento Grid
- **Unit:** 1 row = 200px
- **Gap:** 6 (24px between components)

---

## 🎨 Visual Layout

```
┌──────────────────────────────────────────────────────────────┐
│  KPI Cards Row (using modular KPICard + KPIGrid)             │
│  [3x1] [3x1] [3x1] [3x1] (from new modular system)           │
└──────────────────────────────────────────────────────────────┘

┌─────────────────────────────────┬─────────────┬─────────────┐
│                                 │             │             │
│   Revenue Trend                 │  Business   │  Churn Risk │
│   6x2 (50% × 400px)            │  Unit Cards │  3x2        │
│                                 │  3x2        │             │
│                                 │             │             │
├─────────────────────────────────┴─────────────┴─────────────┤
│                                 │                           │
│   Revenue vs Churn Risk         │   Region Distribution     │
│   6x3 (50% × 600px)            │   6x3 (50% × 600px)      │
│                                 │                           │
│                                 │                           │
│                                 │                           │
└─────────────────────────────────┴───────────────────────────┘
```

---

## 📊 Component Sizes

| Component | Size | Dimensions | Description |
|-----------|------|------------|-------------|
| **KPI Cards** | `flex-1` | Auto width × 80px min | 6 cards in flex row |
| **Revenue Trend** | `6x2` | 50% width × 400px | Main chart |
| **Business Unit Cards** | `3x2` | 25% width × 400px | Interactive cards |
| **Churn Risk** | `3x2` | 25% width × 400px | Risk visualization |
| **Revenue vs Churn** | `6x3` | 50% width × 600px | Scatter plot ✨ |
| **Region Distribution** | `6x3` | 50% width × 600px | Pie/Donut chart ✨ |

**✨ = Upgraded to 6x3** (50% wider, 600px tall for better visibility)

---

## 🔄 Changes Made

### Before (OLD System):
```tsx
<div className="grid grid-cols-4 gap-6">
  <div className="col-span-2">Revenue Trend</div>
  <div className="col-span-1">Business Units</div>
  // Manual sizing, inconsistent heights
</div>
```

### After (NEW System):
```tsx
<BentoGrid>
  <BentoGridItem size="6x2">Revenue Trend</BentoGridItem>
  <BentoGridItem size="3x2">Business Units</BentoGridItem>
  <BentoGridItem size="6x3">Revenue vs Churn</BentoGridItem>
  <BentoGridItem size="6x3">Region Distribution</BentoGridItem>
</BentoGrid>
```

**Benefits:**
- ✅ Clear, unit-based sizing (`6x3` = everyone understands)
- ✅ Consistent with design system
- ✅ Easy to modify (just change size prop)
- ✅ Professional standard

---

## 📏 Responsive Behavior

### Desktop (lg+): 12 columns
```
[6 cols][3 cols][3 cols]  ← Row 1
[6 cols   ][6 cols   ]    ← Row 2
```

### Tablet (md): 6 columns
```
[6 cols   ]               ← Revenue Trend (full width)
[3 cols][3 cols]          ← Business Units + Churn
[6 cols   ]               ← Revenue vs Churn (full width)
[6 cols   ]               ← Region Distribution (full width)
```

### Mobile: 1 column
```
[12 cols]  ← All components stack vertically
[12 cols]
[12 cols]
[12 cols]
[12 cols]
```

---

## 🎯 Component Details

### 1. Revenue Trend (6x2)
- **Type:** Line/Area chart
- **Purpose:** Show monthly revenue over time
- **Features:** Year selector dropdown
- **Location:** storage/components/RevenueTrend

### 2. Business Unit Cards (3x2)
- **Type:** Interactive card grid
- **Purpose:** Navigate to BU details
- **Features:** Click to drill down
- **Location:** storage/components/BusinessUnitCards

### 3. Churn Risk (3x2)
- **Type:** Risk visualization
- **Purpose:** Show churn probability distribution
- **Features:** Interactive hover
- **Location:** storage/components/ChurnRisk

### 4. Revenue vs Churn Risk (6x3) ✨
- **Type:** Scatter plot
- **Purpose:** Correlation between revenue and churn
- **Size:** Upgraded to 6x3 for better visibility
- **Location:** storage/components/RevenueScatter

### 5. Region Distribution (6x3) ✨
- **Type:** Pie/Donut chart
- **Purpose:** Geographic revenue breakdown
- **Size:** Upgraded to 6x3 for better visibility
- **Location:** storage/components/RegionDistribution

---

## 💻 Code Structure

### Stage0_Portfolio.tsx
```tsx
import TopKPIs from './TopKPIs/TopKPIs';
import AnalyticsBentoGrid from '@/components/storage/components/AnalyticsBentoGrid';

const Stage0Portfolio = ({ onBUSelect }) => (
  <div>
    <TopKPIs />                              {/* New modular KPIs */}
    <AnalyticsBentoGrid onBUSelect={onBUSelect} />  {/* New Bento Grid */}
  </div>
);
```

### AnalyticsBentoGrid.tsx
```tsx
import BentoGrid, { BentoGridItem } from '@/components/common/BentoGrid';

const AnalyticsBentoGrid = ({ onBUSelect }) => (
  <BentoGrid>
    <BentoGridItem size="6x2" title="Revenue Trend" showHeader>
      <RevenueTrend />
    </BentoGridItem>
    <BentoGridItem size="3x2">
      <BusinessUnitCards onBUSelect={onBUSelect} />
    </BentoGridItem>
    <BentoGridItem size="3x2" title="Churn Risk" showHeader>
      <ChurnRisk />
    </BentoGridItem>
    <BentoGridItem size="6x3" title="Revenue vs Churn Risk" showHeader>
      <RevenueScatter />
    </BentoGridItem>
    <BentoGridItem size="6x3">
      <RegionDistribution />
    </BentoGridItem>
  </BentoGrid>
);
```

---

## 🔧 Customization Options

### Want to change sizes?

```tsx
// Make Revenue Trend taller
<BentoGridItem size="6x3" ...>  // Was 6x2

// Make Business Units wider
<BentoGridItem size="4x2" ...>  // Was 3x2

// Make Region Distribution even taller
<BentoGridItem size="6x4" ...>  // Was 6x3
```

**Just change the size prop!** No CSS classes to edit.

---

## 📊 Total Space Usage

### Row 1 (2 units = 400px):
- Revenue Trend: 6 cols
- Business Units: 3 cols
- Churn Risk: 3 cols
- **Total:** 12 cols ✅

### Row 2 (3 units = 600px):
- Revenue vs Churn: 6 cols
- Region Distribution: 6 cols
- **Total:** 12 cols ✅

**Perfect alignment!**

---

## ✅ Benefits of New System

### Before:
- ❌ Manual col-span classes
- ❌ Inconsistent heights
- ❌ Hard to modify
- ❌ No standard

### After:
- ✅ Unit-based sizing (`6x3`)
- ✅ Consistent 200px units
- ✅ Easy to modify
- ✅ Professional standard

---

## 🚀 Next Steps

### All Stage0 components are now in storage:
1. **RegionDistribution** - Ready to redesign
2. **RevenueTrend** - Ready to redesign
3. **ChurnRisk** - Ready to redesign
4. **RevenueScatter** - Ready to redesign
5. **BusinessUnitCards** - Ready to redesign

**Pick one and let's design it!** 🎨

---

## 📝 Notes

- AnalyticsBentoGrid is still in `storage/` because individual components need redesign
- Once all 5 components are finalized, we can move the grid to `common/` or integrate directly into Stage0_Portfolio
- The 6x3 size for bottom charts provides 50% more vertical space (600px vs 400px)

---

**Stage0 is now using the professional Bento Grid system!** ✨
