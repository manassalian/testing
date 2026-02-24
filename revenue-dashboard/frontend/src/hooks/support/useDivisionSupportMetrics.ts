/**
 * useDivisionSupportMetrics Hook
 *
 * Fetches support metrics (tickets, cases) for a specific division
 * POST /support_case/metric-report?level=division
 *
 * Features:
 * - Date range filtering via store (defaults to 6 months)
 * - Division filtering via divisionName parameter
 * - React Query caching and automatic refetch
 * - Aggregates open, resolved, and backlog metrics
 */

import { useMemo } from 'react';
import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchSupportCaseMetrics } from '@/services/support';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid, toSupportFilter } from '@/utils/dateRange';

export interface DivisionSupportMetrics {
  totalTickets: number;
  openCases: number;
  resolvedCases: number;
  resolutionRate: number; // Percentage
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch support metrics for a division
 *
 * @param divisionName - The name of the division (e.g., "Construction, Property & Infrastructure")
 * @returns Support metrics with loading state
 */
export function useDivisionSupportMetrics(divisionName: string | null | undefined): DivisionSupportMetrics {
  const dateRange = useDateRangeStore(state => state.dateRange);

  const { data: metricsData, isLoading, error } = useAuthenticatedQuery({
    queryKey: [
      'division-support-metrics',
      divisionName,
      dateRange.startMonth,
      dateRange.endMonth
    ],
    queryFn: async () => {
      if (!divisionName) {
        throw new Error('Division name is required');
      }

      const filters: any = {
        Division: [divisionName],
        ...toSupportFilter(dateRange),
      };

      const apiResponse = await fetchSupportCaseMetrics(
        'division',
        undefined,
        filters
      );

      return apiResponse;
    },
    enabled: !!divisionName && isDateRangeValid(dateRange),
  });

  const metrics = useMemo(() => {
    if (!metricsData || metricsData.length === 0) {
      return {
        totalTickets: 0,
        openCases: 0,
        resolvedCases: 0,
        resolutionRate: 0,
        isLoading,
        error: error as Error | null
      };
    }

    const data = metricsData[0];
    const totalTickets = data.total_support_tickets || 0;
    const resolvedCases = data.resolved_tickets || 0;
    const resolutionRate = Math.round(data.resolution_rate_percent || 0);
    const openCases = Math.max(0, totalTickets - resolvedCases);

    return {
      totalTickets,
      openCases,
      resolvedCases,
      resolutionRate,
      isLoading,
      error: error as Error | null
    };
  }, [metricsData, isLoading, error]);

  return metrics;
}
