/**
 * useOverallRevenueMetrics Hook
 *
 * Fetches overall portfolio revenue metrics with React Query caching
 * POST /subscription_revenue/metrics?level=overall
 * Returns total_revenue and average_revenue for the entire portfolio
 *
 * Note: total_customer comes from Churn API (useChurnData) for consolidated data sourcing
 *
 * Features:
 * - Date range filtering via store (defaults to 6 months)
 * - ✅ Uses backend-calculated average_revenue (not frontend calculation)
 * - Automatic caching (5 min fresh, 30 min retention)
 * - Instant back navigation (cached data)
 * - Background refetch for stale data
 * - Only runs after authentication completes
 */

import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid, toRevenueFilter } from '@/utils/dateRange';
import { useAuth } from '@/contexts/AuthContext';

interface OverallRevenueMetrics {
  totalRevenue: number;
  averageRevenue: number;
  isLoading: boolean;
  error: Error | null;
}

export function useOverallRevenueMetrics(): OverallRevenueMetrics {
  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // FIX: Get auth state to include in query key
  const { isAuthenticated } = useAuth();

  // React Query - fetches and caches data
  const { data, isLoading, error } = useAuthenticatedQuery({
    // FIX: Include isAuthenticated in cache key so it refetches when auth completes
    queryKey: ['overall-revenue-metrics', dateRange.startMonth, dateRange.endMonth, isAuthenticated],
    queryFn: async () => {
      // Convert date range to API filter format
      const filters = toRevenueFilter(dateRange);
      // filters = { date_key: [202408, 202501] } → Backend uses SQL BETWEEN

      console.log('[useOverallRevenueMetrics] Fetching with filters:', filters);

      const apiData = await fetchRevenueMetrics(
        'overall',
        undefined, // no extra dimensions
        ['total_revenue', 'average_revenue'],  // ✅ total_customer comes from Churn API instead
        filters // Apply date range filter
      );

      console.log('[useOverallRevenueMetrics] Received data:', apiData);

      const overallData = apiData[0];
      if (!overallData) {
        console.warn('[useOverallRevenueMetrics] No data returned');
        throw new Error('No overall revenue data available');
      }

      return {
        totalRevenue: overallData.total_revenue || 0,
        averageRevenue: overallData.average_revenue || 0,
      };
    },
    // Only fetch when date range is valid
    enabled: isDateRangeValid(dateRange),
  });

  // Return metrics with loading and error states
  return {
    totalRevenue: data?.totalRevenue || 0,
    averageRevenue: data?.averageRevenue || 0,
    isLoading: isLoading || !isDateRangeValid(dateRange),  // Show loading if date range not ready
    error: error instanceof Error ? error : null,
  };
}
