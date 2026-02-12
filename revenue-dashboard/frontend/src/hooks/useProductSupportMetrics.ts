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

interface SupportMetrics {
  totalTickets: number;
  resolvedTickets: number;
  resolutionRate: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch Product-level support case metrics
 * @param productName - Product name to filter by (e.g., "EG Clinea")
 */
export function useProductSupportMetrics(productName: string | null | undefined): SupportMetrics {
  console.log('[useProductSupportMetrics] Hook called with productName:', productName);

  const { data, isLoading, error } = useQuery({
    queryKey: ['product-support-metrics', productName],
    queryFn: async () => {
      if (!productName) throw new Error('Product name is required');

      console.log('[useProductSupportMetrics] Fetching support metrics for Product:', productName);

      // Filter by MainProductName (backend uses this field for product-level support cases)
      const filters = {
        MainProductName: [productName]
      };

      const apiData = await fetchSupportCaseMetrics('main_product', null, filters);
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
    enabled: !!productName,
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
