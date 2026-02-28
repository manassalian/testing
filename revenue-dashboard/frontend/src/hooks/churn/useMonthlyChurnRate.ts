/**
 * useMonthlyChurnRate Hook
 *
 * Fetches monthly churn rate trends over time
 * POST /analytics/churn/rate/timeline?level={level}
 *
 * Features:
 * - Date range filtering via store (Month filter with IN clause)
 * - Optional BU filtering via buId parameter
 * - Optional Product filtering via productName parameter
 * - Returns data suitable for line chart display
 * - Sorted by month chronologically
 * - Only runs after authentication completes
 * - Uses ChurnMapper to convert snake_case → camelCase
 */

import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchChurnTimeline } from '@/services/churn';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useActiveStageStore } from '@/store/activeStageStore';
import { isDateRangeValid } from '@/utils/dateRange';
import { MonthlyChurnData } from '@/types/domain/churn';
import { ChurnTimelineResponse } from '@/services/types/churn';
import ChurnMapper from '@/services/mapper/churn';

interface MonthlyChurnRateResult {
  data: MonthlyChurnData[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch monthly churn rate trends
 * @param buName - Optional Business Unit NAME for BU-level filtering (not ID!)
 * @param productName - Optional Product name for product-level filtering
 * @param subProductName - Optional Sub-Product name for sub-product-level filtering
 * @param itemProductName - Optional Product Item name for product-item-level filtering
 * @param divisionName - Optional Division name for division-level filtering
 */
export function useMonthlyChurnRate(buName?: string | null, productName?: string | null, subProductName?: string | null, itemProductName?: string | null, divisionName?: string | null): MonthlyChurnRateResult {
  if (import.meta.env.DEV) {
    console.log('[useMonthlyChurnRate] Hook called with divisionName:', divisionName, 'buName:', buName, 'productName:', productName, 'subProductName:', subProductName, 'itemProductName:', itemProductName);
  }

  // Always get BU name from store (don't trust the parameter as it might be an ID)
  const selectedBuName = useSelectedBuStore(state => state.selectedBuName);
  // Use BU name from store if buName parameter is truthy (indicating BU level is active)
  const effectiveBuName = buName ? selectedBuName : null;

  // Get date range from store for timeline filtering
  const dateRange = useDateRangeStore(state => state.dateRange);
  const getMonthArray = useDateRangeStore(state => state.getMonthArray);

  // Get active stage to prevent fetching when not on correct stage
  const activeStage = useActiveStageStore(state => state.activeStage);

  // Determine level based on parameters (priority: item > sub > product > bu > division > overall)
  const level: 'overall' | 'division' | 'sub_product' | 'product_item' | 'main_product' | 'business_unit' = itemProductName ? 'product_item' : (subProductName ? 'sub_product' : (productName ? 'main_product' : (buName ? 'business_unit' : (divisionName ? 'division' : 'overall'))));

  // Map level to activeStage value
  const requiredStage = itemProductName ? 'product_item' : (subProductName ? 'sub_product' : (productName ? 'product' : (buName ? 'bu' : (divisionName ? 'division' : 'overall'))));

  // Debug: Log enabled condition values
  if (import.meta.env.DEV) {
    console.log('[useMonthlyChurnRate] 🔍 Enabled check:', {
      activeStage,
      requiredStage,
      matches: activeStage === requiredStage,
      dateRangeValid: isDateRangeValid(dateRange),
      dateRange,
      finalEnabled: activeStage === requiredStage && isDateRangeValid(dateRange)
    });
  }

  const { data, isLoading, error } = useAuthenticatedQuery({
    // Include all level parameters in cache key for proper caching
    queryKey: ['monthly-churn-rate-timeline', level, divisionName, buName, productName, subProductName, itemProductName, effectiveBuName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      console.log('[useMonthlyChurnRate] 🚀 Fetching churn timeline data for level:', level);
      if (import.meta.env.DEV) {
        console.log('[useMonthlyChurnRate] Full context - buName:', buName, 'productName:', productName, 'subProductName:', subProductName, 'itemProductName:', itemProductName);
      }

      // Build filters with date range and hierarchy
      const filters: any = {};

      // Add date range filter: Send [start, end] for BETWEEN clause
      if (dateRange.startMonth && dateRange.endMonth) {
        const dateRangeArray = [dateRange.startMonth, dateRange.endMonth];
        filters.Month = dateRangeArray;        // BETWEEN [202501, 202512] for active customers
        filters.Churn_Month = dateRangeArray;  // BETWEEN [202501, 202512] for churned customers
        if (import.meta.env.DEV) {
          console.log('[useMonthlyChurnRate] 📅 Date range filters (BETWEEN):', { Month: filters.Month, Churn_Month: filters.Churn_Month });
        }
      }

      // Add Division filter if divisionName provided
      if (divisionName) {
        filters.Division = [divisionName];
        console.log('[useMonthlyChurnRate] ✅ Added Division filter:', divisionName);
      }

      // Add BU filter if effectiveBuName provided (preserve across all drill-down levels)
      if (effectiveBuName) {
        filters.Business_Unit = [effectiveBuName];
        console.log('[useMonthlyChurnRate] ✅ Added Business_Unit filter:', effectiveBuName);
      }

      // Add Product filter if productName provided
      if (productName) {
        filters.Main_Product_Name = [productName];
        console.log('[useMonthlyChurnRate] ✅ Added Main_Product filter:', productName);
      }

      // Add Sub-Product filter if subProductName provided
      if (subProductName) {
        filters.Sub_Product_Name = [subProductName];
        console.log('[useMonthlyChurnRate] ✅ Added SubProduct filter:', subProductName);
      }

      // Add Product Item filter if itemProductName provided
      if (itemProductName) {
        filters.Product_Item_Name = [itemProductName];
        console.log('[useMonthlyChurnRate] ✅ Added ProductItem filter:', itemProductName);
      }

      if (import.meta.env.DEV) {
        console.log('[useMonthlyChurnRate] 🔍 Final filters being sent to API:', JSON.stringify(filters, null, 2));
      }

      // Fetch timeline data using new endpoint
      const apiData = await fetchChurnTimeline(level, Object.keys(filters).length > 0 ? filters : undefined);

      if (import.meta.env.DEV) {
        console.log('[useMonthlyChurnRate] Received timeline data:', apiData);
      }

      if (!apiData || apiData.length === 0) {
        if (import.meta.env.DEV) {
          console.warn('[useMonthlyChurnRate] No data returned');
        }
        return [];
      }

      // Use mapper to convert snake_case → camelCase
      const monthlyData: MonthlyChurnData[] = apiData
        .map((item: ChurnTimelineResponse) => ChurnMapper.toMonthlyChurnDataFromTimeline(item))
        .sort((a, b) => a.month - b.month);  // Sort chronologically

      if (import.meta.env.DEV) {
        console.log('[useMonthlyChurnRate] ✅ Processed', monthlyData.length, 'months');
      }

      return monthlyData;
    },
    // Only fetch when active stage matches required stage AND date range is valid
    enabled: activeStage === requiredStage && isDateRangeValid(dateRange),
    // CACHE-BUSTING: Force fresh fetches to prevent stale data from other stages
    staleTime: 0,  // Data is immediately stale, force refetch
    gcTime: 0,  // Don't keep in cache after component unmounts
    refetchOnMount: 'always',  // Always refetch when component mounts
  });

  return {
    data: data || [],
    isLoading: isLoading || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}
