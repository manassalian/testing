/**
 * useOpenVsResolvedCases Hook
 *
 * Fetches support case metrics filtered by Open and Resolved statuses
 * POST /support_case/metric-report?level={level}&metric_name=status
 *
 * Returns comparison data suitable for bar/column charts
 * Supports all levels: overall, bu, main_product, sub_product, product_item
 */

import { useAuthenticatedQuery } from './useAuthenticatedQuery';
import { fetchSupportCaseMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useActiveStageStore } from '@/store/activeStageStore';
import { isDateRangeValid, toSupportFilter } from '@/utils/dateRange';

export interface OpenVsResolvedData {
  open: number;        // Number of open tickets
  resolved: number;    // Number of resolved tickets
  total: number;       // Total (open + resolved)
  openPercent: number; // Percentage of open tickets
  resolvedPercent: number; // Percentage of resolved tickets
}

interface OpenVsResolvedResult extends OpenVsResolvedData {
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch Open vs Resolved case comparison for any level
 * Filters by Status IN ("Open", "Resolved") and date range
 */
export function useOpenVsResolvedCases(params: {
  buName?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
} = {}): OpenVsResolvedResult {
  const { buName, productName, subProductName, itemProductName } = params;

  // Always get BU name from store (don't trust the parameter as it might be an ID)
  const selectedBuName = useSelectedBuStore(state => state.selectedBuName);
  // Use BU name from store if buName parameter is truthy (indicating BU level is active)
  const effectiveBuName = buName ? selectedBuName : null;

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get active stage to prevent fetching when not on correct stage
  const activeStage = useActiveStageStore(state => state.activeStage);

  // Determine level based on parameters
  const level = itemProductName ? 'product_item'
    : subProductName ? 'sub_product'
    : productName ? 'main_product'
    : buName ? 'bu'
    : 'overall';

  // Map level to activeStage value
  const requiredStage = itemProductName ? 'product_item'
    : subProductName ? 'sub_product'
    : productName ? 'product'
    : buName ? 'bu'
    : 'overall';

  if (import.meta.env.DEV) {
    console.log('[useOpenVsResolvedCases] Hook called', {
      level,
      activeStage,
      requiredStage,
      params
    });
  }

  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['open-vs-resolved-cases', level, effectiveBuName, productName, subProductName, itemProductName, dateRange.startMonth, dateRange.endMonth],
    enabled: activeStage === requiredStage && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,  // 5 minutes
    queryFn: async () => {
      console.log('[useOpenVsResolvedCases] 🚀 Fetching Open vs Resolved for level:', level);

      // Build filters
      const filters: any = {
        ...toSupportFilter(dateRange),  // Date range filter
        Status: ['Open', 'Resolved'],   // Filter by Open and Resolved only
      };

      // Add level-specific filters
      if (effectiveBuName && level === 'bu') {
        filters.ServiceBusinessUnit = [effectiveBuName];
      }
      if (productName && level === 'main_product') {
        filters.SalesItemName = [productName];  // Note: May need to adjust based on API
      }
      if (subProductName && level === 'sub_product') {
        filters.SalesItemName = [subProductName];
      }
      if (itemProductName && level === 'product_item') {
        filters.SalesItemName = [itemProductName];
      }

      console.log('[useOpenVsResolvedCases] Filters:', filters);

      // Fetch with metric_name=status to group by status
      const apiData = await fetchSupportCaseMetrics(
        level,
        'status',  // Group by status
        undefined,  // No extra dimensions
        filters
      );

      console.log('[useOpenVsResolvedCases] Received data:', apiData);

      // Extract open and resolved counts
      const openItem = apiData.find(item => item.status?.toLowerCase() === 'open');
      const resolvedItem = apiData.find(item => item.status?.toLowerCase() === 'resolved');

      const open = openItem?.total_support_tickets || 0;
      const resolved = resolvedItem?.total_support_tickets || 0;
      const total = open + resolved;

      const result: OpenVsResolvedData = {
        open,
        resolved,
        total,
        openPercent: total > 0 ? (open / total) * 100 : 0,
        resolvedPercent: total > 0 ? (resolved / total) * 100 : 0,
      };

      console.log('[useOpenVsResolvedCases] ✅ Result:', result);
      return result;
    },
  });

  return {
    open: data?.open || 0,
    resolved: data?.resolved || 0,
    total: data?.total || 0,
    openPercent: data?.openPercent || 0,
    resolvedPercent: data?.resolvedPercent || 0,
    isLoading: isLoading || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}
