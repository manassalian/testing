import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics, RevenueMetricsRequest } from '@/services/api/backendApi';
import { useAuth } from '@/contexts/AuthContext';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { toRevenueFilter, isDateRangeValid } from '@/utils/dateRange';

export interface Product {
  id: string;
  name: string;
  revenue: number;
  churn: number;
  risk: number;
  // trend: 'good' | 'risk' | 'neutral';
  category: string;
}

export interface ProductsInBUResult {
  data: Product[];
}

/**
 * Hook: useProductsInBU
 * Retrieves all main products for a given Business Unit using the Real API.
 * POST /subscription_revenue/metrics?level=product
 */
export const useProductsInBU = (buId: string | null): ProductsInBUResult => {
  const { isAuthenticated, localToken } = useAuth();
  const dateRange = useDateRangeStore(state => state.dateRange);

  const { data: apiData, isLoading } = useQuery({
    queryKey: ['products-in-bu', buId, dateRange.startMonth, dateRange.endMonth, isAuthenticated],
    queryFn: async () => {
      if (!buId) return [];

      console.log('[useProductsInBU] Fetching Products for BU:', buId);

      const filters: RevenueMetricsRequest = {
        ...toRevenueFilter(dateRange),
        bu_id: [buId]
      };

      const data = await fetchRevenueMetrics(
        'product',
        undefined, // no extra dimensions
        ['total_revenue', 'total_customer', 'average_revenue'], // Request metrics
        filters
      );

      return data;
    },
    enabled: isAuthenticated && !!localToken && !!buId && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,
  });

  const data = useMemo(() => {
    if (!apiData || isLoading) return [];

    return apiData.map(item => {
      // Calculate simplified risk/trend
      // Note: Real API might not return churn_rate yet, so we mock risk for now or set to 0
      const revenue = item.total_revenue || 0;
      const churnRate = 0; // TODO: Fetch from Churn API if needed
      const risk = 0; // TODO: Calculate risk

      return {
        id: item.product_name || 'Unknown', // Product Name is the ID
        name: item.product_name || 'Unknown',
        revenue: Math.round(revenue / 1000), // Thousands
        churn: churnRate,
        risk: risk,
        trend: 'neutral', // Placeholder
        category: 'General'
      } as Product;
    }).sort((a, b) => b.revenue - a.revenue);
  }, [apiData, isLoading]);

  return { data };
};
