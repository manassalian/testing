/**
 * useProductMonthlyRevenue Hook
 *
 * Fetches monthly revenue trend for a specific Product using React Query
 * POST /subscription_revenue/metrics?level=product&extra_dimensions=month&extra_metrics=total_revenue
 * Request body: {"product_name": ["EG Clinea"]}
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

interface ProductMonthlyRevenueResult {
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
 * Fetch Product-level monthly revenue trend with date range filtering
 * @param productName - Product name (e.g., "EG Clinea")
 */
export function useProductMonthlyRevenue(productName: string | null | undefined): ProductMonthlyRevenueResult {
  console.log('[useProductMonthlyRevenue] Hook called with productName:', productName);

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get active stage to prevent fetching when not on Product level
  const activeStage = useActiveStageStore(state => state.activeStage);

  const { data, isLoading, error } = useQuery({
    queryKey: ['product-monthly-revenue', productName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (!productName) throw new Error('Product name is required');

      console.log('[useProductMonthlyRevenue] Fetching monthly revenue for Product:', productName, 'Date range:', dateRange);

      // Build filters with product name and date range
      const filters: any = { product_name: [productName] };

      if (isDateRangeValid(dateRange)) {
        filters.date_key = [dateRange.startMonth, dateRange.endMonth];
        console.log('[useProductMonthlyRevenue] Adding date filter:', filters.date_key);
      }

      // Fetch monthly revenue breakdown
      const apiData = await fetchRevenueMetrics(
        'product',
        ['month'],  // Extra dimension: month
        ['total_revenue'],  // Metric: total_revenue
        filters
      );

      console.log('[useProductMonthlyRevenue] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useProductMonthlyRevenue] No monthly data for Product:', productName);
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

      console.log('[useProductMonthlyRevenue] Transformed data:', {
        count: monthlyData.length,
        firstMonth: monthlyData[0]?.month,
        lastMonth: monthlyData[monthlyData.length - 1]?.month
      });

      return monthlyData;
    },
    // Only fetch when product name exists, date range valid, AND active stage is 'product'
    enabled: activeStage === 'product' && !!productName && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return {
    data: data || [],
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
