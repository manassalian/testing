/**
 * useProductItemChurnRates Hook
 *
 * Fetches churn rates for all product items within a main product
 * POST /analytics/churn?level=product_item
 *
 * Features:
 * - Product name filtering
 * - Returns array of product items with churn rates
 * - Sorted by churn rate descending (highest risk first)
 * - React Query caching
 * - Date range filtering
 */

import { useQuery } from '@tanstack/react-query';
import { fetchChurnMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedDivisionStore } from '@/store/selectedDivisionStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { isDateRangeValid } from '@/utils/dateRange';
import ChurnMapper from '@/services/mapper/churn';

export interface ProductItemChurn {
  productItemName: string;
  churnRatePercent: number;
  churnedCustomers: number;
  activeCustomers: number;
  totalCustomers: number;
}

/**
 * Fetch product items within a main product with churn rate metrics
 *
 * @param productName - Main product name to filter by
 * @returns Array of product items with churn rates, sorted by risk descending
 */
export function useProductItemChurnRates(productName?: string | null | undefined, buId?: string | null | undefined) {
  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get parent filters from stores (Division and Business Unit NAME)
  const divisionName = useSelectedDivisionStore(state => state.selectedDivisionName);
  const buName = useSelectedBuStore(state => state.selectedBuName);

  const { data, isLoading, error } = useQuery({
    queryKey: ['productitem-churn-rates', productName, divisionName, buName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      console.log('[useProductItemChurnRates] Fetching product item churn rates', { productName, divisionName, buName, dateRange });

      // Build filters - pass ALL parent filters for accurate product item data
      const filters: any = {};

      // Parent filters (hierarchy consolidation)
      if (divisionName) {
        filters.Division = [divisionName];
      }

      if (buName) {
        filters.Business_Unit = [buName];  // ✅ Use NAME (not ID), fixed from bu_id
      }

      // Current level filter
      if (productName) {
        filters.Main_Product_Name = [productName];
      }

      // Add date range filter: Send [start, end] for BETWEEN clause
      if (isDateRangeValid(dateRange)) {
        filters.Churn_Month = [dateRange.startMonth, dateRange.endMonth];
      }

      console.log('[useProductItemChurnRates] Request filters:', JSON.stringify(filters));

      // Fetch product-item-level churn metrics with product_item dimension
      const apiData = await fetchChurnMetrics(
        'product_item',  // Level: product_item aggregation
        { extra_dimensions: ['product_item'], filters }  // Request with dimensions and filters
      );

      console.log('[useProductItemChurnRates] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        return [];
      }

      // Transform API response
      const productItems: ProductItemChurn[] = apiData
        .filter(item => item.product_item && item.total_customers > 0)
        .map(item => {
          const metrics = ChurnMapper.toChurnRateMetrics(item);
          return {
            productItemName: item.product_item || 'Unknown Item',
            churnRatePercent: metrics.churnRatePercent,
            churnedCustomers: metrics.churnedCustomers,
            activeCustomers: metrics.activeCustomers,
            totalCustomers: metrics.totalCustomers,
          };
        });

      // Sort by churn rate descending (highest risk first)
      return productItems.sort((a, b) => b.churnRatePercent - a.churnRatePercent);
    },
    enabled: !!productName && isDateRangeValid(dateRange),  // Require productName at this level
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return {
    productItems: data || [],
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
