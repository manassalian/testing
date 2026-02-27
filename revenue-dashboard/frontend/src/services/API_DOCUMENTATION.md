# Frontend API Services Documentation

Complete documentation for all frontend service files that interact with the backend API.

## Table of Contents

1. [Authentication](#authentication)
2. [Business Units](#business-units)
3. [Products](#products)
4. [Customers](#customers)
5. [Geography](#geography)
6. [Divisions](#divisions)
7. [Dates](#dates)
8. [Users](#users)
9. [Admin](#admin)
10. [Revenue](#revenue)
11. [Support Cases](#support-cases)
12. [Churn Analysis](#churn-analysis)
13. [Risk Analysis](#risk-analysis)
14. [Export](#export)

---

## Authentication

**File:** `services/auth.ts`

### `authenticateWithKeycloak()`

Authenticate user via Keycloak SSO and get access token.

**Endpoint:** `POST /api/v1/auth/token`

**Request:** None (uses Keycloak token from middleware)

**Response:**
```typescript
{
  access_token: string;
  token_type: string;
  bu_id: string;
  bu_name: string;
  div_id: string;
  div_name: string;
}
```

**Example:**
```typescript
import { authenticateWithKeycloak } from '@/services/auth';

const response = await authenticateWithKeycloak();
localStorage.setItem('auth_token', response.access_token);
```

### `login(credentials)`

Login user with email and secret key.

**Endpoint:** `POST /api/v1/user/login`

**Request:**
```typescript
{
  username: string;  // Email address
  secret_key: string; // Password
}
```

**Response:** Same as `authenticateWithKeycloak()`

**Example:**
```typescript
import { login } from '@/services/auth';

const response = await login({
  username: 'user@example.com',
  secret_key: 'password123'
});
```

---

## Business Units

**File:** `services/businessUnit.ts`

### `getAllBusinessUnits()`

Get all business units from dimension table.

**Endpoint:** `GET /api/v1/dim/bu-eg`

**Response:** `BusinessUnit[]`

**Example:**
```typescript
import { getAllBusinessUnits } from '@/services/businessUnit';

const bus = await getAllBusinessUnits();
```

### `getDistinctBusinessUnits()`

Get distinct business units from fact dataset.

**Endpoint:** `GET /api/v1/dim/bu-dataset`

**Response:** `BUResponse[]`

**Example:**
```typescript
import { getDistinctBusinessUnits } from '@/services/businessUnit';

const distinctBus = await getDistinctBusinessUnits();
```

### `getBusinessUnitById(buId)`

Get business unit by ID.

**Endpoint:** `GET /api/v1/dim/bu/{bu_id}`

**Parameters:**
- `buId: string` - Business Unit ID

**Response:** `BusinessUnit`

**Example:**
```typescript
import { getBusinessUnitById } from '@/services/businessUnit';

const bu = await getBusinessUnitById('BU001');
```

### `createBusinessUnit(buData)`

Create a new business unit.

**Endpoint:** `POST /api/v1/dim/bu`

**Request:**
```typescript
{
  bu_id: string;
  div_id: string;
  bu_name: string;
}
```

**Response:** `{ bu_id: string }`

**Example:**
```typescript
import { createBusinessUnit } from '@/services/businessUnit';

const result = await createBusinessUnit({
  bu_id: 'BU001',
  div_id: 'DIV001',
  bu_name: 'Retail Business Unit'
});
```

### `deleteBusinessUnit(buId)`

Delete a business unit.

**Endpoint:** `DELETE /api/v1/dim/delete/{bu_id}`

**Parameters:**
- `buId: string` - Business Unit ID

**Example:**
```typescript
import { deleteBusinessUnit } from '@/services/businessUnit';

await deleteBusinessUnit('BU001');
```

### `getBusinessUnitsByDivision(divisionId)`

Get business units by division ID.

**Endpoint:** `GET /api/v1/dim/bu/by-division/{division_id}`

**Parameters:**
- `divisionId: string` - Division ID

**Response:** `BusinessUnit[]`

**Example:**
```typescript
import { getBusinessUnitsByDivision } from '@/services/businessUnit';

const bus = await getBusinessUnitsByDivision('DIV001');
```

---

## Products

**File:** `services/product.ts`

### `getProductsPaginated(offset, limit)`

Get paginated list of products.

**Endpoint:** `GET /api/v1/dim/product?offset={offset}&limit={limit}`

**Parameters:**
- `offset: number` - Number of items to skip (default: 0)
- `limit: number` - Maximum items to return (default: 50, max: 500)

**Response:** `PaginatedResponse<Product>`

**Example:**
```typescript
import { getProductsPaginated } from '@/services/product';

const result = await getProductsPaginated(0, 50);
console.log(`Total: ${result.total}, Items: ${result.items.length}`);
```

### `getDistinctProducts()`

Get distinct products from fact dataset.

**Endpoint:** `GET /api/v1/dim/products`

**Response:** `ProductResponse[]`

**Example:**
```typescript
import { getDistinctProducts } from '@/services/product';

const products = await getDistinctProducts();
```

### `getProductItems(productName)`

Get product items by product name.

**Endpoint:** `GET /api/v1/dim/product/items?product_name={name}`

**Parameters:**
- `productName: string` - Product name

**Response:** `ProductItem[]`

**Example:**
```typescript
import { getProductItems } from '@/services/product';

const items = await getProductItems('Internet');
```

### `getProductByKey(productKey)`

Get product by UUID.

**Endpoint:** `GET /api/v1/dim/product/{product_key}`

**Parameters:**
- `productKey: string` - Product UUID

**Response:** `Product`

**Example:**
```typescript
import { getProductByKey } from '@/services/product';

const product = await getProductByKey('123e4567-e89b-12d3-a456-426614174000');
```

### `createProduct(productData)`

Create a new product.

**Endpoint:** `POST /api/v1/dim/product`

**Request:**
```typescript
{
  product_name?: string;
  sub_product_name?: string;
  product_item_name?: string;
  is_active?: boolean;
}
```

**Response:** `{ product_key: string }`

**Example:**
```typescript
import { createProduct } from '@/services/product';

const result = await createProduct({
  product_name: 'Internet',
  sub_product_name: 'Fiber',
  is_active: true
});
```

### `deleteProduct(productKey)`

Delete a product.

**Endpoint:** `DELETE /api/v1/dim/product/{product_key}`

**Parameters:**
- `productKey: string` - Product UUID

**Example:**
```typescript
import { deleteProduct } from '@/services/product';

await deleteProduct('123e4567-e89b-12d3-a456-426614174000');
```

### `getProductsByBU(buId)`

Get products by Business Unit ID.

**Endpoint:** `GET /api/v1/dim/product/bu/{bu_id}`

**Parameters:**
- `buId: string` - Business Unit ID

**Response:** `Product[]`

**Example:**
```typescript
import { getProductsByBU } from '@/services/product';

const products = await getProductsByBU('BU001');
```

---

## Customers

**File:** `services/customer.ts`

### `getCustomersPaginated(offset, limit)`

Get paginated list of customers.

**Endpoint:** `GET /api/v1/dim/customer?offset={offset}&limit={limit}`

**Parameters:**
- `offset: number` - Number of items to skip (default: 0)
- `limit: number` - Maximum items to return (default: 50, max: 500)

**Response:** `PaginatedResponse<Customer>`

**Example:**
```typescript
import { getCustomersPaginated } from '@/services/customer';

const result = await getCustomersPaginated(0, 50);
```

### `getCustomerByKey(customerKey)`

Get customer by UUID.

**Endpoint:** `GET /api/v1/dim/customer/{customer_key}`

**Parameters:**
- `customerKey: string` - Customer UUID

**Response:** `Customer`

**Example:**
```typescript
import { getCustomerByKey } from '@/services/customer';

const customer = await getCustomerByKey('123e4567-e89b-12d3-a456-426614174000');
```

### `createCustomer(customerData)`

Create a new customer.

**Endpoint:** `POST /api/v1/dim/customer`

**Request:**
```typescript
{
  customer?: string;
  customer_name?: string;
  country_code?: string;
  is_active?: boolean;
}
```

**Response:** `{ customer_id: string }`

**Example:**
```typescript
import { createCustomer } from '@/services/customer';

const result = await createCustomer({
  customer: 'CUST001',
  customer_name: 'Acme Corporation',
  country_code: 'US',
  is_active: true
});
```

### `deleteCustomer(customerKey)`

Delete a customer.

**Endpoint:** `DELETE /api/v1/dim/customer/{customer_key}`

**Parameters:**
- `customerKey: string` - Customer UUID

**Example:**
```typescript
import { deleteCustomer } from '@/services/customer';

await deleteCustomer('123e4567-e89b-12d3-a456-426614174000');
```

---

## Geography

**File:** `services/geography.ts`

### `getAllGeographies()`

Get all geographies.

**Endpoint:** `GET /api/v1/dim/geography`

**Response:** `Geography[]`

**Example:**
```typescript
import { getAllGeographies } from '@/services/geography';

const geographies = await getAllGeographies();
```

### `getGeographyByCode(countryCode)`

Get geography by country code.

**Endpoint:** `GET /api/v1/dim/geography/{country_code}`

**Parameters:**
- `countryCode: string` - Country code (e.g., 'US')

**Response:** `Geography`

**Example:**
```typescript
import { getGeographyByCode } from '@/services/geography';

const geo = await getGeographyByCode('US');
```

### `createGeography(geographyData)`

Create a new geography.

**Endpoint:** `POST /api/v1/dim/geography`

**Request:**
```typescript
{
  country_code: string;
  country?: string;
}
```

**Response:** `Geography`

**Example:**
```typescript
import { createGeography } from '@/services/geography';

const geo = await createGeography({
  country_code: 'US',
  country: 'United States'
});
```

### `deleteGeography(countryCode)`

Delete a geography.

**Endpoint:** `DELETE /api/v1/dim/geography/{country_code}`

**Parameters:**
- `countryCode: string` - Country code

**Example:**
```typescript
import { deleteGeography } from '@/services/geography';

await deleteGeography('US');
```

---

## Divisions

**File:** `services/division.ts`

### `getAllDivisions()`

Get all divisions.

**Endpoint:** `GET /api/v1/dim/division`

**Response:** `Division[]`

**Example:**
```typescript
import { getAllDivisions } from '@/services/division';

const divisions = await getAllDivisions();
```

### `getDivisionById(divId)`

Get division by ID.

**Endpoint:** `GET /api/v1/dim/division/{div_id}`

**Parameters:**
- `divId: string` - Division ID

**Response:** `Division`

**Example:**
```typescript
import { getDivisionById } from '@/services/division';

const division = await getDivisionById('DIV001');
```

### `createDivision(divisionData)`

Create a new division.

**Endpoint:** `POST /api/v1/dim/division`

**Request:**
```typescript
{
  div_id: string;
  division_name: string;
}
```

**Response:** `{ div_id: string }`

**Example:**
```typescript
import { createDivision } from '@/services/division';

const result = await createDivision({
  div_id: 'DIV001',
  division_name: 'Enterprise Division'
});
```

### `deleteDivision(divId)`

Delete a division.

**Endpoint:** `DELETE /api/v1/dim/division/{div_id}`

**Parameters:**
- `divId: string` - Division ID

**Example:**
```typescript
import { deleteDivision } from '@/services/division';

await deleteDivision('DIV001');
```

---

## Dates

**File:** `services/date.ts`

### `getAllDates()`

Get all date records from dim_date table.

**Endpoint:** `GET /api/v1/dim/dates`

**Response:** `DateDimension[]`

**Example:**
```typescript
import { getAllDates } from '@/services/date';

const dates = await getAllDates();
const dates2024 = dates.filter(d => d.year === 2024);
```

---

## Users

**File:** `services/user.ts`

### `loginUser(credentials)`

Login user with email and secret key.

**Endpoint:** `POST /api/v1/user/login`

**Request:**
```typescript
{
  username: string;
  secret_key: string;
}
```

**Response:** `AuthTokenResponse`

**Example:**
```typescript
import { loginUser } from '@/services/user';

const response = await loginUser({
  username: 'user@example.com',
  secret_key: 'password123'
});
```

### `getCurrentUser()`

Get current authenticated user details.

**Endpoint:** `GET /api/v1/user/get-user`

**Response:** `UserAccount`

**Example:**
```typescript
import { getCurrentUser } from '@/services/user';

const user = await getCurrentUser();
console.log(user.email, user.role);
```

### `updateUser(userId, updates)`

Update user account (Admin only).

**Endpoint:** `PATCH /api/v1/user/update/{user_id}`

**Parameters:**
- `userId: string` - User ID
- `updates: UserAccountUpdate` - Fields to update

**Response:** `UserAccount`

**Example:**
```typescript
import { updateUser } from '@/services/user';

const updated = await updateUser('user-id', {
  role: 'admin',
  is_active: true
});
```

### `getUserBUMapping(userEmail)`

Get Business Unit mapping for a user.

**Endpoint:** `GET /api/v1/user/get-bu/{user_email}`

**Parameters:**
- `userEmail: string` - User email address

**Response:** `UserBUMapping`

**Example:**
```typescript
import { getUserBUMapping } from '@/services/user';

const mapping = await getUserBUMapping('user@example.com');
console.log(mapping.bu_id, mapping.div_id);
```

---

## Admin

**File:** `services/admin.ts`

### `registerUser(userData, adminToken)`

Register a new user account (Admin only).

**Endpoint:** `POST /api/v1/admin/register`

**Request:**
```typescript
{
  email: string;
  secret_key: string;
  role: string;
  can_access_all?: boolean;
  is_active?: boolean;
}
```

**Headers:**
- `Authorization: Bearer {adminToken}`

**Response:** `{ status: number; message: string }`

**Example:**
```typescript
import { registerUser } from '@/services/admin';

const result = await registerUser({
  email: 'newuser@example.com',
  secret_key: 'password123',
  role: 'user',
  is_active: true
}, 'admin-token');
```

---

## Revenue

**File:** `services/revenue.ts`

### `getRevenueMetrics(level, extraDimensions, extraMetrics, filters)`

Get aggregated subscription revenue metrics.

**Endpoint:** `POST /api/v1/subscription_revenue/metrics?level={level}&extra_dimensions={...}&extra_metrics={...}`

**Parameters:**
- `level: 'overall' | 'bu' | 'product' | 'sub_product' | 'product_item'` - Aggregation level
- `extraDimensions: string[]` - Additional dimensions: 'month' | 'quarter' | 'country' | 'product_item'
- `extraMetrics: string[]` - Additional metrics: 'total_revenue' | 'total_customer' | etc.
- `filters?: SubscriptionRevenueFilter` - Optional filter criteria

**Response:** `RevenueMetricResponse[]`

**Example:**
```typescript
import { getRevenueMetrics } from '@/services/revenue';

const metrics = await getRevenueMetrics(
  'bu',
  ['month', 'country'],
  ['total_revenue', 'average_revenue'],
  {
    date_key: [202401, 202412],
    bu_id: ['BU001']
  }
);
```

---

## Support Cases

**File:** `services/support.ts`

### `getCaseMetrics(level, metricName, filters)`

Get aggregated case metrics report.

**Endpoint:** `POST /api/v1/support_case/metric-report?level={level}&metric_name={metric_name}`

**Parameters:**
- `level: 'overall' | 'bu' | 'main_product' | 'sub_product' | 'product_item'` - Aggregation level
- `metricName?: 'status' | 'contact_channel' | 'case_type'` - Optional metric category
- `filters?: CaseStatusFilter` - Optional filter criteria

**Response:** `CaseMetricResponse[]`

**Example:**
```typescript
import { getCaseMetrics } from '@/services/support';

const metrics = await getCaseMetrics(
  'bu',
  'status',
  {
    Status: ['Open', 'Resolved'],
    Opened_YYYYMM: [202401, 202412]
  }
);
```

---

## Churn Analysis

**File:** `services/churn.ts`

### `getChurnMetrics(level, request)`

Get churn metrics aggregated by level.

**Endpoint:** `POST /api/v1/analytics/churn?level={level}`

**Parameters:**
- `level: 'overall' | 'division' | 'business_unit' | 'main_product' | 'sub_product' | 'product_item'` - Aggregation level
- `request?: ChurnRequest` - Optional request with extra_dimensions and filters

**Filter Parameters:**
- `Month: number[]` - Date range in YYYYMM format (e.g., [202507, 202512])
- `Business_Unit?: string[]` - Filter by business unit
- `Main_Product_Name?: string[]` - Filter by main product
- `Sub_Product_Name?: string[]` - Filter by sub-product
- `Product_Item_Name?: string[]` - Filter by product item

**Response:** `ChurnMetricResponse[]`

**Example:**
```typescript
import { fetchChurnMetrics } from '@/services/churn';

const metrics = await fetchChurnMetrics('main_product', {
  extra_dimensions: ['country_code'],
  filters: {
    Month: [202507, 202512]
  }
});
```

### `getChurnRateTimeline(level, filters)`

Get churn rate timeline.

**Endpoint:** `POST /api/v1/analytics/churn/rate/timeline?level={level}`

**Parameters:**
- `level: 'overall' | 'division' | 'business_unit' | 'main_product' | 'sub_product' | 'product_item'` - Aggregation level
- `filters: ChurnFilter` - Filter criteria (REQUIRED - see below)

**Filter Parameters (REQUIRED):**
- `Month: number[]` ⚠️ **REQUIRED** - Date range in YYYYMM format (e.g., [202507, 202512])
- `Churn_Month: number[]` ⚠️ **REQUIRED** - Churn month range in YYYYMM format (e.g., [202507, 202512])

**Filter Parameters (OPTIONAL):**
- `Business_Unit?: string[]` - Filter by business unit
- `Main_Product_Name?: string[]` - Filter by main product
- `Sub_Product_Name?: string[]` - Filter by sub-product
- `Product_Item_Name?: string[]` - Filter by product item
- `Customer_Country_Code?: string[]` - Filter by country code

**Response:** `ChurnTimelineResponse[]` (Array of chronological churn rate data)

**Example:**
```typescript
import { fetchChurnTimeline } from '@/services/churn';

// ✅ CORRECT: Business unit level timeline with both Month and Churn_Month
const timeline = await fetchChurnTimeline('business_unit', {
  Month: [202507, 202512],
  Churn_Month: [202507, 202512],
  Business_Unit: ['EG Construction']
});

// ✅ CORRECT: Main product level timeline
const timeline = await fetchChurnTimeline('main_product', {
  Month: [202507, 202512],
  Churn_Month: [202507, 202512]
});
```

---

## Risk Analysis

**File:** `services/risk.ts`

### `getRiskBuckets(filters)`

Get churn risk bucket aggregation.

**Endpoint:** `POST /api/v1/risk-analysis/risk-bucket`

**Parameters:**
- `filters?: ChurnRiskFilter` - Optional filter criteria

**Response:** `ChurnRiskResponse[]`

**Example:**
```typescript
import { getRiskBuckets } from '@/services/risk';

const buckets = await getRiskBuckets({
  Business_Unit: ['Retail', 'SME'],
  Risk_Score_Category: ['High', 'Medium'],
  Month: [202501, 202512]
});
```

### `getRiskPredictions(request)`

Get risk predictions with pagination.

**Endpoint:** `POST /api/v1/risk-analysis/risk-predictions/paginated`

**Request:**
```typescript
{
  division?: string[];
  business_unit?: string[];
  main_product_name?: string[];
  sub_product_name?: string[];
  country?: string[];
  offset: number;
  limit: number;
}
```

**Response:** `RiskPredictionResponse`

**Example:**
```typescript
import { getRiskPredictions } from '@/services/risk';

const predictions = await getRiskPredictions({
  business_unit: ['Retail'],
  main_product_name: ['Internet'],
  offset: 0,
  limit: 20
});
```

---

## Export

**File:** `services/export.ts`

### `exportToCSV(data, fileName, randomStr)`

Export tabular data as CSV file.

**Endpoint:** `POST /api/v1/export/export_table`

**Parameters:**
- `data: Record<string, any> | Record<string, any>[]` - Data to export
- `fileName: string` - Output CSV file name
- `randomStr?: string` - Optional identifier

**Response:** `Blob` (CSV file)

**Example:**
```typescript
import { exportToCSV } from '@/services/export';

const csvBlob = await exportToCSV(
  [
    { name: 'John', age: 30 },
    { name: 'Jane', age: 25 }
  ],
  'users.csv'
);

// Create download link
const url = URL.createObjectURL(csvBlob);
const a = document.createElement('a');
a.href = url;
a.download = 'users.csv';
a.click();
URL.revokeObjectURL(url);
```

---

## Type Definitions

All TypeScript types are defined in `services/types/api.ts`. Key types include:

- `ApiResponse<T>` - Standard API response wrapper
- `PaginatedResponse<T>` - Paginated response structure
- `BusinessUnit`, `Product`, `Customer`, etc. - Entity types
- `RevenueMetricResponse`, `CaseMetricResponse`, etc. - Metric response types
- Filter types for each endpoint category

---

## Error Handling

All service functions throw `ApiError` on failure:

```typescript
import { ApiError } from '@/services/api/client';

try {
  const bus = await getAllBusinessUnits();
} catch (error) {
  if (error instanceof ApiError) {
    console.error(`API Error (${error.statusCode}): ${error.message}`);
  }
}
```

---

## Authentication

All API requests automatically include the JWT token from `localStorage.getItem('auth_token')` via the `apiFetch` wrapper.

To set the token after login:
```typescript
import { login } from '@/services/auth';

const response = await login(credentials);
localStorage.setItem('auth_token', response.access_token);
```

---

**Last Updated:** February 2026
