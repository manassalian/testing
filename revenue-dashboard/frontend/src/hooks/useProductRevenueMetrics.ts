/**
 * useProductRevenueMetrics Hook
 *
 * Fetches revenue metrics for a specific Product using React Query
 * POST /subscription_revenue/metrics?level=product
 * Request body: {"product_name": ["EG Clinea"]}
 *
 * Returns aggregated metrics for the product:
 * - Total Revenue
 * - Total Customers
 * - Total Sub-Products
 * - Average Revenue
 */

import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid } from '@/utils/dateRange';

interface ProductRevenueMetrics {
  totalRevenue: number;
  totalCustomers: number;
  totalSubProducts: number;
  totalProductItems: number;
  averageRevenue: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch Product-level revenue metrics with date range filtering
 * @param productName - Product name to filter by (e.g., "EG Clinea")
 */
export function useProductRevenueMetrics(productName: string | null | undefined): ProductRevenueMetrics {
  console.log('[useProductRevenueMetrics] Hook called with productName:', productName);

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  const { data, isLoading, error } = useQuery({
    queryKey: ['product-revenue-metrics', productName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (!productName) throw new Error('Product name is required');

      console.log('[useProductRevenueMetrics] Fetching metrics for Product:', productName, 'Date range:', dateRange);

      // Build filters with product name and date range
      const filters: any = { product_name: [productName] };

      if (isDateRangeValid(dateRange)) {
        filters.date_key = [dateRange.startMonth, dateRange.endMonth];
        console.log('[useProductRevenueMetrics] Adding date filter:', filters.date_key);
      }

      // Fetch product-level aggregated metrics
      const apiData = await fetchRevenueMetrics(
        'product',
        undefined,
        ['total_revenue', 'total_customer', 'total_subproduct','total_product_item', 'average_revenue'],
        filters
      );

      console.log('[useProductRevenueMetrics] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useProductRevenueMetrics] No data for Product:', productName);
        return {
          totalRevenue: 0,
          totalCustomers: 0,
          totalSubProducts: 0,
          totalProductItems: 0,
          averageRevenue: 0,
        };
      }

      // Get the first item (should only be one for aggregated product metrics)
      const productData = apiData[0];

      const metrics = {
        totalRevenue: productData.total_revenue || 0,
        totalCustomers: productData.total_customer || 0,
        totalSubProducts: productData.total_subproduct || 0,
        totalProductItems: productData.total_product_item || 0,
        averageRevenue: productData.average_revenue || 0,
      };

      console.log('[useProductRevenueMetrics] Returning metrics:', metrics);
      return metrics;
    },
    enabled: !!productName && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return {
    totalRevenue: data?.totalRevenue || 0,
    totalCustomers: data?.totalCustomers || 0,
    totalSubProducts: data?.totalSubProducts || 0,
    totalProductItems: data?.totalProductItems || 0,
    averageRevenue: data?.averageRevenue || 0,
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
