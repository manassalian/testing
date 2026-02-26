/**
 * useBUChurnData Hook
 *
 * Fetches list of Business Units ranked by churn rate for a division
 * API: POST /analytics/churn?level=business_unit
 *
 * @param divisionName - Division name to filter business units
 * @returns List of business units with churn rates
 */

import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchChurnMetrics } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid } from '@/utils/dateRange';

export interface BUChurnRateData {
  name: string;
  churnRate: number;
  churnedCustomers: number;
  activeCustomers: number;
  totalCustomers: number;
}

export interface BUChurnDataResult {
  data: BUChurnRateData[];
  churnRatePercent: number; // Overall average
  isLoading: boolean;
  error: Error | null;
}

export function useBUChurnData(divisionName: string | null): BUChurnDataResult {
  const dateRange = useDateRangeStore(state => state.dateRange);

  const { data, isLoading, error } = useAuthenticatedQuery({
    queryKey: ['bu-churn-rate', divisionName, dateRange.startMonth, dateRange.endMonth],
    queryFn: async () => {
      if (import.meta.env.DEV) {
        console.log('[useBUChurnData] 🔵 Fetching BUs by churn rate for division:', divisionName);
      }

      // Build filters with division and date range
      const filters: Record<string, any> = {
        Churn_Month: [dateRange.startMonth, dateRange.endMonth],
      };

      if (divisionName) {
        filters.Division = [divisionName];
      }

      // Fetch business units with churn metrics
      const apiData = await fetchChurnMetrics('business_unit', { filters });

      if (import.meta.env.DEV) {
        console.log('[useBUChurnData] ✅ Received BU data:', apiData);
      }

      if (!apiData || apiData.length === 0) {
        return [];
      }

      // Transform API data to chart-friendly format, sorted by churn rate descending
      const buList: BUChurnRateData[] = apiData
        .map(item => ({
          name: item.business_unit || 'Unknown BU',
          churnRate: item.churn_rate_percent || 0,
          churnedCustomers: item.churned_customers || 0,
          activeCustomers: item.active_customers || 0,
          totalCustomers: item.total_customers || 0,
        }))
        .sort((a, b) => b.churnRate - a.churnRate); // High risk first

      return buList;
    },
    enabled: isDateRangeValid(dateRange) && !!divisionName,
  });

  // Calculate overall average churn rate
  const overallChurnRate =
    data && data.length > 0
      ? (data.reduce((sum, bu) => sum + bu.churnRate, 0) / data.length)
      : 0;

  return {
    data: data || [],
    churnRatePercent: overallChurnRate,
    isLoading: isLoading || !isDateRangeValid(dateRange),
    error: error instanceof Error ? error : null,
  };
}

export default useBUChurnData;
