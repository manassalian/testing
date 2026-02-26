import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics, RevenueMetricsRequest } from '@/services/api/backendApi';
import { useBUChurnData } from '@/hooks/churn/useBUChurnData';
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
 * Retrieves all business units for a given Division combining:
 * - Revenue metrics: POST /subscription_revenue/metrics?level=bu (revenue, products, average_revenue)
 * - Churn metrics: POST /analytics/churn?level=business_unit (total_customers)
 *
 * Uses churn API for customer counts (consolidates data sources)
 */
export const useBUsInDivision = (divisionName: string | null): BUsInDivisionResult => {
  const { isAuthenticated, localToken } = useAuth();
  const dateRange = useDateRangeStore(state => state.dateRange);

  // Get BU-level customer counts from churn API (includes total_customers per BU)
  const { data: buChurnData, isLoading: churnLoading } = useBUChurnData(divisionName);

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
        ['total_revenue', 'total_product', 'average_revenue'], // Request metrics (removed total_customer - using churn API instead)
        filters
      );

      return data;
    },
    enabled: isAuthenticated && !!localToken && !!divisionName && isDateRangeValid(dateRange),
    staleTime: 5 * 60 * 1000,
  });

  const data = useMemo(() => {
    if (!apiData || isLoading || churnLoading) return [];

    // Merge revenue data with churn data (customer counts)
    // Create a map of churn data for quick lookup
    const churnMap = buChurnData.reduce((map, bu) => {
      map[bu.name] = bu.totalCustomers;
      return map;
    }, {} as Record<string, number>);

    return apiData.map(item => ({
      id: item.bu_id || 'Unknown',
      name: item.bu_name || 'Unknown',
      revenue: item.total_revenue || 0,
      customers: churnMap[item.bu_name || 'Unknown'] || 0, // Get from churn API data
      products: item.total_product || 0,
      averageRevenue: item.average_revenue || 0
    })).sort((a, b) => b.revenue - a.revenue);
  }, [apiData, buChurnData, isLoading, churnLoading]);

  return { data };
};
