/**
 * useBUMonthlyRevenue Hook
 *
 * Fetches monthly revenue trend for a specific BU using React Query
 * POST /subscription_revenue/metrics?level=bu&extra_dimensions=month&extra_metrics=total_revenue
 * Request body: {"bu_id": ["BU_300210"]}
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

interface BUMonthlyRevenueResult {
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
 * Fetch BU-level monthly revenue trend
 * @param buId - Business Unit ID (e.g., "BU_300210")
 */
export function useBUMonthlyRevenue(buId: string | null | undefined): BUMonthlyRevenueResult {
  console.log('[useBUMonthlyRevenue] Hook called with buId:', buId);

  const { data, isLoading, error } = useQuery({
    queryKey: ['bu-monthly-revenue', buId],
    queryFn: async () => {
      if (!buId) throw new Error('BU ID is required');

      console.log('[useBUMonthlyRevenue] Fetching monthly revenue for BU:', buId);

      // Fetch monthly revenue breakdown
      const apiData = await fetchRevenueMetrics(
        'bu',
        ['month'],  // Extra dimension: month
        ['total_revenue'],  // Metric: total_revenue
        { bu_id: [buId] }
      );

      console.log('[useBUMonthlyRevenue] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useBUMonthlyRevenue] No monthly data for BU:', buId);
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

      console.log('[useBUMonthlyRevenue] Transformed data:', {
        count: monthlyData.length,
        firstMonth: monthlyData[0]?.month,
        lastMonth: monthlyData[monthlyData.length - 1]?.month
      });

      return monthlyData;
    },
    enabled: !!buId,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return {
    data: data || [],
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
