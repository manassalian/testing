/**
 * useBURevenueMetrics Hook
 *
 * Fetches revenue metrics for a SPECIFIC Business Unit using filters with React Query caching
 * POST /subscription_revenue/metrics?level=bu
 * Request body: {"BU": ["BU_300210"]}
 *
 * Returns: total_revenue, total_customer, total_product, average_revenue for that BU
 *
 * React Query benefits:
 * - Automatic caching per BU (5 min fresh, 30 min retention)
 * - Instant back navigation to same BU (cached data)
 * - Background refetch for stale data
 * - No flash of 0 values during loading
 */

import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { toRevenueFilter, isDateRangeValid } from '@/utils/dateRange';

interface BURevenueMetrics {
  totalRevenue: number;
  totalCustomers: number;
  totalProducts: number;
  averageRevenue: number;
  isLoading: boolean;
  error: Error | null;
}

export function useBURevenueMetrics(buId: string | null | undefined): BURevenueMetrics {
  // Get date range from global store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // React Query - fetches and caches data per BU and date range
  const { data, isLoading, error } = useQuery({
    queryKey: ['bu-revenue-metrics', buId, dateRange.startMonth, dateRange.endMonth],  // Cache key includes buId and dates
    queryFn: async () => {
      if (!buId) throw new Error('BU ID is required');

      console.log('[useBURevenueMetrics] Fetching metrics for BU:', buId, 'Date range:', dateRange);

      // Build filters with BU ID and date range
      const filters = {
        bu_id: [buId],
        ...toRevenueFilter(dateRange)
      };

      console.log('[useBURevenueMetrics] Filters:', filters);

      // Fetch with BU and date filters
      const apiData = await fetchRevenueMetrics(
        'bu',
        undefined, // no extra dimensions
        ['total_revenue', 'total_customer', 'total_product', 'average_revenue'],
        filters
      );

      console.log('[useBURevenueMetrics] ✅ Received filtered BU data:', apiData);

      // Should return 1 item for the filtered BU
      const buData = apiData[0];
      if (!buData) {
        console.warn('[useBURevenueMetrics] No data returned for BU:', buId);
        throw new Error(`No data found for BU: ${buId}`);
      }

      return {
        totalRevenue: buData.total_revenue || 0,
        totalCustomers: buData.total_customer || 0,
        totalProducts: buData.total_product || 0,
        averageRevenue: buData.average_revenue || 0,
      };
    },
    enabled: !!buId && isDateRangeValid(dateRange),  // Only fetch if buId exists and date range is valid
    staleTime: 5 * 60 * 1000,  // 5 minutes
    gcTime: 30 * 60 * 1000,    // 30 minutes (formerly cacheTime)
  });

  // Return metrics with loading and error states
  return {
    totalRevenue: data?.totalRevenue || 0,
    totalCustomers: data?.totalCustomers || 0,
    totalProducts: data?.totalProducts || 0,
    averageRevenue: data?.averageRevenue || 0,
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
