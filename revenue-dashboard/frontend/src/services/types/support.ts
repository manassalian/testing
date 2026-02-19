/**
 * Backend API Types for Support Case Analytics
 * Matches backend API response format (snake_case)
 */

export interface CaseStatusFilter {
  Status?: string[];
  CaseType?: string[];
  ServiceBusinessUnit?: string[];
  Opened_YYYYMM?: number[];
  Resolved_YYYYMM?: number[];
  ContactChannel?: string[];
  CaseNumber?: string[];
  SalesItemName?: string[];
  Account_Name?: string[];
  ProductItemName?: string[];
  SubProductName?: string[];
  MainProductName?: string[];
}

export interface CaseMetricResponse {
  status?: string;
  contact_channel?: string;
  case_type?: string;
  opened_yyyymm?: number;
  resolved_yyyymm?: number;
  bu?: string;
  main_product?: string;
  sub_product?: string;
  product_item?: string;
  total_support_tickets: number;
  resolved_tickets?: number;
  resolution_rate_percent?: number;
}
