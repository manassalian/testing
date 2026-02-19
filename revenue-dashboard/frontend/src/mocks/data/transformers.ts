// /**
//  * Data Transformers - Convert Star Schema to API Response Formats
//  *
//  * This file bridges the database star schema (dimensions + facts) with the
//  * API response formats expected by the frontend components.
//  */

// import {
//   DIM_CUSTOMER,
//   DIM_PRODUCT,
//   DIM_GEOGRAPHY,
//   DIM_DATE,
//   getCustomerByKey,
//   getProductByKey,
//   getProductsByMainProductName,
//   type DimCustomer,
//   type DimProduct,
// } from './dimensions';

// import {
//   FACT_SUBSCRIPTION_REVENUE,
//   FACT_CASE,
//   getRevenueByCustomer,
//   getRevenueByProduct,
//   getRevenueByBusinessUnit,
//   getCasesByCustomer,
//   getCasesByProduct,
//   getOpenCases,
//   getTotalRevenueForCustomer,
//   getTotalRevenueForProduct,
//   getCurrentMRR,
//   calculateChurnRate,
//   type FactSubscriptionRevenue,
//   type FactCase,
// } from './facts';

// // API Response Types (what the services return)
// export interface BusinessUnit {
//   id: string;
//   name: string;
//   revenue: number;
//   customerCount: number;
//   churnRate: number;
//   healthScore: number;
//   country: string;
// }

// export interface Product {
//   id: string;
//   businessUnit: string;            // Excel: "Business Unit" (e.g., "EG Construction")
//   mainProductName: string;         // Excel: "Main Product Name" (e.g., "EG Construction Site")
//   subProductName: string;          // Excel: "Sub Product Name" (e.g., "Construction Site-App")
//   productItemName: string;         // Excel: "Product Item Name" (e.g., "Hour Registration App")
//   gcoaerp: string;                 // Excel: "GCOAERP" (e.g., "Total Subscription Service")
//   businessUnitId: string;          // Derived for API (e.g., "bu-construction")
//   revenue: number;
//   customerCount: number;
//   churnRate: number;
//   adoptionRate: number;
// }

// export interface Customer {
//   id: string;
//   name: string;
//   productId: string;
//   revenue: number;
//   startDate: string;
//   status: 'healthy' | 'at-risk' | 'critical';
//   riskScore: number;
//   churnProbability: number;
//   lastActivityDate: string;
//   country: string;
//   industry: string;
// }

// // ===== Business Unit Transformations =====

// /**
//  * Calculate health score based on churn rate, revenue growth, and case volume
//  */
// function calculateHealthScore(buName: string): number {
//   const churnRate = calculateChurnRate(buName, 12);
//   const openCases = getOpenCases().filter(c => {
//     const product = getProductByKey(c.Product_Key);
//     return product && getBUNameFromBusinessUnit(product.Business_Unit) === buName;
//   });

//   const revenue = getRevenueByBusinessUnit(buName);
//   const avgRevenue = revenue.length > 0 ? revenue.reduce((sum, r) => sum + r.Revenue_Amount, 0) / revenue.length : 0;

//   // Health score formula: base 100, minus churn penalty, minus case volume penalty
//   const churnPenalty = churnRate * 2; // 2 points per 1% churn
//   const casePenalty = Math.min(openCases.length / 10, 15); // max 15 points for cases

//   const healthScore = Math.max(0, Math.min(100, 100 - churnPenalty - casePenalty));
//   return Math.round(healthScore);
// }

// /**
//  * Map Business_Unit to short BU name for fact table
//  */
// function getBUNameFromBusinessUnit(businessUnit: string): string {
//   const mapping: Record<string, string> = {
//     'EG Construction': 'Construction',
//     'EG Energy': 'Energy',
//     'EG Healthcare': 'Healthcare',
//     'Facility Management': 'FM',
//   };
//   return mapping[businessUnit] || businessUnit;
// }

// /**
//  * Map Main Product Name to BU Name (for MRR lookups)
//  */
// function getBUNameFromMainProduct(mainProduct: string): string {
//   if (mainProduct.includes('Construction')) return 'Construction';
//   if (mainProduct.includes('Energy')) return 'Energy';
//   if (mainProduct.includes('Healthcare')) return 'Healthcare';
//   if (mainProduct.includes('Facility')) return 'FM';
//   return mainProduct;
// }

// /**
//  * Get BU ID from name
//  */
// function getBUIdFromName(name: string): string {
//   const idMap: Record<string, string> = {
//     'Construction': 'bu-construction',
//     'Energy': 'bu-energy',
//     'Healthcare': 'bu-healthcare',
//     'FM': 'bu-fm',
//   };
//   return idMap[name] || `bu-${name.toLowerCase().replace(/\s+/g, '-')}`;
// }

// /**
//  * Transform dimension/fact data into BusinessUnit format
//  */
// export function getBusinessUnits(): BusinessUnit[] {
//   const businessUnits = new Map<string, BusinessUnit>();

//   // Get unique BUs from products
//   const uniqueBUs = [...new Set(DIM_PRODUCT.map(p => p.Business_Unit))];

//   uniqueBUs.forEach(businessUnit => {
//     const buName = getBUNameFromBusinessUnit(businessUnit);
//     const revenue = getRevenueByBusinessUnit(buName);

//     // Get unique customers for this BU
//     const customerKeys = new Set(revenue.map(r => r.Customer_Key));

//     // Calculate total revenue
//     const totalRevenue = revenue.reduce((sum, r) => sum + r.Revenue_Amount, 0);

//     // Get primary country (most common in revenue records)
//     const countryCounts = new Map<string, number>();
//     revenue.forEach(r => {
//       const customer = getCustomerByKey(r.Customer_Key);
//       if (customer) {
//         const count = countryCounts.get(customer.Country_Code) || 0;
//         countryCounts.set(customer.Country_Code, count + 1);
//       }
//     });

//     let primaryCountryCode = 'NO';
//     let maxCount = 0;
//     countryCounts.forEach((count, code) => {
//       if (count > maxCount) {
//         maxCount = count;
//         primaryCountryCode = code;
//       }
//     });

//     const geo = DIM_GEOGRAPHY.find(g => g.Country_Code === primaryCountryCode);

//     businessUnits.set(businessUnit, {
//       id: getBUIdFromName(buName),
//       name: businessUnit,
//       revenue: totalRevenue,
//       customerCount: customerKeys.size,
//       churnRate: calculateChurnRate(buName, 12),
//       healthScore: calculateHealthScore(buName),
//       country: geo?.Country || 'Norway',
//     });
//   });

//   return Array.from(businessUnits.values());
// }

// /**
//  * Get a single business unit by ID
//  */
// export function getBusinessUnitById(buId: string): BusinessUnit | null {
//   return getBusinessUnits().find(bu => bu.id === buId) || null;
// }

// // ===== Product Transformations =====

// /**
//  * Transform dimension/fact data into Product format
//  */
// export function getProducts(businessUnitId?: string): Product[] {
//   const products: Product[] = [];

//   DIM_PRODUCT.forEach(dimProduct => {
//     const buName = getBUNameFromBusinessUnit(dimProduct.Business_Unit);
//     const buId = getBUIdFromName(buName);

//     // Filter by BU if specified
//     if (businessUnitId && buId !== businessUnitId) {
//       return;
//     }

//     const revenue = getRevenueByProduct(dimProduct.Product_Key);

//     // Get unique customers
//     const customerKeys = new Set(revenue.map(r => r.Customer_Key));

//     // Calculate total revenue
//     const totalRevenue = revenue.reduce((sum, r) => sum + r.Revenue_Amount, 0);

//     // Calculate churn rate for this product (simplified - look at customer retention)
//     const recentRevenue = revenue.filter(r => {
//       const date = DIM_DATE.find(d => d.Date_Key === r.Date_Key);
//       return date && date.Year === 2026;
//     });
//     const recentCustomers = new Set(recentRevenue.map(r => r.Customer_Key));
//     const churnRate = customerKeys.size > 0
//       ? ((customerKeys.size - recentCustomers.size) / customerKeys.size) * 100
//       : 0;

//     // Adoption rate (customers with recent activity vs total)
//     const adoptionRate = customerKeys.size > 0
//       ? (recentCustomers.size / customerKeys.size) * 100
//       : 0;

//     products.push({
//       id: `product-${dimProduct.Product_Key}`,
//       businessUnit: dimProduct.Business_Unit,              // Excel: "Business Unit"
//       mainProductName: dimProduct.Main_Product_Name,       // Excel: "Main Product Name"
//       subProductName: dimProduct.Sub_Product_Name,         // Excel: "Sub Product Name"
//       productItemName: dimProduct.Product_Item_Name,       // Excel: "Product Item Name"
//       gcoaerp: dimProduct.GCOAERP,                         // Excel: "GCOAERP"
//       businessUnitId: buId,
//       revenue: totalRevenue,
//       customerCount: customerKeys.size,
//       churnRate: Math.max(0, Math.round(churnRate * 10) / 10),
//       adoptionRate: Math.round(adoptionRate),
//     });
//   });

//   return products.sort((a, b) => b.revenue - a.revenue);
// }

// /**
//  * Get products for a specific business unit
//  */
// export function getProductsByBU(businessUnitId: string): Product[] {
//   return getProducts(businessUnitId);
// }

// /**
//  * Get a single product by ID
//  */
// export function getProductById(productId: string): Product | null {
//   return getProducts().find(p => p.id === productId) || null;
// }

// // ===== Customer Transformations =====

// /**
//  * Calculate risk score based on churn probability, case volume, and activity
//  */
// function calculateRiskScore(
//   customer: DimCustomer,
//   revenue: FactSubscriptionRevenue[],
//   cases: FactCase[]
// ): number {
//   // Base risk: 0-100
//   let riskScore = 0;

//   // Revenue trend (declining = higher risk)
//   if (revenue.length >= 3) {
//     const recent3 = revenue.slice(-3);
//     const older3 = revenue.slice(-6, -3);

//     if (older3.length >= 3) {
//       const recentAvg = recent3.reduce((sum, r) => sum + r.Revenue_Amount, 0) / recent3.length;
//       const olderAvg = older3.reduce((sum, r) => sum + r.Revenue_Amount, 0) / older3.length;

//       const decline = ((olderAvg - recentAvg) / olderAvg) * 100;
//       riskScore += Math.max(0, decline);
//     }
//   }

//   // Open cases (more cases = higher risk)
//   const openCases = cases.filter(c => c.Status !== 'Closed' && c.Status !== 'Resolved');
//   riskScore += Math.min(openCases.length * 5, 30); // max 30 points

//   // No recent revenue (max 40 points)
//   const hasRecentRevenue = revenue.some(r => {
//     const date = DIM_DATE.find(d => d.Date_Key === r.Date_Key);
//     return date && date.Year === 2026 && date.Month !== 'January';
//   });
//   if (!hasRecentRevenue) {
//     riskScore += 40;
//   }

//   return Math.min(100, Math.round(riskScore));
// }

// /**
//  * Determine customer status from risk score
//  */
// function getCustomerStatus(riskScore: number): 'healthy' | 'at-risk' | 'critical' {
//   if (riskScore >= 70) return 'critical';
//   if (riskScore >= 40) return 'at-risk';
//   return 'healthy';
// }

// /**
//  * Get industry from account name (heuristic)
//  */
// function getIndustryFromName(accountName: string): string {
//   const name = accountName.toLowerCase();

//   if (name.includes('sykehus') || name.includes('sjukhus') ||
//     name.includes('sairaala') || name.includes('hospital')) {
//     return 'Healthcare';
//   }

//   if (name.includes('kommune') || name.includes('stad') || name.includes('kaupunki')) {
//     return 'Government';
//   }

//   return 'Other';
// }

// /**
//  * Transform dimension/fact data into Customer format
//  */
// export function getCustomers(productId?: string): Customer[] {
//   const customers: Customer[] = [];

//   // Get revenue records
//   let revenueRecords = FACT_SUBSCRIPTION_REVENUE;

//   // Filter by product if specified
//   if (productId) {
//     const productKey = parseInt(productId.replace('product-', ''));
//     if (!isNaN(productKey)) {
//       revenueRecords = revenueRecords.filter(r => r.Product_Key === productKey);
//     }
//   }

//   // Group by customer
//   const customerRevenue = new Map<number, FactSubscriptionRevenue[]>();
//   revenueRecords.forEach(rev => {
//     if (!customerRevenue.has(rev.Customer_Key)) {
//       customerRevenue.set(rev.Customer_Key, []);
//     }
//     customerRevenue.get(rev.Customer_Key)!.push(rev);
//   });

//   // Transform each customer
//   customerRevenue.forEach((revenue, customerKey) => {
//     const dimCustomer = getCustomerByKey(customerKey);
//     if (!dimCustomer) return;

//     const cases = getCasesByCustomer(customerKey);
//     const totalRevenue = getTotalRevenueForCustomer(customerKey);

//     // Get start date (earliest revenue record)
//     const sortedRevenue = [...revenue].sort((a, b) => a.Date_Key - b.Date_Key);
//     const startDateKey = sortedRevenue[0].Date_Key;
//     const startDateDim = DIM_DATE.find(d => d.Date_Key === startDateKey);
//     const startDate = startDateDim
//       ? `${startDateDim.Year}-${String(startDateDim.Date_Key % 100).padStart(2, '0')}-01`
//       : '2024-01-01';

//     // Get last activity date (most recent revenue record)
//     const lastDateKey = sortedRevenue[sortedRevenue.length - 1].Date_Key;
//     const lastDateDim = DIM_DATE.find(d => d.Date_Key === lastDateKey);
//     const lastActivityDate = lastDateDim
//       ? `${lastDateDim.Year}-${String(lastDateDim.Date_Key % 100).padStart(2, '0')}-01`
//       : new Date().toISOString();

//     const riskScore = calculateRiskScore(dimCustomer, revenue, cases);
//     const churnProbability = Math.round(riskScore * 0.8);

//     // Get product ID (use most recent product)
//     const recentProduct = sortedRevenue[sortedRevenue.length - 1].Product_Key;
//     const productIdStr = `product-${recentProduct}`;

//     const geo = DIM_GEOGRAPHY.find(g => g.Country_Code === dimCustomer.Country_Code);

//     customers.push({
//       id: `customer-${customerKey}`,
//       name: dimCustomer.Account_Name,
//       productId: productIdStr,
//       revenue: totalRevenue,
//       startDate,
//       status: getCustomerStatus(riskScore),
//       riskScore,
//       churnProbability,
//       lastActivityDate,
//       country: geo?.Country || 'Norway',
//       industry: getIndustryFromName(dimCustomer.Account_Name),
//     });
//   });

//   return customers.sort((a, b) => b.revenue - a.revenue);
// }

// /**
//  * Get customers for a specific product
//  */
// export function getCustomersByProduct(productId: string): Customer[] {
//   return getCustomers(productId);
// }

// /**
//  * Get a single customer by ID
//  */
// export function getCustomerById(customerId: string): Customer | null {
//   return getCustomers().find(c => c.id === customerId) || null;
// }

// // ===== Dashboard Metrics =====

// export interface DashboardMetrics {
//   totalRevenue: number;
//   totalCustomers: number;
//   averageChurnRate: number;
//   openCases: number;
//   mrr: number;
// }

// /**
//  * Calculate aggregated dashboard metrics
//  */
// export function getDashboardMetrics(businessUnitId?: string): DashboardMetrics {
//   let revenue = FACT_SUBSCRIPTION_REVENUE;

//   // Filter by BU if specified
//   if (businessUnitId) {
//     const bu = getBusinessUnitById(businessUnitId);
//     if (bu) {
//       revenue = getRevenueByBusinessUnit(getBUNameFromBusinessUnit(bu.name));
//     }
//   }

//   const uniqueCustomers = new Set(revenue.map(r => r.Customer_Key));
//   const totalRevenue = revenue.reduce((sum, r) => sum + r.Revenue_Amount, 0);

//   // Calculate MRR
//   const mrr = businessUnitId
//     ? getCurrentMRR(getBUNameFromBusinessUnit(getBusinessUnitById(businessUnitId)!.name))
//     : getCurrentMRR();

//   // Get churn rate
//   const businessUnits = getBusinessUnits();
//   const avgChurn = businessUnits.reduce((sum, bu) => sum + bu.churnRate, 0) / businessUnits.length;

//   // Open cases
//   const openCases = getOpenCases().length;

//   return {
//     totalRevenue,
//     totalCustomers: uniqueCustomers.size,
//     averageChurnRate: Math.round(avgChurn * 10) / 10,
//     openCases,
//     mrr,
//   };
// }

// // ===== Search =====

// export interface SearchResult {
//   type: 'business-unit' | 'product' | 'customer';
//   id: string;
//   name: string;
//   description: string;
// }

// /**
//  * Search across all entities
//  */
// export function searchAll(query: string): SearchResult[] {
//   const results: SearchResult[] = [];
//   const lowerQuery = query.toLowerCase();

//   // Search business units
//   getBusinessUnits().forEach(bu => {
//     if (bu.name.toLowerCase().includes(lowerQuery)) {
//       results.push({
//         type: 'business-unit',
//         id: bu.id,
//         name: bu.name,
//         description: `${bu.customerCount} customers • ${bu.country}`,
//       });
//     }
//   });

//   // Search products
//   getProducts().forEach(product => {
//     if (product.mainProductName.toLowerCase().includes(lowerQuery) ||
//       product.subProductName.toLowerCase().includes(lowerQuery)) {
//       results.push({
//         type: 'product',
//         id: product.id,
//         name: product.mainProductName,
//         description: `${product.customerCount} customers • Revenue: $${(product.revenue / 1000000).toFixed(1)}M`,
//       });
//     }
//   });

//   // Search customers
//   getCustomers().forEach(customer => {
//     if (customer.name.toLowerCase().includes(lowerQuery)) {
//       results.push({
//         type: 'customer',
//         id: customer.id,
//         name: customer.name,
//         description: `${customer.country} • ${customer.industry}`,
//       });
//     }
//   });

//   return results;
// }
