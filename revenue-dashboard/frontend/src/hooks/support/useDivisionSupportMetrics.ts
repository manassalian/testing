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
  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // React Query - fetches support status data
  const { data: statusData, isLoading: statusLoading, error: statusError } = useAuthenticatedQuery({
    queryKey: [
      'division-support-status',
      divisionName,
      dateRange.startMonth,
      dateRange.endMonth
    ],
    queryFn: async () => {
      if (!divisionName) {
        throw new Error('Division name is required');
      }

      // Build filters for support API
      const filters: any = {
        Division: [divisionName],
        ...toSupportFilter(dateRange)  // Converts to Opened_YYYYMM: [startMonth, endMonth]
      };

      // Fetch case status metrics
      const statusResponse = await fetchSupportCaseMetrics(
        'division',
        'status',
        filters
      );

      return statusResponse;
    },
    enabled: !!divisionName && isDateRangeValid(dateRange),
  });

  // Transform and process data
  const metrics = useMemo(() => {
    if (!statusData || !Array.isArray(statusData)) {
      return {
        totalTickets: 0,
        openCases: 0,
        resolvedCases: 0,
        resolutionRate: 0,
        isLoading: statusLoading,
        error: statusError as Error | null
      };
    }

    // Aggregate status counts
    let totalTickets = 0;
    let openCases = 0;
    let resolvedCases = 0;

    statusData.forEach(item => {
      const count = item.total_support_tickets || 0;
      totalTickets += count;

      const status = (item.status || '').toLowerCase();
      if (status === 'open' || status === 'queued' || status === 'pending') {
        openCases += count;
      } else if (status === 'resolved' || status === 'closed' || status === 'completed') {
        resolvedCases += count;
      }
    });

    const resolutionRate = totalTickets > 0
      ? Math.round((resolvedCases / totalTickets) * 100)
      : 0;

    return {
      totalTickets,
      openCases,
      resolvedCases,
      resolutionRate,
      isLoading: statusLoading,
      error: statusError as Error | null
    };
  }, [statusData, statusLoading, statusError]);

  return metrics;
}
