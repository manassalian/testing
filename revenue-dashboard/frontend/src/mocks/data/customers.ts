// /**
//  * Demo Customer Data
//  * Structure mimics what the real API will return
//  */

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

// // Demo customer name pools
// const COMPANY_PREFIXES = ['Global', 'Nordic', 'Advanced', 'Prime', 'Apex', 'Stellar', 'Quantum', 'NextGen', 'Digital', 'Smart'];
// const COMPANY_TYPES = ['Tech', 'Systems', 'Solutions', 'Group', 'Industries', 'Corp', 'Ventures', 'Partners', 'Consulting', 'Services'];
// const COMPANY_SUFFIXES = ['AS', 'AB', 'ApS', 'Ltd', 'Inc', 'GmbH', 'Oy', ''];

// const INDUSTRIES = ['Healthcare', 'Manufacturing', 'Retail', 'Finance', 'Energy', 'Construction', 'Education', 'Government', 'Technology', 'Logistics'];
// const COUNTRIES = ['Norway', 'Denmark', 'Sweden', 'Finland', 'Iceland'];

// /**
//  * Generate a realistic company name
//  */
// function generateCompanyName(seed: number): string {
//   const prefix = COMPANY_PREFIXES[seed % COMPANY_PREFIXES.length];
//   const type = COMPANY_TYPES[Math.floor(seed / 10) % COMPANY_TYPES.length];
//   const suffix = COMPANY_SUFFIXES[Math.floor(seed / 100) % COMPANY_SUFFIXES.length];

//   return suffix ? `${prefix} ${type} ${suffix}` : `${prefix} ${type}`;
// }

// /**
//  * Generate demo customers for a product
//  */
// export function generateCustomersForProduct(productId: string, count: number = 15): Customer[] {
//   const customers: Customer[] = [];
//   const seedBase = productId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

//   for (let i = 0; i < count; i++) {
//     const seed = seedBase + i;
//     const riskScore = Math.floor((Math.sin(seed) * 0.5 + 0.5) * 100);
//     const status = riskScore > 70 ? 'critical' : riskScore > 40 ? 'at-risk' : 'healthy';

//     const monthsAgo = Math.floor((Math.cos(seed * 2) * 0.5 + 0.5) * 36);
//     const startDate = new Date();
//     startDate.setMonth(startDate.getMonth() - monthsAgo);

//     const daysAgo = Math.floor((Math.sin(seed * 3) * 0.5 + 0.5) * 30);
//     const lastActivity = new Date();
//     lastActivity.setDate(lastActivity.getDate() - daysAgo);

//     customers.push({
//       id: `CUST-${1000 + seed % 9000}`,
//       name: generateCompanyName(seed),
//       productId,
//       revenue: Math.floor((Math.sin(seed * 1.5) * 0.5 + 0.5) * 500000 + 10000),
//       startDate: startDate.toISOString(),
//       status,
//       riskScore,
//       churnProbability: riskScore * 0.8,
//       lastActivityDate: lastActivity.toISOString(),
//       country: COUNTRIES[seed % COUNTRIES.length],
//       industry: INDUSTRIES[Math.floor(seed / 7) % INDUSTRIES.length]
//     });
//   }

//   // Sort by revenue descending
//   return customers.sort((a, b) => b.revenue - a.revenue);
// }

// /**
//  * Get a single customer by ID (for detail view)
//  */
// export function getCustomerById(customerId: string): Customer | null {
//   // In a real API, this would query the database
//   // For demo, we'll generate a consistent customer from the ID
//   const seed = parseInt(customerId.replace('CUST-', ''));
//   const riskScore = Math.floor((Math.sin(seed) * 0.5 + 0.5) * 100);

//   return {
//     id: customerId,
//     name: generateCompanyName(seed),
//     productId: 'unknown', // Would come from API
//     revenue: Math.floor((Math.sin(seed * 1.5) * 0.5 + 0.5) * 500000 + 10000),
//     startDate: new Date(Date.now() - seed * 86400000).toISOString(),
//     status: riskScore > 70 ? 'critical' : riskScore > 40 ? 'at-risk' : 'healthy',
//     riskScore,
//     churnProbability: riskScore * 0.8,
//     lastActivityDate: new Date(Date.now() - (seed % 30) * 86400000).toISOString(),
//     country: COUNTRIES[seed % COUNTRIES.length],
//     industry: INDUSTRIES[Math.floor(seed / 7) % INDUSTRIES.length]
//   };
// }

// // Pre-generated demo set for quick testing
// export const DEMO_CUSTOMERS = generateCustomersForProduct('demo-product', 20);
