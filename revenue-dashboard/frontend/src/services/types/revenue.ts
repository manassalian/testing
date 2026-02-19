/**
 * Backend API Types for Subscription Revenue
 * Matches backend API response format (snake_case)
 */

export interface RevenueMetricsRequest {
  date_key?: number[];
  bu_id?: string[];
  bu_name?: string[];
  product_name?: string[];
  sub_product_name?: string[];
  product_item_name?: string[];
  country_code?: string[];
}

export interface RevenueMetricsResponse {
  month?: string;
  date_key?: number;
  quarter?: string;
  country?: string;
  country_code?: string;
  bu?: string;
  bu_id?: string;
  bu_name?: string;
  product?: string;
  product_name?: string;
  sub_product?: string;
  sub_product_name?: string;
  product_item?: string;
  product_item_name?: string;
  total_revenue?: number;
  total_customer?: number;
  total_product?: number;
  total_subproduct?: number;
  total_product_item?: number;
  average_revenue?: number;
}
