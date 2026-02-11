# Stage1_BU - Proposed Bento Layout

> **Based on:** Stage0_Portfolio structure
> **Unit System:** 150px per unit
> **Total Columns:** 12

---

## 🎨 Visual Layout

```
┌─ KPIs (Outside BentoGrid) ─────────────────────────────────────┐
│ [Total Rev] [Avg Rev] [Churn] [Ticket Res] [Support] [MoM]    │
└────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  Products in BU - Bar Chart                                     │
│  12x2 (100% × 300px) - Horizontal bar showing all products     │
└─────────────────────────────────────────────────────────────────┘

┌───────────────────────────────┬─────────────────────────────────┐
│  Products by Revenue          │  Products by Churn Risk         │
│  Top 10 Products              │  Stacked by Risk Level          │
│  6x2 (50% × 300px)           │  6x2 (50% × 300px)             │
└───────────────────────────────┴─────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  BU Geographic Distribution - World Map                         │
│  12x3 (100% × 450px) - Countries served by this BU            │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────┬─────────────────┬─────────────────────────────┐
│  Resolution     │  Channel Usage  │  Customer Retention Trend   │
│  Time by Prod   │  Email/Phone/   │  Active customers over time │
│  4x2 (300px)    │  Chat (4x2)     │  4x2 (300px)                │
└─────────────────┴─────────────────┴─────────────────────────────┘
```

---

## 📊 Component Specifications

| # | Component | Type | Size | Dimensions | Description |
|---|-----------|------|------|------------|-------------|
| 1 | **Products in BU** | Bar Chart | `12x2` | 100% × 300px | All products horizontal bar |
| 2 | **Products by Revenue** | Bar Chart | `6x2` | 50% × 300px | Top 10 products ranked |
| 3 | **Products by Churn Risk** | Stacked Bar | `6x2` | 50% × 300px | Risk level distribution |
| 4 | **BU Geographic Distribution** | World Map | `12x3` | 100% × 450px | Countries served (from Stage0) |
| 5 | **Resolution Time by Product** | Line/Bar Chart | `4x2` | 33% × 300px | Avg resolution time |
| 6 | **Channel Usage** | Pie/Donut Chart | `4x2` | 33% × 300px | Email/Phone/Chat split |
| 7 | **Customer Retention Trend** | Area Chart | `4x2` | 33% × 300px | Retention % over time |

---

## 📐 Layout Math

### Row 1 (2 units = 300px):
```
12 columns = 100% width ✓
Products in BU bar chart (full width)
```

### Row 2 (2 units = 300px):
```
6 cols + 6 cols = 12 cols ✓
Revenue (left) + Churn Risk (right)
```

### Row 3 (3 units = 450px):
```
12 columns = 100% width ✓
Geographic map (full width for impact)
```

### Row 4 (2 units = 300px):
```
4 cols + 4 cols + 4 cols = 12 cols ✓
Resolution Time + Channel Usage + Retention
```

**Total Grid Height:** ~1350px (+ gaps)

---

## 🎯 Component Details

### 1. Products in BU (12x2)
- **Chart:** Horizontal bar chart
- **Data:** All products in BU
- **X-axis:** Revenue/performance metric
- **Y-axis:** Product names
- **Color:** Single color gradient or by category
- **Interaction:** Click bar to drill into product

### 2. Products by Revenue (6x2)
- **Chart:** Vertical bar chart
- **Data:** Top 10 products by revenue
- **Sorted:** Descending
- **Color:** Gradient (emerald)
- **Interaction:** Hover for exact values

### 3. Products by Churn Risk (6x2)
- **Chart:** Stacked bar chart
- **Data:** Products grouped by risk level
- **Stack:** Low/Medium/High risk
- **Colors:** Green/Yellow/Red
- **Interaction:** Click segment for details

### 4. BU Geographic Distribution (12x3)
- **Chart:** World map (choropleth)
- **Data:** Revenue by country
- **Reuse:** Same as Stage0 RegionDistribution
- **Color:** Revenue intensity
- **Interaction:** Hover country for metrics

### 5. Resolution Time by Product (4x2)
- **Chart:** Horizontal bar chart OR line chart
- **Data:** Avg resolution time per product
- **Sorted:** By time (fastest to slowest)
- **Color:** Gradient based on speed
- **Metric:** Hours or days

### 6. Channel Usage (4x2)
- **Chart:** Donut chart OR horizontal bar
- **Data:** Support channel breakdown
- **Categories:** Email, Phone, Chat, Other
- **Colors:** Distinct for each channel
- **Show:** Percentage + count

### 7. Customer Retention Trend (4x2)
- **Chart:** Area chart
- **Data:** % active customers monthly
- **Time:** Last 12 months
- **Target line:** Optional benchmark
- **Color:** Indigo gradient

---

## 🔄 Comparison with Stage0

| Aspect | Stage0 Portfolio | Stage1 BU (Proposed) |
|--------|------------------|----------------------|
| **Total Rows** | 2 rows | 4 rows |
| **Grid Height** | ~750px | ~1350px |
| **Components** | 5 | 7 |
| **Full Width** | 2 (6x2, 6x3) | 2 (12x2, 12x3) |
| **Split Layout** | 2 rows | 2 rows |
| **Focus** | Portfolio overview | BU deep dive |

---

## 🎨 Design Considerations

### Color Palette for Stage1:
- **Products in BU:** Indigo gradient (primary metric)
- **Products by Revenue:** Emerald (positive/revenue)
- **Products by Churn Risk:** Red/Yellow/Green (risk coding)
- **Geographic Map:** Blue gradient (geographic)
- **Resolution Time:** Violet (operational)
- **Channel Usage:** Multi-color (categorical)
- **Retention Trend:** Blue gradient (growth metric)

### Visual Hierarchy:
1. **Most Important:** Products in BU (12x2, full width, top)
2. **Key Metrics:** Revenue + Churn Risk (6x2 each, prominent)
3. **Context:** Geographic map (12x3, full width, visual impact)
4. **Supporting:** 3 operational metrics (4x2 each, equal weight)

---

## 📝 Implementation Notes

### Components to Create:
1. ✅ **ProductsBarChart** - New (12x2)
2. ✅ **TopProductsByRevenue** - New (6x2)
3. ✅ **ProductChurnRiskChart** - New (6x2)
4. ✅ **RegionDistribution** - Reuse from Stage0 (12x3)
5. ✅ **ResolutionTimeChart** - New (4x2)
6. ✅ **ChannelUsageChart** - New (4x2)
7. ✅ **RetentionTrendChart** - New (4x2)

### Hooks to Create:
1. `useProductsInBU` - Bar chart data
2. `useTopProductsByRevenue` - Revenue ranking
3. `useProductChurnRisk` - Risk distribution
4. `useBURegionData` - Geographic data
5. `useResolutionTime` - Support metrics
6. `useChannelUsage` - Channel breakdown
7. `useRetentionTrend` - Retention data

### File Structure (Following Stage0):
```
hooks/
├── useBUKPIs.tsx (already done)
├── useProductsInBU.ts (new)
├── useTopProductsByRevenue.ts (new)
├── useProductChurnRisk.ts (new)
├── useBURegionData.ts (new)
├── useResolutionTime.ts (new)
├── useChannelUsage.ts (new)
└── useRetentionTrend.ts (new)

common/charts/ OR storage/charts/
├── ProductsBarChart/ (new)
├── TopProductsByRevenue/ (new)
├── ProductChurnRiskChart/ (new)
├── RegionDistribution/ (reuse)
├── ResolutionTimeChart/ (new)
├── ChannelUsageChart/ (new)
└── RetentionTrendChart/ (new)
```

---

## ✅ Approve This Layout?

**Questions before implementation:**
1. Is the 4-row layout (1350px total height) acceptable?
2. Should Resolution Time / Channel / Retention be 4x2 each, or different sizes?
3. Any preference for chart types for the TBD components?
4. Geographic map - full width (12x3) or half width (6x3)?

Once approved, I'll implement with proper hooks + charts following the Stage0 pattern!
