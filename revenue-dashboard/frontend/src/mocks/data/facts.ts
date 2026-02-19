// /**
//  * Fact Tables - Matching Database Schema
//  * Fact_Subscription_Revenue and Fact_Case
//  */

// import {
//   DIM_CUSTOMER,
//   DIM_PRODUCT,
//   DIM_DATE,
//   DIM_CHANNEL,
//   type DimCustomer,
//   type DimProduct,
//   type DimDate,
// } from './dimensions';

// // ===== Fact_Subscription_Revenue =====
// export interface FactSubscriptionRevenue {
//   Date_Key: number;          // FK to Dim_Date
//   Customer_Key: number;      // FK to Dim_Customer
//   Product_Key: number;       // FK to Dim_Product
//   Business_Unit: string;
//   Revenue_Amount: number;
//   Currency: string;
// }

// /**
//  * Generate subscription revenue records
//  * Creates monthly recurring revenue for active customer-product combinations
//  */
// function generateSubscriptionRevenue(): FactSubscriptionRevenue[] {
//   const records: FactSubscriptionRevenue[] = [];

//   // Business Unit mapping from Main_Product
//   const buMapping: Record<string, string> = {
//     'EG Construction': 'Construction',
//     'EG Energy': 'Energy',
//     'EG Healthcare': 'Healthcare',
//     'Facility Management': 'FM',
//   };

//   // Currency by country (comprehensive)
//   const currencyMap: Record<string, string> = {
//     'NO': 'NOK',
//     'DK': 'DKK',
//     'SE': 'SEK',
//     'FI': 'EUR',
//     'IS': 'ISK',
//     'DE': 'EUR',
//     'AT': 'EUR',
//     'CH': 'CHF',
//     'NL': 'EUR',
//     'BE': 'EUR',
//     'LU': 'EUR',
//     'UK': 'GBP',
//     'IE': 'EUR',
//     'PL': 'PLN',
//     'EE': 'EUR',
//   };

//   console.log('[generateSubscriptionRevenue] Starting generation with', DIM_CUSTOMER.length, 'customers');

//   // For each customer, assign 1-3 random products
//   DIM_CUSTOMER.forEach(customer => {
//     // Healthcare customers have more products
//     const isHealthcare = customer.Account_Name.includes('sykehus') ||
//       customer.Account_Name.includes('sjukhus') ||
//       customer.Account_Name.includes('sairaala') ||
//       customer.Account_Name.includes('hospital');

//     const numProducts = isHealthcare ? Math.floor(Math.random() * 3) + 2 : Math.floor(Math.random() * 2) + 1;
//     const customerProducts = new Set<number>();

//     // Select random products for this customer
//     while (customerProducts.size < numProducts) {
//       const randomProduct = DIM_PRODUCT[Math.floor(Math.random() * DIM_PRODUCT.length)];
//       customerProducts.add(randomProduct.Product_Key);
//     }

//     // For each product, create monthly revenue records
//     customerProducts.forEach(productKey => {
//       const product = DIM_PRODUCT.find(p => p.Product_Key === productKey)!;
//       const businessUnit = buMapping[product.Business_Unit] || 'Other';
//       const currency = currencyMap[customer.Country_Code] || 'EUR';

//       // Base revenue varies by product type - SIGNIFICANTLY INCREASED
//       const baseRevenue = isHealthcare
//         ? Math.floor(Math.random() * 150000) + 50000  // 50k-200k for healthcare  
//         : Math.floor(Math.random() * 100000) + 25000; // 25k-125k for others

//       // Customer started at some point in the last 24 months
//       const startMonth = Math.floor(Math.random() * 6); // Started 0-6 months ago (more recent = more data)

//       // Generate monthly records from start date to present
//       DIM_DATE.slice(startMonth).forEach((date, monthIndex) => {
//         // Add some monthly variation (+/- 15%)
//         const variation = (Math.random() * 0.3 - 0.15);
//         const revenue = Math.round(baseRevenue * (1 + variation));

//         records.push({
//           Date_Key: date.Date_Key,
//           Customer_Key: customer.Customer_Key,
//           Product_Key: productKey,
//           Business_Unit: businessUnit,
//           Revenue_Amount: revenue,
//           Currency: currency,
//         });
//       });
//     });
//   });

//   return records;
// }

// export const FACT_SUBSCRIPTION_REVENUE = generateSubscriptionRevenue();

// // Debug: Verify data generation
// console.log('[facts.ts] Generated FACT_SUBSCRIPTION_REVENUE records:', FACT_SUBSCRIPTION_REVENUE.length);
// if (FACT_SUBSCRIPTION_REVENUE.length > 0) {
//   const sample = FACT_SUBSCRIPTION_REVENUE[0];
//   console.log('[facts.ts] Sample revenue record:', sample);
//   const totalRevenue = FACT_SUBSCRIPTION_REVENUE.reduce((sum, r) => sum + r.Revenue_Amount, 0);
//   console.log('[facts.ts] Total revenue in dataset: $', (totalRevenue / 1000000).toFixed(2), 'M');
// }

// // ===== Fact_Case =====
// export interface FactCase {
//   Case_Key: number;          // PK
//   CaseNumber: string;
//   Date_Key: number;          // FK to Dim_Date
//   Customer_Key: number;      // FK to Dim_Customer
//   Product_Key: number;       // FK to Dim_Product
//   Channel_Key: number;       // FK to Dim_Channel
//   CaseType: string;
//   Status: string;
//   Case_Count: number;
// }

// /**
//  * Generate support cases
//  * Creates realistic support case data linked to customers and products
//  */
// function generateCases(): FactCase[] {
//   const cases: FactCase[] = [];

//   const caseTypes = [
//     'Technical Support',
//     'Bug Report',
//     'Feature Request',
//     'User Training',
//     'Configuration',
//     'Integration Issue',
//     'Performance',
//     'Data Migration',
//     'Billing Question',
//     'General Inquiry',
//   ];

//   const statuses = ['Open', 'In Progress', 'Resolved', 'Closed', 'Pending Customer'];

//   let caseKey = 5000;

//   // Generate cases for active subscriptions
//   const activeSubscriptions = new Map<string, FactSubscriptionRevenue[]>();

//   // Group subscriptions by customer-product
//   FACT_SUBSCRIPTION_REVENUE.forEach(sub => {
//     const key = `${sub.Customer_Key}-${sub.Product_Key}`;
//     if (!activeSubscriptions.has(key)) {
//       activeSubscriptions.set(key, []);
//     }
//     activeSubscriptions.get(key)!.push(sub);
//   });

//   // For each customer-product combination, generate 1-8 cases (increased from 0-5)
//   activeSubscriptions.forEach((subs, key) => {
//     const [customerKey, productKey] = key.split('-').map(Number);
//     const numCases = Math.floor(Math.random() * 8) + 1; // 1-8 cases (always at least 1)

//     for (let i = 0; i < numCases; i++) {
//       // Pick a random month when this subscription was active
//       const randomSub = subs[Math.floor(Math.random() * subs.length)];

//       // Pick a random channel
//       const channelKey = DIM_CHANNEL[Math.floor(Math.random() * DIM_CHANNEL.length)].Channel_Key;

//       // Pick case type and status
//       const caseType = caseTypes[Math.floor(Math.random() * caseTypes.length)];

//       // Older cases more likely to be closed
//       const monthsAgo = DIM_DATE.length - DIM_DATE.findIndex(d => d.Date_Key === randomSub.Date_Key);
//       const closeProbability = Math.min(monthsAgo / 12, 0.9); // 90% max close rate
//       const status = Math.random() < closeProbability
//         ? (Math.random() < 0.8 ? 'Closed' : 'Resolved')
//         : statuses[Math.floor(Math.random() * statuses.length)];

//       cases.push({
//         Case_Key: caseKey++,
//         CaseNumber: `CASE-${String(caseKey).padStart(6, '0')}`,
//         Date_Key: randomSub.Date_Key,
//         Customer_Key: customerKey,
//         Product_Key: productKey,
//         Channel_Key: channelKey,
//         CaseType: caseType,
//         Status: status,
//         Case_Count: 1,
//       });
//     }
//   });

//   return cases;
// }

// export const FACT_CASE = generateCases();

// // Debug: Verify case generation
// console.log('[facts.ts] Generated FACT_CASE records:', FACT_CASE.length);
// if (FACT_CASE.length > 0) {
//   console.log('[facts.ts] Sample case record:', FACT_CASE[0]);
// }


// // ===== Query Helper Functions =====

// /**
//  * Get revenue for a specific customer
//  */
// export function getRevenueByCustomer(customerKey: number): FactSubscriptionRevenue[] {
//   return FACT_SUBSCRIPTION_REVENUE.filter(r => r.Customer_Key === customerKey);
// }

// /**
//  * Get revenue for a specific product
//  */
// export function getRevenueByProduct(productKey: number): FactSubscriptionRevenue[] {
//   return FACT_SUBSCRIPTION_REVENUE.filter(r => r.Product_Key === productKey);
// }

// /**
//  * Get revenue for a business unit
//  */
// export function getRevenueByBusinessUnit(businessUnit: string): FactSubscriptionRevenue[] {
//   return FACT_SUBSCRIPTION_REVENUE.filter(r => r.Business_Unit === businessUnit);
// }

// /**
//  * Get revenue for a specific date/month
//  */
// export function getRevenueByDate(dateKey: number): FactSubscriptionRevenue[] {
//   return FACT_SUBSCRIPTION_REVENUE.filter(r => r.Date_Key === dateKey);
// }

// /**
//  * Get cases for a customer
//  */
// export function getCasesByCustomer(customerKey: number): FactCase[] {
//   return FACT_CASE.filter(c => c.Customer_Key === customerKey);
// }

// /**
//  * Get cases for a product
//  */
// export function getCasesByProduct(productKey: number): FactCase[] {
//   return FACT_CASE.filter(c => c.Product_Key === productKey);
// }

// /**
//  * Get open cases
//  */
// export function getOpenCases(): FactCase[] {
//   return FACT_CASE.filter(c => c.Status !== 'Closed' && c.Status !== 'Resolved');
// }

// /**
//  * Calculate total revenue for a customer
//  */
// export function getTotalRevenueForCustomer(customerKey: number): number {
//   return getRevenueByCustomer(customerKey)
//     .reduce((sum, r) => sum + r.Revenue_Amount, 0);
// }

// /**
//  * Calculate total revenue for a product
//  */
// export function getTotalRevenueForProduct(productKey: number): number {
//   return getRevenueByProduct(productKey)
//     .reduce((sum, r) => sum + r.Revenue_Amount, 0);
// }

// /**
//  * Calculate MRR (Monthly Recurring Revenue) for current month
//  */
// export function getCurrentMRR(businessUnit?: string): number {
//   const currentMonth = Math.max(...DIM_DATE.map(d => d.Date_Key));
//   let revenue = getRevenueByDate(currentMonth);

//   if (businessUnit) {
//     revenue = revenue.filter(r => r.Business_Unit === businessUnit);
//   }

//   return revenue.reduce((sum, r) => sum + r.Revenue_Amount, 0);
// }

// /**
//  * Calculate churn rate for a business unit
//  */
// export function calculateChurnRate(businessUnit: string, months: number = 12): number {
//   const recentMonths = DIM_DATE.slice(-months).map(d => d.Date_Key);

//   // Count unique customers at start and end
//   const startMonth = recentMonths[0];
//   const endMonth = recentMonths[recentMonths.length - 1];

//   const startCustomers = new Set(
//     FACT_SUBSCRIPTION_REVENUE
//       .filter(r => r.Date_Key === startMonth && r.Business_Unit === businessUnit)
//       .map(r => r.Customer_Key)
//   );

//   const endCustomers = new Set(
//     FACT_SUBSCRIPTION_REVENUE
//       .filter(r => r.Date_Key === endMonth && r.Business_Unit === businessUnit)
//       .map(r => r.Customer_Key)
//   );

//   const churned = [...startCustomers].filter(c => !endCustomers.has(c)).length;

//   return startCustomers.size > 0 ? (churned / startCustomers.size) * 100 : 0;
// }
