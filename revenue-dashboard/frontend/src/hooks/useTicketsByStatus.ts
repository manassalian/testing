/**
 * useTicketsByStatus Hook
 *
 * Fetches ticket data grouped by status using React Query
 * POST /support_case/metric-report?level={level}&metric_name=status
 *
 * Supports all levels: overall, bu, main_product, sub_product, product_item
 * Returns tickets grouped by status (Open, Closed, Resolved, etc.)
 */

import { useQuery } from '@tanstack/react-query';
import { fetchSupportCaseMetrics, CaseStatusFilter } from '@/services/api/backendApi';
import { useSelectedBuStore } from '@/store/selectedBuStore';

export interface TicketsByStatusData {
  status: string;
  count: number;
}

interface TicketsByStatusResult {
  data: TicketsByStatusData[];
  openCount: number;
  closedCount: number;
  isLoading: boolean;
  error: Error | null;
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
    return {
      level: 'product_item',
      filters: { SalesItemName: [itemProductName] }
    };
  }

  if (subProductName) {
    return {
      level: 'sub_product',
      filters: { /* Backend will filter by sub_product level context */ }
    };
  }

  if (productName) {
    return {
      level: 'main_product',
      filters: { /* Backend will filter by product level context */ }
    };
  }

  if (buId && buName) {
    return {
      level: 'bu',
      filters: { ServiceBusinessUnit: [buName] }  // Use buName, not buId!
    };
  }

  // Overall level - no filters
  return {
    level: 'overall',
    filters: {}
  };
}

/**
 * Fetch tickets grouped by status for any level
 */
export function useTicketsByStatus(params: {
  buId?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
} = {}): TicketsByStatusResult {
  const { buId, productName, subProductName, itemProductName } = params;

  // Get BU name from store (if buId provided)
  const buName = useSelectedBuStore(state => state.selectedBuName);

  console.log('[useTicketsByStatus] Hook called with:', params, 'buName:', buName);

  const { data, isLoading, error } = useQuery({
    queryKey: ['tickets-by-status', buId, productName, subProductName, itemProductName],
    queryFn: async () => {
      const { level, filters } = getLevelAndFilters({ ...params, buName });

      console.log('[useTicketsByStatus] Fetching with level:', level, 'filters:', filters);

      // Fetch tickets grouped by status
      const apiData = await fetchSupportCaseMetrics(
        level,
        'status',  // Group by status
        filters
      );

      console.log('[useTicketsByStatus] Received data:', apiData);

      if (!apiData || apiData.length === 0) {
        console.warn('[useTicketsByStatus] No data returned');
        return [];
      }

      // Transform API response to chart format
      const statusData: TicketsByStatusData[] = apiData.map(item => ({
        status: item.status || 'Unknown',
        count: item.total_support_tickets || 0
      }));

      console.log('[useTicketsByStatus] Transformed data:', statusData);

      return statusData;
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  // Calculate open vs closed counts
  const openCount = data
    ?.filter(d => ['Open', 'In Progress', 'Pending Customer', 'Pending'].includes(d.status))
    .reduce((sum, d) => sum + d.count, 0) || 0;

  const closedCount = data
    ?.filter(d => ['Closed', 'Resolved'].includes(d.status))
    .reduce((sum, d) => sum + d.count, 0) || 0;

  return {
    data: data || [],
    openCount,
    closedCount,
    isLoading,
    error: error instanceof Error ? error : null,
  };
}
