/**
 * useMonthlyTicketVolume Hook
 *
 * Fetches monthly ticket volume data using React Query
 * POST /support_case/metric-report?level={level}
 *
 * Fetches data for last 12 months to show ticket trends over time
 * Supports all levels: overall, bu, main_product, sub_product, product_item
 */

import { useQuery } from '@tanstack/react-query';
import { fetchSupportCaseMetrics, CaseStatusFilter } from '@/services/api/backendApi';

export interface MonthlyTicketData {
  month: string;  // Formatted month (e.g., "Jan 2026")
  monthKey: number;  // YYYYMM format (e.g., 202601)
  tickets: number;
  open: number;
  closed: number;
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
 * Generate last 12 months in YYYYMM format
 */
function getLast12Months(): number[] {
  const months: number[] = [];
  const now = new Date();

  for (let i = 11; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    months.push(parseInt(`${year}${month}`));
  }

  return months;
}

/**
 * Determine API level and build filters based on parameters
 */
function getLevelAndFilters(params: {
  buId?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
}): { level: string; filters: CaseStatusFilter } {
  const { buId, productName, subProductName, itemProductName } = params;

  if (itemProductName) {
    return {
      level: 'product_item',
      filters: { SalesItemName: [itemProductName] }
    };
  }

  if (subProductName) {
    return {
      level: 'sub_product',
      filters: {}
    };
  }

  if (productName) {
    return {
      level: 'main_product',
      filters: {}
    };
  }

  if (buId) {
    return {
      level: 'bu',
      filters: { ServiceBusinessUnit: [buId] }
    };
  }

  return {
    level: 'overall',
    filters: {}
  };
}

/**
 * Fetch monthly ticket volume for any level
 * Makes separate API calls for each month to get accurate counts
 */
export function useMonthlyTicketVolume(params: {
  buId?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
} = {}): MonthlyTicketVolumeResult {
  const { buId, productName, subProductName, itemProductName } = params;

  console.log('[useMonthlyTicketVolume] Hook called with:', params);

  const { data, isLoading, error } = useQuery({
    queryKey: ['monthly-ticket-volume', buId, productName, subProductName, itemProductName],
    queryFn: async () => {
      const { level, filters } = getLevelAndFilters(params);
      const monthKeys = getLast12Months();

      console.log('[useMonthlyTicketVolume] Fetching for level:', level, 'months:', monthKeys);

      // Strategy 1: Try fetching with all months at once (if backend supports it)
      try {
        const monthlyFilters = {
          ...filters,
          Opened_YYYYMM: monthKeys
        };

        const apiData = await fetchSupportCaseMetrics(
          level,
          null,  // No metric grouping
          monthlyFilters
        );

        console.log('[useMonthlyTicketVolume] Received bulk data:', apiData);

        // If API returns data with opened_yyyymm field, process it
        if (apiData && apiData.length > 0 && apiData[0].opened_yyyymm !== undefined) {
          const monthlyMap = new Map<number, { total: number; open: number; closed: number }>();

          // Group tickets by month
          apiData.forEach(item => {
            const monthKey = item.opened_yyyymm || 0;
            if (!monthKey) return;

            const existing = monthlyMap.get(monthKey) || { total: 0, open: 0, closed: 0 };
            const count = item.total_support_tickets || 0;

            // Determine if open or closed based on status if available
            if (item.status) {
              if (['Open', 'In Progress', 'Pending Customer', 'Pending'].includes(item.status)) {
                existing.open += count;
              } else if (['Closed', 'Resolved'].includes(item.status)) {
                existing.closed += count;
              }
            }

            existing.total += count;
            monthlyMap.set(monthKey, existing);
          });

          // Convert to array format
          const monthlyData: MonthlyTicketData[] = monthKeys.map(monthKey => {
            const data = monthlyMap.get(monthKey) || { total: 0, open: 0, closed: 0 };
            return {
              month: formatMonth(monthKey),
              monthKey,
              tickets: data.total,
              open: data.open,
              closed: data.closed
            };
          });

          console.log('[useMonthlyTicketVolume] ✅ Successfully processed monthly breakdown');
          return monthlyData;
        }
      } catch (err) {
        console.warn('[useMonthlyTicketVolume] Bulk fetch failed, trying month-by-month:', err);
      }

      // Strategy 2: Fetch each month separately (more reliable)
      console.log('[useMonthlyTicketVolume] Fetching month-by-month...');

      const monthlyPromises = monthKeys.map(async (monthKey) => {
        const monthFilters = {
          ...filters,
          Opened_YYYYMM: [monthKey]  // Single month
        };

        try {
          const monthData = await fetchSupportCaseMetrics(
            level,
            null,
            monthFilters
          );

          // Get total tickets for this month
          const totalTickets = monthData?.reduce((sum, item) => sum + (item.total_support_tickets || 0), 0) || 0;

          // Get open/closed breakdown if status is available
          const openTickets = monthData
            ?.filter(item => item.status && ['Open', 'In Progress', 'Pending Customer', 'Pending'].includes(item.status))
            .reduce((sum, item) => sum + (item.total_support_tickets || 0), 0) || 0;

          const closedTickets = monthData
            ?.filter(item => item.status && ['Closed', 'Resolved'].includes(item.status))
            .reduce((sum, item) => sum + (item.total_support_tickets || 0), 0) || 0;

          return {
            month: formatMonth(monthKey),
            monthKey,
            tickets: totalTickets,
            open: openTickets,
            closed: closedTickets
          };
        } catch (err) {
          console.error(`[useMonthlyTicketVolume] Error fetching month ${monthKey}:`, err);
          return {
            month: formatMonth(monthKey),
            monthKey,
            tickets: 0,
            open: 0,
            closed: 0
          };
        }
      });

      const monthlyData = await Promise.all(monthlyPromises);
      console.log('[useMonthlyTicketVolume] ✅ Fetched all months:', {
        totalMonths: monthlyData.length,
        totalTickets: monthlyData.reduce((sum, m) => sum + m.tickets, 0)
      });

      return monthlyData;
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  const totalTickets = data?.reduce((sum, d) => sum + d.tickets, 0) || 0;

  return {
    data: data || [],
    totalTickets,
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
