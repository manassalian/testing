/**
 * useProductChurnRisk Hook
 *
 * Fetches product-level churn risk data for a specific Business Unit
 * Uses POST /analytics/churn?level=main_product endpoint
 *
 * Returns: Array of products with churn rates and risk levels
 * Filters by: Business Unit and Date Range
 */

import { useQuery } from '@tanstack/react-query';
import { fetchChurnMetrics } from '@/services/api/backendApi';
import { useAuth } from '@/contexts/AuthContext';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid } from '@/utils/dateRange';

export interface ProductChurnData {
  name: string;
  churnRate: number;
  riskLevel: 'high' | 'medium' | 'low';
}

/**
 * Determine risk level based on churn rate
 * - High Risk: >= 10%
 * - Medium Risk: 5-10%
 * - Low Risk: < 5%
 */
function getRiskLevel(churnRate: number): 'high' | 'medium' | 'low' {
  if (churnRate >= 10) return 'high';
  if (churnRate >= 5) return 'medium';
  return 'low';
}

/**
 * Custom hook for fetching product churn risk data
 *
 * React Query benefits:
 * - Automatic caching (5 min fresh)
 * - Automatic refetch when BU or date range changes
 * - Loading/error states handled
 */
export const useProductChurnRisk = (buId?: string | null) => {
  const buName = useSelectedBuStore(state => state.selectedBuName);
  const dateRange = useDateRangeStore(state => state.dateRange);
  const { isAuthenticated, localToken } = useAuth();

  const { data, isLoading, error } = useQuery({
    queryKey: ['product-churn-risk', buName, dateRange.startMonth, dateRange.endMonth, isAuthenticated],
    queryFn: async () => {
      console.log('[useProductChurnRisk] Fetching product churn data for BU:', buName);

      const filters: Record<string, any> = {};

      // Filter by Business Unit
      if (buName) {
        filters.Business_Unit = [buName];
      }

      // Filter by Date Range - Only Churn_Month (as strings)
      if (isDateRangeValid(dateRange) && dateRange.startMonth && dateRange.endMonth) {
        const startMonthStr: string = String(dateRange.startMonth);
        const endMonthStr: string = String(dateRange.endMonth);
        filters.Churn_Month = [startMonthStr, endMonthStr];
      }

      console.log('[useProductChurnRisk] Filters:', filters);
      if (import.meta.env.DEV && filters.Churn_Month) {
        console.log('[useProductChurnRisk] 📅 Churn_Month type:', typeof filters.Churn_Month[0]);
      }

      const result = await fetchChurnMetrics('main_product', undefined, filters);

      console.log('[useProductChurnRisk] ✅ Received:', result.length, 'products');

      // Transform API response to component format
      const transformed: ProductChurnData[] = result
        .map(item => ({
          name: item.main_product || 'Unknown Product',
          churnRate: parseFloat(String(item.churn_rate_percent || 0)),
          riskLevel: getRiskLevel(parseFloat(String(item.churn_rate_percent || 0)))
        }))
        // Sort by churn rate descending (highest risk first)
        .sort((a, b) => b.churnRate - a.churnRate)
        // Take top 10 products
        .slice(0, 10);

      return transformed;
    },
    enabled: isAuthenticated && !!localToken && !!buName && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,  // 5 minutes
  });

  return {
    products: data || [],
    isLoading,
    error
  };
};
