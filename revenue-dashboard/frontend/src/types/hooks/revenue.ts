/**
 * Revenue Hook Return Types
 *
 * Interfaces that define what revenue-related hooks return
 * Naming convention: use[HookName]Result or use[HookName]Data
 */

import type { RevenueMetrics, MonthlyRevenueDataPoint } from '../domain/revenue';

/**
 * Return type for useRevenueMetrics hook
 */
export interface UseRevenueMetricsResult {
  data: RevenueMetrics | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Return type for useMonthlyRevenue hook
 */
export interface UseMonthlyRevenueResult {
  data: MonthlyRevenueDataPoint[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Return type for useTopCustomersByRevenue hook
 * Note: Different from customer hook's UseTopCustomersResult
 */
export interface UseTopCustomersByRevenueResult {
  data: Array<{
    customerName: string;
    revenue: number;
    percentage: number;
  }>;
  isLoading: boolean;
  error: Error | null;
  limit?: number;
}

/**
 * Return type for useRevenueByProduct hook
 */
export interface UseRevenueByProductResult {
  data: Array<{
    productName: string;
    revenue: number;
    customers: number;
    percentage: number;
  }>;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Return type for useRevenueByGeography hook
 */
export interface UseRevenueByGeographyResult {
  data: Array<{
    countryCode: string;
    country: string;
    revenue: number;
    customers: number;
    percentage: number;
  }>;
  isLoading: boolean;
  error: Error | null;
}
