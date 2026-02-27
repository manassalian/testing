/**
 * useMonthlyTicketVolume Hook
 *
 * Fetches monthly ticket volume data using React Query
 * POST /support_case/metric-report?level={level}
 *
 * Filters by date range from store (defaults to 6 months)
 * Supports all levels: overall, bu, main_product, sub_product, product_item
 */

import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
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
  const monthIndex = parseInt(month, 10) - 1;

  return `${monthNames[monthIndex]} ${year}`;
}

/**
 * Determine API level and build filters based on parameters
 */
function getLevelAndFilters(params: {
  divisionName?: string | null;
  buId?: string | null;
  buName?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
}): { level: 'overall' | 'bu' | 'main_product' | 'sub_product' | 'product_item' | 'division'; filters: CaseStatusFilter } {
  const { divisionName, buId, buName, productName, subProductName, itemProductName } = params;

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

  if (divisionName) {
    return {
      level: 'division',
      filters: { Division: [divisionName] }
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
  divisionName?: string | null;
  buId?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
} = {}): MonthlyTicketVolumeResult {
  const { divisionName, buId, productName, subProductName, itemProductName } = params;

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
        buId ? 'bu' :
          divisionName ? 'division' : 'overall';

  // CRITICAL: If we are on BU stage, we MUST have a BU name to filter correctly
  const hasRequiredBuName = (requiredStage !== 'bu') || !!buName;

  // Debug: Check if query will be enabled
  const isEnabled = activeStage === requiredStage && isDateRangeValid(dateRange) && hasRequiredBuName;
  console.log('[useMonthlyTicketVolume] Query enabled?', isEnabled, 'activeStage:', activeStage, 'requiredStage:', requiredStage, 'buName:', buName, 'Date range:', dateRange);

  const { data, isLoading, error } = useAuthenticatedQuery({
    // FIXED: Added buName to queryKey to force refresh when store updates name
    queryKey: ['monthly-ticket-volume-v3', dateRange.startMonth, dateRange.endMonth, divisionName, buId, buName, productName, subProductName, itemProductName],
    enabled: isEnabled,  // Only fetch when date range and BU name are valid
    staleTime: 10 * 60 * 1000,  // 10 minutes - support metrics batched daily
    refetchOnWindowFocus: false,
    retry: 1,
    queryFn: async () => {
      console.log('[useMonthlyTicketVolume] 🚀 queryFn EXECUTING for level:', requiredStage);

      const { level, filters } = getLevelAndFilters({ ...params, buName });

      // Backend expects 2-element array for SQL BETWEEN query
      const dateFilter = [dateRange.startMonth!, dateRange.endMonth!];

      console.log('[useMonthlyTicketVolume] Fetching for level:', level, 'filters:', JSON.stringify(filters));

      // Strategy: Fetch with both opened_yyyymm AND status dimensions in single API call
      try {
        const monthlyFilters = {
          ...filters,
          Opened_YYYYMM: dateFilter  // [startMonth, endMonth] → Backend uses SQL BETWEEN
        };

        // Fetch data grouped by month
        // Note: Backend doesn't support extra_dimensions parameter
        // Status breakdown is included by default with opened_yyyymm metric
        const apiData = await fetchSupportCaseMetrics(
          level,
          'opened_yyyymm',  // Primary dimension: group by month
          monthlyFilters
        );

        console.log('[useMonthlyTicketVolume] Received', apiData.length, 'records from API');

        if (!apiData || apiData.length === 0) {
          console.warn('[useMonthlyTicketVolume] No data returned from API');
          return [];
        }

        // Group by month and aggregate all statuses
        const monthlyMap = new Map<number, { statuses: Map<string, number>; total: number }>();

        // Pre-populate all months in range to avoid gaps (optional but recommended)
        // For now just process what we have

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

        // status bucket definitions
        const OPEN_STATUSES = ['open', 'queued', 'awaiting', 'in progress', 'pending', 'new', 'assigned'];
        const CLOSED_STATUSES = ['closed', 'resolved', 'cancelled', 'completed', 'fixed'];

        // Convert to array format with all statuses
        const monthlyData: MonthlyTicketData[] = Array.from(monthlyMap.entries())
          .map(([monthKey, data]) => {
            const statusObj: any = {};
            let openCount = 0;
            let closedCount = 0;

            data.statuses.forEach((count, status) => {
              const lowerStatus = status.toLowerCase();
              statusObj[lowerStatus] = count;

              // Normalize into open/closed buckets for charts that expect them
              if (OPEN_STATUSES.includes(lowerStatus)) {
                openCount += count;
              } else if (CLOSED_STATUSES.includes(lowerStatus)) {
                closedCount += count;
              } else {
                // Default to open if unknown but has value
                openCount += count;
              }
            });

            return {
              ...statusObj, // Spread raw statuses first
              month: formatMonth(monthKey),
              monthKey,
              tickets: data.total,
              open: openCount,    // Aggregate overrides raw 'open' if present
              closed: closedCount // Aggregate overrides raw 'closed' if present
            };
          })
          .sort((a, b) => a.monthKey - b.monthKey);

        console.log('[useMonthlyTicketVolume] ✅ Processed', monthlyData.length, 'months');
        return monthlyData;

      } catch (err) {
        console.error('[useMonthlyTicketVolume] API Error:', err);
        throw err; // Re-throw to let React Query handle error state
      }
    },
  });

  console.log('[useMonthlyTicketVolume] Result state:', {
    dataLength: data?.length,
    isLoading,
    hasError: !!error,
    enabled: isEnabled
  });

  const totalTickets = data?.reduce((sum, d) => sum + d.tickets, 0) || 0;

  return {
    data: data || [],
    totalTickets,
    isLoading: isLoading || (activeStage === requiredStage && !isDateRangeValid(dateRange)),
    error: error instanceof Error ? error : null,
  };
}
