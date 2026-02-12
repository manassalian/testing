/**
 * useSubProductRevenueInProduct Hook
 *
 * Fetches sub-products within a specific Product with revenue metrics using React Query
 * POST /subscription_revenue/metrics?level=sub_product
 * Request body: {"product_name": ["EG Care"]}
 *
 * Used for:
 * - Sub-Products table in Product dashboard
 * - Sub-product selection
 *
 * React Query benefits:
 * - Automatic caching per Product (5 min fresh, 30 min retention)
 * - Instant back navigation (cached data)
 * - Background refetch for stale data
 */

import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics, type RevenueMetricsResponse } from '@/services/api/backendApi';

export interface SubProductRevenue {
  subProductName: string;
  revenue: number;
  customers: number;
}

/**
 * Fetch sub-products within a specific Product with revenue data
 *
 * @param productName - Product Name to filter by (e.g., "EG Care")
 * @returns Array of sub-products with revenue, sorted by revenue descending
 */
export function useSubProductRevenueInProduct(productName: string | null | undefined) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['subproduct-revenue-in-product', productName],
    queryFn: async () => {
      if (!productName) throw new Error('Product Name is required');

      console.log('[useSubProductRevenueInProduct] Fetching sub-products for Product:', productName);
      console.log('[useSubProductRevenueInProduct] Request body:', JSON.stringify({ product_name: [productName] }));

      // Fetch sub-product-level metrics filtered by Product
      const apiData = await fetchRevenueMetrics(
        'sub_product',  // Level: sub_product aggregation
        undefined,  // No extra dimensions
        ['total_revenue', 'total_customer'],  // Metrics we need
        { product_name: [productName] }  // Filter by specific Product (snake_case)
      );

      console.log('[useSubProductRevenueInProduct] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useSubProductRevenueInProduct] No sub-products found for Product:', productName);
        return [];
      }

      // Transform API response to SubProductRevenue format
      const subProducts: SubProductRevenue[] = apiData
        .filter(item => {
          const revenue = item.total_revenue || 0;
          // Only exclude negative revenue
          return revenue > 0;
        })
        .map(item => ({
          subProductName: item.sub_product_name || item.sub_product || 'Unknown Sub-Product',
          revenue: item.total_revenue || 0,
          customers: item.total_customer || 0,
        }));

      // Sort by revenue descending (highest first)
      const sorted = subProducts.sort((a, b) => b.revenue - a.revenue);

      console.log('[useSubProductRevenueInProduct] Transformed and sorted:', {
        count: sorted.length,
        topSubProduct: sorted[0]?.subProductName,
        topRevenue: sorted[0]?.revenue
      });

      return sorted;
    },
    enabled: !!productName,  // Only fetch if productName exists
    staleTime: 5 * 60 * 1000,  // 5 minutes
    gcTime: 30 * 60 * 1000,    // 30 minutes
  });

  return {
    subProducts: data || [],
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
