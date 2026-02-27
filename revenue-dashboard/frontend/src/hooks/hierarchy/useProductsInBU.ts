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

  // First: Return revenue data immediately when revenue API loads (don't wait for churn)
  const revenueData = useMemo(() => {
    if (!apiData || isLoading) return [];

    return apiData.map(item => {
      const revenue = item.total_revenue || 0;
      const productName = item.product_name || 'Unknown';

      return {
        id: productName, // Product Name is the ID
        name: productName,
        revenue: Math.round(revenue / 1000), // Thousands
        churn: 0, // Placeholder - will be updated when churn loads
        risk: 0, // Placeholder - will be updated when churn loads
        trend: 'neutral',
        category: 'General'
      } as Product;
    }).sort((a, b) => b.revenue - a.revenue);
  }, [apiData, isLoading]);

  // Second: Update churn and risk when churn data loads (independent)
  const data = useMemo(() => {
    if (churnLoading) return revenueData; // Show revenue data while churn loads

    // Create a map of churn data for quick lookup
    const churnMap = productChurnData.reduce((map, product) => {
      map[product.name] = {
        totalCustomers: product.totalCustomers,
        churnRate: product.churnRate
      };
      return map;
    }, {} as Record<string, { totalCustomers: number; churnRate: number }>);

    return revenueData.map(item => {
      const churnData = churnMap[item.name];
      const churnRate = churnData?.churnRate || 0;

      return {
        ...item,
        churn: churnRate, // From churn API
        risk: churnRate >= 10 ? 1 : churnRate >= 5 ? 0.5 : 0 // Risk calculation based on churn rate
      };
    });
  }, [revenueData, productChurnData, churnLoading]);

  return { data };
};
