/**
 * useOverallRevenueMetrics Hook
 *
 * Fetches overall portfolio revenue metrics with React Query caching
 * POST /subscription_revenue/metrics?level=overall
 * Returns total_revenue and total_customer for the entire portfolio
 *
 * React Query benefits:
 * - Automatic caching (5 min fresh, 30 min retention)
 * - Instant back navigation (cached data)
 * - Background refetch for stale data
 * - No flash of 0 values during loading
 */

import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics } from '@/services/api/backendApi';

interface OverallRevenueMetrics {
  totalRevenue: number;
  totalCustomers: number;
  isLoading: boolean;
  error: Error | null;
}

export function useOverallRevenueMetrics(): OverallRevenueMetrics {
  // React Query - fetches and caches data
  const { data, isLoading, error } = useQuery({
    queryKey: ['overall-revenue-metrics'],  // Cache key
    queryFn: async () => {
      console.log('[useOverallRevenueMetrics] Fetching overall revenue metrics...');

      const apiData = await fetchRevenueMetrics(
        'overall',
        undefined, // no extra dimensions
        ['total_revenue', 'total_customer'],
        undefined // no filters
      );

      console.log('[useOverallRevenueMetrics] Received data:', apiData);

      const overallData = apiData[0];
      if (!overallData) {
        console.warn('[useOverallRevenueMetrics] No data returned');
        throw new Error('No overall revenue data available');
      }

      return {
        totalRevenue: overallData.total_revenue || 0,
        totalCustomers: overallData.total_customer || 0,
      };
    },
    staleTime: 5 * 60 * 1000,  // 5 minutes
    gcTime: 30 * 60 * 1000,    // 30 minutes (formerly cacheTime)
  });

  // Return metrics with loading and error states
  return {
    totalRevenue: data?.totalRevenue || 0,
    totalCustomers: data?.totalCustomers || 0,
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
