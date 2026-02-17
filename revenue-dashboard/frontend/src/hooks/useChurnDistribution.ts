/**
 * useChurnDistribution Hook
 *
 * Fetches churn distribution by status (Churned vs Active)
 * POST /analytics/churn?level=overall
 *
 * Features:
 * - Supports hierarchy filtering (BU, Product, Sub-Product, Product Item)
 * - Returns data suitable for pie chart display
 * - Only runs after authentication completes
 * - Uses ChurnMapper to convert snake_case → camelCase
 * - Date range filtering via dateRangeStore
 */

import { useAuthenticatedQuery } from './useAuthenticatedQuery';
import { fetchChurnMetrics } from '@/services/api/backendApi';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid } from '@/utils/dateRange';
import { ChurnDistributionData } from '@/types/churn';
import ChurnMapper from '@/services/mapper/churn';
import { useAuth } from '@/contexts/AuthContext';

interface ChurnDistributionResult {
  data: ChurnDistributionData[];
  totalCustomers: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch churn distribution by status
 * Supports overall, BU-level, and product-level filtering
 * Now includes date range filtering
 */
export function useChurnDistribution(
  buId?: string | null,
  productName?: string | null,
  subProductName?: string | null,
  productItemName?: string | null
): ChurnDistributionResult {
  // Get BU name from store (if buId provided)
  const buName = useSelectedBuStore(state => state.selectedBuName);

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get auth state to include in query key
  const { isAuthenticated } = useAuth();

  // Determine level accurately
  let level = 'overall';
  if (productItemName) level = 'product_item';
  else if (subProductName) level = 'sub_product';
  else if (productName) level = 'main_product';
  else if (buId) level = 'business_unit';

  if (import.meta.env.DEV) {
    console.log('[useChurnDistribution] Hook called', { buId, buName, productName, subProductName, productItemName, level });
  }

  const { data, isLoading, error } = useAuthenticatedQuery({
    // Include date range in query key
    queryKey: ['churn-distribution', level, buId, productName, subProductName, productItemName, isAuthenticated, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (import.meta.env.DEV) {
        console.log('[useChurnDistribution] Fetching churn distribution for level:', level);
      }

      // Build filters for drill-down (BU, Product, etc.) + date range
      const filters: Record<string, any> = {};

      if (buId && buName) {
        filters.Business_Unit = [buName];
      }

      if (productName) {
        filters.Main_Product_Name = [productName];
      }

      if (subProductName) {
        filters.Sub_Product_Name = [subProductName];
      }

      if (productItemName) {
        filters.Product_Item_Name = [productItemName];
      }

      // Add date range filter: Send [start, end] for BETWEEN clause
      if (dateRange.startMonth && dateRange.endMonth) {
        // Only use Churn_Month filter (remove Month)
        const startMonthStr: string = String(dateRange.startMonth);
        const endMonthStr: string = String(dateRange.endMonth);
        filters.Churn_Month = [startMonthStr, endMonthStr];  // BETWEEN for churn months (strings)
      }

      // Only pass filters if we have any
      const hasFilters = Object.keys(filters).length > 0;

      if (import.meta.env.DEV) {
        console.log('[useChurnDistribution] Level:', level, 'Filters:', hasFilters ? filters : 'none');
      }

      // Pass level + filters (if any) - NO extra_dimensions
      const apiData = hasFilters
        ? await fetchChurnMetrics(level, [], filters)
        : await fetchChurnMetrics(level);

      if (import.meta.env.DEV) {
        console.log('[useChurnDistribution] Received data:', apiData);
      }

      if (!apiData || apiData.length === 0) {
        if (import.meta.env.DEV) {
          console.warn('[useChurnDistribution] No data returned');
        }
        return [];
      }

      // Transform API response into distribution data for pie chart
      // API returns: { churned_customers, active_customers, total_customers, ... }
      const distributionData: ChurnDistributionData[] = [];

      apiData.forEach(item => {
        const totalCustomers = item.total_customers || 0;

        // Add "Churned" slice
        if (item.churned_customers > 0) {
          distributionData.push({
            status: 'Churned',
            customers: item.churned_customers,
            percentage: totalCustomers > 0 ? (item.churned_customers / totalCustomers) * 100 : 0,
            color: ChurnMapper.getStatusColor('Churned')
          });
        }

        // Add "Active" slice
        if (item.active_customers > 0) {
          distributionData.push({
            status: 'Active',
            customers: item.active_customers,
            percentage: totalCustomers > 0 ? (item.active_customers / totalCustomers) * 100 : 0,
            color: ChurnMapper.getStatusColor('Active')
          });
        }
      });

      if (import.meta.env.DEV) {
        console.log('[useChurnDistribution] ✅ Processed', distributionData.length, 'status categories');
      }

      return distributionData;
    },
    // Only fetch when authenticated and date range is valid
    enabled: isAuthenticated && isDateRangeValid(dateRange),
  });

  const totalCustomers = data?.reduce((sum, item) => sum + item.customers, 0) || 0;

  return {
    data: data || [],
    totalCustomers,
    isLoading: isLoading || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}
