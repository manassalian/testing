import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics, RevenueMetricsRequest } from '@/services/api/backendApi';
import { useAuth } from '@/contexts/AuthContext';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { toRevenueFilter, isDateRangeValid } from '@/utils/dateRange';

/**
 * Product Item with revenue and risk metrics
 */
export interface ProductItem {
  id: string;
  name: string;
  revenue: number;    // Revenue in thousands
  risk: number;       // Risk score (0-100)
  riskScore: number;  // Alias for risk
  delta?: number;     // Revenue growth %
  churn: number;      // Churn rate
}

export interface ProductItemsResult {
  data: ProductItem[];
}

/**
 * Hook: useProductItems
 *
 * Retrieves product items for a given Main Product Name using the Real API.
 * POST /subscription_revenue/metrics?level=product_item
 *
 * @param productName - The Main_Product_Name (e.g. "Orbit Analytics")
 */
export const useProductItems = (productName: string | null): ProductItemsResult => {
  const { isAuthenticated, localToken } = useAuth();
  const dateRange = useDateRangeStore(state => state.dateRange);

  const { data: apiData, isLoading } = useQuery({
    queryKey: ['product-items', productName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (!productName) return [];

      console.log('[useProductItems] Fetching Items for Product:', productName);

      const filters: RevenueMetricsRequest = {
        ...toRevenueFilter(dateRange),
        product_name: [productName]
      };

      const data = await fetchRevenueMetrics(
        'product_item',
        undefined, // no extra dimensions
        ['total_revenue', 'total_customer', 'average_revenue'], // metrics
        filters
      );

      return data;
    },
    enabled: isAuthenticated && !!localToken && !!productName && isDateRangeValid(dateRange),
    staleTime: 10 * 60 * 1000,  // 10 minutes - product metrics batched daily
    gcTime: 30 * 60 * 1000,     // 30 minutes cache retention
  });

  const data = useMemo(() => {
    if (!apiData || isLoading) return [];

    return apiData.map(item => {
      const revenue = item.total_revenue || 0;
      const churnRate = 0; // TODO: Fetch churn via API
      const risk = 0;      // TODO: Calculate risk

      const name = item.product_item_name || 'Unknown Item';

      return {
        id: name,
        name: name,
        revenue: Math.round(revenue / 1000), // Thousands
        risk: Math.round(risk),
        riskScore: Math.round(risk),
        churn: Math.round(churnRate * 10) / 10,
        delta: (name.length % 20) - 8 // Placeholder delta
      };
    })
      .sort((a, b) => b.revenue - a.revenue);
    // Return all items sorted by revenue descending

  }, [apiData, isLoading]);

  return { data };
};
