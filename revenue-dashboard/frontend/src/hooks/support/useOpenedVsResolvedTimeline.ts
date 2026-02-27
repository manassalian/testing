/**
 * useOpenedVsResolvedTimeline Hook
 *
 * Fetches opened vs resolved cases timeline by month
 * POST /support_case/metric-report?level={level}&metric_name=opened_yyyymm
 * POST /support_case/metric-report?level={level}&metric_name=resolved_yyyymm
 *
 * Makes TWO API calls and merges results by month
 * Returns data suitable for area/line charts
 * Supports all levels: overall, bu, main_product, sub_product, product_item
 */

import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchSupportCaseMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useActiveStageStore } from '@/store/activeStageStore';
import { isDateRangeValid, generateMonthRange } from '@/utils/dateRange';

export interface OpenedVsResolvedTimelineData {
  month: number;          // YYYYMM format (e.g., 202401)
  monthLabel: string;     // Human readable (e.g., "Jan 2024")
  opened: number;         // Number of cases opened
  resolved: number;       // Number of cases resolved
}

interface OpenedVsResolvedTimelineResult {
  data: OpenedVsResolvedTimelineData[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Format YYYYMM to readable label
 * 202401 -> "Jan 2024"
 */
function formatMonthLabel(month: number): string {
  const monthStr = String(month);
  const year = monthStr.slice(0, 4);
  const monthNum = parseInt(monthStr.slice(4, 6), 10);
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${monthNames[monthNum - 1]} ${year}`;
}

/**
 * Fetch Opened vs Resolved cases timeline for any level
 * Calls API twice: once for opened, once for resolved
 * Merges by month
 */
export function useOpenedVsResolvedTimeline(params: {
  divisionName?: string | null;
  buName?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
} = {}): OpenedVsResolvedTimelineResult {
  const { divisionName, buName, productName, subProductName, itemProductName } = params;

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
    : effectiveBuName ? 'bu'
    : divisionName ? 'division'
    : 'overall';

  // Map level to activeStage value
  const requiredStage = itemProductName ? 'product_item'
    : subProductName ? 'sub_product'
    : productName ? 'product'
    : effectiveBuName ? 'bu'
    : divisionName ? 'division'
    : 'overall';

  if (import.meta.env.DEV) {
    console.log('[useOpenedVsResolvedTimeline] Hook called', {
      level,
      activeStage,
      requiredStage,
      params
    });
  }

  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['opened-vs-resolved-timeline', level, divisionName, effectiveBuName, productName, subProductName, itemProductName, dateRange.startMonth, dateRange.endMonth],
    enabled: activeStage === requiredStage && isDateRangeValid(dateRange),
    staleTime: 10 * 60 * 1000,  // 10 minutes - support metrics batched daily
    queryFn: async () => {
      console.log('[useOpenedVsResolvedTimeline] 🚀 Fetching timeline for level:', level);

      // Build base filters
      const baseFilters: any = {};

      // Add level-specific filters
      if (divisionName && level === 'division') {
        baseFilters.Division = [divisionName];
      }
      if (effectiveBuName && level === 'bu') {
        baseFilters.ServiceBusinessUnit = [effectiveBuName];
      }
      if (productName && level === 'main_product') {
        baseFilters.MainProductName = [productName];
      }
      if (subProductName && level === 'sub_product') {
        baseFilters.SubProductName = [subProductName];
      }
      if (itemProductName && level === 'product_item') {
        baseFilters.ProductItemName = [itemProductName];
      }

      // Use 2-element array for BETWEEN query
      const startMonth = dateRange.startMonth!;
      const endMonth = dateRange.endMonth!;

      // CALL 1: Fetch Opened Cases by Month
      const openedFilters = {
        ...baseFilters,
        Status: ["Open"],  // Filter for opened cases
        Opened_YYYYMM: [startMonth, endMonth]  // BETWEEN [start, end]
      };

      console.log('[useOpenedVsResolvedTimeline] Opened filters:', openedFilters);

      const openedData = await fetchSupportCaseMetrics(
        level,
        'opened_yyyymm',  // Group by opened month
        openedFilters
      );

      console.log('[useOpenedVsResolvedTimeline] Opened data:', openedData);

      // CALL 2: Fetch Resolved Cases by Month
      const resolvedFilters = {
        ...baseFilters,
        Status: ["Resolved"],  // Filter for resolved cases
        Opened_YYYYMM: [startMonth, endMonth]  // ✅ CORRECT: Filter by opened date (metric groups by opened_yyyymm)
      };

      console.log('[useOpenedVsResolvedTimeline] Resolved filters:', resolvedFilters);

      const resolvedData = await fetchSupportCaseMetrics(
        level,
        'opened_yyyymm',  // ✅ CORRECT: Group by opened month (same as opened cases)
        resolvedFilters
      );

      console.log('[useOpenedVsResolvedTimeline] Resolved data:', resolvedData);

      // MERGE: Create a map by month
      const timelineMap = new Map<number, OpenedVsResolvedTimelineData>();

      // Add all months from range (to ensure continuity in chart)
      const allMonths = generateMonthRange(startMonth, endMonth);
      allMonths.forEach(month => {
        timelineMap.set(month, {
          month,
          monthLabel: formatMonthLabel(month),
          opened: 0,
          resolved: 0
        });
      });

      // Populate opened counts
      openedData.forEach(item => {
        const month = item.opened_yyyymm;
        if (month && timelineMap.has(month)) {
          const entry = timelineMap.get(month)!;
          entry.opened = item.total_support_tickets || 0;
        }
      });

      // Populate resolved counts
      resolvedData.forEach(item => {
        const month = item.opened_yyyymm;  // ✅ CORRECT: Get opened month (both grouped by opened)
        if (month && timelineMap.has(month)) {
          const entry = timelineMap.get(month)!;
          entry.resolved = item.total_support_tickets || 0;
        }
      });

      // Convert to sorted array
      const timeline = Array.from(timelineMap.values()).sort((a, b) => a.month - b.month);

      console.log('[useOpenedVsResolvedTimeline] ✅ Timeline:', timeline);
      return timeline;
    },
  });

  return {
    data: data || [],
    isLoading: isLoading || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}
