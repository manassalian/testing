/**
 * useChurnDistribution Hook
 *
 * Fetches churn distribution by status (Churned vs Active)
 * POST /analytics/churn?level=overall with extra_dimensions=["churn_status"]
 *
 * Features:
 * - Date range filtering via store
 * - Returns data suitable for pie chart display
 * - Only runs after authentication completes
 * - Uses ChurnMapper to convert snake_case → camelCase
 */

import { useAuthenticatedQuery } from './useAuthenticatedQuery';
import { fetchChurnMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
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
 * 
 * NOTE: As per user request, this hook does NOT use the date range filter.
 * It shows the "Overall Churn Distribution" for the specified level/entity.
 */
export function useChurnDistribution(
  buId?: string | null,
  productName?: string | null,
  subProductName?: string | null,
  productItemName?: string | null
): ChurnDistributionResult {
  // Get BU name from store (if buId provided)
  const buName = useSelectedBuStore(state => state.selectedBuName);

  // FIX: Get auth state to include in query key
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
    // REMOVED: dateRange.startMonth, dateRange.endMonth from queryKey
    queryKey: ['churn-distribution', level, buId, productName, subProductName, productItemName, isAuthenticated],
    queryFn: async () => {
      if (import.meta.env.DEV) {
        console.log('[useChurnDistribution] Fetching churn distribution for level:', level);
      }

      // Build filters with level-specific entities
      const filters: any = {};

      // REMOVED: Date range filter application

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

      if (import.meta.env.DEV) {
        console.log('[useChurnDistribution] Filters:', filters);
      }

      // Fetch data grouped by churn_status
      const apiData = await fetchChurnMetrics(level, ['churn_status'], filters);

      if (import.meta.env.DEV) {
        console.log('[useChurnDistribution] Received data:', apiData);
      }

      if (!apiData || apiData.length === 0) {
        if (import.meta.env.DEV) {
          console.warn('[useChurnDistribution] No data returned');
        }
        return [];
      }

      // Use mapper to convert snake_case → camelCase
      const distributionData: ChurnDistributionData[] = apiData
        .filter(item => item.churn_status)  // Skip null/undefined status
        .map(item => {
          const status = item.churn_status || 'Unknown';
          const color = ChurnMapper.getStatusColor(status);
          return ChurnMapper.toChurnDistributionData(item, color);
        })
        .sort((a, b) => b.customers - a.customers);  // Sort by customer count descending

      if (import.meta.env.DEV) {
        console.log('[useChurnDistribution] ✅ Processed', distributionData.length, 'status categories');
      }

      return distributionData;
    },
    // ENABLED: remove isDateRangeValid dependency
    enabled: isAuthenticated,
  });

  const totalCustomers = data?.reduce((sum, item) => sum + item.customers, 0) || 0;

  return {
    data: data || [],
    totalCustomers,
    isLoading: isLoading,
    error: error instanceof Error ? error : null,
  };
}
