/**
 * useProductItemRevenueMetrics Hook
 *
 * Fetches product item-level revenue metrics from backend API
 * POST /subscription_revenue/metrics?level=product_item&extra_metrics=total_revenue,total_customer
 *
 * Features:
 * - Date range filtering via store
 * - Product item name filtering
 * - React Query caching and automatic refetch
 * - Only runs after authentication completes
 */

import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { useAuth } from '@/contexts/AuthContext';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useActiveStageStore } from '@/store/activeStageStore';
import { isDateRangeValid } from '@/utils/dateRange';

interface RevenueMetrics {
  totalRevenue: number;
  totalCustomers: number;
  averageRevenue: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch Product Item-level revenue metrics ONLY (no churn data)
 *
 * ✅ SEPARATED CONCERN: This hook fetches revenue metrics without waiting for Churn API
 * Components should fetch churn data separately using useProductItemChurnData() for parallel loading
 *
 * @param itemProductName - Product Item name to filter by
 */
export function useProductItemRevenueMetrics(itemProductName: string | null | undefined): RevenueMetrics {
  console.log('[useProductItemRevenueMetrics] Hook called with itemProductName:', itemProductName);

  // Get authentication state
  const { isAuthenticated, localToken } = useAuth();

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get active stage to prevent fetching when not on Product Item level
  const activeStage = useActiveStageStore(state => state.activeStage);

  // Debug: Log enabled condition values
  if (import.meta.env.DEV) {
    console.log('[useProductItemRevenueMetrics] 🔍 Enabled check:', {
      activeStage,
      requiredStage: 'product_item',
      matches: activeStage === 'product_item',
      hasItemName: !!itemProductName,
      dateRangeValid: isDateRangeValid(dateRange),
      dateRange,
      finalEnabled: activeStage === 'product_item' && !!itemProductName && isDateRangeValid(dateRange)
    });
  }

  const { data, isLoading, error } = useQuery({
    queryKey: ['product-item-revenue-metrics', itemProductName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (!itemProductName) throw new Error('Product Item name is required');

      console.log('[useProductItemRevenueMetrics] 🚀 Fetching revenue metrics for Product Item:', itemProductName);

      // Build filters with product_item_name and date range
      const filters: any = {
        product_item_name: [itemProductName]
      };

      if (isDateRangeValid(dateRange)) {
        filters.date_key = [dateRange.startMonth, dateRange.endMonth];
        console.log('[useProductItemRevenueMetrics] ✅ Adding date filter:', filters.date_key);
      }

      console.log('[useProductItemRevenueMetrics] 🔍 Final filters being sent to API:', JSON.stringify(filters, null, 2));

      // ✅ OPTIMIZED: Fetch product item-level revenue metrics ONLY (removed total_customer)
      const apiData = await fetchRevenueMetrics(
        'product_item',
        [],  // No extra dimensions needed
        ['total_revenue', 'average_revenue'],  // ✅ Revenue only (not total_customer)
        filters
      );

      console.log('[useProductItemRevenueMetrics] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useProductItemRevenueMetrics] No data for Product Item:', itemProductName);
        return {
          totalRevenue: 0,
          totalCustomers: 0,
          averageRevenue: 0,
        };
      }

      // API returns aggregated metrics in first record
      const metrics = apiData[0];

      console.log('[useProductItemRevenueMetrics] ✅ Transformed revenue metrics:', {
        totalRevenue: metrics.total_revenue,
        averageRevenue: metrics.average_revenue
      });

      return {
        totalRevenue: metrics.total_revenue || 0,
        averageRevenue: metrics.average_revenue || 0,
      };
    },
    enabled: isAuthenticated && !!localToken && activeStage === 'product_item' && !!itemProductName && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  // ✅ REVENUE ONLY - No churn data merged
  // Component should handle churn data separately via useProductItemChurnData()

  return {
    totalRevenue: data?.totalRevenue || 0,
    totalCustomers: 0,  // ⚠️ Component must fetch separately to avoid blocking
    averageRevenue: data?.averageRevenue || 0,
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
