/**
 * useSubProductMonthlyRevenue Hook
 *
 * Fetches monthly revenue trend for a specific Sub-Product using React Query
 * POST /subscription_revenue/metrics?level=sub_product&extra_dimensions=month&extra_metrics=total_revenue
 * Request body: {"sub_product_name": ["EG Care Premium"]}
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

interface SubProductMonthlyRevenueResult {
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
 * Fetch Sub-Product-level monthly revenue trend with date range filtering
 * @param subProductName - Sub-Product name (e.g., "EG Care Premium")
 */
export function useSubProductMonthlyRevenue(subProductName: string | null | undefined): SubProductMonthlyRevenueResult {
  console.log('[useSubProductMonthlyRevenue] Hook called with subProductName:', subProductName);

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get active stage to prevent fetching when not on Sub-Product level
  const activeStage = useActiveStageStore(state => state.activeStage);

  const { data, isLoading, error } = useQuery({
    queryKey: ['subproduct-monthly-revenue', subProductName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (!subProductName) throw new Error('Sub-Product name is required');

      console.log('[useSubProductMonthlyRevenue] Fetching monthly revenue for Sub-Product:', subProductName, 'Date range:', dateRange);

      // Build filters with sub-product name and date range
      const filters: any = { sub_product_name: [subProductName] };

      if (isDateRangeValid(dateRange)) {
        filters.date_key = [dateRange.startMonth, dateRange.endMonth];
        console.log('[useSubProductMonthlyRevenue] Adding date filter:', filters.date_key);
      }

      // Fetch monthly revenue breakdown
      const apiData = await fetchRevenueMetrics(
        'sub_product',
        ['month'],  // Extra dimension: month
        ['total_revenue'],  // Metric: total_revenue
        filters
      );

      console.log('[useSubProductMonthlyRevenue] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useSubProductMonthlyRevenue] No monthly data for Sub-Product:', subProductName);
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

      console.log('[useSubProductMonthlyRevenue] Transformed data:', {
        count: monthlyData.length,
        firstMonth: monthlyData[0]?.month,
        lastMonth: monthlyData[monthlyData.length - 1]?.month
      });

      return monthlyData;
    },
    // Only fetch when sub-product name exists, date range valid, AND active stage is 'sub_product'
    enabled: activeStage === 'sub_product' && !!subProductName && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return {
    data: data || [],
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
