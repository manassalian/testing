> **Document:** Bento Grid Reference Guide
> **Created:** 2026-02-10
> **Last Updated:** 2026-02-10
> **Status:** Active

# 📐 Bento Grid Reference Guide

## Unit System

- **Grid:** 12 columns wide
- **Unit Height:** 1 unit = 200px
- **Size Format:** `{columns}x{rows}` (e.g., `3x2` = 3 columns × 2 rows)

---

## 🎯 All Available Sizes

### Small Sizes (1 row = 200px)

```
┌─────┐  1x1  - Tiny square (8.33% width)
│  1  │
└─────┘

┌──────────┐  2x1  - Small horizontal (16.67% width)
│    2     │
└──────────┘

┌───────────────┐  3x1  - Medium horizontal (25% width)
│      3        │
└───────────────┘

┌────────────────────┐  4x1  - Wide horizontal (33.33% width)
│         4          │
└────────────────────┘

┌─────────────────────────────┐  6x1  - Extra wide (50% width)
│              6              │
└─────────────────────────────┘

┌──────────────────────────────────────────────────┐  12x1 - Full width
│                      12                          │
└──────────────────────────────────────────────────┘
```

### Medium Sizes (2 rows = 400px)

```
┌─────┐
│  1  │  1x2  - Tall narrow
│     │
└─────┘

┌──────────┐
│    2     │  2x2  - Medium square
│          │
└──────────┘

┌───────────────┐
│      3        │  3x2  - Medium rectangle
│               │
└───────────────┘

┌────────────────────┐
│         4          │  4x2  - Wide rectangle
│                    │
└────────────────────┘

┌─────────────────────────────┐
│              6              │  6x2  - Extra wide rectangle
│                             │
└─────────────────────────────┘

┌──────────────────────────────────────────────────┐
│                      12                          │  12x2 - Full width medium
│                                                  │
└──────────────────────────────────────────────────┘
```

### Large Sizes (3 rows = 600px)

```
┌──────────┐
│    2     │
│          │  2x3  - Tall
│          │
└──────────┘

┌───────────────┐
│      3        │
│               │  3x3  - Large square
│               │
└───────────────┘

┌────────────────────┐
│         4          │
│                    │  4x3  - Large rectangle
│                    │
└────────────────────┘

┌─────────────────────────────┐
│              6              │
│                             │  6x3  - Extra large
│                             │
└─────────────────────────────┘

┌──────────────────────────────────────────────────┐
│                      12                          │
│                                                  │  12x3 - Full width tall
│                                                  │
└──────────────────────────────────────────────────┘
```

### Extra Large (4 rows = 800px)

```
┌───────────────┐
│      3        │
│               │
│               │  3x4  - Very tall
│               │
└───────────────┘

┌────────────────────┐
│         4          │
│                    │
│                    │  4x4  - Extra large square
│                    │
└────────────────────┘

┌─────────────────────────────┐
│              6              │
│                             │
│                             │  6x4  - Massive
│                             │
└─────────────────────────────┘

┌──────────────────────────────────────────────────┐
│                      12                          │
│                                                  │
│                                                  │  12x4 - Full width extra tall
│                                                  │
└──────────────────────────────────────────────────┘
```

---

## 📊 Common Use Cases

### Dashboard Layouts

#### **Layout 1: Classic Dashboard**
```tsx
<BentoGrid>
  <BentoGridItem size="12x1">Header/KPIs</BentoGridItem>
  <BentoGridItem size="6x2">Main Chart</BentoGridItem>
  <BentoGridItem size="3x2">Side Stats</BentoGridItem>
  <BentoGridItem size="3x2">Side Graph</BentoGridItem>
  <BentoGridItem size="4x2">Detail Table</BentoGridItem>
  <BentoGridItem size="4x2">More Data</BentoGridItem>
  <BentoGridItem size="4x2">Actions</BentoGridItem>
</BentoGrid>
```

**Visual:**
```
┌────────────────────────────────────────────────┐
│           KPI Row (12x1)                       │
├───────────────────────────┬────────┬───────────┤
│                           │ Stats  │  Graph    │
│   Main Chart (6x2)        │ (3x2)  │  (3x2)    │
│                           │        │           │
│                           │        │           │
├───────────────┬───────────┴────────┴───────────┤
│  Detail (4x2) │  More (4x2) │ Actions (4x2)    │
│               │             │                  │
└───────────────┴─────────────┴──────────────────┘
```

#### **Layout 2: Analytics Focus**
```tsx
<BentoGrid>
  <BentoGridItem size="8x3">Large Chart</BentoGridItem>
  <BentoGridItem size="4x3">Metrics</BentoGridItem>
  <BentoGridItem size="3x2">Card 1</BentoGridItem>
  <BentoGridItem size="3x2">Card 2</BentoGridItem>
  <BentoGridItem size="3x2">Card 3</BentoGridItem>
  <BentoGridItem size="3x2">Card 4</BentoGridItem>
</BentoGrid>
```

#### **Layout 3: Grid of Cards**
```tsx
<BentoGrid>
  <BentoGridItem size="3x2">Card 1</BentoGridItem>
  <BentoGridItem size="3x2">Card 2</BentoGridItem>
  <BentoGridItem size="3x2">Card 3</BentoGridItem>
  <BentoGridItem size="3x2">Card 4</BentoGridItem>
  <BentoGridItem size="3x2">Card 5</BentoGridItem>
  <BentoGridItem size="3x2">Card 6</BentoGridItem>
  <BentoGridItem size="3x2">Card 7</BentoGridItem>
  <BentoGridItem size="3x2">Card 8</BentoGridItem>
</BentoGrid>
```

---

## 💡 Recommended Sizes by Content Type

### Charts & Graphs
- **Small chart:** `3x2` or `4x2`
- **Medium chart:** `6x2` or `4x3`
- **Large chart:** `6x3`, `8x3`, or `12x3`
- **Featured chart:** `12x4`

### KPIs & Metrics
- **Single KPI:** `2x1` or `3x1`
- **KPI row:** `12x1` (contains multiple small KPIs)
- **KPI card with detail:** `3x2`

### Data Tables
- **Small table:** `4x2` or `6x2`
- **Medium table:** `6x3` or `8x3`
- **Large table:** `12x3` or `12x4`

### Maps
- **Small map:** `4x2` or `6x2`
- **Large map:** `6x3` or `8x3`
- **Full map:** `12x3` or `12x4`

### Cards/Widgets
- **Tiny widget:** `1x1` or `2x1`
- **Small card:** `2x2` or `3x2`
- **Medium card:** `4x2`
- **Large card:** `4x3` or `6x3`

---

## 🎨 Usage Examples

### Example 1: Revenue Dashboard

```tsx
import BentoGrid, { BentoGridItem } from '@/components/common/layout/BentoGrid';

function RevenueDashboard() {
  return (
    <BentoGrid>
      {/* KPI Row */}
      <BentoGridItem size="3x1">
        <KPI label="MRR" value="$142k" />
      </BentoGridItem>
      <BentoGridItem size="3x1">
        <KPI label="ARR" value="$1.7M" />
      </BentoGridItem>
      <BentoGridItem size="3x1">
        <KPI label="Customers" value="1,240" />
      </BentoGridItem>
      <BentoGridItem size="3x1">
        <KPI label="Churn" value="2.4%" />
      </BentoGridItem>

      {/* Main chart */}
      <BentoGridItem size="8x3" title="Revenue Trend">
        <RevenueTrendChart />
      </BentoGridItem>

      {/* Sidebar */}
      <BentoGridItem size="4x3" title="Top Customers">
        <CustomerList />
      </BentoGridItem>

      {/* Bottom cards */}
      <BentoGridItem size="6x2" title="Regional Distribution">
        <RegionMap />
      </BentoGridItem>
      <BentoGridItem size="6x2" title="Churn Risk">
        <ChurnChart />
      </BentoGridItem>
    </BentoGrid>
  );
}
```

### Example 2: Compact Layout

```tsx
function CompactDashboard() {
  return (
    <BentoGrid gap="sm">
      <BentoGridItem size="4x2">Chart 1</BentoGridItem>
      <BentoGridItem size="4x2">Chart 2</BentoGridItem>
      <BentoGridItem size="4x2">Chart 3</BentoGridItem>
    </BentoGrid>
  );
}
```

---

## 📏 Quick Reference Table

| Size | Columns | Rows | Width % | Height (px) | Use Case |
|------|---------|------|---------|-------------|----------|
| 1x1  | 1       | 1    | 8.33%   | 200         | Tiny icon/stat |
| 2x1  | 2       | 1    | 16.67%  | 200         | Small metric |
| 3x1  | 3       | 1    | 25%     | 200         | KPI card |
| 4x1  | 4       | 1    | 33.33%  | 200         | Wide KPI |
| 6x1  | 6       | 1    | 50%     | 200         | Half-width metric |
| 12x1 | 12      | 1    | 100%    | 200         | Full-width KPI row |
| 2x2  | 2       | 2    | 16.67%  | 400         | Small card |
| 3x2  | 3       | 2    | 25%     | 400         | Standard card |
| 4x2  | 4       | 2    | 33.33%  | 400         | Medium chart |
| 6x2  | 6       | 2    | 50%     | 400         | Large chart |
| 3x3  | 3       | 3    | 25%     | 600         | Tall card |
| 4x3  | 4       | 3    | 33.33%  | 600         | Large visualization |
| 6x3  | 6       | 3    | 50%     | 600         | Featured chart |
| 12x3 | 12      | 3    | 100%    | 600         | Full-width large |
| 4x4  | 4       | 4    | 33.33%  | 800         | Extra large card |
| 12x4 | 12      | 4    | 100%    | 800         | Hero section |

---

## 🚀 Tips for Clear Communication

When discussing layouts with your team, use this format:

```
"Let's make the revenue chart 6x2 and put the KPIs in 3x1 cards above it"
```

This means:
- Revenue chart: 50% width, 400px tall
- KPIs: 25% width each, 200px tall
- Total: 4 KPIs in a row (4 × 3x1 = 12 columns)

---

## ✅ Best Practices

1. **Row alignment:** Keep components in the same row at same height
   - ✅ `3x2` + `3x2` + `3x2` + `3x2` = Perfect row
   - ❌ `3x2` + `4x3` = Misaligned

2. **Column totals:** Each row should add up to 12
   - ✅ `6x2` + `6x2` = 12 columns ✓
   - ✅ `3x2` + `3x2` + `3x2` + `3x2` = 12 columns ✓
   - ❌ `5x2` + `5x2` = 10 columns (breaks layout)

3. **Responsive:** On mobile, all become full-width automatically

4. **Consistency:** Use same row heights for visual rhythm
   - Try to stick to 1-3 row heights per dashboard
   - Avoid mixing 1-row and 4-row items

---

## 🎯 Start Simple

**Phase 1:** Master these sizes first:
- `3x1` - KPI cards
- `3x2` - Small charts
- `6x2` - Medium charts
- `12x1` - Header/KPI row

**Phase 2:** Add variety:
- `4x3` - Large charts
- `2x2` - Small widgets
- `6x3` - Featured content

**Phase 3:** Advanced layouts:
- Mix different heights
- Create asymmetric designs
- Use `1x2` for sidebars

---

This is your **communication standard**. When you say "3x2", everyone knows exactly what you mean! 🎉
