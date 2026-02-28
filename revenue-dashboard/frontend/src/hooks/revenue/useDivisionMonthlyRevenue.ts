/**
 * useDivisionMonthlyRevenue Hook
 *
 * Fetches monthly revenue trend for a specific division
 * POST /subscription_revenue/metrics?level=division&extra_dimensions=month
 *
 * Features:
 * - Date range filtering via store (defaults to 6 months)
 * - Division filtering via divisionName parameter
 * - React Query caching and automatic refetch
 * - Transforms backend data to time-series format
 */

import { useMemo } from 'react';
import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid, toRevenueFilter } from '@/utils/dateRange';
import { MonthlyRevenueDataPoint } from '@/types/domain/revenue';

export interface DivisionMonthlyRevenueResult {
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
 * Fetch monthly revenue trend for a division
 *
 * @param divisionName - The name of the division (e.g., "Construction, Property & Infrastructure")
 * @returns Monthly revenue data with loading state
 */
export function useDivisionMonthlyRevenue(divisionName: string | null | undefined): DivisionMonthlyRevenueResult {
  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // React Query - fetches monthly revenue data
  const { data: apiData, isLoading, error } = useAuthenticatedQuery({
    queryKey: [
      'division-monthly-revenue',
      divisionName,
      dateRange.startMonth,
      dateRange.endMonth
    ],
    queryFn: async () => {
      if (!divisionName) {
        throw new Error('Division name is required');
      }

      // Build filters for revenue API
      const revenueFilters: any = toRevenueFilter(dateRange);
      revenueFilters.division_name = [divisionName];

      // Fetch revenue data with month dimension
      const apiResponse = await fetchRevenueMetrics(
        'division',
        ['month'],
        ['total_revenue', 'average_revenue'],
        revenueFilters
      );

      return apiResponse;
    },
    enabled: !!divisionName && isDateRangeValid(dateRange),
  });

  // Transform and process data
  const transformedData = useMemo(() => {
    if (!apiData || apiData.length === 0) {
      console.warn('[useDivisionMonthlyRevenue] No data to transform:', { apiData });
      return [];
    }

    console.log('[useDivisionMonthlyRevenue] Transforming data:', {
      itemCount: apiData.length,
      firstItem: apiData[0],
      divisionName
    });

    const transformed = apiData
      .map((item, idx) => {
        const month = item.date_key || 0;
        // ✅ FIXED: Backend already returns revenue in millions
        // No division needed - use value directly
        const revenue = item.total_revenue || 0;

        if (idx === 0) {
          console.log('[useDivisionMonthlyRevenue] First item transform:', {
            raw_total_revenue: item.total_revenue,
            revenue_after_transform: revenue,
            month,
            note: 'Backend already returns revenue in millions - no division applied'
          });
        }

        return {
          month: month.toString(),
          revenue,
          formattedMonth: month ? formatMonth(month) : ''
        };
      })
      .sort((a, b) => parseInt(a.month) - parseInt(b.month));

    console.log('[useDivisionMonthlyRevenue] Transformed data:', {
      count: transformed.length,
      firstItem: transformed[0],
      lastItem: transformed[transformed.length - 1]
    });

    return transformed;
  }, [apiData, divisionName]);

  return {
    data: transformedData,
    isLoading,
    error: error as Error | null
  };
}
