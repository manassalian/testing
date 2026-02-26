/**
 * useDivisionRevenueMetrics Hook
 *
 * Fetches revenue metrics for a SPECIFIC Division using filters with React Query caching
 * POST /subscription_revenue/metrics?level=division
 * Request body: {"division_name": ["Construction & Property Infrastructure"]}
 *
 * Returns: total_revenue, total_customer, total_product, total_bu, average_revenue for that division
 *
 * React Query benefits:
 * - Automatic caching per division (5 min fresh, 30 min retention)
 * - Instant back navigation to same division (cached data)
 * - Background refetch for stale data
 * - No flash of 0 values during loading
 */

import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { useBUChurnData } from '@/hooks/churn/useBUChurnData';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { toRevenueFilter, isDateRangeValid } from '@/utils/dateRange';

interface DivisionRevenueMetrics {
  totalRevenue: number;
  totalCustomers: number;
  totalProducts: number;
  totalBusinessUnits: number;
  averageRevenue: number;
  isLoading: boolean;
  error: Error | null;
}

export function useDivisionRevenueMetrics(divisionName: string | null | undefined): DivisionRevenueMetrics {
  // Get date range from global store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Fetch churn data to get total customers (consolidates to use churn API which includes total_customers)
  const { data: buChurnData, isLoading: churnLoading } = useBUChurnData(divisionName || null);

  // React Query - fetches and caches data per division and date range
  const { data, isLoading, error } = useQuery({
    queryKey: ['division-revenue-metrics', divisionName, dateRange.startMonth, dateRange.endMonth],  // Cache key includes divisionName and dates
    queryFn: async () => {
      if (!divisionName) throw new Error('Division name is required');

      console.log('[useDivisionRevenueMetrics] Fetching metrics for division:', divisionName, 'Date range:', dateRange);

      // Build filters with division name and date range
      const filters = {
        division_name: [divisionName],
        ...toRevenueFilter(dateRange)
      };

      console.log('[useDivisionRevenueMetrics] Filters:', filters);

      // Fetch with division and date filters
      const apiData = await fetchRevenueMetrics(
        'division',
        undefined, // no extra dimensions
        ['total_revenue', 'total_product', 'total_bu', 'average_revenue'],
        filters
      );

      console.log('[useDivisionRevenueMetrics] ✅ Received filtered division data:', apiData);

      // Should return 1 item for the filtered division
      const divisionData = apiData[0];
      if (!divisionData) {
        console.warn('[useDivisionRevenueMetrics] No data returned for division:', divisionName);
        throw new Error(`No data found for division: ${divisionName}`);
      }

      return {
        totalRevenue: divisionData.total_revenue || 0,
        totalProducts: divisionData.total_product || 0,
        totalBusinessUnits: divisionData.total_bu || 0,
        averageRevenue: divisionData.average_revenue || 0,
      };
    },
    enabled: !!divisionName && isDateRangeValid(dateRange),  // Only fetch if divisionName exists and date range is valid
    staleTime: 5 * 60 * 1000,  // 5 minutes
    gcTime: 30 * 60 * 1000,    // 30 minutes (formerly cacheTime)
  });

  // Calculate total customers from churn API data
  const totalCustomers = buChurnData.reduce((sum, bu) => sum + bu.totalCustomers, 0);

  // Return metrics with loading and error states
  return {
    totalRevenue: data?.totalRevenue || 0,
    totalCustomers, // From churn API (sum of all BU total_customers)
    totalProducts: data?.totalProducts || 0,
    totalBusinessUnits: data?.totalBusinessUnits || 0,
    averageRevenue: data?.averageRevenue || 0,
    isLoading: isLoading || churnLoading,
    error: error instanceof Error ? error : null,
  };
}
