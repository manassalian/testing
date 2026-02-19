// import { FACT_SUBSCRIPTION_REVENUE, FACT_CASE } from './facts';
// import { DIM_DATE, DIM_CUSTOMER, DIM_PRODUCT } from './dimensions';

// // Display data stats in alert for immediate visibility
// setTimeout(() => {
//     const stats = [
//         `📊 MOCK DATA STATS:`,
//         ``,
//         `Dimensions:`,
//         `  • Customers: ${DIM_CUSTOMER.length}`,
//         `  • Products: ${DIM_PRODUCT.length}`,
//         `  • Dates: ${DIM_DATE.length}`,
//         ``,
//         `Facts:`,
//         `  • Revenue Records: ${FACT_SUBSCRIPTION_REVENUE.length}`,
//         `  • Case Records: ${FACT_CASE.length}`,
//         ``,
//         `Revenue Sample:`,
//         `  • First Amount: $${(FACT_SUBSCRIPTION_REVENUE[0]?.Revenue_Amount || 0).toLocaleString()}`,
//         `  • Total Revenue: $${(FACT_SUBSCRIPTION_REVENUE.reduce((s, r) => s + r.Revenue_Amount, 0) / 1000000).toFixed(2)}M`,
//         ``,
//         `Latest Month Revenue:`,
//         `  • Date Key: ${Math.max(...DIM_DATE.map(d => d.Date_Key))}`,
//     ].join('\n');

//     console.log(stats);

//     // Also check if there's actually data
//     if (FACT_SUBSCRIPTION_REVENUE.length === 0) {
//         console.error('❌ NO REVENUE DATA GENERATED!');
//     }
// }, 1000);

// export { };
