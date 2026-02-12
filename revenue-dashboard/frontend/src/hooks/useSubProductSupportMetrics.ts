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

interface SupportMetrics {
  totalTickets: number;
  resolvedTickets: number;
  resolutionRate: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch Sub-Product-level support case metrics
 * @param subProductName - Sub-Product name to filter by (e.g., "EG Care Premium")
 */
export function useSubProductSupportMetrics(subProductName: string | null | undefined): SupportMetrics {
  console.log('[useSubProductSupportMetrics] Hook called with subProductName:', subProductName);

  const { data, isLoading, error } = useQuery({
    queryKey: ['subproduct-support-metrics', subProductName],
    queryFn: async () => {
      if (!subProductName) throw new Error('Sub-Product name is required');

      console.log('[useSubProductSupportMetrics] Fetching support metrics for Sub-Product:', subProductName);

      // Filter by SubProductName (backend uses this field for sub-product-level support cases)
      const filters = {
        SubProductName: [subProductName]
      };

      const apiData = await fetchSupportCaseMetrics('sub_product', null, filters);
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
    enabled: !!subProductName,
    staleTime: 5 * 60 * 1000,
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
