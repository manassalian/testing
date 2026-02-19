/**
 * useTopCustomers Hook
 *
 * Fetches top customers by revenue from backend API
 * POST /subscription_revenue/metrics?level={level}&extra_dimensions=customer
 *
 * Features:
 * - Hierarchy filtering (BU, Product, Sub-Product, Product Item)
 * - Date range filtering via dateRangeStore
 * - Sorted by revenue descending (top 10 customers)
 * - React Query caching
 */

import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { isDateRangeValid } from '@/utils/dateRange';
import RevenueMapper, { CustomerRevenueResponse, CustomerData } from '@/services/mapper/revenue';

export interface TopCustomersResult {
  data: CustomerData[];
  isLoading: boolean;
  error: any;
}

// Re-export CustomerData for convenience
export type { CustomerData } from '@/services/mapper/revenue';

/**
 * Hook: useTopCustomers
 * Retrieves top customers based on revenue, optionally filtered by hierarchy.
 */
export const useTopCustomers = (filters: {
  buId?: string | null;
  productId?: string | null;
  subProductId?: string | null;
  itemId?: string | null;
} = {}): TopCustomersResult => {
  console.log('[useTopCustomers] Called with filters:', filters);

  // Get BU name from store
  const buName = useSelectedBuStore(state => state.selectedBuName);

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Determine level based on hierarchy filters
  const level = filters.itemId ? 'product_item' :
    filters.subProductId ? 'sub_product' :
      filters.productId ? 'product' :
        filters.buId ? 'bu' :
          'overall';

  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['top-customers-revenue', level, filters.buId, filters.productId, filters.subProductId, filters.itemId, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      console.log('[useTopCustomers] 🚀 Fetching top customers for level:', level);

      // Build filters object
      const apiFilters: any = {};

      // Add date range filter
      if (dateRange.startMonth && dateRange.endMonth) {
        apiFilters.date_key = [dateRange.startMonth, dateRange.endMonth];
      }

      // Add hierarchy filters
      if (filters.buId && buName) {
        apiFilters.bu_name = [buName];
      }

      if (filters.productId) {
        apiFilters.product_name = [filters.productId];
      }

      if (filters.subProductId) {
        apiFilters.sub_product_name = [filters.subProductId];
      }

      if (filters.itemId) {
        apiFilters.product_item_name = [filters.itemId];
      }

      console.log('[useTopCustomers] 🔍 Filters:', JSON.stringify(apiFilters, null, 2));

      // Fetch revenue metrics with customer dimension
      const apiData = await fetchRevenueMetrics(
        level,
        ['customer'],  // extra_dimensions: add customer breakdown
        [],           // extra_metrics: use defaults (total_revenue, etc.)
        apiFilters
      ) as CustomerRevenueResponse[];

      console.log('[useTopCustomers] ✅ Received', apiData.length, 'customers');

      if (!apiData || apiData.length === 0) {
        console.warn('[useTopCustomers] No customer data returned');
        return [];
      }

      // Transform to frontend format
      const customers = RevenueMapper.toCustomerDataArray(apiData);

      // Sort by revenue descending and take top 10
      const topCustomers = customers
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 10);

      console.log('[useTopCustomers] 📊 Top customers:', topCustomers.map(c => ({ name: c.name, revenue: c.revenue })));

      return topCustomers;
    },
    enabled: isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,  // 5 minutes
    gcTime: 30 * 60 * 1000,    // 30 minutes
  });

  return {
    data: data || [],
    isLoading,
    error
  };
};
