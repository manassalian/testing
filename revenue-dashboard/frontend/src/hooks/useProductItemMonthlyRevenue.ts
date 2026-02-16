/**
 * useProductItemMonthlyRevenue Hook
 *
 * Fetches monthly revenue trend for a specific Product Item using React Query
 * POST /subscription_revenue/metrics?level=product_item&extra_dimensions=month&extra_metrics=total_revenue
 * Request body: {"product_item_name": ["Construction Site-Quality Assurance"]}
 *
 * Returns monthly revenue data points for trend visualization
 */

import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useActiveStageStore } from '@/store/activeStageStore';
import { isDateRangeValid } from '@/utils/dateRange';

export interface MonthlyRevenueDataPoint {
  month: string;  // YYYYMM format (e.g., "202601")
  revenue: number;
  formattedMonth?: string;  // Optional formatted display (e.g., "Jan 2026")
}

interface ProductItemMonthlyRevenueResult {
  data: MonthlyRevenueDataPoint[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Format YYYYMM to readable month string
 * @param dateKey - YYYYMM format (e.g., "202601")
 * @returns Formatted month (e.g., "Jan 2026")
 */
function formatMonth(dateKey: string | number): string {
  const dateStr = dateKey.toString();
  const year = dateStr.substring(0, 4);
  const month = dateStr.substring(4, 6);

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIndex = parseInt(month) - 1;

  return `${monthNames[monthIndex]} ${year}`;
}

/**
 * Fetch Product Item-level monthly revenue trend with date range filtering
 * @param itemProductName - Product Item name (e.g., "Construction Site-Quality Assurance")
 */
export function useProductItemMonthlyRevenue(itemProductName: string | null | undefined): ProductItemMonthlyRevenueResult {
  console.log('[useProductItemMonthlyRevenue] Hook called with itemProductName:', itemProductName);

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get active stage to prevent fetching when not on Product Item level
  const activeStage = useActiveStageStore(state => state.activeStage);

  // Debug: Log enabled condition values
  if (import.meta.env.DEV) {
    console.log('[useProductItemMonthlyRevenue] 🔍 Enabled check:', {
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
    queryKey: ['product-item-monthly-revenue', itemProductName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (!itemProductName) throw new Error('Product Item name is required');

      console.log('[useProductItemMonthlyRevenue] 🚀 QUERY EXECUTING - Fetching monthly revenue for Product Item:', itemProductName);
      console.log('[useProductItemMonthlyRevenue] Date range:', dateRange);

      // Build filters with product item name and date range
      const filters: any = { product_item_name: [itemProductName] };

      if (isDateRangeValid(dateRange)) {
        filters.date_key = [dateRange.startMonth, dateRange.endMonth];
        console.log('[useProductItemMonthlyRevenue] ✅ Adding date filter:', filters.date_key);
      }

      console.log('[useProductItemMonthlyRevenue] 🔍 Final filters being sent to API:', JSON.stringify(filters, null, 2));

      // Fetch monthly revenue breakdown
      const apiData = await fetchRevenueMetrics(
        'product_item',
        ['month'],  // Extra dimension: month
        ['total_revenue'],  // Metric: total_revenue
        filters
      );

      console.log('[useProductItemMonthlyRevenue] Received data:', apiData.length, 'records');

      if (!apiData || apiData.length === 0) {
        console.warn('[useProductItemMonthlyRevenue] No monthly data for Product Item:', itemProductName);
        return [];
      }

      // Transform API response to chart format
      const monthlyData: MonthlyRevenueDataPoint[] = apiData
        .map(item => ({
          month: item.date_key?.toString() || '',
          revenue: item.total_revenue || 0,
          formattedMonth: item.date_key ? formatMonth(item.date_key) : ''
        }))
        .sort((a, b) => a.month.localeCompare(b.month));  // Sort by month ascending

      console.log('[useProductItemMonthlyRevenue] ✅ Transformed data:', {
        count: monthlyData.length,
        firstMonth: monthlyData[0]?.month,
        lastMonth: monthlyData[monthlyData.length - 1]?.month,
        sample: monthlyData[0]
      });

      return monthlyData;
    },
    // Only fetch when product item name exists, date range valid, AND active stage is 'product_item'
    enabled: activeStage === 'product_item' && !!itemProductName && isDateRangeValid(dateRange),
    // CACHE-BUSTING: Force fresh fetches to prevent stale data from other stages
    staleTime: 0,  // Data is immediately stale, force refetch
    gcTime: 0,  // Don't keep in cache after component unmounts
    refetchOnMount: 'always',  // Always refetch when component mounts
  });

  return {
    data: data || [],
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
