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
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid } from '@/utils/dateRange';

export interface ProductItemRevenue {
  productItemName: string;
  revenue: number;
  customers: number;
}

/**
 * Fetch product items within a specific Product or Sub-Product with revenue data
 *
 * @param params - { productName, subProductName } to filter by
 * @returns Array of product items with revenue, sorted by revenue descending
 */
export function useProductItemRevenue(
  subProductName?: string | null | undefined,
  productName?: string | null | undefined
) {
  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  const { data, isLoading, error } = useQuery({
    queryKey: ['productitem-revenue', subProductName, productName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      console.log('[useProductItemRevenue] Fetching product items', { subProductName, productName, dateRange });

      // Build filters
      const filters: any = {};

      if (subProductName) {
        filters.sub_product_name = [subProductName];
      }

      if (productName) {
        filters.product_name = [productName];
      }

      if (isDateRangeValid(dateRange)) {
        filters.date_key = [dateRange.startMonth, dateRange.endMonth];
      }

      console.log('[useProductItemRevenue] Request body:', JSON.stringify(filters));

      // Fetch product-item-level metrics
      const apiData = await fetchRevenueMetrics(
        'product_item',  // Level: product_item aggregation
        undefined,  // No extra dimensions
        ['total_revenue', 'total_customer'],  // Metrics we need
        filters  // Apply filters
      );

      console.log('[useProductItemRevenue] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        return [];
      }

      // Transform API response
      const productItems: ProductItemRevenue[] = apiData
        // .filter(item => (item.total_revenue || 0) > 0)
        .map(item => ({
          productItemName: item.product_item_name || item.product_item || 'Unknown Item',
          revenue: item.total_revenue || 0,
          customers: item.total_customer || 0,
        }));

      // Sort by revenue descending
      return productItems.sort((a, b) => b.revenue - a.revenue);
    },
    enabled: (!!subProductName || !!productName) && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return {
    productItems: data || [],
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
