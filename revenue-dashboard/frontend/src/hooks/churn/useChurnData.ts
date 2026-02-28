/**
 * useChurnData Hook (OPTIMIZED)
 *
 * Single source of truth for churn data at any level
 * Fetches: POST /analytics/churn?level={level}
 *
 * Replaces:
 * - useOverallChurnRate (for KPI)
 * - useChurnDistribution (for chart)
 *
 * Benefits:
 * - Single API call for both KPI and chart
 * - Shared React Query cache
 * - Reduced network traffic
 */

import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchChurnMetrics } from '@/services/api/backendApi';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid } from '@/utils/dateRange';
import { ChurnRateMetrics, ChurnDistributionData } from '@/types/domain/churn';
import ChurnMapper from '@/services/mapper/churn';

interface ChurnDataParams {
  divisionName?: string | null;
  buId?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  productItemName?: string | null;
}

export interface ChurnDataResult {
  // For KPI
  churnRatePercent: number;
  churnedCustomers: number;
  activeCustomers: number;
  totalCustomers: number;
  activeCustomerPercent: number;

  // For Chart
  distributionData: ChurnDistributionData[];

  // Shared
  isLoading: boolean;
  error: Error | null;
}

/**
 * Unified churn data hook
 * Single API call provides data for both KPI and distribution chart
 */
export function useChurnData(params?: ChurnDataParams): ChurnDataResult {
  const { divisionName, buId, productName, subProductName, productItemName } = params || {};

  // Get BU name from store (if buId provided)
  const buName = useSelectedBuStore(state => state.selectedBuName);

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Determine level
  let level: 'overall' | 'division' | 'sub_product' | 'product_item' | 'main_product' | 'business_unit' = 'overall';
  if (productItemName) level = 'product_item';
  else if (subProductName) level = 'sub_product';
  else if (productName) level = 'main_product';
  else if (buId) level = 'business_unit';
  else if (divisionName) level = 'division';

  // ✅ OPTIMIZED: Single query key for both KPI and chart
  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['churn-data', level, divisionName, buId, productName, subProductName, productItemName, dateRange.startMonth, dateRange.endMonth],
    staleTime: 15 * 60 * 1000,  // 15 minutes - churn updates daily, less volatile than revenue
    queryFn: async () => {
      if (import.meta.env.DEV) {
        console.log('[useChurnData] 🔵 Fetching unified churn data for level:', level);
      }

      // Build filters
      const filters: Record<string, any> = {};

      if (divisionName) {
        filters.Division = [divisionName];
      }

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

      // Add date range filter
      if (dateRange.startMonth && dateRange.endMonth) {
        filters.Month = [dateRange.startMonth, dateRange.endMonth];
      }

      // ✅ FIXED: Always pass filters (including date range)
      // This ensures date filtering is applied consistently
      const apiData = await fetchChurnMetrics(level, { filters });

      if (import.meta.env.DEV) {
        console.log('[useChurnData] ✅ Received data:', apiData);
      }

      if (!apiData || apiData.length === 0) {
        return null;
      }

      // Process data once for both KPI and chart
      const item = apiData[0]; // Overall level returns single item

      return {
        raw: item,
        metrics: ChurnMapper.toChurnRateMetrics(item),
        distributionData: [
          {
            status: 'Churned',
            customers: item.churned_customers || 0,
            percentage: item.total_customers > 0 ? ((item.churned_customers || 0) / item.total_customers) * 100 : 0,
            color: ChurnMapper.getStatusColor('Churned')
          },
          {
            status: 'Active',
            customers: item.active_customers || 0,
            percentage: item.total_customers > 0 ? ((item.active_customers || 0) / item.total_customers) * 100 : 0,
            color: ChurnMapper.getStatusColor('Active')
          }
        ].filter(item => item.customers > 0) // Only include non-zero values
      };
    },
    enabled: isDateRangeValid(dateRange),
  });

  // Return unified interface
  return {
    // For KPI
    churnRatePercent: data?.metrics.churnRatePercent || 0,
    churnedCustomers: data?.metrics.churnedCustomers || 0,
    activeCustomers: data?.metrics.activeCustomers || 0,
    totalCustomers: data?.metrics.totalCustomers || 0,
    activeCustomerPercent: data?.metrics.activeCustomerPercent || 0,

    // For Chart
    distributionData: data?.distributionData || [],

    // Shared
    isLoading: isLoading || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}
