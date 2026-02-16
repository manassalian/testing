/**
 * useChurnDistribution Hook
 *
 * Fetches churn distribution by status (Churned vs Active)
 * POST /analytics/churn?level=overall with extra_dimensions=["churn_status"]
 *
 * Features:
 * - Date range filtering via store
 * - Returns data suitable for pie chart display
 * - Only runs after authentication completes
 * - Uses ChurnMapper to convert snake_case → camelCase
 */

import { useAuthenticatedQuery } from './useAuthenticatedQuery';
import { fetchChurnMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { isDateRangeValid } from '@/utils/dateRange';
import { ChurnDistributionData } from '@/types/churn';
import ChurnMapper from '@/services/mapper/churn';
import { useAuth } from '@/contexts/AuthContext';

interface ChurnDistributionResult {
  data: ChurnDistributionData[];
  totalCustomers: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch churn distribution by status
 * Supports both overall and BU-level filtering
 */
export function useChurnDistribution(buId?: string | null): ChurnDistributionResult {
  // Get BU name from store (if buId provided)
  const buName = useSelectedBuStore(state => state.selectedBuName);

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // FIX: Get auth state to include in query key
  const { isAuthenticated } = useAuth();

  // Determine level based on buId presence
  const level = buId ? 'business_unit' : 'overall';

  if (import.meta.env.DEV) {
    console.log('[useChurnDistribution] Hook called', { buId, buName, level });
  }

  const { data, isLoading, error } = useAuthenticatedQuery({
    // FIX: Include isAuthenticated so queries refetch on auth/date changes
    queryKey: ['churn-distribution', level, buId, dateRange.startMonth, dateRange.endMonth, isAuthenticated],
    queryFn: async () => {
      if (import.meta.env.DEV) {
        console.log('[useChurnDistribution] Fetching churn distribution for level:', level);
      }

      // Build filters with date range and BU
      const filters: any = {};

      if (dateRange.startMonth && dateRange.endMonth) {
        filters.Churn_Month = [dateRange.startMonth, dateRange.endMonth];
      }

      if (buId && buName && level === 'business_unit') {
        filters.Business_Unit = [buName];
      }

      if (import.meta.env.DEV) {
        console.log('[useChurnDistribution] Filters:', filters);
      }

      // Fetch data grouped by churn_status
      const apiData = await fetchChurnMetrics(level, ['churn_status'], filters);

      if (import.meta.env.DEV) {
        console.log('[useChurnDistribution] Received data:', apiData);
      }

      if (!apiData || apiData.length === 0) {
        if (import.meta.env.DEV) {
          console.warn('[useChurnDistribution] No data returned');
        }
        return [];
      }

      // Use mapper to convert snake_case → camelCase
      const distributionData: ChurnDistributionData[] = apiData
        .filter(item => item.churn_status)  // Skip null/undefined status
        .map(item => {
          const status = item.churn_status || 'Unknown';
          const color = ChurnMapper.getStatusColor(status);
          return ChurnMapper.toChurnDistributionData(item, color);
        })
        .sort((a, b) => b.customers - a.customers);  // Sort by customer count descending

      if (import.meta.env.DEV) {
        console.log('[useChurnDistribution] ✅ Processed', distributionData.length, 'status categories');
      }

      return distributionData;
    },
    enabled: isDateRangeValid(dateRange),
  });

  const totalCustomers = data?.reduce((sum, item) => sum + item.customers, 0) || 0;

  return {
    data: data || [],
    totalCustomers,
    isLoading: isLoading || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}
