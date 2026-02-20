import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics, RevenueMetricsRequest } from '@/services/api/backendApi';
import { useAuth } from '@/contexts/AuthContext';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { toRevenueFilter, isDateRangeValid } from '@/utils/dateRange';

export interface BusinessUnitInDivision {
  id: string;
  name: string;
  revenue: number;
  customers: number;
  products: number;
  averageRevenue: number;
}

export interface BUsInDivisionResult {
  data: BusinessUnitInDivision[];
}

/**
 * Hook: useBUsInDivision
 * Retrieves all business units for a given Division using the Real API.
 * POST /subscription_revenue/metrics?level=bu with division_name filter
 */
export const useBUsInDivision = (divisionName: string | null): BUsInDivisionResult => {
  const { isAuthenticated, localToken } = useAuth();
  const dateRange = useDateRangeStore(state => state.dateRange);

  const { data: apiData, isLoading } = useQuery({
    queryKey: ['bus-in-division', divisionName, dateRange.startMonth, dateRange.endMonth, isAuthenticated],
    queryFn: async () => {
      if (!divisionName) return [];

      console.log('[useBUsInDivision] Fetching Business Units for division:', divisionName);

      const filters: RevenueMetricsRequest = {
        ...toRevenueFilter(dateRange),
        division_name: [divisionName]
      };

      const data = await fetchRevenueMetrics(
        'bu',
        undefined, // no extra dimensions
        ['total_revenue', 'total_customer', 'total_product', 'average_revenue'], // Request metrics
        filters
      );

      return data;
    },
    enabled: isAuthenticated && !!localToken && !!divisionName && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,
  });

  const data = useMemo(() => {
    if (!apiData || isLoading) return [];

    return apiData.map(item => ({
      id: item.bu_id || 'Unknown',
      name: item.bu_name || 'Unknown',
      revenue: item.total_revenue || 0,
      customers: item.total_customer || 0,
      products: item.total_product || 0,
      averageRevenue: item.average_revenue || 0
    })).sort((a, b) => b.revenue - a.revenue);
  }, [apiData, isLoading]);

  return { data };
};
