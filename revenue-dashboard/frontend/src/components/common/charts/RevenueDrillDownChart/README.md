# RevenueDrillDownChart Component

## Overview

A horizontal bar chart component that displays revenue drill-down data ranked from highest to lowest. Shows products, sub-products, or product items with revenue and customer count in hover tooltips.

## Features

- ✅ Fetches real data from POST /subscription_revenue/metrics API
- ✅ Displays top 10 items ranked by revenue
- ✅ Gradient color coding (darkest = highest revenue)
- ✅ Hover tooltips showing revenue and customer count
- ✅ Loading and error states
- ✅ Responsive design
- ✅ Click handler support for drill-down navigation

## Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `level` | `'overall' \| 'bu' \| 'product' \| 'sub_product' \| 'product_item'` | Yes | Current level of data |
| `drillDimension` | `'product' \| 'sub_product' \| 'product_item'` | Yes | Dimension to drill down into |
| `filters` | `any` | No | Filters to apply (e.g., `{BU: ['EG Utility']}`) |
| `height` | `number \| string` | No | Chart height (default: '100%') |
| `onItemClick` | `(name: string) => void` | No | Click handler for drill-down |

## Usage Examples

### Business Unit Level - Show Products by Revenue

```tsx
import RevenueDrillDownChart from '@/components/common/charts/RevenueDrillDownChart';

function BUDashboard({ buName }: { buName: string }) {
  return (
    <div className="h-96">
      <RevenueDrillDownChart
        level="bu"
        drillDimension="product"
        filters={{ BU: [buName] }}
        onItemClick={(productName) => {
          console.log('Clicked product:', productName);
          // Navigate to product drill-down
        }}
      />
    </div>
  );
}
```

### Product Level - Show Sub-Products by Revenue

```tsx
import RevenueDrillDownChart from '@/components/common/charts/RevenueDrillDownChart';

function ProductDashboard({ productName }: { productName: string }) {
  return (
    <div className="h-96">
      <RevenueDrillDownChart
        level="product"
        drillDimension="sub_product"
        filters={{ Product: [productName] }}
        onItemClick={(subProductName) => {
          console.log('Clicked sub-product:', subProductName);
          // Navigate to sub-product drill-down
        }}
      />
    </div>
  );
}
```

### Sub-Product Level - Show Product Items by Revenue

```tsx
import RevenueDrillDownChart from '@/components/common/charts/RevenueDrillDownChart';

function SubProductDashboard({ subProductName }: { subProductName: string }) {
  return (
    <div className="h-96">
      <RevenueDrillDownChart
        level="sub_product"
        drillDimension="product_item"
        filters={{ SubProduct: [subProductName] }}
      />
    </div>
  );
}
```

### Overall Portfolio - Show All Products

```tsx
import RevenueDrillDownChart from '@/components/common/charts/RevenueDrillDownChart';

function OverallPortfolio() {
  return (
    <div className="h-96">
      <RevenueDrillDownChart
        level="overall"
        drillDimension="product"
      />
    </div>
  );
}
```

## API Integration

This component uses the `useRevenueDrillDown` hook which calls:

```
POST /subscription_revenue/metrics
  ?level={level}
  &extra_dimensions={drillDimension}
  &extra_metrics=total_revenue,total_customer
```

**Example API Response:**

```json
[
  {
    "product": "Safety Equipment",
    "total_revenue": 850000,
    "total_customer": 245
  },
  {
    "product": "Facility Management Software",
    "total_revenue": 720000,
    "total_customer": 189
  }
]
```

## Component States

### Loading State
- Shows a spinner while data is being fetched

### Error State
- Displays "Error loading chart data" message

### Empty State
- Displays "No data available" when API returns no results

### Success State
- Renders horizontal bar chart with top 10 items
- Gradient color coding from darkest (highest revenue) to lightest (lowest revenue)
- Hover tooltips showing revenue ($K) and customer count

## Styling

The component uses:
- **Tailwind CSS** for layout and styling
- **Recharts** for chart rendering
- **lucide-react** icons (DollarSign, Users)
- Blue gradient color scheme matching dashboard theme

## Notes

- Chart automatically sorts data by revenue (descending)
- Only top 10 items are displayed
- Revenue is formatted as $XXX.XK (e.g., $850.0K)
- Customer count is displayed as integer
- Click handlers are optional - component works without navigation
