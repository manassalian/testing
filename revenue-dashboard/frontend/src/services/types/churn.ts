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

export interface ChurnFilter {
  Month?: number[];  // ✅ Timeline API parameter (YYYYMM format)
  Churn_Month?: number[];  // ✅ Timeline API parameter (YYYYMM format) - REQUIRED with Month
  Business_Unit?: string[];
  Customer_Country_Code?: string[];
  Main_Product_Name?: string[];
  Sub_Product_Name?: string[];
  Product_Item_Name?: string[];
  Churn_Status?: string[];
}

export interface ChurnMetricResponse {
  churned_customers: number;
  active_customers: number;
  total_customers: number;
  churn_rate_percent: number;
  active_customer_percent: number;
  business_unit?: string;
  main_product?: string;
  sub_product?: string;
  product_item?: string;
  country_code?: string;
  churn_month?: number;
  churn_status?: string;
}

export interface ChurnTimelineResponse {
  churn_month: number;
  churned_count: number;
  active_count: number;
  churn_rate_percent: number;
}

/**
 * Churn metrics request (used in fetchChurnMetrics)
 */
export interface ChurnRequest {
  extra_dimensions?: string[];
  filters?: ChurnFilter;
}
