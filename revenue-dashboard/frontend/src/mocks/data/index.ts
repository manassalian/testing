// /**
//  * Mock Data Index
//  * Central export point for all demo data
//  *
//  * This now uses the database star schema (dimensions + facts)
//  * and transforms it into API response formats
//  */

// // Export dimension and fact tables (for direct access if needed)
// export * from './dimensions';
// export * from './facts';

// // Export transformed data (matching API response formats)
// export * from './transformers';

// // For backward compatibility, also export the transformer functions as default exports
// export {
//   getBusinessUnits as DEMO_BUSINESS_UNITS_FN,
//   getProducts as DEMO_PRODUCTS_FN,
//   getCustomers as DEMO_CUSTOMERS_FN,
// } from './transformers';
