/**
 * useSubProductRevenueMetrics Hook
 *
 * Fetches revenue metrics for a specific Sub-Product using React Query
 * POST /subscription_revenue/metrics?level=sub_product
 * Request body: {"sub_product_name": ["EG Care Premium"]}
 *
 * Returns aggregated metrics for the sub-product:
 * - Total Revenue
 * - Total Customers
 * - Total Product Items
 * - Average Revenue
 */

import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid } from '@/utils/dateRange';

interface SubProductRevenueMetrics {
  totalRevenue: number;
  totalCustomers: number;
  totalProductItems: number;
  averageRevenue: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch Sub-Product-level revenue metrics ONLY (no churn data)
 *
 * ✅ SEPARATED CONCERN: This hook fetches revenue metrics without waiting for Churn API
 * Components should fetch churn data separately using useSubProductChurnData() for parallel loading
 *
 * @param subProductName - Sub-Product name to filter by (e.g., "EG Care Premium")
 */
export function useSubProductRevenueMetrics(
  subProductName: string | null | undefined
): SubProductRevenueMetrics {
  console.log('[useSubProductRevenueMetrics] Hook called with subProductName:', subProductName);

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  const { data, isLoading, error } = useQuery({
    queryKey: ['subproduct-revenue-metrics', subProductName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (!subProductName) throw new Error('Sub-Product name is required');

      console.log('[useSubProductRevenueMetrics] Fetching metrics for Sub-Product:', subProductName, 'Date range:', dateRange);

      // Build filters with sub-product name and date range
      const filters: any = { sub_product_name: [subProductName] };

      if (isDateRangeValid(dateRange)) {
        filters.date_key = [dateRange.startMonth, dateRange.endMonth];
        console.log('[useSubProductRevenueMetrics] Adding date filter:', filters.date_key);
      }

      // ✅ OPTIMIZED: Fetch sub-product-level revenue metrics ONLY (removed total_customer)
      const apiData = await fetchRevenueMetrics(
        'sub_product',
        undefined,
        ['total_revenue', 'total_product_item', 'average_revenue'],  // ✅ Revenue only (not total_customer)
        filters
      );

      console.log('[useSubProductRevenueMetrics] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useSubProductRevenueMetrics] No data for Sub-Product:', subProductName);
        return {
          totalRevenue: 0,
          totalProductItems: 0,
          averageRevenue: 0,
        };
      }

      // Get the first item (should only be one for aggregated sub-product metrics)
      const subProductData = apiData[0];

      const metrics = {
        totalRevenue: subProductData.total_revenue || 0,
        totalProductItems: subProductData.total_product_item || 0,
        averageRevenue: subProductData.average_revenue || 0,
      };

      console.log('[useSubProductRevenueMetrics] Returning metrics:', metrics);
      return metrics;
    },
    enabled: !!subProductName && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  // ✅ REVENUE ONLY - No churn data merged
  // Component should handle churn data separately via useSubProductChurnData()

  return {
    totalRevenue: data?.totalRevenue || 0,
    totalCustomers: 0,  // ⚠️ Component must fetch separately to avoid blocking
    totalProductItems: data?.totalProductItems || 0,
    averageRevenue: data?.averageRevenue || 0,
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
