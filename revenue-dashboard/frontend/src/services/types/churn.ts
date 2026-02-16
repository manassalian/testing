/**
 * Backend API Types for Churn Analytics
 *
 * These types match the backend API response format (snake_case)
 * Use ChurnMapper to convert to frontend types (camelCase)
 */

/**
 * Backend API response for churn metrics
 * POST /analytics/churn
 */
export interface ChurnMetricApiResponse {
  churned_customers: number;
  active_customers: number;
  total_customers: number;
  churn_rate_percent: number | string;  // Can be Decimal serialized as string
  active_customer_percent: number | string;
  // Dynamic level fields (optional)
  business_unit?: string;
  main_product?: string;
  sub_product?: string;
  product_item?: string;
  country_code?: string;
  // Extra dimensions (optional)
  churn_month?: number;  // YYYYMM format
  churn_status?: string;  // "Churned" | "Active"
}
