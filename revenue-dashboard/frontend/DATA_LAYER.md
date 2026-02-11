> **Document:** Data Layer Architecture
> **Created:** 2026-01-15
> **Last Updated:** 2026-02-10
> **Status:** Reference

# Data Layer Architecture

This document explains how data flows through the application and how to switch between demo data and real APIs.

---

## 🏗️ Architecture Overview

```
Component → Hook → Service → Demo Data (now) | Real API (later)
```

**Example flow**:
```typescript
<Stage0Portfolio />
  ↓ uses
useDashboardData(null)
  ↓ calls
fetchBusinessUnits()
  ↓ returns
DEMO_BUSINESS_UNITS (mock) OR apiFetch('/business-units') (real)
```

---

## 📁 File Structure

```
src/
├── mocks/data/           # Demo datasets (what APIs will return)
│   ├── businessUnits.ts  # BU demo data + types
│   ├── products.ts       # Product demo data + types
│   ├── customers.ts      # Customer demo data + generator
│   └── index.ts
├── services/api/         # API service layer
│   ├── client.ts         # HTTP client config + error handling
│   ├── dashboardApi.ts   # Dashboard API functions
│   └── index.ts
├── hooks/                # React hooks for data fetching
│   ├── useDashboardData.ts  # BU + product + metrics
│   ├── useCustomers.ts      # Customer data
│   └── index.ts
└── components/           # UI components (consume hooks)
```

---

## 🎯 How to Use in Components

### Example 1: Fetch Business Units

```typescript
import { useDashboardData } from '@/hooks';

function MyComponent() {
  const { businessUnits, loading, error } = useDashboardData();

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div>
      {businessUnits.map(bu => (
        <div key={bu.id}>{bu.name}</div>
      ))}
    </div>
  );
}
```

### Example 2: Fetch Products for a BU

```typescript
import { useDashboardData } from '@/hooks';

function BUDetails({ buId }: { buId: string }) {
  const { products, currentBU, loading } = useDashboardData(buId);

  if (loading) return <Spinner />;

  return (
    <div>
      <h1>{currentBU?.name}</h1>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### Example 3: Fetch Customers for a Product

```typescript
import { useCustomers } from '@/hooks';

function CustomerList({ productId }: { productId: string }) {
  const { customers, loading, error, refetch } = useCustomers(productId);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage error={error} onRetry={refetch} />;

  return (
    <table>
      {customers.map(customer => (
        <tr key={customer.id}>
          <td>{customer.name}</td>
          <td>${customer.revenue.toLocaleString()}</td>
          <td>{customer.status}</td>
        </tr>
      ))}
    </table>
  );
}
```

---

## 🔄 Switching Between Mock and Real APIs

### Using Demo Data (Default)

```bash
# In .env file
VITE_USE_MOCK_DATA=true
```

Components work exactly the same. Demo data is returned with a simulated delay.

### Using Real APIs

```bash
# In .env file
VITE_USE_MOCK_DATA=false
VITE_API_BASE_URL=https://api.example.com
```

The same hooks will now make real HTTP requests to your backend.

### How It Works

The service layer (`services/api/dashboardApi.ts`) checks the environment variable:

```typescript
export async function fetchBusinessUnits(): Promise<BusinessUnit[]> {
  if (apiConfig.useMockData) {
    await simulateDelay();
    return DEMO_BUSINESS_UNITS;  // ← Returns demo data
  }

  return apiFetch<BusinessUnit[]>('/business-units');  // ← Real API call
}
```

**Components never know the difference** - they just call the hook.

---

## 📝 API Contract (What Backend Should Return)

### GET /business-units

```typescript
Response: BusinessUnit[]

interface BusinessUnit {
  id: string;
  name: string;
  revenue: number;
  customerCount: number;
  churnRate: number;
  healthScore: number;
  country: string;
}
```

### GET /business-units/:buId/products

```typescript
Response: Product[]

interface Product {
  id: string;
  name: string;
  businessUnitId: string;
  revenue: number;
  customerCount: number;
  churnRate: number;
  adoptionRate: number;
}
```

### GET /products/:productId/customers

```typescript
Response: Customer[]

interface Customer {
  id: string;
  name: string;
  productId: string;
  revenue: number;
  startDate: string;  // ISO 8601
  status: 'healthy' | 'at-risk' | 'critical';
  riskScore: number;  // 0-100
  churnProbability: number;  // 0-100
  lastActivityDate: string;  // ISO 8601
  country: string;
  industry: string;
}
```

### GET /metrics?buId=:buId (optional)

```typescript
Response: DashboardMetrics

interface DashboardMetrics {
  totalRevenue: number;
  totalCustomers: number;
  avgChurnRate: number;
  avgHealthScore: number;
  revenueGrowth: number;  // Percentage
  customerGrowth: number;  // Percentage
}
```

---

## 🛠️ Modifying Demo Data

### Add a New Business Unit

Edit `src/mocks/data/businessUnits.ts`:

```typescript
export const DEMO_BUSINESS_UNITS: BusinessUnit[] = [
  // ... existing BUs
  {
    id: 'bu-new-division',
    name: 'New Division',
    revenue: 15000000,
    customerCount: 320,
    churnRate: 3.8,
    healthScore: 85,
    country: 'Norway'
  }
];
```

### Add Products to a BU

Edit `src/mocks/data/products.ts`:

```typescript
export const DEMO_PRODUCTS: Product[] = [
  // ... existing products
  {
    id: 'new-product',
    name: 'New Product',
    businessUnitId: 'bu-new-division',  // ← Link to BU
    revenue: 5000000,
    customerCount: 120,
    churnRate: 4.2,
    adoptionRate: 78
  }
];
```

### Customize Customer Generation

Edit `src/mocks/data/customers.ts`:

Modify the name generation logic, industry list, or any customer attributes.

---

## 🔌 Adding New API Endpoints

### Step 1: Add the service function

In `src/services/api/dashboardApi.ts`:

```typescript
export async function fetchRevenueHistory(
  buId: string,
  months: number = 12
): Promise<RevenueHistory[]> {
  if (apiConfig.useMockData) {
    await simulateDelay();
    // Return mock data
    return generateMockRevenueHistory(buId, months);
  }

  // Real API call
  return apiFetch<RevenueHistory[]>(
    `/business-units/${buId}/revenue?months=${months}`
  );
}
```

### Step 2: Create a custom hook

In `src/hooks/useRevenueHistory.ts`:

```typescript
export function useRevenueHistory(buId: string, months: number = 12) {
  const [data, setData] = useState<RevenueHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetchRevenueHistory(buId, months)
      .then(data => !cancelled && setData(data))
      .catch(err => !cancelled && setError(err))
      .finally(() => !cancelled && setLoading(false));

    return () => { cancelled = true; };
  }, [buId, months]);

  return { data, loading, error };
}
```

### Step 3: Use in components

```typescript
const { data: revenueHistory, loading } = useRevenueHistory(buId, 12);
```

---

## 🧪 Testing with Mock Data

The mock data is **deterministic** - same inputs always produce same outputs.

```typescript
// Same product ID always generates same customers
const customers1 = generateCustomersForProduct('product-123', 10);
const customers2 = generateCustomersForProduct('product-123', 10);
// customers1 === customers2 (same data)
```

This makes testing easier because data is predictable.

---

## 🚀 Migration Checklist

When you're ready to connect to real APIs:

- [ ] Backend APIs are implemented and returning correct data structure
- [ ] Update `.env`: Set `VITE_USE_MOCK_DATA=false`
- [ ] Update `.env`: Set `VITE_API_BASE_URL=<your-backend-url>`
- [ ] Test each API endpoint individually
- [ ] Add authentication headers if needed (in `services/api/client.ts`)
- [ ] Handle loading states and errors in UI
- [ ] Remove or archive `src/mocks/` directory (optional)

---

## 📚 Best Practices

### ✅ DO

- **Use hooks in components** - Never call service functions directly
- **Handle loading/error states** - Show spinners and error messages
- **Keep demo data realistic** - Makes UI testing meaningful
- **Document API contracts** - Types define what backend should return

### ❌ DON'T

- **Don't put business logic in components** - Calculations go in utils
- **Don't mix mock and real data** - Use the environment flag
- **Don't hardcode data in components** - Always use the data layer
- **Don't ignore errors** - Handle fetch failures gracefully

---

## 🐛 Troubleshooting

### "Module not found: @/mocks/data"

Make sure TypeScript path aliases are configured in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

And in `vite.config.ts`:

```typescript
resolve: {
  alias: {
    '@': path.resolve(__dirname, './src')
  }
}
```

### Demo data not updating

Restart the dev server after changing environment variables:

```bash
npm run dev
```

### Real API calls failing

1. Check `VITE_API_BASE_URL` is correct
2. Check backend is running
3. Check CORS configuration
4. Check browser console for errors

---

## 📖 Summary

**For MVP**: Use demo data (`VITE_USE_MOCK_DATA=true`)
- Fast development
- No backend dependency
- Realistic data for UI testing

**For Production**: Switch to real APIs (`VITE_USE_MOCK_DATA=false`)
- Zero code changes in components
- Just flip the environment variable
- Add error handling and auth as needed

The data layer is **API-ready** from day 1, but works perfectly without a backend.
