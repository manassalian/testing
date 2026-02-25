/**
 * Churn Analytics Types
 *
 * Frontend types for churn analytics data (camelCase)
 * Backend types defined in services/types/churn.ts (snake_case)
 */

/**
 * Overall churn rate metrics
 */
export interface ChurnRateMetrics {
  churnedCustomers: number;
  activeCustomers: number;
  totalCustomers: number;
  churnRatePercent: number;
  activeCustomerPercent: number;
}

/**
 * Churn distribution data for pie chart
 */
export interface ChurnDistributionData {
  status: string;  // "Churned" | "Active" | "Unknown"
  customers: number;
  percentage: number;
  color: string;
}

/**
 * Monthly churn rate data for line chart
 */
export interface MonthlyChurnData {
  month: number;  // YYYYMM format (e.g., 202510)
  churnedCustomers: number;
  totalCustomers: number;
  churnRatePercent: number;
  monthLabel: string;  // Formatted display (e.g., "Oct 2025")
}

/**
 * Churn filter parameters
 */
export interface ChurnFilter {
  Month?: [number, number];  // [startMonth, endMonth] for SQL BETWEEN
  BusinessUnit?: string[];
  CustomerCountryCode?: string[];
  MainProductName?: string[];
  SubProductName?: string[];
  ProductItemName?: string[];
  ChurnStatus?: string[];
  ChurnMonth?: number[];
}
