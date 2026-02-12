/**
 * useBUSupportMetrics Hook
 *
 * Fetches support case metrics for BU level with React Query caching
 * POST /support_case/metric-report?level=bu
 * Request body: {"ServiceBusinessUnit": ["EG Construction"]}
 *
 * React Query benefits:
 * - Automatic caching per BU (5 min fresh, 30 min retention)
 * - Instant back navigation (cached data)
 * - Background refetch for stale data
 * - No flash of 0 values during loading
 */

import { useQuery } from '@tanstack/react-query';
import { fetchSupportCaseMetrics } from '@/services/api/backendApi';

interface SupportMetrics {
  totalTickets: number;
  resolvedTickets: number;
  resolutionRate: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch BU-level support case metrics
 * Calls: POST /support_case/metric-report?level=bu
 *
 * @param buName - Business unit name to filter by (e.g., "EG Construction")
 */
export function useBUSupportMetrics(buName: string | null | undefined): SupportMetrics {
  console.log('[useBUSupportMetrics] Hook called with buName:', buName);

  // React Query - fetches and caches data per BU
  const { data, isLoading, error } = useQuery({
    queryKey: ['bu-support-metrics', buName],  // Cache key includes buName
    queryFn: async () => {
      if (!buName) throw new Error('BU name is required');

      console.log('[useBUSupportMetrics] Starting fetch for BU:', buName);

      // Filter by ServiceBusinessUnit
      const filters = {
        ServiceBusinessUnit: [buName]
      };

      const apiData = await fetchSupportCaseMetrics('bu', null, filters);
      console.log('[useBUSupportMetrics] Received data:', apiData);

      // Find the matching BU in response
      const buData = apiData.find(item => item.bu === buName) || apiData[0];

      if (!buData) {
        console.warn('[useBUSupportMetrics] No data for BU:', buName);
        throw new Error(`No support data found for BU: ${buName}`);
      }

      console.log('[useBUSupportMetrics] Returning metrics:', {
        totalTickets: buData.total_support_tickets,
        resolvedTickets: buData.resolved_tickets,
        resolutionRate: buData.resolution_rate_percent
      });

      return {
        totalTickets: buData.total_support_tickets || 0,
        resolvedTickets: buData.resolved_tickets || 0,
        resolutionRate: buData.resolution_rate_percent || 0,
      };
    },
    enabled: !!buName,  // Only fetch if buName exists
    staleTime: 5 * 60 * 1000,  // 5 minutes
    gcTime: 30 * 60 * 1000,    // 30 minutes (formerly cacheTime)
  });

  // Return metrics with loading and error states
  return {
    totalTickets: data?.totalTickets || 0,
    resolvedTickets: data?.resolvedTickets || 0,
    resolutionRate: data?.resolutionRate || 0,
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
