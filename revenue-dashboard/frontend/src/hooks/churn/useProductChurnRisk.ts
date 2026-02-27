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
  totalCustomers: number;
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
 * - Automatic refetch when BU, division, or date range changes
 * - Loading/error states handled
 */
export const useProductChurnRisk = (buId?: string | null, divisionName?: string | null) => {
  const buNameFromStore = useSelectedBuStore(state => state.selectedBuName);
  // Always use the Business Unit NAME from store, not the ID
  // The buId parameter is only used for query key dependency tracking
  const buName = buNameFromStore;
  const dateRange = useDateRangeStore(state => state.dateRange);
  const { isAuthenticated, localToken } = useAuth();

  const { data, isLoading, error } = useQuery({
    queryKey: ['product-churn-risk', divisionName, buName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      console.log('[useProductChurnRisk] Fetching product churn data for BU:', buName);

      const filters: any = {};

      // Filter by Division (if provided)
      if (divisionName) {
        filters.Division = [divisionName];
      }

      // Filter by Business Unit
      if (buName) {
        filters.Business_Unit = [buName];
      }

      // Filter by Date Range
      if (isDateRangeValid(dateRange)) {
        filters.Month = [dateRange.startMonth, dateRange.endMonth];
      }

      console.log('[useProductChurnRisk] Filters:', filters);

      const result = await fetchChurnMetrics('main_product', { filters });

      console.log('[useProductChurnRisk] ✅ Received:', result.length, 'products');

      // Transform API response to component format
      const transformed: ProductChurnData[] = result
        .map(item => ({
          name: item.main_product || 'Unknown Product',
          churnRate: parseFloat(String(item.churn_rate_percent || 0)),
          totalCustomers: item.total_customers || 0,
          riskLevel: getRiskLevel(parseFloat(String(item.churn_rate_percent || 0)))
        }))
        // Sort by churn rate descending (highest risk first)
        .sort((a, b) => b.churnRate - a.churnRate);

      return transformed;
    },
    enabled: isAuthenticated && !!localToken && (!!buName || !!divisionName) && isDateRangeValid(dateRange),
    staleTime: 10 * 60 * 1000,  // 10 minutes - churn data batched daily
    gcTime: 30 * 60 * 1000,     // 30 minutes cache retention
  });

  return {
    products: data || [],
    isLoading,
    error
  };
};
