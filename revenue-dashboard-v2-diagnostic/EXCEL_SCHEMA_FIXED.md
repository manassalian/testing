# Excel Schema - FIXED to Match Exactly

## ✅ Schema Now Matches Excel 100%

### Excel Column Structure

```
Columns from Customer_Data_02February2026.xlsx:

1. Business Unit              → "EG Construction", "EG Energy", "EG Healthcare", "Facility Management"
2. Customer Country Code      → "NO", "DK", "SE", "FI", "IS", "DE"
3. Customer                   → "Account-183107"
4. Customer Name              → "Westfalia Transporte GmbH"
5. GCOAERP                    → "Total Subscription Service"
6. Main Product Name          → "EG Construction Site"
7. Sub Product Name           → "Construction Site-App"
8. Product Item Name          → "Hour Registration App"
9. 202401 through 202512      → Monthly revenue amounts
```

---

## Product Hierarchy - Correct 4 Levels

```
Level 0: Business Unit
  └─ "EG Construction"
     │
     Level 1: Main Product Name
     └─ "EG Construction Site"
        │
        Level 2: Sub Product Name
        └─ "Construction Site-App"
           │
           Level 3: Product Item Name
           └─ "Hour Registration App"
```

### Example from Excel

```
Row 6:
  Business Unit: "EG Construction"
  Main Product Name: "EG Construction Site"
  Sub Product Name: "Construction Site-App"
  Product Item Name: "Hour Registration App"
  Customer: "Account-107776"
  Customer Name: "Strib-Middelfart Entreprenørforretning A/S"
  202410: 935.0
  202411: 935.0
  202412: 952.0
  202501: 1064.0
```

---

## Database Schema - FIXED

### DimProduct (Updated)

```typescript
// frontend/src/mocks/data/dimensions.ts

export interface DimProduct {
  Product_Key: number;              // Internal ID: 2000, 2001, 2002...
  Main_Product_Name: string;        // Excel: "EG Construction Site"
  Sub_Product_Name: string;         // Excel: "Construction Site-App"
  Product_Item_Name: string;        // Excel: "Hour Registration App"
  Business_Unit: string;            // Excel: "EG Construction"
  GCOAERP: string;                  // Excel: "Total Subscription Service"
}

// Example product:
{
  Product_Key: 2001,
  Main_Product_Name: 'EG Construction Site',
  Sub_Product_Name: 'Construction Site-App',
  Product_Item_Name: 'Hour Registration App',
  Business_Unit: 'EG Construction',
  GCOAERP: 'Total Subscription Service'
}
```

### Product API Response (Updated)

```typescript
// frontend/src/mocks/data/transformers.ts

export interface Product {
  id: string;                       // "product-2001"
  businessUnit: string;             // "EG Construction" (Excel column)
  mainProductName: string;          // "EG Construction Site" (Excel column)
  subProductName: string;           // "Construction Site-App" (Excel column)
  productItemName: string;          // "Hour Registration App" (Excel column)
  gcoaerp: string;                  // "Total Subscription Service" (Excel column)
  businessUnitId: string;           // "bu-construction" (derived for API)
  revenue: number;                  // Calculated from facts
  customerCount: number;            // Calculated from facts
  churnRate: number;                // Calculated
  adoptionRate: number;             // Calculated
}
```

---

## Where Product Interface is Used

### 1. API Service Layer

```typescript
// frontend/src/services/api/dashboardApi.ts

import { Product } from '@/mocks/data/transformers';

export async function fetchProductsByBusinessUnit(buId: string): Promise<Product[]> {
  if (apiConfig.useMockData) {
    await simulateDelay();
    return getProductsByBU(buId);  // ← Returns Product[] with ALL fields
  }
  return apiFetch<Product[]>(`/business-units/${buId}/products`);
}
```

### 2. React Hooks

```typescript
// frontend/src/hooks/useDashboardData.ts

import { Product } from '@/services/api/dashboardApi';

export function useDashboardData(buId: string | null = null) {
  const [products, setProducts] = useState<Product[]>([]);  // ← Uses Product interface

  useEffect(() => {
    async function loadData() {
      const allProducts = await fetchProductsByBusinessUnit(buId);
      setProducts(allProducts);  // ← Each product has all fields
    }
    loadData();
  }, [buId]);

  return { products, loading, error };
}
```

### 3. Components (Example)

```typescript
// frontend/src/components/Stage1_BU.tsx (example usage)

import { Product } from '@/services/api/dashboardApi';

function Stage1({ buId }: { buId: string }) {
  const { products, loading } = useDashboardData(buId);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.businessUnit}</h3>                    {/* EG Construction */}
          <h4>{product.mainProductName}</h4>                 {/* EG Construction Site */}
          <p>Category: {product.subProductName}</p>          {/* Construction Site-App */}
          <p>Item: {product.productItemName}</p>            {/* Hour Registration App */}
          <p>Service: {product.gcoaerp}</p>                 {/* Total Subscription Service */}
          <p>Revenue: {product.revenue}</p>
          <p>Customers: {product.customerCount}</p>
        </div>
      ))}
    </div>
  );
}
```

---

## Data Flow - Complete Example

### 1. Component Requests Data

```typescript
// Component
const { products } = useDashboardData('bu-construction');
```

### 2. Hook Calls API Service

```typescript
// Hook calls:
const products = await fetchProductsByBusinessUnit('bu-construction');
```

### 3. Service Returns Mock Data

```typescript
// Service calls transformer:
return getProductsByBU('bu-construction');
```

### 4. Transformer Reads Dimensions + Facts

```typescript
// Transformer reads DIM_PRODUCT:
DIM_PRODUCT.forEach(dimProduct => {
  if (dimProduct.Business_Unit === 'EG Construction') {
    // Get revenue from FACT_SUBSCRIPTION_REVENUE
    const revenue = getRevenueByProduct(dimProduct.Product_Key);

    // Build Product object
    products.push({
      id: `product-${dimProduct.Product_Key}`,
      businessUnit: dimProduct.Business_Unit,              // "EG Construction"
      mainProductName: dimProduct.Main_Product_Name,       // "EG Construction Site"
      subProductName: dimProduct.Sub_Product_Name,         // "Construction Site-App"
      productItemName: dimProduct.Product_Item_Name,       // "Hour Registration App"
      gcoaerp: dimProduct.GCOAERP,                         // "Total Subscription Service"
      businessUnitId: 'bu-construction',
      revenue: calculateRevenue(revenue),
      customerCount: countCustomers(revenue),
      churnRate: calculateChurn(revenue),
      adoptionRate: calculateAdoption(revenue)
    });
  }
});
```

### 5. Component Receives Full Data

```typescript
// Component now has:
products = [
  {
    id: "product-2001",
    businessUnit: "EG Construction",              // ← Excel column ✅
    mainProductName: "EG Construction Site",      // ← Excel column ✅
    subProductName: "Construction Site-App",      // ← Excel column ✅
    productItemName: "Hour Registration App",     // ← Excel column ✅
    gcoaerp: "Total Subscription Service",        // ← Excel column ✅
    businessUnitId: "bu-construction",
    revenue: 1234567,
    customerCount: 45,
    churnRate: 3.2,
    adoptionRate: 87
  },
  // ... more products
]
```

---

## Sample Products from Mock Data

```typescript
// These products are generated from dimensions.ts:

Product 1:
{
  id: "product-2000",
  businessUnit: "EG Construction",
  mainProductName: "EG Construction Site",
  subProductName: "Construction site-Vehicle Management",
  productItemName: "Construction site-Vehicle Management",
  gcoaerp: "Total Subscription Service"
}

Product 2:
{
  id: "product-2001",
  businessUnit: "EG Construction",
  mainProductName: "EG Construction Site",
  subProductName: "Construction Site-App",
  productItemName: "Hour Registration App",
  gcoaerp: "Total Subscription Service"
}

Product 3:
{
  id: "product-2002",
  businessUnit: "EG Construction",
  mainProductName: "EG Construction Site",
  subProductName: "Construction Site-App",
  productItemName: "Quality Assurance App",
  gcoaerp: "Total Subscription Service"
}

Product 12:
{
  id: "product-2012",
  businessUnit: "EG Healthcare",
  mainProductName: "EG Healthcare Solutions",
  subProductName: "Practice Management",
  productItemName: "CheckWare",
  gcoaerp: "Total Subscription Service"
}
```

---

## How to Use in Components

### Example: Product Drill-Down

```typescript
// Stage1: Show all products in a BU
function Stage1_BU({ buId }: { buId: string }) {
  const { products } = useDashboardData(buId);

  // Group by Main Product Name
  const byMainProduct = products.reduce((acc, p) => {
    if (!acc[p.mainProductName]) acc[p.mainProductName] = [];
    acc[p.mainProductName].push(p);
    return acc;
  }, {} as Record<string, Product[]>);

  return (
    <div>
      {Object.entries(byMainProduct).map(([mainProd, prods]) => (
        <div key={mainProd}>
          <h2>{mainProd}</h2>
          {/* Group by Sub Product */}
          {prods.map(p => (
            <div key={p.id}>
              <h3>{p.subProductName}</h3>
              <p>{p.productItemName}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
```

### Example: Product Hierarchy Tree

```typescript
function ProductHierarchy({ buId }: { buId: string }) {
  const { products } = useDashboardData(buId);

  // Build hierarchy
  const hierarchy = buildHierarchy(products);

  return (
    <ul>
      {hierarchy.map(mainProd => (
        <li key={mainProd.name}>
          {mainProd.name}  {/* Main Product Name */}
          <ul>
            {mainProd.subs.map(subProd => (
              <li key={subProd.name}>
                {subProd.name}  {/* Sub Product Name */}
                <ul>
                  {subProd.items.map(item => (
                    <li key={item.id}>
                      {item.productItemName}  {/* Product Item Name */}
                      <span>({item.customerCount} customers)</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
```

---

## Testing the Data

### Frontend Console Test

```typescript
// In browser console:
import { getProducts } from './frontend/src/mocks/data/transformers';

const products = getProducts('bu-construction');
console.log(products[0]);

// Output:
{
  id: "product-2000",
  businessUnit: "EG Construction",
  mainProductName: "EG Construction Site",
  subProductName: "Construction site-Vehicle Management",
  productItemName: "Construction site-Vehicle Management",
  gcoaerp: "Total Subscription Service",
  businessUnitId: "bu-construction",
  revenue: 1234567,
  customerCount: 15,
  churnRate: 2.5,
  adoptionRate: 92
}
```

### Backend API Test

```bash
# Start backend
cd backend
npm run dev

# Test API endpoint
curl http://localhost:3000/api/business-units/bu-construction/products

# Response:
[
  {
    "id": "product-2000",
    "businessUnit": "EG Construction",
    "mainProductName": "EG Construction Site",
    "subProductName": "Construction site-Vehicle Management",
    "productItemName": "Construction site-Vehicle Management",
    "gcoaerp": "Total Subscription Service",
    "businessUnitId": "bu-construction",
    "revenue": 1234567,
    "customerCount": 15,
    "churnRate": 2.5,
    "adoptionRate": 92
  }
]
```

---

## Summary

### ✅ Fixed Issues

1. ❌ **Old**: Used `salesItemNumber` (didn't exist in Excel)
   ✅ **New**: Uses `Product_Item_Name` (matches Excel)

2. ❌ **Old**: Fields named `Main_Product`, `Sub_Product`
   ✅ **New**: Fields named `Main_Product_Name`, `Sub_Product_Name` (matches Excel)

3. ❌ **Old**: Missing `GCOAERP` field
   ✅ **New**: Includes `GCOAERP` (matches Excel)

4. ❌ **Old**: Missing `Business_Unit` field in DimProduct
   ✅ **New**: Includes `Business_Unit` (matches Excel)

### ✅ Where Product Is Used

| Location | File | Purpose |
|----------|------|---------|
| **Dimensions** | `dimensions.ts` | Stores raw product data |
| **Transformers** | `transformers.ts` | Exports Product interface + getProducts() |
| **API Service** | `dashboardApi.ts` | Imports Product, returns Product[] |
| **Hooks** | `useDashboardData.ts` | Uses Product type, provides to components |
| **Components** | `Stage1_BU.tsx`, etc. | Consumes Product[] from hooks |
| **Backend Service** | `dashboardService.ts` | Returns Product[] via API |

**The Product interface now EXACTLY matches your Excel file structure!** 🎉
