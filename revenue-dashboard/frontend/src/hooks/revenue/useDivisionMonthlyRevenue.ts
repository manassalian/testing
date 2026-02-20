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

export interface MonthlyRevenueData {
  month: number;
  revenue: number;
  averageRevenue: number;
}

export interface DivisionMonthlyRevenueResult {
  data: MonthlyRevenueData[];
  isLoading: boolean;
  error: Error | null;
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
      return [];
    }

    return apiData
      .map(item => ({
        month: item.month || 0,
        revenue: (item.total_revenue || 0) / 1000000, // Convert to millions
        averageRevenue: item.average_revenue || 0
      }))
      .sort((a, b) => a.month - b.month);
  }, [apiData]);

  return {
    data: transformedData,
    isLoading,
    error: error as Error | null
  };
}
