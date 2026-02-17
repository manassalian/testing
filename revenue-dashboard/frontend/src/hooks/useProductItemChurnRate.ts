/**
 * useProductItemChurnRate Hook
 *
 * Fetches product item-level churn rate metrics from backend API
 * POST /analytics/churn?level=product_item
 *
 * Features:
 * - Product item name filtering
 * - React Query caching and automatic refetch
 * - Only runs after authentication completes
 * - Uses ChurnMapper to convert snake_case → camelCase
 * - Date range filtering via dateRangeStore
 */

import { useAuthenticatedQuery } from './useAuthenticatedQuery';
import { fetchChurnMetrics } from '@/services/api/backendApi';
import { useActiveStageStore } from '@/store/activeStageStore';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid } from '@/utils/dateRange';
import { ChurnRateMetrics } from '@/types/churn';
import ChurnMapper from '@/services/mapper/churn';

interface ChurnRateResult extends ChurnRateMetrics {
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch product item-level churn rate
 * Calls: POST /analytics/churn?level=product_item
 * @param itemProductName - Product Item name to filter by
 */
export function useProductItemChurnRate(itemProductName: string | null | undefined): ChurnRateResult {
  console.log('[useProductItemChurnRate] Hook called with itemProductName:', itemProductName);

  // Get active stage to prevent fetching when not on Product Item level
  const activeStage = useActiveStageStore(state => state.activeStage);

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Debug: Log enabled condition values
  if (import.meta.env.DEV) {
    console.log('[useProductItemChurnRate] 🔍 Enabled check:', {
      activeStage,
      requiredStage: 'product_item',
      matches: activeStage === 'product_item',
      hasItemName: !!itemProductName,
      dateRangeValid: isDateRangeValid(dateRange),
      finalEnabled: activeStage === 'product_item' && !!itemProductName && isDateRangeValid(dateRange)
    });
  }

  // React Query - fetches and caches data
  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['product-item-churn-rate', itemProductName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (!itemProductName) throw new Error('Product Item name is required');

      console.log('[useProductItemChurnRate] 🚀 Fetching churn metrics for Product Item:', itemProductName);

      // Build filters with Product_Item_Name and date range
      const filters: Record<string, any> = {
        Product_Item_Name: [itemProductName]
      };

      // Add date range filter: Send [start, end] for BETWEEN clause
      if (dateRange.startMonth && dateRange.endMonth) {
        // Only use Churn_Month filter (remove Month)
        const startMonthStr: string = String(dateRange.startMonth);
        const endMonthStr: string = String(dateRange.endMonth);
        filters.Churn_Month = [startMonthStr, endMonthStr];  // BETWEEN for churn months (strings)
      }

      console.log('[useProductItemChurnRate] 🔍 Filters being sent to API:', JSON.stringify(filters, null, 2));
      console.log('[useProductItemChurnRate] 📅 Churn_Month type:', typeof filters.Churn_Month?.[0]);

      const apiData = await fetchChurnMetrics('product_item', [], filters);

      console.log('[useProductItemChurnRate] Received data:', apiData);

      // Response format: [{ churned_customers, active_customers, ... }]
      if (!apiData || apiData.length === 0) {
        console.warn('[useProductItemChurnRate] No data returned for Product Item:', itemProductName);
        return {
          churnedCustomers: 0,
          activeCustomers: 0,
          totalCustomers: 0,
          churnRatePercent: 0,
          activeCustomerPercent: 0,
        };
      }

      // Use mapper to convert snake_case → camelCase
      const itemData = apiData[0];
      const metrics = ChurnMapper.toChurnRateMetrics(itemData);

      console.log('[useProductItemChurnRate] ✅ Transformed metrics:', metrics);

      return metrics;
    },
    // Only fetch when active stage is 'product_item', itemName provided, and date range is valid
    enabled: activeStage === 'product_item' && !!itemProductName && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return {
    churnedCustomers: data?.churnedCustomers || 0,
    activeCustomers: data?.activeCustomers || 0,
    totalCustomers: data?.totalCustomers || 0,
    churnRatePercent: data?.churnRatePercent || 0,
    activeCustomerPercent: data?.activeCustomerPercent || 0,
    isLoading: isLoading || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}
