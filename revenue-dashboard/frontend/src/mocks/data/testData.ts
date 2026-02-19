// import { MOCK_REVENUE, FACT_CASE } from './facts';
// import { DIM_DATE } from './dimensions';

// // Test data generation
// console.log('=== DATA GENERATION TEST ===');
// console.log(`Total Revenue Records: ${MOCK_REVENUE.length}`);
// console.log(`Total Case Records: ${FACT_CASE.length}`);
// console.log(`Total Date Records: ${DIM_DATE.length}`);

// // Check recent month data
// const latestDateKey = Math.max(...DIM_DATE.map(d => d.Date_Key));
// const latestRevenue = MOCK_REVENUE.filter(r => r.Date_Key === latestDateKey);
// const latestCases = FACT_CASE.filter(c => c.Date_Key === latestDateKey);

// console.log(`\nLatest Month (${latestDateKey}):`);
// console.log(`  Revenue Records: ${latestRevenue.length}`);
// console.log(`  Total Revenue: $${(latestRevenue.reduce((sum, r) => sum + r.Revenue_Amount, 0) / 1000000).toFixed(2)}M`);
// console.log(`  Case Records: ${latestCases.length}`);

// // Sample revenue values
// console.log(`\nSample Revenue Values (first 5):  `);
// MOCK_REVENUE.slice(0, 5).forEach(r => {
//     console.log(`  Customer ${r.Customer_Key}, Product ${r.Product_Key}: $${(r.Revenue_Amount / 1000).toFixed(1)}k`);
// });

// export { };
