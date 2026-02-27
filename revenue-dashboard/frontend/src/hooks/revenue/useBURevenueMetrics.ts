/**
 * useBURevenueMetrics Hook
 *
 * Fetches revenue metrics for a SPECIFIC Business Unit combining:
 * - Revenue API: POST /subscription_revenue/metrics?level=bu (revenue, products, average revenue)
 * - Churn API: POST /analytics/churn?level=main_product (total customers per product)
 *
 * Returns: total_revenue, total_customer, total_product, average_revenue for that BU
 * Uses churn API for customer counts (consolidates data sources)
 *
 * React Query benefits:
 * - Automatic caching per BU (5 min fresh, 30 min retention)
 * - Instant back navigation to same BU (cached data)
 * - Background refetch for stale data
 * - No flash of 0 values during loading
 */

import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { useChurnData } from '@/hooks/churn/useChurnData';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedDivisionStore } from '@/store/selectedDivisionStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { toRevenueFilter, isDateRangeValid } from '@/utils/dateRange';

interface BURevenueMetrics {
  totalRevenue: number;
  totalCustomers: number;
  totalProducts: number;
  averageRevenue: number;
  isLoading: boolean;
  churnLoading: boolean;
  error: Error | null;
}

export function useBURevenueMetrics(buId: string | null | undefined): BURevenueMetrics {
  // Get date range from global store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get division filter from store for accurate filtering
  const divisionName = useSelectedDivisionStore(state => state.selectedDivisionName);
  const buName = useSelectedBuStore(state => state.selectedBuName);

  // Fetch churn data to get total customers (uses BU-level aggregation)
  const churnData = useChurnData({ buId: buId || null, divisionName });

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

      // Fetch with BU and date filters (removed total_customer - using churn API instead)
      const apiData = await fetchRevenueMetrics(
        'bu',
        undefined, // no extra dimensions
        ['total_revenue', 'total_product', 'average_revenue'],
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
        totalProducts: buData.total_product || 0,
        averageRevenue: buData.average_revenue || 0,
      };
    },
    enabled: !!buId && isDateRangeValid(dateRange),  // Only fetch if buId exists and date range is valid
    staleTime: 5 * 60 * 1000,  // 5 minutes
    gcTime: 30 * 60 * 1000,    // 30 minutes (formerly cacheTime)
  });

  // Get total customers from BU-level aggregated churn data
  const totalCustomers = churnData.totalCustomers;

  // Return metrics with SEPARATE loading states to allow parallel loading
  // - isLoading: Revenue API loading state (KPI revenue values show when true)
  // - churnLoading: Churn API loading state (Customer count KPI loads separately)
  return {
    totalRevenue: data?.totalRevenue || 0,
    totalCustomers, // From churn API BU-level aggregation
    totalProducts: data?.totalProducts || 0,
    averageRevenue: data?.averageRevenue || 0,
    isLoading, // ✅ Only revenue loading state (not combined)
    churnLoading: churnData.isLoading, // ✅ Separate churn loading state
    error: error instanceof Error ? error : churnData.error,
  };
}
