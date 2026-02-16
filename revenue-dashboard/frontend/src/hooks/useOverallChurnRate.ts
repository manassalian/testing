/**
 * useOverallChurnRate Hook
 *
 * Fetches overall churn rate metrics from backend API
 * POST /analytics/churn?level=overall
 *
 * Features:
 * - Date range filtering via store (defaults to 6 months)
 * - React Query caching and automatic refetch
 * - Only runs after authentication completes
 * - Uses ChurnMapper to convert snake_case → camelCase
 */

import { useAuthenticatedQuery } from './useAuthenticatedQuery';
import { fetchChurnMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid } from '@/utils/dateRange';
import { ChurnRateMetrics } from '@/types/churn';
import ChurnMapper from '@/services/mapper/churn';

interface ChurnRateResult extends ChurnRateMetrics {
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch overall churn rate
 * Calls: POST /analytics/churn?level=overall
 */
export function useOverallChurnRate(): ChurnRateResult {
  if (import.meta.env.DEV) {
    console.log('[useOverallChurnRate] Hook called');
  }

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // React Query - fetches and caches data
  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['overall-churn-rate', dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (import.meta.env.DEV) {
        console.log('[useOverallChurnRate] Fetching churn metrics');
      }

      // Build filters with date range
      const filters = dateRange.startMonth && dateRange.endMonth
        ? { Month: [dateRange.startMonth, dateRange.endMonth] }
        : undefined;

      const apiData = await fetchChurnMetrics('overall', undefined, filters);

      if (import.meta.env.DEV) {
        console.log('[useOverallChurnRate] Received data:', apiData);
      }

      // Response format: [{ churned_customers, active_customers, ... }]
      if (!apiData || apiData.length === 0) {
        if (import.meta.env.DEV) {
          console.warn('[useOverallChurnRate] No data returned');
        }
        return {
          churnedCustomers: 0,
          activeCustomers: 0,
          totalCustomers: 0,
          churnRatePercent: 0,
          activeCustomerPercent: 0,
        };
      }

      // Use mapper to convert snake_case → camelCase
      const overall = apiData[0];
      return ChurnMapper.toChurnRateMetrics(overall);
    },
    // Only fetch when date range is valid
    enabled: isDateRangeValid(dateRange),
  });

  return {
    churnedCustomers: data?.churnedCustomers || 0,
    activeCustomers: data?.activeCustomers || 0,
    totalCustomers: data?.totalCustomers || 0,
    churnRatePercent: data?.churnRatePercent || 0,
    activeCustomerPercent: data?.activeCustomerPercent || 0,
    isLoading: isLoading || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}
