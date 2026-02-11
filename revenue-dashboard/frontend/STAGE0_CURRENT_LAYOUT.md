> **Document:** Stage0 Current Layout (150px units)
> **Created:** 2026-02-10
> **Last Updated:** 2026-02-10
> **Status:** Active - Official layout standard

# 📐 Stage0 Portfolio - Current Layout

## ⚙️ Grid Settings

- **Unit Height:** 150px ✨ (OFFICIAL)
- **Grid:** 12 columns
- **Gap:** 24px (gap-6)

---

## 🎨 Visual Layout

```
┌─────────────────────────────────┬─────────────┬─────────────┐
│                                 │             │             │
│   Revenue Trend                 │  Business   │  Churn Risk │
│   6x2 (50% × 300px)            │  Units      │  3x2        │
│                                 │  3x2        │             │
│                                 │  300px      │  300px      │
├─────────────────────────────────┴─────────────┴─────────────┤
│                                 │                           │
│   Revenue vs Churn              │   Region Distribution     │
│   6x3 (50% × 450px)            │   6x3 (50% × 450px)      │
│                                 │                           │
│                                 │                           │
│                                 │                           │
└─────────────────────────────────┴───────────────────────────┘
```

---

## 📊 Component Specifications

| Component | Size | Width | Height | Use |
|-----------|------|-------|--------|-----|
| **Revenue Trend** | `6x2` | 50% | **300px** | Line/area chart |
| **Business Units** | `3x2` | 25% | **300px** | Card grid (no padding) |
| **Churn Risk** | `3x2` | 25% | **300px** | Risk visualization |
| **Revenue vs Churn** | `6x3` | 50% | **450px** | Scatter plot |
| **Region Distribution** | `6x3` | 50% | **450px** | Pie/donut chart |

---

## 🔧 Component Fit Improvements

### Fixed Issues:

1. ✅ **Reduced padding** - `p-6` → `p-4` (less wasted space)
2. ✅ **Added `noPadding` prop** - Components like BusinessUnitCards handle own spacing
3. ✅ **Flexbox containers** - Charts fill available space properly
4. ✅ **Reduced header padding** - Cleaner look

### How Components Fit Now:

```tsx
// Components with headers - Auto-managed padding
<BentoGridItem size="6x2" title="Revenue Trend" showHeader>
  <div className="flex-1">
    <Chart />  {/* Fills remaining space */}
  </div>
</BentoGridItem>

// Components without headers - No padding
<BentoGridItem size="3x2" noPadding>
  <BusinessUnitCards />  {/* Handles own padding */}
</BentoGridItem>
```

---

## 📐 Layout Math

### Row 1 (2 units = 300px):
```
6 cols + 3 cols + 3 cols = 12 cols ✓
All 300px tall (uniform) ✓
```

### Row 2 (3 units = 450px):
```
6 cols + 6 cols = 12 cols ✓
All 450px tall (uniform) ✓
```

**Total Grid Height:** ~750px (+ gaps)

---

## ✨ Benefits of 150px Units

### Compared to 200px:

| Metric | 200px | 150px | Improvement |
|--------|-------|-------|-------------|
| **Row 1 (x2)** | 400px | 300px | -100px ⬇️ |
| **Row 2 (x3)** | 600px | 450px | -150px ⬇️ |
| **Total** | ~1000px | ~750px | **-25%** ⬇️ |
| **Scrolling** | More | Less | ✅ Better |
| **Density** | Lower | Higher | ✅ More info |

---

## 🎯 When to Use Each Size

### With 150px Units:

**6x2 (300px)** - Good for:
- ✅ Simple line charts
- ✅ Bar charts
- ✅ Card grids
- ✅ Small tables

**6x3 (450px)** - Good for:
- ✅ Complex charts (scatter, heatmap)
- ✅ Maps
- ✅ Detailed visualizations
- ✅ Large data tables

**6x4 (600px)** - Good for:
- ✅ Hero charts
- ✅ Featured content
- ✅ Complex maps
- ✅ Multi-chart dashboards

---

## 💻 Current Code

```tsx
<BentoGrid>
  {/* Row 1: All 300px tall */}
  <BentoGridItem size="6x2" title="Revenue Trend" showHeader>
    <RevenueTrend />
  </BentoGridItem>

  <BentoGridItem size="3x2" noPadding>
    <BusinessUnitCards />
  </BentoGridItem>

  <BentoGridItem size="3x2" title="Churn Risk" showHeader>
    <ChurnRisk />
  </BentoGridItem>

  {/* Row 2: All 450px tall */}
  <BentoGridItem size="6x3" title="Revenue vs Churn" showHeader>
    <RevenueScatter />
  </BentoGridItem>

  <BentoGridItem size="6x3" noPadding>
    <RegionDistribution />
  </BentoGridItem>
</BentoGrid>
```

---

## 🔄 To Revert to 200px

If you want to go back:

**Tell me:** "revert to 200px"

**I'll change:**
1. `auto-rows-[150px]` → `auto-rows-[200px]`
2. All SIZE_MAP heights (+50px to each)
3. Documentation

**Takes 1 minute!**

---

## ✅ Summary

**Official Standard:** 150px per unit
**Current Layout:** 6x2, 3x2, 3x2 (row 1) + 6x3, 6x3 (row 2)
**Total Height:** ~750px
**Status:** Production ready!

Components should now fit properly within boxes. Check it out! 🎉
