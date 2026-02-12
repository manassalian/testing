/**
 * useProductRevenueInBU Hook
 *
 * Fetches products within a specific BU with revenue metrics using React Query
 * POST /subscription_revenue/metrics?level=product
 * Request body: {"bu_id": ["BU_300210"]}
 *
 * Used for:
 * - Top Products by Revenue chart (BU dashboard)
 * - Product selection dropdown
 *
 * React Query benefits:
 * - Automatic caching per BU (5 min fresh, 30 min retention)
 * - Instant back navigation (cached data)
 * - Background refetch for stale data
 */

import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics, type RevenueMetricsResponse } from '@/services/api/backendApi';

export interface ProductRevenue {
  productName: string;
  revenue: number;
  customers: number;
}

/**
 * Fetch products within a specific BU with revenue data
 *
 * @param buId - Business Unit ID to filter by (e.g., "BU_300210")
 * @returns Array of products with revenue, sorted by revenue descending
 */
export function useProductRevenueInBU(buId: string | null | undefined) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['product-revenue-in-bu', buId],  // Cache key includes buId
    queryFn: async () => {
      if (!buId) throw new Error('BU ID is required');

      console.log('[useProductRevenueInBU] Fetching products for BU:', buId);

      // Fetch product-level metrics filtered by BU
      const apiData = await fetchRevenueMetrics(
        'product',  // Level: product aggregation
        undefined,  // No extra dimensions
        ['total_revenue', 'total_customer'],  // Metrics we need
        { bu_id: [buId] }  // Filter by specific BU
      );

      console.log('[useProductRevenueInBU] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useProductRevenueInBU] No products found for BU:', buId);
        return [];
      }

      // Transform API response to ProductRevenue format
      // Only filter out negative revenue products
      const products: ProductRevenue[] = apiData
        .filter(item => {
          const revenue = item.total_revenue || 0;
          // Only exclude negative revenue (keep Unknown, Other, etc.)
          return revenue > 0;
        })
        .map(item => ({
          productName: item.product_name || item.product || 'Unknown Product',
          revenue: item.total_revenue || 0,
          customers: item.total_customer || 0,
        }));

      // Sort by revenue descending (highest first)
      const sorted = products.sort((a, b) => b.revenue - a.revenue);

      console.log('[useProductRevenueInBU] Transformed and sorted:', {
        count: sorted.length,
        topProduct: sorted[0]?.productName,
        topRevenue: sorted[0]?.revenue
      });

      return sorted;
    },
    enabled: !!buId,  // Only fetch if buId exists
    staleTime: 5 * 60 * 1000,  // 5 minutes
    gcTime: 30 * 60 * 1000,    // 30 minutes (formerly cacheTime)
  });

  return {
    products: data || [],
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
