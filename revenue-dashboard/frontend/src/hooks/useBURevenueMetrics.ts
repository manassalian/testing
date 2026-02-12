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

interface BURevenueMetrics {
  totalRevenue: number;
  totalCustomers: number;
  totalProducts: number;
  averageRevenue: number;
  isLoading: boolean;
  error: Error | null;
}

export function useBURevenueMetrics(buId: string | null | undefined): BURevenueMetrics {
  // React Query - fetches and caches data per BU
  const { data, isLoading, error } = useQuery({
    queryKey: ['bu-revenue-metrics', buId],  // Cache key includes buId
    queryFn: async () => {
      if (!buId) throw new Error('BU ID is required');

      console.log('[useBURevenueMetrics] Fetching metrics for BU:', buId);

      // Fetch with BU filter
      const apiData = await fetchRevenueMetrics(
        'bu',
        undefined, // no extra dimensions
        ['total_revenue', 'total_customer', 'total_product', 'average_revenue'],
        { bu_id: [buId] } // Filter by specific BU (API expects "bu_id" in snake_case)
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
    enabled: !!buId,  // Only fetch if buId exists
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
