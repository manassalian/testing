/**
 * Customer Hook Return Types
 *
 * Interfaces that define what customer-related hooks return
 * Naming convention: use[HookName]Result or use[HookName]Data
 */

import type { Customer, CustomerLifetimeValue, CustomerHealthScore } from '../domain/customer';

/**
 * Return type for useTopCustomers hook
 */
export interface UseTopCustomersResult {
  data: Array<{
    customerId: string;
    customerName: string;
    revenue: number;
    percentage: number;
    country?: string;
  }>;
  isLoading: boolean;
  error: Error | null;
  limit?: number;
}

/**
 * Return type for useCustomerDetails hook
 */
export interface UseCustomerDetailsResult {
  data: Customer | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Return type for useCustomerLifetimeValue hook
 */
export interface UseCustomerLifetimeValueResult {
  data: CustomerLifetimeValue[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Return type for useCustomerHealthScores hook
 */
export interface UseCustomerHealthScoresResult {
  data: CustomerHealthScore[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Return type for useAtRiskCustomers hook
 */
export interface UseAtRiskCustomersResult {
  data: Array<{
    customerId: string;
    customerName: string;
    churnProbability: number;
    riskLevel: string;
    lastChurnIndicator?: string;
    recommendedAction?: string;
  }>;
  isLoading: boolean;
  error: Error | null;
  total: number;
}

/**
 * Return type for useCustomerSegmentation hook
 */
export interface UseCustomerSegmentationResult {
  data: Array<{
    segmentName: string;
    customerCount: number;
    averageRevenue: number;
    churnRate: number;
    growthRate: number;
  }>;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Return type for useCustomerActivity hook
 */
export interface UseCustomerActivityResult {
  data: Array<{
    date: string;
    eventType: string;
    revenue?: number;
    description: string;
  }>;
  isLoading: boolean;
  error: Error | null;
  customerId: string;
}
