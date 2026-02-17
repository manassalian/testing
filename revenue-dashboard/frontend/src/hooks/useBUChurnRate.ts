/**
 * useBUChurnRate Hook
 *
 * Fetches BU-level churn rate metrics from backend API
 * POST /analytics/churn?level=business_unit
 *
 * Features:
 * - BU filtering via selectedBuStore
 * - React Query caching and automatic refetch
 * - Only runs after authentication completes
 * - Uses ChurnMapper to convert snake_case → camelCase
 * - Date range filtering via dateRangeStore
 */

import { useAuthenticatedQuery } from './useAuthenticatedQuery';
import { fetchChurnMetrics } from '@/services/api/backendApi';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid } from '@/utils/dateRange';
import { ChurnRateMetrics } from '@/types/churn';
import ChurnMapper from '@/services/mapper/churn';

interface ChurnRateResult extends ChurnRateMetrics {
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch BU-level churn rate
 * Calls: POST /analytics/churn?level=business_unit
 *
 * @param buName - Business unit name to filter by (optional, if not provided uses selected BU from store)
 */
export function useBUChurnRate(buName?: string): ChurnRateResult {
  if (import.meta.env.DEV) {
    console.log('[useBUChurnRate] Hook called with buName:', buName);
  }

  // Always get BU name from store (don't trust the parameter as it might be an ID)
  const selectedBuName = useSelectedBuStore(state => state.selectedBuName);
  // Use BU name from store if buName parameter is truthy (indicating BU level is active)
  const effectiveBuName = buName ? selectedBuName : null;

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // React Query - fetches and caches data
  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['bu-churn-rate', effectiveBuName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (!effectiveBuName) {
        throw new Error('BU name is required');
      }

      if (import.meta.env.DEV) {
        console.log('[useBUChurnRate] Fetching churn metrics for BU:', effectiveBuName);
      }

      // Build filters with BU and date range
      const filters: Record<string, any> = {
        Business_Unit: [effectiveBuName]
      };

      // Add date range filter: Send [start, end] for BETWEEN clause
      if (dateRange.startMonth && dateRange.endMonth) {
        // Use Churn_Month filter with integers for BETWEEN query
        filters.Churn_Month = [dateRange.startMonth, dateRange.endMonth];  // BETWEEN [202501, 202512]
      }

      if (import.meta.env.DEV) {
        console.log('[useBUChurnRate] Filters:', filters);
      }

      const apiData = await fetchChurnMetrics('business_unit', [], filters);

      if (import.meta.env.DEV) {
        console.log('[useBUChurnRate] Received data:', apiData);
      }

      // Response format: [{ churned_customers, active_customers, business_unit, ... }]
      if (!apiData || apiData.length === 0) {
        if (import.meta.env.DEV) {
          console.warn('[useBUChurnRate] No data returned for BU:', effectiveBuName);
        }
        return {
          churnedCustomers: 0,
          activeCustomers: 0,
          totalCustomers: 0,
          churnRatePercent: 0,
          activeCustomerPercent: 0,
        };
      }

      // Find matching BU or use first result
      const buData = apiData.find(item => item.business_unit === effectiveBuName) || apiData[0];

      // Use mapper to convert snake_case → camelCase
      return ChurnMapper.toChurnRateMetrics(buData);
    },
    // Only fetch when BU name exists and date range is valid
    enabled: !!effectiveBuName && isDateRangeValid(dateRange),
  });

  return {
    churnedCustomers: data?.churnedCustomers || 0,
    activeCustomers: data?.activeCustomers || 0,
    totalCustomers: data?.totalCustomers || 0,
    churnRatePercent: data?.churnRatePercent || 0,
    activeCustomerPercent: data?.activeCustomerPercent || 0,
    isLoading: isLoading || !effectiveBuName || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}
