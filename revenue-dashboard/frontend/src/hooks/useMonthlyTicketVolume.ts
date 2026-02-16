/**
 * useMonthlyTicketVolume Hook
 *
 * Fetches monthly ticket volume data using React Query
 * POST /support_case/metric-report?level={level}
 *
 * Filters by date range from store (defaults to 6 months)
 * Supports all levels: overall, bu, main_product, sub_product, product_item
 */

import { useAuthenticatedQuery } from './useAuthenticatedQuery';
import { fetchSupportCaseMetrics, CaseStatusFilter } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useActiveStageStore } from '@/store/activeStageStore';
import { isDateRangeValid } from '@/utils/dateRange';

export interface MonthlyTicketData {
  month: string;  // Formatted month (e.g., "Jan 2026")
  monthKey: number;  // YYYYMM format (e.g., 202601)
  tickets: number;
  // Dynamic status fields (open, closed, queued, awaiting, resolved, cancelled, etc.)
  [status: string]: string | number;
}

interface MonthlyTicketVolumeResult {
  data: MonthlyTicketData[];
  totalTickets: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Format YYYYMM to readable month string
 */
function formatMonth(monthKey: number): string {
  const monthStr = monthKey.toString();
  const year = monthStr.substring(0, 4);
  const month = monthStr.substring(4, 6);

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIndex = parseInt(month) - 1;

  return `${monthNames[monthIndex]} ${year}`;
}

/**
 * Determine API level and build filters based on parameters
 */
function getLevelAndFilters(params: {
  buId?: string | null;
  buName?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
}): { level: string; filters: CaseStatusFilter } {
  const { buId, buName, productName, subProductName, itemProductName } = params;

  if (itemProductName) {
    console.log('[useMonthlyTicketVolume] ✅ Using product_item level with filter:', itemProductName);
    return {
      level: 'product_item',
      filters: { ProductItemName: [itemProductName] }  // Support API uses PascalCase
    };
  }

  if (subProductName) {
    console.log('[useMonthlyTicketVolume] ✅ Using sub_product level with filter:', subProductName);
    return {
      level: 'sub_product',
      filters: { SubProductName: [subProductName] }  // Add sub-product filter
    };
  }

  if (productName) {
    console.log('[useMonthlyTicketVolume] ✅ Using main_product level with filter:', productName);
    return {
      level: 'main_product',
      filters: { MainProductName: [productName] }  // Add product filter
    };
  }

  if (buId && buName) {
    return {
      level: 'bu',
      filters: { ServiceBusinessUnit: [buName] }  // Use buName, not buId!
    };
  }

  return {
    level: 'overall',
    filters: {}
  };
}

/**
 * Fetch monthly ticket volume for any level
 * Filters by date range from store
 */
export function useMonthlyTicketVolume(params: {
  buId?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
} = {}): MonthlyTicketVolumeResult {
  const { buId, productName, subProductName, itemProductName } = params;

  // Get BU name from store (if buId provided)
  const buName = useSelectedBuStore(state => state.selectedBuName);

  console.log('[useMonthlyTicketVolume] Hook called with:', params, 'buName:', buName);

  // Get date range from store
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get active stage to prevent fetching when not on correct stage
  const activeStage = useActiveStageStore(state => state.activeStage);

  // Determine required stage based on parameters
  const requiredStage = itemProductName ? 'product_item' :
                       subProductName ? 'sub_product' :
                       productName ? 'product' :
                       buId ? 'bu' : 'overall';

  // Debug: Check if query will be enabled
  const isEnabled = activeStage === requiredStage && isDateRangeValid(dateRange);
  console.log('[useMonthlyTicketVolume] Query enabled?', isEnabled, 'activeStage:', activeStage, 'requiredStage:', requiredStage, 'Date range:', dateRange);

  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['monthly-ticket-volume-v2', dateRange.startMonth, dateRange.endMonth, buId, productName, subProductName, itemProductName],  // Changed key to force fresh query
    enabled: isEnabled,  // Only fetch when date range is valid
    staleTime: 0,  // Always refetch (don't use cached data)
    refetchOnMount: 'always',  // Force refetch even if data exists
    refetchOnWindowFocus: false,
    retry: 0,  // Don't retry on failure
    queryFn: async () => {
      console.log('[useMonthlyTicketVolume] 🚀 queryFn EXECUTING!');

      const { level, filters } = getLevelAndFilters({ ...params, buName });

      // Backend expects 2-element array for SQL BETWEEN query
      const dateFilter = [dateRange.startMonth!, dateRange.endMonth!];

      console.log('[useMonthlyTicketVolume] Fetching for level:', level, 'date range:', dateFilter);

      // Strategy: Fetch with both opened_yyyymm AND status dimensions in single API call
      try {
        const monthlyFilters = {
          ...filters,
          Opened_YYYYMM: dateFilter  // [startMonth, endMonth] → Backend uses SQL BETWEEN
        };

        console.log('[useMonthlyTicketVolume] 🔍 Final filters being sent to API:', JSON.stringify(monthlyFilters, null, 2));

        // Fetch data grouped by BOTH month and status
        const apiData = await fetchSupportCaseMetrics(
          level,
          'opened_yyyymm',  // Primary dimension: group by month
          ['status'],       // Extra dimension: also group by status
          monthlyFilters
        );

        console.log('[useMonthlyTicketVolume] Received data:', apiData.length, 'records');

        if (!apiData || apiData.length === 0) {
          console.warn('[useMonthlyTicketVolume] No data returned');
          return [];
        }

        // Group by month and aggregate all statuses
        const monthlyMap = new Map<number, { statuses: Map<string, number>; total: number }>();

        apiData.forEach(item => {
          const monthKey = item.opened_yyyymm || 0;
          if (!monthKey) return;

          if (!monthlyMap.has(monthKey)) {
            monthlyMap.set(monthKey, { statuses: new Map(), total: 0 });
          }

          const monthData = monthlyMap.get(monthKey)!;
          const status = item.status || 'Unknown';
          const count = item.total_support_tickets || 0;

          monthData.statuses.set(status, (monthData.statuses.get(status) || 0) + count);
          monthData.total += count;
        });

        // Convert to array format with all statuses
        const monthlyData: MonthlyTicketData[] = Array.from(monthlyMap.entries())
          .map(([monthKey, data]) => {
            // Keep all statuses as-is (don't aggregate into open/closed)
            const statusObj: any = {};
            data.statuses.forEach((count, status) => {
              statusObj[status.toLowerCase()] = count;
            });

            return {
              month: formatMonth(monthKey),
              monthKey,
              tickets: data.total,
              ...statusObj  // Spread all statuses (open, closed, queued, awaiting, etc.)
            };
          })
          .sort((a, b) => a.monthKey - b.monthKey);

        console.log('[useMonthlyTicketVolume] ✅ Successfully processed', monthlyData.length, 'months with status breakdown');
        console.log('[useMonthlyTicketVolume] Sample data:', monthlyData[0]);
        return monthlyData;

      } catch (err) {
        console.error('[useMonthlyTicketVolume] Failed to fetch monthly status breakdown:', err);
      }

      // Strategy 2: Fallback - return empty data if bulk fetch fails
      console.warn('[useMonthlyTicketVolume] ⚠️ Unable to fetch monthly breakdown, returning empty data');
      console.warn('[useMonthlyTicketVolume] This usually means the backend doesn\'t support monthly grouping');
      return [];
    },
  });

  console.log('[useMonthlyTicketVolume] Query result:', { dataLength: data?.length, isLoading, hasError: !!error });

  const totalTickets = data?.reduce((sum, d) => sum + d.tickets, 0) || 0;

  return {
    data: data || [],
    totalTickets,
    isLoading: isLoading || !isDateRangeValid(dateRange),  // Show loading if date range not ready
    error: error instanceof Error ? error : null,
  };
}
