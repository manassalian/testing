/**
 * useSubProductsByChurnRate Hook
 *
 * Fetches list of Sub-Products ranked by churn rate for a main product
 * API: POST /analytics/churn?level=sub_product
 *
 * @param productName - Main product name to filter sub-products
 * @returns List of sub-products with churn rates
 */

import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchChurnMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid } from '@/utils/dateRange';

export interface SubProductChurnRateData {
  name: string;
  churnRate: number;
  churnedCustomers: number;
  activeCustomers: number;
  totalCustomers: number;
}

export interface SubProductChurnDataResult {
  data: SubProductChurnRateData[];
  churnRatePercent: number; // Overall average
  isLoading: boolean;
  error: Error | null;
}

export function useSubProductsByChurnRate(productName: string | null, divisionName?: string | null, buName?: string | null): SubProductChurnDataResult {
  const dateRange = useDateRangeStore(state => state.dateRange);

  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['subproduct-churn-rate', productName, divisionName, buName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (import.meta.env.DEV) {
        console.log('[useSubProductsByChurnRate] 🔵 Fetching sub-products by churn rate for product:', productName, 'Division:', divisionName, 'BU:', buName);
      }

      // Build filters with ALL parent filters + date range
      const filters: Record<string, any> = {
        Churn_Month: [dateRange.startMonth, dateRange.endMonth],
      };

      // Pass parent filters if provided
      if (divisionName) {
        filters.Division = [divisionName];
      }

      if (buName) {
        filters.Business_Unit = [buName];
      }

      if (productName) {
        filters.Main_Product_Name = [productName];
      }

      // Fetch sub-products with churn metrics
      const apiData = await fetchChurnMetrics('sub_product', { filters });

      if (import.meta.env.DEV) {
        console.log('[useSubProductsByChurnRate] ✅ Received sub-product data:', apiData);
      }

      if (!apiData || apiData.length === 0) {
        return [];
      }

      // Transform API data to chart-friendly format, sorted by churn rate descending
      const subProductList: SubProductChurnRateData[] = apiData
        .map(item => ({
          name: item.sub_product_name || 'Unknown Sub-Product',
          churnRate: item.churn_rate_percent || 0,
          churnedCustomers: item.churned_customers || 0,
          activeCustomers: item.active_customers || 0,
          totalCustomers: item.total_customers || 0,
        }))
        .sort((a, b) => b.churnRate - a.churnRate); // High risk first

      return subProductList;
    },
    enabled: isDateRangeValid(dateRange) && !!productName,
  });

  // Calculate overall average churn rate
  const overallChurnRate =
    data && data.length > 0
      ? (data.reduce((sum, sp) => sum + sp.churnRate, 0) / data.length)
      : 0;

  return {
    data: data || [],
    churnRatePercent: overallChurnRate,
    isLoading: isLoading || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}

export default useSubProductsByChurnRate;
