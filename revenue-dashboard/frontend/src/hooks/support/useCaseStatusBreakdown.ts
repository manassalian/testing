/**
 * useCaseStatusBreakdown Hook
 *
 * Fetches support case status breakdown (Open, Closed, In Progress, etc.)
 * POST /support_case/metric-report?level={level}&metric_name=status
 *
 * Filters by date range from store (defaults to 6 months)
 * Supports all levels: overall, bu, main_product, sub_product, product_item
 */

import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchSupportCaseMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { isDateRangeValid, toSupportFilter } from '@/utils/dateRange';

export interface CaseStatusData {
  status: string;        // "Open", "Closed", "Resolved", "In Progress", "Pending Customer", etc.
  tickets: number;       // Number of tickets in this status
  percentage?: number;   // Percentage of total (calculated)
}

interface CaseStatusBreakdownResult {
  data: CaseStatusData[];
  totalTickets: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Fetch case status breakdown for any level
 * Filters by date range from store
 */
export function useCaseStatusBreakdown(params: {
  divisionName?: string | null;
  buName?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
} = {}): CaseStatusBreakdownResult {
  const { divisionName, buName, productName, subProductName, itemProductName } = params;

  const selectedBuName = useSelectedBuStore(state => state.selectedBuName);
  const effectiveBuName = buName ? selectedBuName : null;

  const dateRange = useDateRangeStore(state => state.dateRange);

  const level = itemProductName ? 'product_item'
    : subProductName ? 'sub_product'
    : productName ? 'main_product'
    : effectiveBuName ? 'bu'
    : divisionName ? 'division'
    : 'overall';

  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['case-status-breakdown', level, dateRange.startMonth, dateRange.endMonth, divisionName, effectiveBuName, productName, subProductName, itemProductName],
    enabled: isDateRangeValid(dateRange),
    staleTime: 10 * 60 * 1000,  // 10 minutes - support metrics batched daily
    queryFn: async () => {
      const filters: any = {
        ...toSupportFilter(dateRange),
      };

      if (divisionName && level === 'division') {
        filters.Division = [divisionName];
      }
      if (effectiveBuName && level === 'bu') {
        filters.ServiceBusinessUnit = [effectiveBuName];
      }
      if (productName && level === 'main_product') {
        filters.MainProductName = [productName];
      }
      if (subProductName && level === 'sub_product') {
        filters.SubProductName = [subProductName];
      }
      if (itemProductName && level === 'product_item') {
        filters.ProductItemName = [itemProductName];
      }

      const apiData = await fetchSupportCaseMetrics(level, 'status', filters);

      const statusData: CaseStatusData[] = apiData.map(item => ({
        status: item.status || 'Unknown',
        tickets: item.total_support_tickets || 0,
      }));

      const totalTickets = statusData.reduce((sum, item) => sum + item.tickets, 0);
      statusData.forEach(item => {
        item.percentage = totalTickets > 0 ? (item.tickets / totalTickets) * 100 : 0;
      });

      statusData.sort((a, b) => b.tickets - a.tickets);

      return { statusData, totalTickets };
    },
  });

  return {
    data: data?.statusData || [],
    totalTickets: data?.totalTickets || 0,
    isLoading: isLoading || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}
