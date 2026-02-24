/**
 * useOverallSupportMetrics Hook
 *
 * Fetches support case metrics for overall level from backend API
 * Used in KPIs for Total Support Tickets and Resolution Rate
 *
 * Features:
 * - Date range filtering via store (defaults to 6 months)
 * - React Query caching and automatic refetch
 * - Only runs after authentication completes
 */

import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchSupportCaseMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid, toSupportFilter } from '@/utils/dateRange';

interface SupportMetrics {
  totalTickets: number;
  resolvedTickets: number;
  resolutionRate: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch overall support case metrics
 * Calls: POST /support_case/metric-report?level=overall
 */
export function useOverallSupportMetrics(): SupportMetrics {
  const dateRange = useDateRangeStore(state => state.dateRange);

  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['overall-support-metrics', dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      const filters = toSupportFilter(dateRange);
      const apiData = await fetchSupportCaseMetrics('overall', undefined, filters);

      if (!apiData || apiData.length === 0) {
        return {
          totalTickets: 0,
          resolvedTickets: 0,
          resolutionRate: 0,
        };
      }

      const overall = apiData[0];
      return {
        totalTickets: overall.total_support_tickets || 0,
        resolvedTickets: overall.resolved_tickets || 0,
        resolutionRate: overall.resolution_rate_percent || 0,
      };
    },
    enabled: isDateRangeValid(dateRange),
  });

  return {
    totalTickets: data?.totalTickets || 0,
    resolvedTickets: data?.resolvedTickets || 0,
    resolutionRate: data?.resolutionRate || 0,
    isLoading: isLoading || !isDateRangeValid(dateRange),  // Show loading if date range not ready
    error: error instanceof Error ? error : null,
  };
}
