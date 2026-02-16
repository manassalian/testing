/**
 * useOverallMonthlyRevenue Hook
 *
 * Fetches monthly revenue trend for Overall Portfolio using React Query
 * POST /subscription_revenue/metrics?level=overall&extra_dimensions=month&extra_metrics=total_revenue
 * Filters by date range from store (defaults to 6 months)
 *
 * Returns monthly revenue data points for trend visualization
 */

import { useAuthenticatedQuery } from './useAuthenticatedQuery';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useActiveStageStore } from '@/store/activeStageStore';
import { isDateRangeValid, toRevenueFilter } from '@/utils/dateRange';

export interface MonthlyRevenueDataPoint {
  month: string;  // YYYYMM format (e.g., "202601")
  revenue: number;
  formattedMonth?: string;  // Optional formatted display (e.g., "Jan 2026")
}

interface OverallMonthlyRevenueResult {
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
 * Fetch Overall Portfolio monthly revenue trend
 * Filters by date range from store
 */
export function useOverallMonthlyRevenue(): OverallMonthlyRevenueResult {
  console.log('[useOverallMonthlyRevenue] Hook called for overall portfolio');

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get active stage to prevent fetching when not on Overall Portfolio
  const activeStage = useActiveStageStore(state => state.activeStage);

  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['overall-monthly-revenue', dateRange.startMonth, dateRange.endMonth],  // Cache key includes date range
    queryFn: async () => {
      // Convert date range to API filter format
      const filters = toRevenueFilter(dateRange);
      // filters = { date_key: [202408, 202501] } → Backend uses SQL BETWEEN

      console.log('[useOverallMonthlyRevenue] Fetching with filters:', filters);

      // Fetch monthly revenue breakdown for overall level
      const apiData = await fetchRevenueMetrics(
        'overall',
        ['month'],  // Extra dimension: month
        ['total_revenue'],  // Metric: total_revenue
        filters  // Apply date range filter
      );

      console.log('[useOverallMonthlyRevenue] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useOverallMonthlyRevenue] No monthly data for overall portfolio');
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

      console.log('[useOverallMonthlyRevenue] Transformed data:', {
        count: monthlyData.length,
        firstMonth: monthlyData[0]?.month,
        lastMonth: monthlyData[monthlyData.length - 1]?.month
      });

      return monthlyData;
    },
    // Only fetch when date range is valid AND active stage is 'overall'
    enabled: activeStage === 'overall' && isDateRangeValid(dateRange),
  });

  return {
    data: data || [],
    isLoading: isLoading || !isDateRangeValid(dateRange),  // Show loading if date range not ready
    error: error instanceof Error ? error : null,
  };
}
