/**
 * useProductItemSupportMetrics Hook
 *
 * Fetches support case metrics for Product Item level with React Query caching
 * POST /support_case/metric-report?level=product_item
 * Request body: {"ProductItemName": ["Item Name"]}
 *
 * React Query benefits:
 * - Automatic caching per Product Item (5 min fresh, 30 min retention)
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
 * Fetch Product Item-level support case metrics with date range filtering
 * @param itemName - Product Item name to filter by
 */
export function useProductItemSupportMetrics(itemName: string | null | undefined): SupportMetrics {
  console.log('[useProductItemSupportMetrics] Hook called with itemName:', itemName);

  // Get authentication state
  const { isAuthenticated, localToken } = useAuth();

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  const { data, isLoading, error } = useQuery({
    queryKey: ['productitem-support-metrics', itemName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (!itemName) throw new Error('Product Item name is required');

      console.log('[useProductItemSupportMetrics] Fetching support metrics for Product Item:', itemName, 'Date range:', dateRange);

      // Build filters with ProductItemName and date range
      const filters: any = {
        ProductItemName: [itemName],
        ...toSupportFilter(dateRange)  // Add date range filter (Opened_YYYYMM)
      };

      console.log('[useProductItemSupportMetrics] Filters:', filters);

      const apiData = await fetchSupportCaseMetrics('product_item', undefined, filters);
      console.log('[useProductItemSupportMetrics] Received data:', apiData);

      // Find the matching product item in response or use first item
      const itemData = apiData.find(item => item.product_item === itemName) || apiData[0];

      if (!itemData) {
        console.warn('[useProductItemSupportMetrics] No data for Product Item:', itemName);
        return {
          totalTickets: 0,
          resolvedTickets: 0,
          resolutionRate: 0,
        };
      }

      console.log('[useProductItemSupportMetrics] Returning metrics:', {
        totalTickets: itemData.total_support_tickets,
        resolvedTickets: itemData.resolved_tickets,
        resolutionRate: itemData.resolution_rate_percent
      });

      return {
        totalTickets: itemData.total_support_tickets || 0,
        resolvedTickets: itemData.resolved_tickets || 0,
        resolutionRate: itemData.resolution_rate_percent || 0,
      };
    },
    enabled: isAuthenticated && !!localToken && !!itemName && isDateRangeValid(dateRange),  // Only fetch when authenticated, token exists, itemName provided, and date range valid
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
