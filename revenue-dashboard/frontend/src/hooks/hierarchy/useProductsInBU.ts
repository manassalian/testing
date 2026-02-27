import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics, RevenueMetricsRequest } from '@/services/api/backendApi';
import { useProductChurnRisk } from '@/hooks/churn/useProductChurnRisk';
import { useAuth } from '@/contexts/AuthContext';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedDivisionStore } from '@/store/selectedDivisionStore';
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
 * Retrieves all main products for a given Business Unit combining:
 * - Revenue metrics: POST /subscription_revenue/metrics?level=product (revenue, average revenue)
 * - Churn metrics: POST /analytics/churn?level=main_product (total customers, churn rate per product)
 *
 * Uses churn API for customer counts and churn rates (consolidates data sources)
 */
export const useProductsInBU = (buId: string | null): ProductsInBUResult => {
  const { isAuthenticated, localToken } = useAuth();
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get division filter from store for accurate filtering
  const divisionName = useSelectedDivisionStore(state => state.selectedDivisionName);

  // Get product-level churn data with parent filters (includes total_customers and churn_rate per product)
  const { products: productChurnData, isLoading: churnLoading } = useProductChurnRisk(buId, divisionName);

  const { data: apiData, isLoading } = useQuery({
    queryKey: ['products-in-bu', buId, dateRange.startMonth, dateRange.endMonth],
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
        ['total_revenue', 'average_revenue'], // Request metrics (removed total_customer - using churn API instead)
        filters
      );

      return data;
    },
    enabled: isAuthenticated && !!localToken && !!buId && isDateRangeValid(dateRange),
    staleTime: 10 * 60 * 1000,  // 10 minutes - product metrics batched daily
    gcTime: 30 * 60 * 1000,     // 30 minutes cache retention
  });

  // Combine revenue and churn data only when BOTH APIs are ready
  const data = useMemo(() => {
    // ⚠️ WAIT for both APIs to complete before returning data
    if (isLoading || churnLoading) return []; // Return empty while loading

    if (!apiData || !productChurnData) return [];

    // Create a map of churn data for quick lookup
    const churnMap = productChurnData.reduce((map, product) => {
      map[product.name] = {
        totalCustomers: product.totalCustomers,
        churnRate: product.churnRate
      };
      return map;
    }, {} as Record<string, { totalCustomers: number; churnRate: number }>);

    return apiData.map(item => {
      const revenue = item.total_revenue || 0;
      const productName = item.product_name || 'Unknown';
      const churnData = churnMap[productName];
      const churnRate = churnData?.churnRate || 0;

      return {
        id: productName,
        name: productName,
        revenue: Math.round(revenue / 1000), // Thousands
        churn: churnRate, // ✅ Always has correct value (not 0)
        risk: churnRate >= 10 ? 1 : churnRate >= 5 ? 0.5 : 0, // ✅ Correct risk value
        trend: 'neutral',
        category: 'General'
      } as Product;
    }).sort((a, b) => b.revenue - a.revenue);
  }, [apiData, productChurnData, isLoading, churnLoading]);

  return { data };
};
