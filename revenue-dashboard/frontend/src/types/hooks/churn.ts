/**
 * Churn Hook Return Types
 *
 * Interfaces that define what churn-related hooks return
 * Naming convention: use[HookName]Result or use[HookName]Data
 *
 * Examples:
 * - useChurnData() → UseChurnDataResult
 * - useMonthlyChurnRate() → UseMonthlyChurnRateResult
 * - useChurnTimeline() → UseChurnTimelineData
 */

import type { ChurnRateMetrics, MonthlyChurnData } from '../domain/churn';

/**
 * Return type for useChurnData hook
 */
export interface UseChurnDataResult {
  data: ChurnRateMetrics | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Return type for useMonthlyChurnRate hook
 */
export interface UseMonthlyChurnRateResult {
  data: MonthlyChurnData[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Return type for useChurnTimeline hook
 */
export interface UseChurnTimelineData {
  data: MonthlyChurnData[];
  isLoading: boolean;
  error: Error | null;
  startMonth?: number;
  endMonth?: number;
}

/**
 * Return type for useChurnDistribution hook
 */
export interface UseChurnDistributionResult {
  data: {
    churned: number;
    active: number;
    unknown: number;
  };
  isLoading: boolean;
  error: Error | null;
}

/**
 * Return type for useChurnFilters hook
 */
export interface UseChurnFiltersResult {
  activeFilters: Record<string, any>;
  setFilter: (key: string, value: any) => void;
  clearFilters: () => void;
  applyFilters: () => void;
}
