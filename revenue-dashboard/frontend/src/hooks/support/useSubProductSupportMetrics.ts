/**
 * useSubProductSupportMetrics Hook
 *
 * Fetches support case metrics for Sub-Product level with React Query caching
 * POST /support_case/metric-report?level=sub_product
 * Request body: {"SubProductName": ["EG Care Premium"]}
 *
 * React Query benefits:
 * - Automatic caching per Sub-Product (5 min fresh, 30 min retention)
 * - Instant back navigation (cached data)
 * - Background refetch for stale data
 */

import { useQuery } from '@tanstack/react-query';
import { fetchSupportCaseMetrics } from '@/services/api/backendApi';
import { useAuth } from '@/contexts/AuthContext';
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
 * Fetch Sub-Product-level support case metrics with date range filtering
 * @param subProductName - Sub-Product name to filter by (e.g., "EG Care Premium")
 */
export function useSubProductSupportMetrics(subProductName: string | null | undefined): SupportMetrics {
  console.log('[useSubProductSupportMetrics] Hook called with subProductName:', subProductName);

  // Get authentication state
  const { isAuthenticated, localToken } = useAuth();

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  const { data, isLoading, error } = useQuery({
    queryKey: ['subproduct-support-metrics', subProductName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (!subProductName) throw new Error('Sub-Product name is required');

      console.log('[useSubProductSupportMetrics] Fetching support metrics for Sub-Product:', subProductName, 'Date range:', dateRange);

      // Build filters with SubProductName and date range
      const filters: any = {
        SubProductName: [subProductName],
        ...toSupportFilter(dateRange)  // Add date range filter (Opened_YYYYMM)
      };

      console.log('[useSubProductSupportMetrics] Filters:', filters);

      const apiData = await fetchSupportCaseMetrics('sub_product', undefined, filters);
      console.log('[useSubProductSupportMetrics] Received data:', apiData);

      // Find the matching sub-product in response or use first item
      const subProductData = apiData.find(item => item.sub_product === subProductName) || apiData[0];

      if (!subProductData) {
        console.warn('[useSubProductSupportMetrics] No data for Sub-Product:', subProductName);
        return {
          totalTickets: 0,
          resolvedTickets: 0,
          resolutionRate: 0,
        };
      }

      console.log('[useSubProductSupportMetrics] Returning metrics:', {
        totalTickets: subProductData.total_support_tickets,
        resolvedTickets: subProductData.resolved_tickets,
        resolutionRate: subProductData.resolution_rate_percent
      });

      return {
        totalTickets: subProductData.total_support_tickets || 0,
        resolvedTickets: subProductData.resolved_tickets || 0,
        resolutionRate: subProductData.resolution_rate_percent || 0,
      };
    },
    enabled: isAuthenticated && !!localToken && !!subProductName && isDateRangeValid(dateRange),  // Only fetch when authenticated, token exists, subProductName provided, and date range valid
    staleTime: 10 * 60 * 1000,  // 10 minutes - support metrics batched daily
    gcTime: 30 * 60 * 1000,
  });

  return {
    totalTickets: data?.totalTickets || 0,
    resolvedTickets: data?.resolvedTickets || 0,
    resolutionRate: data?.resolutionRate || 0,
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
