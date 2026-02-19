// /**
//  * Data Verification Script
//  * Run this in browser console to verify mock data is loaded correctly
//  */

// import { FACT_SUBSCRIPTION_REVENUE } from './facts';
// import { DIM_DATE, DIM_PRODUCT, DIM_CUSTOMER } from './dimensions';

// export function verifyMockData() {
//     console.log('=== MOCK DATA VERIFICATION ===');

//     console.log('\n📊 Dimensions:');
//     console.log('  - DIM_CUSTOMER:', DIM_CUSTOMER.length, 'records');
//     console.log('  -DIM_PRODUCT:', DIM_PRODUCT.length, 'records');
//     console.log('  - DIM_DATE:', DIM_DATE.length, 'records');

//     console.log('\n💰 Facts:');
//     console.log('  - FACT_SUBSCRIPTION_REVENUE:', FACT_SUBSCRIPTION_REVENUE.length, 'records');

//     if (FACT_SUBSCRIPTION_REVENUE.length > 0) {
//         const totalRevenue = FACT_SUBSCRIPTION_REVENUE.reduce((sum, r) => sum + r.Revenue_Amount, 0);
//         console.log('  - Total Revenue:', '$' + (totalRevenue / 1000000).toFixed(2) + 'M');

//         const latestDateKey = Math.max(...DIM_DATE.map(d => d.Date_Key));
//         const latestMonthRevenue = FACT_SUBSCRIPTION_REVENUE
//             .filter(r => r.Date_Key === latestDateKey)
//             .reduce((sum, r) => sum + r.Revenue_Amount, 0);
//         console.log('  - Latest Month Revenue:', '$' + (latestMonthRevenue / 1000000).toFixed(2) + 'M');

//         console.log('\n🔍 Sample Records:');
//         console.log('  - Customer:', DIM_CUSTOMER[0]);
//         console.log('  - Product:', DIM_PRODUCT[0]);
//         console.log('  - Date:', DIM_DATE[DIM_DATE.length - 1]);
//         console.log('  - Revenue:', FACT_SUBSCRIPTION_REVENUE[0]);
//     }

//     console.log('\n✅ Data verification complete');
// }

// // Auto-run on import
// verifyMockData();
