/**
 * useProductItemRevenueInSubProduct Hook
 *
 * Fetches product items within a specific Sub-Product with revenue metrics using React Query
 * POST /subscription_revenue/metrics?level=product_item
 * Request body: {"sub_product_name": ["EG Care Premium"]}
 *
 * Used for:
 * - Product Items table in Sub-Product dashboard
 * - Product item selection
 *
 * React Query benefits:
 * - Automatic caching per Sub-Product (5 min fresh, 30 min retention)
 * - Instant back navigation (cached data)
 * - Background refetch for stale data
 */

import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics, type RevenueMetricsResponse } from '@/services/api/backendApi';

export interface ProductItemRevenue {
  productItemName: string;
  revenue: number;
  customers: number;
}

/**
 * Fetch product items within a specific Sub-Product with revenue data
 *
 * @param subProductName - Sub-Product Name to filter by (e.g., "EG Care Premium")
 * @returns Array of product items with revenue, sorted by revenue descending
 */
export function useProductItemRevenueInSubProduct(subProductName: string | null | undefined) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['productitem-revenue-in-subproduct', subProductName],
    queryFn: async () => {
      if (!subProductName) throw new Error('Sub-Product Name is required');

      console.log('[useProductItemRevenueInSubProduct] Fetching product items for Sub-Product:', subProductName);
      console.log('[useProductItemRevenueInSubProduct] Request body:', JSON.stringify({ sub_product_name: [subProductName] }));

      // Fetch product-item-level metrics filtered by Sub-Product
      const apiData = await fetchRevenueMetrics(
        'product_item',  // Level: product_item aggregation
        undefined,  // No extra dimensions
        ['total_revenue', 'total_customer'],  // Metrics we need
        { sub_product_name: [subProductName] }  // Filter by specific Sub-Product (snake_case)
      );

      console.log('[useProductItemRevenueInSubProduct] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useProductItemRevenueInSubProduct] No product items found for Sub-Product:', subProductName);
        return [];
      }

      // Transform API response to ProductItemRevenue format
      const productItems: ProductItemRevenue[] = apiData
        .filter(item => {
          const revenue = item.total_revenue || 0;
          // Only exclude negative revenue
          return revenue > 0;
        })
        .map(item => ({
          productItemName: item.product_item_name || item.product_item || 'Unknown Item',
          revenue: item.total_revenue || 0,
          customers: item.total_customer || 0,
        }));

      // Sort by revenue descending (highest first)
      const sorted = productItems.sort((a, b) => b.revenue - a.revenue);

      console.log('[useProductItemRevenueInSubProduct] Transformed and sorted:', {
        count: sorted.length,
        topItem: sorted[0]?.productItemName,
        topRevenue: sorted[0]?.revenue
      });

      return sorted;
    },
    enabled: !!subProductName,  // Only fetch if subProductName exists
    staleTime: 5 * 60 * 1000,  // 5 minutes
    gcTime: 30 * 60 * 1000,    // 30 minutes
  });

  return {
    productItems: data || [],
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
