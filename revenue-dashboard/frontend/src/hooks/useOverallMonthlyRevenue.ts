/**
 * useOverallMonthlyRevenue Hook
 *
 * Fetches monthly revenue trend for Overall Portfolio using React Query
 * POST /subscription_revenue/metrics?level=overall&extra_dimensions=month&extra_metrics=total_revenue
 * No filters - aggregates across all BUs
 *
 * Returns monthly revenue data points for trend visualization
 */

import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics } from '@/services/api/backendApi';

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
 * No parameters needed - aggregates all data
 */
export function useOverallMonthlyRevenue(): OverallMonthlyRevenueResult {
  console.log('[useOverallMonthlyRevenue] Hook called for overall portfolio');

  const { data, isLoading, error } = useQuery({
    queryKey: ['overall-monthly-revenue'],
    queryFn: async () => {
      console.log('[useOverallMonthlyRevenue] Fetching monthly revenue for overall portfolio');

      // Fetch monthly revenue breakdown for overall level (no filters)
      const apiData = await fetchRevenueMetrics(
        'overall',
        ['month'],  // Extra dimension: month
        ['total_revenue'],  // Metric: total_revenue
        {}  // No filters - aggregate all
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
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return {
    data: data || [],
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
