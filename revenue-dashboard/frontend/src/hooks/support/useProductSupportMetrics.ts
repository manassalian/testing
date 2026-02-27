/**
 * useProductSupportMetrics Hook
 *
 * Fetches support case metrics for Product level with React Query caching
 * POST /support_case/metric-report?level=main_product
 * Request body: {"MainProductName": ["EG Clinea"]}
 *
 * React Query benefits:
 * - Automatic caching per Product (5 min fresh, 30 min retention)
 * - Instant back navigation (cached data)
 * - Background refetch for stale data
 */

import { useQuery } from '@tanstack/react-query';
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
 * Fetch Product-level support case metrics with date range filtering
 * @param productName - Product name to filter by (e.g., "EG Clinea")
 */
export function useProductSupportMetrics(productName: string | null | undefined): SupportMetrics {
  console.log('[useProductSupportMetrics] Hook called with productName:', productName);

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  const { data, isLoading, error } = useQuery({
    queryKey: ['product-support-metrics', productName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (!productName) throw new Error('Product name is required');

      console.log('[useProductSupportMetrics] Fetching support metrics for Product:', productName, 'Date range:', dateRange);

      // Build filters with MainProductName and date range
      const filters: any = {
        MainProductName: [productName],
        ...toSupportFilter(dateRange)  // Add date range filter (CaseCreatedDate)
      };

      console.log('[useProductSupportMetrics] Filters:', filters);

      const apiData = await fetchSupportCaseMetrics('main_product', undefined, filters);
      console.log('[useProductSupportMetrics] Received data:', apiData);

      // Find the matching product in response or use first item
      const productData = apiData.find(item => item.main_product === productName) || apiData[0];

      if (!productData) {
        console.warn('[useProductSupportMetrics] No data for Product:', productName);
        return {
          totalTickets: 0,
          resolvedTickets: 0,
          resolutionRate: 0,
        };
      }

      console.log('[useProductSupportMetrics] Returning metrics:', {
        totalTickets: productData.total_support_tickets,
        resolvedTickets: productData.resolved_tickets,
        resolutionRate: productData.resolution_rate_percent
      });

      return {
        totalTickets: productData.total_support_tickets || 0,
        resolvedTickets: productData.resolved_tickets || 0,
        resolutionRate: productData.resolution_rate_percent || 0,
      };
    },
    enabled: !!productName && isDateRangeValid(dateRange),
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
