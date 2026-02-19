// /**
//  * CSV Data Loader
//  * Loads real data from integrated_data(in).csv structure
//  * 
//  * CSV Structure:
//  * - Monthly revenue columns: 202401-202512 (24 months)
//  * - Each row is a customer-product combination
//  * - Support case data included
//  */

// export interface CSVDataRow {
//     customer: string;
//     customerName: string;
//     product: string;
//     subProduct: string;
//     itemProduct: string;
//     businessUnit: string;
//     country: string;
//     isChurned: boolean;
//     monthlyRevenue: Record<string, number>; // e.g., { '202401': 1115, '202402': 1115, ... }
//     caseCount: number;
//     caseType?: string;
//     caseStatus?: string;
// }

// /**
//  * Generate mock CSV data structure based on the real CSV pattern
//  * This creates a realistic data foundation for the dashboard
//  */
// export function generateMockCSVData(): CSVDataRow[] {
//     const rows: CSVDataRow[] = [];

//     // Mix of Business Units
//     const businessUnits = ['EG Construction', 'EG Energy', 'EG Healthcare', 'Facility Management'];
//     const countries = ['DK', 'NO', 'SE', 'FI', 'DE'];

//     // Generate 200 customer-product combinations
//     for (let i = 0; i < 200; i++) {
//         const bu = businessUnits[i % businessUnits.length];
//         const country = countries[Math.floor(Math.random() * countries.length)];
//         const customerId = `Account-${110000 + i}`;
//         const customerName = `Customer ${i + 1}`;

//         // Product hierarchy
//         let mainProduct = '';
//         let subProduct = '';
//         let itemProduct = '';

//         if (bu === 'EG Construction') {
//             mainProduct = 'EG Construction Site';
//             subProduct = 'Construction site-Hour Registration';
//             itemProduct = 'Hour Registration';
//         } else if (bu === 'EG Energy') {
//             mainProduct = 'EG Energy Platform';
//             subProduct = 'Energy-Monitoring';
//             itemProduct = 'Real-time Monitoring';
//         } else if (bu === 'EG Healthcare') {
//             mainProduct = 'EG Healthcare System';
//             subProduct = 'Healthcare-Patient Records';
//             itemProduct = 'Patient Management';
//         } else {
//             mainProduct = 'FM Platform';
//             subProduct = 'FM-Maintenance';
//             itemProduct = 'Maintenance Tracking';
//         }

//         // Generate realistic monthly revenue (varying 10k-3k pattern)
//         const baseRevenue = Math.floor(Math.random() * 2000) + 500; // 500-2500 per month
//         const monthlyRevenue: Record<string, number> = {};

//         // Is this customer churned?
//         const isChurned = Math.random() < 0.15; // 15% churn rate
//         const churnMonth = isChurned ? Math.floor(Math.random() * 8) + 16 : 24; // Churn in last 8 months

//         // Generate 24 months of revenue
//         for (let month = 1; month <= 24; month++) {
//             const yearMonth = month <= 12 ? `2024${String(month).padStart(2, '0')}` : `2025${String(month - 12).padStart(2, '0')}`;

//             if (month < churnMonth) {
//                 // Add variation +/- 10%
//                 const variation = (Math.random() * 0.2 - 0.1);
//                 monthlyRevenue[yearMonth] = Math.round(baseRevenue * (1 + variation));
//             } else {
//                 monthlyRevenue[yearMonth] = 0; // Churned
//             }
//         }

//         // Generate support cases (0-5 per customer)
//         const caseCount = Math.floor(Math.random() * 6);

//         rows.push({
//             customer: customerId,
//             customerName,
//             product: mainProduct,
//             subProduct,
//             itemProduct,
//             businessUnit: bu,
//             country,
//             isChurned,
//             monthlyRevenue,
//             caseCount,
//             caseType: caseCount > 0 ? ['Question', 'Access', 'Incident', 'Application feature'][Math.floor(Math.random() * 4)] : undefined,
//             caseStatus: caseCount > 0 ? (Math.random() < 0.8 ? 'Closed' : 'Open') : undefined,
//         });
//     }

//     return rows;
// }

// // Static data cache
// let cachedData: CSVDataRow[] | null = null;

// export function getCSVData(): CSVDataRow[] {
//     if (!cachedData) {
//         cachedData = generateMockCSVData();
//     }
//     return cachedData;
// }
