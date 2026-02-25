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
import { useAuth } from '@/contexts/AuthContext';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { isDateRangeValid } from '@/utils/dateRange';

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
 * Gets BU name from selectedBuStore (set when user selects a BU)
 */
export function useBUSupportMetrics(): SupportMetrics {
  // Get BU name from store (consistent with useChannelUsage pattern)
  const buName = useSelectedBuStore(state => state.selectedBuName);

  console.log('[useBUSupportMetrics] Hook called with buName:', buName);

  // Get authentication state
  const { isAuthenticated, localToken } = useAuth();

  // Get date range from global store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // React Query - fetches and caches data per BU and date range
  const { data, isLoading, error } = useQuery({
    queryKey: ['bu-support-metrics', buName, dateRange.startMonth, dateRange.endMonth],  // Cache key includes buName and dates
    queryFn: async () => {
      if (!buName) throw new Error('BU name is required');

      console.log('[useBUSupportMetrics] Starting fetch for BU:', buName, 'Date range:', dateRange);

      // Build filters with BU and date range
      const filters: any = {
        ServiceBusinessUnit: [buName]
      };

      // Add date range filter if valid
      if (isDateRangeValid(dateRange)) {
        // Support case API expects Opened_YYYYMM for date filtering
        filters.Opened_YYYYMM = [dateRange.startMonth, dateRange.endMonth];
        console.log('[useBUSupportMetrics] Adding date filter:', filters.Opened_YYYYMM);
      }

      console.log('[useBUSupportMetrics] 🔵 SENDING REQUEST with filters:', JSON.stringify(filters));
      const apiData = await fetchSupportCaseMetrics('bu', null, [], filters);
      console.log('[useBUSupportMetrics] ✅ Received data:', apiData);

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
    enabled: isAuthenticated && !!localToken && !!buName && isDateRangeValid(dateRange),  // Only fetch when authenticated and date range valid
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
