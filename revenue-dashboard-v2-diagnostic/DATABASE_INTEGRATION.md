# Database Schema Integration

## Overview

The mock data layer now uses a **star schema** that matches the actual database structure. This ensures that when you connect a real database, the transition will be seamless.

---

## Star Schema Structure

### Dimension Tables

| Table | Primary Key | Description |
|-------|-------------|-------------|
| **Dim_Geography** | `Country_Code` | Nordic countries (NO, DK, SE, FI, IS) |
| **Dim_Customer** | `Customer_Key` | 100 realistic Nordic companies (hospitals, municipalities) |
| **Dim_Product** | `Product_Key` | 27 products across 4 business units |
| **Dim_Date** | `Date_Key` | Monthly records from Jan 2024 to Feb 2026 (26 months) |
| **Dim_Channel** | `Channel_Key` | 6 support channels (Email, Phone, Web, Ticket, Chat, On-Site) |

### Fact Tables

| Table | Grain | Foreign Keys | Description |
|-------|-------|--------------|-------------|
| **Fact_Subscription_Revenue** | Monthly customer-product revenue | Date_Key, Customer_Key, Product_Key | MRR for each customer-product combo |
| **Fact_Case** | Individual support case | Date_Key, Customer_Key, Product_Key, Channel_Key | Support tickets with status |

---

## File Structure

```
frontend/src/mocks/data/
├── dimensions.ts         # 5 dimension tables with 100+ records
├── facts.ts              # 2 fact tables with smart generation
├── transformers.ts       # Converts star schema to API responses
└── index.ts              # Exports all data and transformers

backend/src/mocks/data/
├── dimensions.ts         # Copied from frontend
├── facts.ts              # Copied from frontend
└── transformers.ts       # Copied from frontend
```

---

## How It Works

### 1. Dimension Tables Store Master Data

```typescript
// Dim_Customer - 100 realistic Nordic companies
export const DIM_CUSTOMER: DimCustomer[] = [
  {
    Customer_Key: 1000,
    MasterdataCode: 'MDNO01000',
    Account_Name: 'Oslo Universitetssykehus HF',
    Country_Code: 'NO'
  },
  {
    Customer_Key: 1001,
    MasterdataCode: 'MDDK01001',
    Account_Name: 'Rigshospitalet København',
    Country_Code: 'DK'
  },
  // ... 98 more
];

// Dim_Product - Matches product hierarchy
export const DIM_PRODUCT: DimProduct[] = [
  {
    Product_Key: 2000,
    SalesItemNumber: 'CS1000',
    Main_Product: 'EG Construction',
    Sub_Product: 'Construction Site',
    Product_Name: 'EG Construction Site'
  },
  // ... 26 more
];
```

### 2. Fact Tables Store Transactions

```typescript
// Fact_Subscription_Revenue - Monthly recurring revenue
export const FACT_SUBSCRIPTION_REVENUE: FactSubscriptionRevenue[] = [
  {
    Date_Key: 202601,       // January 2026
    Customer_Key: 1000,     // Oslo Universitetssykehus HF
    Product_Key: 2015,      // EG Clinea
    Business_Unit: 'Healthcare',
    Revenue_Amount: 45000,
    Currency: 'NOK'
  },
  // ... thousands more
];

// Fact_Case - Support tickets
export const FACT_CASE: FactCase[] = [
  {
    Case_Key: 5000,
    CaseNumber: 'CASE-005000',
    Date_Key: 202601,
    Customer_Key: 1000,
    Product_Key: 2015,
    Channel_Key: 3,         // Web Portal
    CaseType: 'Technical Support',
    Status: 'Closed',
    Case_Count: 1
  },
  // ... more cases
];
```

### 3. Transformers Convert to API Format

```typescript
// transformers.ts converts star schema to BusinessUnit/Product/Customer

export function getBusinessUnits(): BusinessUnit[] {
  // 1. Get unique BUs from products
  // 2. Aggregate revenue from fact table
  // 3. Count unique customers
  // 4. Calculate churn rate
  // 5. Calculate health score

  return [
    {
      id: 'bu-healthcare',
      name: 'EG Healthcare',
      revenue: 45600000,      // Sum of all Healthcare revenue
      customerCount: 234,     // Unique customers
      churnRate: 2.8,         // Calculated from retention
      healthScore: 91,        // Based on churn + cases + revenue
      country: 'Denmark'
    },
    // ... more BUs
  ];
}

export function getCustomers(productId?: string): Customer[] {
  // 1. Filter revenue records by product
  // 2. Group by customer
  // 3. Calculate total revenue
  // 4. Get start date (earliest record)
  // 5. Calculate risk score from cases + revenue trend

  return [
    {
      id: 'customer-1000',
      name: 'Oslo Universitetssykehus HF',
      productId: 'product-2015',
      revenue: 1250000,         // Sum of all revenue
      startDate: '2024-03-01',  // First revenue record
      status: 'healthy',        // Calculated from riskScore
      riskScore: 25,            // Based on cases, revenue trend
      churnProbability: 20,
      lastActivityDate: '2026-02-01',
      country: 'Norway',
      industry: 'Healthcare'
    },
    // ... more customers
  ];
}
```

### 4. Services Use Transformers

```typescript
// Frontend: src/services/api/dashboardApi.ts
import { getBusinessUnits } from '@/mocks/data/transformers';

export async function fetchBusinessUnits(): Promise<BusinessUnit[]> {
  if (apiConfig.useMockData) {
    await simulateDelay();
    return getBusinessUnits();  // ← Uses transformer
  }
  return apiFetch<BusinessUnit[]>('/business-units');
}

// Backend: src/services/dashboardService.ts
import { getBusinessUnits } from '@/mocks/data/transformers';

export async function getBusinessUnits(): Promise<BusinessUnit[]> {
  // TODO: Query database
  return getBusinessUnits();  // ← Uses transformer
}
```

---

## Data Generation Logic

### Revenue Generation

```typescript
// Healthcare customers: 2-4 products, 20k-70k/month
// Other customers: 1-2 products, 10k-40k/month
// Monthly variation: +/- 10%
// Currency: Based on country (NOK, DKK, SEK, EUR, ISK)

generateSubscriptionRevenue() {
  DIM_CUSTOMER.forEach(customer => {
    const isHealthcare = customer.Account_Name.includes('sykehus') || ...;
    const numProducts = isHealthcare ? 2-4 : 1-2;
    const baseRevenue = isHealthcare ? 20k-70k : 10k-40k;

    // For each product, create monthly revenue records
    // from customer start date to present
  });
}
```

### Case Generation

```typescript
// 0-5 cases per customer-product combination
// Case types: Technical Support, Bug Report, Feature Request, etc.
// Older cases more likely to be closed (90% max)
// Cases linked to active subscriptions only

generateCases() {
  activeSubscriptions.forEach((subs, customerProductKey) => {
    const numCases = 0-5;
    for (let i = 0; i < numCases; i++) {
      // Pick random month when subscription was active
      // Pick random channel
      // Older cases → higher close probability
    }
  });
}
```

### Risk Score Calculation

```typescript
calculateRiskScore(customer, revenue, cases) {
  let riskScore = 0;

  // Revenue declining? +points
  const recentAvg = last3Months.avg();
  const olderAvg = months4to6.avg();
  riskScore += (olderAvg - recentAvg) / olderAvg * 100;

  // Open cases? +5 points each (max 30)
  const openCases = cases.filter(c => c.Status !== 'Closed');
  riskScore += Math.min(openCases.length * 5, 30);

  // No recent revenue? +40 points
  if (!hasRevenueIn2026) riskScore += 40;

  return Math.min(100, riskScore);
}
```

---

## Connecting Real Database

When you're ready to connect a real database:

### 1. Database Schema Matches Exactly

```sql
-- Already matches the TypeScript interfaces!

CREATE TABLE Dim_Geography (
  Country_Code VARCHAR(2) PRIMARY KEY,
  Country VARCHAR(100) NOT NULL
);

CREATE TABLE Dim_Customer (
  Customer_Key INTEGER PRIMARY KEY,
  MasterdataCode VARCHAR(20) NOT NULL,
  Account_Name VARCHAR(255) NOT NULL,
  Country_Code VARCHAR(2) REFERENCES Dim_Geography(Country_Code)
);

CREATE TABLE Dim_Product (
  Product_Key INTEGER PRIMARY KEY,
  SalesItemNumber VARCHAR(20) NOT NULL,
  Main_Product VARCHAR(100) NOT NULL,
  Sub_Product VARCHAR(100),
  Product_Name VARCHAR(255) NOT NULL
);

CREATE TABLE Dim_Date (
  Date_Key INTEGER PRIMARY KEY,
  Year INTEGER NOT NULL,
  Month VARCHAR(20) NOT NULL,
  Quarter VARCHAR(5) NOT NULL
);

CREATE TABLE Dim_Channel (
  Channel_Key INTEGER PRIMARY KEY,
  Contact_Channel VARCHAR(50) NOT NULL
);

CREATE TABLE Fact_Subscription_Revenue (
  Date_Key INTEGER REFERENCES Dim_Date(Date_Key),
  Customer_Key INTEGER REFERENCES Dim_Customer(Customer_Key),
  Product_Key INTEGER REFERENCES Dim_Product(Product_Key),
  Business_Unit VARCHAR(50),
  Revenue_Amount DECIMAL(15, 2),
  Currency VARCHAR(3),
  PRIMARY KEY (Date_Key, Customer_Key, Product_Key)
);

CREATE TABLE Fact_Case (
  Case_Key INTEGER PRIMARY KEY,
  CaseNumber VARCHAR(20) NOT NULL,
  Date_Key INTEGER REFERENCES Dim_Date(Date_Key),
  Customer_Key INTEGER REFERENCES Dim_Customer(Customer_Key),
  Product_Key INTEGER REFERENCES Dim_Product(Product_Key),
  Channel_Key INTEGER REFERENCES Dim_Channel(Channel_Key),
  CaseType VARCHAR(50),
  Status VARCHAR(20),
  Case_Count INTEGER DEFAULT 1
);
```

### 2. Replace Transformers with Queries

```typescript
// backend/src/services/dashboardService.ts

export async function getBusinessUnits(): Promise<BusinessUnit[]> {
  // Replace this:
  return getBusinessUnitsFromTransformer();

  // With this:
  const query = `
    SELECT
      dp.Main_Product as name,
      SUM(fsr.Revenue_Amount) as revenue,
      COUNT(DISTINCT fsr.Customer_Key) as customerCount,
      dg.Country as country
    FROM Fact_Subscription_Revenue fsr
    JOIN Dim_Product dp ON fsr.Product_Key = dp.Product_Key
    JOIN Dim_Customer dc ON fsr.Customer_Key = dc.Customer_Key
    JOIN Dim_Geography dg ON dc.Country_Code = dg.Country_Code
    GROUP BY dp.Main_Product, dg.Country
  `;

  const result = await db.query(query);

  // Calculate churn and health score
  return result.rows.map(row => ({
    id: getBUId(row.name),
    name: row.name,
    revenue: parseFloat(row.revenue),
    customerCount: parseInt(row.customerCount),
    churnRate: calculateChurnFromDB(row.name),
    healthScore: calculateHealthFromDB(row.name),
    country: row.country
  }));
}
```

### 3. Keep Frontend Unchanged

```typescript
// Frontend stays the same!
// It doesn't care if data comes from transformers or database

import { fetchBusinessUnits } from '@/services/api/dashboardApi';

function Dashboard() {
  const { businessUnits, loading, error } = useDashboardData();

  // Just works™
}
```

---

## Benefits of This Approach

### ✅ Production-Ready Schema
- Dimension tables for master data
- Fact tables for transactions
- Proper foreign keys and relationships
- Optimized for analytics queries

### ✅ Realistic Mock Data
- 100 actual Nordic company names
- Realistic revenue patterns (Healthcare higher than others)
- Support cases linked to subscriptions
- Proper date ranges and time-series data

### ✅ Seamless Database Migration
- TypeScript interfaces match SQL schema exactly
- No need to change API contracts
- Transformers can be replaced with queries 1:1
- Frontend never needs to change

### ✅ Consistent Data
- Same inputs = same outputs (deterministic generation)
- Relationships preserved (customers → products → BUs)
- No orphaned records or broken foreign keys

---

## Query Examples

### Get Revenue by Business Unit

```typescript
// Mock (current):
const revenue = getRevenueByBusinessUnit('Healthcare');

// Database (future):
const revenue = await db.query(`
  SELECT * FROM Fact_Subscription_Revenue
  WHERE Business_Unit = $1
`, ['Healthcare']);
```

### Get Customers at Risk

```typescript
// Mock (current):
const customers = getCustomers().filter(c => c.status === 'critical');

// Database (future):
const customers = await db.query(`
  SELECT
    dc.*,
    SUM(fsr.Revenue_Amount) as total_revenue,
    COUNT(fc.Case_Key) as open_cases
  FROM Dim_Customer dc
  LEFT JOIN Fact_Subscription_Revenue fsr ON dc.Customer_Key = fsr.Customer_Key
  LEFT JOIN Fact_Case fc ON dc.Customer_Key = fc.Customer_Key AND fc.Status IN ('Open', 'In Progress')
  GROUP BY dc.Customer_Key
  HAVING COUNT(fc.Case_Key) > 2 OR SUM(fsr.Revenue_Amount) < 50000
`);
```

### Calculate MRR Trend

```typescript
// Mock (current):
const mrr = getCurrentMRR('Healthcare');

// Database (future):
const mrr = await db.query(`
  SELECT
    dd.Year,
    dd.Month,
    SUM(fsr.Revenue_Amount) as mrr
  FROM Fact_Subscription_Revenue fsr
  JOIN Dim_Date dd ON fsr.Date_Key = dd.Date_Key
  WHERE fsr.Business_Unit = $1
  AND dd.Date_Key >= 202401
  GROUP BY dd.Year, dd.Month
  ORDER BY dd.Date_Key
`, ['Healthcare']);
```

---

## Next Steps

### Immediate (No Changes Needed)
1. ✅ Mock data now uses star schema
2. ✅ Frontend services use transformers
3. ✅ Backend services use transformers
4. ✅ All existing code still works

### When Ready for Database
1. Create database tables (SQL above)
2. Import mock data to database (optional)
3. Update `backend/src/config/database.ts` with connection
4. Replace transformer calls with queries in `dashboardService.ts`
5. Test with `VITE_USE_MOCK_DATA=false`

### Optional Enhancements
- Add indexes for common queries
- Implement caching layer (Redis)
- Add database migrations (Prisma, TypeORM)
- Create views for common aggregations
- Add partitioning for large fact tables

---

## Summary

**Before**: Hardcoded arrays with simple data structures

```typescript
const DEMO_BUSINESS_UNITS = [ /* hardcoded array */ ];
```

**Now**: Star schema with dimension + fact tables, transformed to API format

```typescript
// Dimensions store master data
export const DIM_CUSTOMER: DimCustomer[] = [ /* 100 companies */ ];
export const DIM_PRODUCT: DimProduct[] = [ /* 27 products */ ];

// Facts store transactions
export const FACT_SUBSCRIPTION_REVENUE = generateSubscriptionRevenue();

// Transformers convert to API format
export function getBusinessUnits() {
  // Aggregate facts, calculate metrics
  return [ /* BusinessUnit[] */ ];
}
```

**Future**: Drop-in replacement with database queries

```typescript
export async function getBusinessUnits() {
  const result = await db.query('SELECT ... FROM Fact_Subscription_Revenue ...');
  return result.rows;
}
```

---

**The data layer is now production-ready and database-compatible!** 🎉
