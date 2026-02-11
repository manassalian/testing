> **Document:** Migration Example - From Hardcoded to Data Layer
> **Created:** 2026-01-15
> **Last Updated:** 2026-02-10
> **Status:** Reference

# Migration Example: From Hardcoded to Data Layer

This shows how to update existing components to use the new data layer.

---

## Before: Hardcoded Data in Component

```typescript
// ❌ OLD WAY - Stage0_Portfolio.tsx
import { HIERARCHY_DATA } from '@/config/hierarchy';

function Stage0Portfolio() {
  // Hardcoded data directly in component
  const businessUnits = HIERARCHY_DATA.map(bu => ({
    ...bu,
    // Mock calculations inline
    revenue: Math.random() * 50000000,
    customers: Math.floor(Math.random() * 1000)
  }));

  return (
    <div>
      {businessUnits.map(bu => (
        <BUCard key={bu.id} bu={bu} />
      ))}
    </div>
  );
}
```

**Problems:**
- Data is fake and inconsistent
- No loading states
- No error handling
- Can't switch to real APIs
- Business logic mixed with UI

---

## After: Using Data Layer

```typescript
// ✅ NEW WAY - Stage0_Portfolio.tsx
import { useDashboardData } from '@/hooks';
import { Spinner, ErrorState } from '@/components/ui';

function Stage0Portfolio() {
  // Fetch real/demo data through the hook
  const { businessUnits, metrics, loading, error, refetch } = useDashboardData();

  // Handle loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner size="large" />
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <ErrorState
        message="Failed to load business units"
        error={error}
        onRetry={refetch}
      />
    );
  }

  // Render with real data
  return (
    <div>
      <h1>Portfolio Overview</h1>
      <KPISection metrics={metrics} />

      <div className="grid grid-cols-2 gap-4">
        {businessUnits.map(bu => (
          <BUCard key={bu.id} bu={bu} />
        ))}
      </div>
    </div>
  );
}
```

**Benefits:**
- Consistent demo data
- Loading states shown
- Errors handled gracefully
- Ready for real APIs (just flip env var)
- Clean separation of concerns

---

## Example 2: Stage4_Item (Customer List)

### Before: Generated in Component

```typescript
// ❌ OLD WAY
const ItemRiskConsole = ({ itemId, onCustomerSelect }) => {
  // Generating customers inline - inconsistent data
  const customers = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: `CUST-${1000 + i}`,
      name: ['Global Tech', 'Nexus Corp'][i % 2] + ` ${i}`,
      revenue: Math.random() * 50000,
      riskScore: Math.random() * 100,
      // ... more random data
    }));
  }, [itemId]);

  return (
    <table>
      {customers.map(c => (
        <tr key={c.id} onClick={() => onCustomerSelect(c)}>
          <td>{c.name}</td>
          <td>${c.revenue}</td>
        </tr>
      ))}
    </table>
  );
};
```

### After: Using useCustomers Hook

```typescript
// ✅ NEW WAY
import { useCustomers } from '@/hooks';

const ItemRiskConsole = ({ itemId, onCustomerSelect }) => {
  // Fetch customers for this item
  const { customers, loading, error, refetch } = useCustomers(itemId);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter locally
  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <Spinner />;

  if (error) {
    return (
      <ErrorState
        message="Failed to load customers"
        onRetry={refetch}
      />
    );
  }

  return (
    <div>
      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search customers..."
      />

      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Revenue</th>
            <th>Risk Score</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredCustomers.map(customer => (
            <tr
              key={customer.id}
              onClick={() => onCustomerSelect(customer)}
              className="hover:bg-slate-50 cursor-pointer"
            >
              <td>
                <div className="font-bold">{customer.name}</div>
                <div className="text-xs text-gray-500">{customer.id}</div>
              </td>
              <td className="text-right">
                ${customer.revenue.toLocaleString()}
              </td>
              <td className="text-center">
                <RiskBadge score={customer.riskScore} />
              </td>
              <td>
                <StatusBadge status={customer.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
```

---

## Example 3: App.tsx Scope Management

### Before: Inline Mock Data

```typescript
// ❌ OLD WAY - App.tsx
const App = () => {
  const [scope, setScope] = useState({ buId: null, productId: null });

  // Generating data on the fly
  const productsInBU = useMemo(() => {
    if (!currentBU) return [];
    return currentBU.products.map((p, idx) => ({
      ...p,
      revenue: `$${(2.5 - (idx * 0.1)).toFixed(1)}M`,  // Fake
      churn: `${(Math.random() * 8 + 1).toFixed(1)}%`,  // Random
    }));
  }, [currentBU]);

  return (
    <div>
      <InvestigationView
        scope={scope}
        products={productsInBU}
        onScopeChange={setScope}
      />
    </div>
  );
};
```

### After: Using Data Layer

```typescript
// ✅ NEW WAY - App.tsx
const App = () => {
  const [scope, setScope] = useState({ buId: null, productId: null });

  // Fetch data based on current scope
  const { businessUnits, products, metrics, loading } = useDashboardData(scope.buId);

  if (loading) return <AppLoadingScreen />;

  return (
    <div>
      <Header metrics={metrics} />

      <InvestigationView
        scope={scope}
        businessUnits={businessUnits}
        products={products}
        onScopeChange={setScope}
      />
    </div>
  );
};
```

---

## Step-by-Step Migration Process

### 1. Identify Hardcoded Data

Look for:
- `const mockData = [...]`
- `Array.from({ length: N }).map(...)`
- `Math.random()` for generating values
- Inline data transformations

### 2. Choose the Right Hook

| What you need | Hook to use |
|---------------|-------------|
| Business Units + Products | `useDashboardData(buId)` |
| Customers for a product | `useCustomers(productId)` |
| Single customer detail | `useCustomer(customerId)` |

### 3. Update Component

```typescript
// Add import
import { useDashboardData } from '@/hooks';

// Replace hardcoded data with hook
const { data, loading, error, refetch } = useDashboardData(id);

// Add loading state
if (loading) return <Spinner />;

// Add error state
if (error) return <ErrorState error={error} onRetry={refetch} />;

// Use real data
return <YourComponent data={data} />;
```

### 4. Test Both Modes

```bash
# Test with demo data
VITE_USE_MOCK_DATA=true npm run dev

# Test with real APIs (when ready)
VITE_USE_MOCK_DATA=false npm run dev
```

---

## Common Patterns

### Pattern 1: Loading States

```typescript
if (loading) {
  return (
    <div className="flex items-center justify-center p-8">
      <Spinner />
      <span className="ml-2 text-gray-600">Loading data...</span>
    </div>
  );
}
```

### Pattern 2: Error States with Retry

```typescript
if (error) {
  return (
    <div className="p-8 text-center">
      <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
      <h3 className="mt-2 text-lg font-bold">Failed to load data</h3>
      <p className="text-gray-600">{error.message}</p>
      <button
        onClick={refetch}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Try Again
      </button>
    </div>
  );
}
```

### Pattern 3: Empty States

```typescript
if (!loading && data.length === 0) {
  return (
    <div className="p-8 text-center text-gray-500">
      <Inbox className="w-12 h-12 mx-auto opacity-50" />
      <p className="mt-2">No data available</p>
    </div>
  );
}
```

### Pattern 4: Refetch on Action

```typescript
const { customers, refetch } = useCustomers(productId);

const handleDelete = async (customerId: string) => {
  await deleteCustomer(customerId);
  refetch(); // ← Reload data after action
};
```

---

## Checklist for Each Component

- [ ] Remove hardcoded arrays and generators
- [ ] Import appropriate hook from `@/hooks`
- [ ] Handle `loading` state (show spinner)
- [ ] Handle `error` state (show error message + retry)
- [ ] Handle empty state (no data available)
- [ ] Use typed data from hook (no `any` types)
- [ ] Test with `VITE_USE_MOCK_DATA=true`
- [ ] Verify data is consistent across re-renders

---

## Need Help?

1. **Check DATA_LAYER.md** for API documentation
2. **Check STRUCTURE.md** for architectural patterns
3. **Look at examples** in this file
4. **Search for existing usage** of hooks in codebase

The data layer is designed to be drop-in replaceable - components shouldn't need major refactoring.
