/**
 * API Response Types
 * Base response model matching backend ResponseModel schema
 */

export interface ApiResponse<T = any> {
  status: number;
  message: string;
  data?: T;
  error?: string;
}

/**
 * Paginated Response
 */
export interface PaginatedResponse<T> {
  total: number;
  items: T[];
  offset: number;
  limit: number;
}

/**
 * Business Unit Types
 */
export interface BusinessUnit {
  bu_id: string;
  div_id: string;
  bu_name: string;
}

export interface BusinessUnitCreate {
  bu_id: string;
  div_id: string;
  bu_name: string;
}

export interface BUResponse {
  bu_id: string;
  bu_name?: string;
}

/**
 * Product Types
 */
export interface Product {
  product_key: string; // UUID as string
  product_name?: string;
  sub_product_name?: string;
  product_item_name?: string;
  is_active?: boolean;
}

export interface ProductCreate {
  product_name?: string;
  sub_product_name?: string;
  product_item_name?: string;
  is_active?: boolean;
}

export interface ProductResponse {
  product_key: string;
  product_name?: string;
  sub_product_name?: string;
  product_item_name?: string;
}

export interface ProductItem {
  product_name?: string;
  product_item_name?: string;
}

/**
 * Customer Types
 */
export interface Customer {
  customer_key: string; // UUID as string
  customer?: string;
  customer_name?: string;
  country_code?: string;
  is_active?: boolean;
}

export interface CustomerCreate {
  customer?: string;
  customer_name?: string;
  country_code?: string;
  is_active?: boolean;
}

/**
 * Geography Types
 */
export interface Geography {
  country_code: string;
  country?: string;
}

export interface GeographyCreate {
  country_code: string;
  country?: string;
}

/**
 * Division Types
 *
 * Note: Division is defined in @/services/types/dimension.ts to keep
 * dimension-specific types together
 */

/**
 * Date Types
 *
 * Note: DateDimension is defined in @/services/types/dimension.ts to keep
 * dimension-specific types together
 */

/**
 * User Account Types
 */
export interface UserAccount {
  user_id: string; // UUID as string
  email: string;
  secret_key: string;
  role: string;
  can_access_all: boolean;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface UserAccountCreate {
  email: string;
  secret_key: string;
  role: string;
  can_access_all?: boolean;
  is_active?: boolean;
}

export interface UserAccountUpdate {
  email?: string;
  secret_key?: string;
  role?: string;
  can_access_all?: boolean;
  is_active?: boolean;
}

export interface UserBUMapping {
  id: number;
  user_email: string;
  first_name: string;
  last_name: string;
  div_id: string;
  div_name?: string;
  bu_id: string;
  bu_name?: string;
}

/**
 * Authentication Types
 */
export interface LoginRequest {
  username: string;
  secret_key: string;
}

export interface AuthTokenResponse {
  access_token: string;
  token_type: string;
  bu_id: string;
  bu_name: string;
  div_id: string;
  div_name: string;
}

/**
 * Revenue Types (from subscription_revenue.py)
 */
export interface RevenueMetricResponse {
  division_name?: string;
  bu_id?: string;
  bu_name?: string;
  product_name?: string;
  sub_product_name?: string;
  product_item_name?: string;
  country_code?: string;
  country?: string;
  customer_name?: string;
  customer?: string;
  date_key?: number;
  quarter?: number;
  total_revenue?: number;
  total_customer?: number;
  total_bu?: number;
  total_product?: number;
  total_subproduct?: number;
  total_product_item?: number;
  average_revenue?: number;
  churn_status?: string;
  churn_month?: number;
}

export interface SubscriptionRevenueFilter {
  date_key?: number[];
  division_name?: string[];
  bu_id?: string[];
  bu_name?: string[];
  product_name?: string[];
  sub_product_name?: string[];
  product_item_name?: string[];
  country_code?: string[];
}

/**
 * Support Case Types (from support_case.py)
 */
export interface CaseMetricResponse {
  status?: string;
  contact_channel?: string;
  case_type?: string;
  opened_yyyymm?: number;
  resolved_yyyymm?: number;
  division?: string;
  bu?: string;
  main_product?: string;
  sub_product?: string;
  product_item?: string;
  total_support_tickets: number;
  resolved_tickets?: number;
  resolution_rate_percent?: number;
}

export interface CaseStatusFilter {
  Status?: string[];
  CaseType?: string[];
  Division?: string[];
  ServiceBusinessUnit?: string[];
  MainProductName?: string[];
  SubProductName?: string[];
  ProductItemName?: string[];
  Opened_YYYYMM?: number[];
  Resolved_YYYYMM?: number[];
  ContactChannel?: string[];
  CaseNumber?: string[];
  SalesItemName?: string[];
  Account_Name?: string[];
}

/**
 * Churn Analysis Types (from churn_analysis.py)
 *
 * Note: ChurnMetricResponse, ChurnFilter, and ChurnRequest are defined in
 * @/services/types/churn.ts to keep churn-specific types together
 */

/**
 * Risk Analysis Types (from risk_analysis.py)
 */
export interface ChurnRiskResponse {
  Division?: string;
  Business_Unit?: string;
  Main_Product_Name?: string;
  Sub_Product_Name?: string;
  Product_Item_Name?: string;
  Customer?: string;
  Customer_Name?: string;
  Customer_Country_Code?: string;
  Risk_Score_Category?: string;
  customer_count: number;
}

export interface ChurnRiskFilter {
  Month?: number[];
  Division?: string[];
  Business_Unit?: string[];
  Customer_Country_Code?: string[];
  Main_Product_Name?: string[];
  Sub_Product_Name?: string[];
  Product_Item_Name?: string[];
  Risk_Score_Category?: string[];
}

export interface RiskPredictionFilterRequest {
  division?: string[];
  business_unit?: string[];
  main_product_name?: string[];
  sub_product_name?: string[];
  country?: string[];
  offset: number;
  limit: number;
}

/**
 * RiskPredictionResponse is defined in @/services/types/risk.ts to keep
 * risk-specific types together
 */

/**
 * Export Types
 */
export interface ExportDataRequest {
  data: Record<string, any> | Record<string, any>[];
  file_name: string;
  random_str?: string;
}
