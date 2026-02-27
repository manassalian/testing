/**
 * useProductRevenueInBU Hook (OPTIMIZED)
 *
 * Fetches products within a specific BU combining:
 * - Revenue API: POST /subscription_revenue/metrics?level=product (revenue metrics only)
 * - Churn API: POST /analytics/churn?level=main_product (total customers per product)
 *
 * Used for:
 * - Top Products by Revenue chart (BU dashboard)
 * - Product selection dropdown
 *
 * Benefits:
 * - Single source of truth for customer counts (Churn API, not Revenue API)
 * - Automatic caching per BU (5 min fresh, 30 min retention)
 * - Instant back navigation (cached data)
 * - Background refetch for stale data
 */

import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics, type RevenueMetricsResponse } from '@/services/api/backendApi';
import { useProductChurnRisk } from '@/hooks/churn/useProductChurnRisk';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedDivisionStore } from '@/store/selectedDivisionStore';
import { isDateRangeValid } from '@/utils/dateRange';

export interface ProductRevenue {
  productName: string;
  revenue: number;
  customers: number;
}

export interface UseProductRevenueInBUReturn {
  products: ProductRevenue[];
  isLoading: boolean;
  churnLoading: boolean;
  error: Error | null;
}

/**
 * Fetch products within a specific BU with revenue data and customer counts
 * Combines Revenue API (for metrics) with Churn API (for customer counts)
 *
 * @param buId - Business Unit ID to filter by (e.g., "BU_300210")
 * @returns Array of products with revenue and customers, sorted by revenue descending
 */
export function useProductRevenueInBU(buId: string | null | undefined) {
  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get division context for Churn API filtering
  const divisionName = useSelectedDivisionStore(state => state.selectedDivisionName);

  // ✅ Fetch product customer counts from Churn API (uses BU-level aggregation)
  const { products: productChurnData, isLoading: churnLoading } = useProductChurnRisk(buId, divisionName);

  const { data: apiData, isLoading: revenueLoading } = useQuery({
    queryKey: ['product-revenue-in-bu', buId, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (!buId) throw new Error('BU ID is required');

      console.log('[useProductRevenueInBU] Fetching products for BU:', buId, 'Date range:', dateRange);

      // Build filters with BU ID and date range
      const filters: any = { bu_id: [buId] };

      // Add date range filter if valid
      if (isDateRangeValid(dateRange)) {
        filters.date_key = [dateRange.startMonth, dateRange.endMonth];
        console.log('[useProductRevenueInBU] Adding date filter:', filters.date_key);
      }

      // ✅ OPTIMIZED: Fetch product-level revenue metrics ONLY (removed total_customer)
      const apiData = await fetchRevenueMetrics(
        'product',  // Level: product aggregation
        undefined,  // No extra dimensions
        ['total_revenue'],  // ✅ Revenue only (not total_customer)
        filters  // Filter by BU ID and date range
      );

      console.log('[useProductRevenueInBU] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useProductRevenueInBU] No products found for BU:', buId);
        return [];
      }

      return apiData;
    },
    enabled: !!buId && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,  // 5 minutes
    gcTime: 30 * 60 * 1000,    // 30 minutes (formerly cacheTime)
  });

  // ✅ MERGE: Combine revenue data with churn data (customer counts)
  // ⚠️ WAIT for BOTH APIs to complete before returning products
  const products = useMemo(() => {
    // Don't return data until both APIs are ready
    if (revenueLoading || churnLoading) return [];
    if (!apiData || apiData.length === 0) return [];

    // Create a map of churn data for quick lookup by product name
    const churnMap = productChurnData.reduce((map, product) => {
      map[product.name] = product.totalCustomers;
      return map;
    }, {} as Record<string, number>);

    // Transform API response and merge with churn data
    const transformed: ProductRevenue[] = apiData.map(item => ({
      productName: item.product_name || 'Unknown Product',
      revenue: item.total_revenue || 0,
      customers: churnMap[item.product_name || 'Unknown Product'] || 0,  // ✅ From Churn API (always has value)
    }));

    // Sort by revenue descending (highest first)
    const sorted = transformed.sort((a, b) => b.revenue - a.revenue);

    console.log('[useProductRevenueInBU] Transformed and sorted:', {
      count: sorted.length,
      topProduct: sorted[0]?.productName,
      topRevenue: sorted[0]?.revenue,
      topCustomers: sorted[0]?.customers
    });

    return sorted;
  }, [apiData, productChurnData, revenueLoading, churnLoading]);

  // ✅ COMBINED LOADING STATE - Only show data when both are ready
  return {
    products,
    isLoading: revenueLoading || churnLoading,  // ✅ Wait for both
    churnLoading,  // ✅ For reference if needed
    error: null,
  } as UseProductRevenueInBUReturn;
}
