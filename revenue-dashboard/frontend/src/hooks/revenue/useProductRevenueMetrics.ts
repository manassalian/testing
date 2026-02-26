/**
 * useProductRevenueMetrics Hook
 *
 * Fetches revenue metrics for a specific Product combining:
 * - Revenue API: POST /subscription_revenue/metrics?level=product (revenue, sub-products, product items, average revenue)
 * - Churn API: POST /analytics/churn?level=sub_product (total customers per sub-product)
 *
 * Returns aggregated metrics for the product:
 * - Total Revenue (from Revenue API)
 * - Total Customers (from Churn API - sum of all sub-product total_customers)
 * - Total Sub-Products (from Revenue API)
 * - Average Revenue (from Revenue API)
 * Uses churn API for customer counts (consolidates data sources)
 */

import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { useSubProductsByChurnRate } from '@/hooks/churn/useSubProductsByChurnRate';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedDivisionStore } from '@/store/selectedDivisionStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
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

  // Get parent filters from stores for accurate filtering
  const divisionName = useSelectedDivisionStore(state => state.selectedDivisionName);
  const buName = useSelectedBuStore(state => state.selectedBuName);

  // Get sub-product-level customer counts from churn API with ALL parent filters (includes total_customers per sub-product)
  const { data: subProductChurnData, isLoading: churnLoading } = useSubProductsByChurnRate(productName || null, divisionName, buName);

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

      // Fetch product-level aggregated metrics (removed total_customer - using churn API instead)
      const apiData = await fetchRevenueMetrics(
        'product',
        undefined,
        ['total_revenue', 'total_subproduct','total_product_item', 'average_revenue'],
        filters
      );

      console.log('[useProductRevenueMetrics] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useProductRevenueMetrics] No data for Product:', productName);
        return {
          totalRevenue: 0,
          totalSubProducts: 0,
          totalProductItems: 0,
          averageRevenue: 0,
        };
      }

      // Get the first item (should only be one for aggregated product metrics)
      const productData = apiData[0];

      const metrics = {
        totalRevenue: productData.total_revenue || 0,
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

  // Calculate total customers from churn API data (sum of all sub-products in this product)
  const totalCustomers = subProductChurnData.reduce((sum, subProduct) => sum + subProduct.totalCustomers, 0);

  return {
    totalRevenue: data?.totalRevenue || 0,
    totalCustomers, // From churn API (sum of all sub-product total_customers)
    totalSubProducts: data?.totalSubProducts || 0,
    totalProductItems: data?.totalProductItems || 0,
    averageRevenue: data?.averageRevenue || 0,
    isLoading: isLoading || churnLoading,
    error: error instanceof Error ? error : null,
  };
}
