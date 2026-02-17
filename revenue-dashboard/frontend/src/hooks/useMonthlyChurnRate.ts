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

import { useAuthenticatedQuery } from './useAuthenticatedQuery';
import { fetchChurnTimeline } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useActiveStageStore } from '@/store/activeStageStore';
import { isDateRangeValid } from '@/utils/dateRange';
import { MonthlyChurnData } from '@/types/churn';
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
 */
export function useMonthlyChurnRate(buName?: string | null, productName?: string | null, subProductName?: string | null, itemProductName?: string | null): MonthlyChurnRateResult {
  if (import.meta.env.DEV) {
    console.log('[useMonthlyChurnRate] Hook called with buName:', buName, 'productName:', productName, 'subProductName:', subProductName, 'itemProductName:', itemProductName);
  }

  // Get selected BU from store if not provided
  const selectedBuName = useSelectedBuStore(state => state.selectedBuName);
  const effectiveBuName = buName || selectedBuName; // Use provided name or fallback to selected BU

  // Get date range from store for timeline filtering
  const dateRange = useDateRangeStore(state => state.dateRange);
  const getMonthArray = useDateRangeStore(state => state.getMonthArray);

  // Get active stage to prevent fetching when not on correct stage
  const activeStage = useActiveStageStore(state => state.activeStage);

  // Determine level based on parameters
  const level = itemProductName ? 'product_item' : (subProductName ? 'sub_product' : (productName ? 'main_product' : (buName ? 'business_unit' : 'overall')));

  // Map level to activeStage value
  const requiredStage = itemProductName ? 'product_item' : (subProductName ? 'sub_product' : (productName ? 'product' : (buName ? 'bu' : 'overall')));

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
    queryKey: ['monthly-churn-rate-timeline', level, buName, productName, subProductName, itemProductName, effectiveBuName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      console.log('[useMonthlyChurnRate] 🚀 Fetching churn timeline data for level:', level);
      if (import.meta.env.DEV) {
        console.log('[useMonthlyChurnRate] Full context - buName:', buName, 'productName:', productName, 'subProductName:', subProductName, 'itemProductName:', itemProductName);
      }

      // Build filters with date range and hierarchy
      const filters: any = {};

      // Add date range filter for timeline
      // Backend expects Churn_Month as array of strings (e.g., ["202507", "202508"])
      const monthArray = getMonthArray();
      if (monthArray.length > 0) {
        filters.Churn_Month = monthArray.map(month => month.toString());
        if (import.meta.env.DEV) {
          console.log('[useMonthlyChurnRate] 📅 Churn_Month filter (IN clause):', filters.Churn_Month);
        }
      }

      // Add BU filter if effectiveBuName provided
      if (effectiveBuName && level === 'business_unit') {
        filters.Business_Unit = [effectiveBuName];
      }

      // Add Product filter if productName provided
      if (productName && level === 'main_product') {
        filters.Main_Product_Name = [productName];
      }

      // Add Sub-Product filter if subProductName provided
      if (subProductName && level === 'sub_product') {
        filters.Sub_Product_Name = [subProductName];
        console.log('[useMonthlyChurnRate] ✅ Added SubProduct filter:', subProductName);
      } else if (itemProductName && level === 'product_item') {
        filters.Product_Item_Name = [itemProductName];
        console.log('[useMonthlyChurnRate] ✅ Added ProductItem filter:', itemProductName);
      } else {
        console.log('[useMonthlyChurnRate] ⚠️ No specific level filter added. subProductName:', subProductName, 'itemProductName:', itemProductName, 'level:', level);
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
        .map(item => ChurnMapper.toMonthlyChurnDataFromTimeline(item))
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
