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
    queryKey: ['bus-in-division', divisionName, dateRange.startMonth, dateRange.endMonth],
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
    staleTime: 10 * 60 * 1000,  // 10 minutes - BU metrics batched daily
    gcTime: 30 * 60 * 1000,     // 30 minutes cache retention
  });

  // Combine revenue and churn data only when BOTH APIs are ready
  const data = useMemo(() => {
    // ⚠️ WAIT for both APIs to complete before returning data
    if (isLoading || churnLoading) return []; // Return empty while loading

    if (!apiData || !buChurnData) return [];

    // Merge churn data with revenue data
    const churnMap = buChurnData.reduce((map, bu) => {
      map[bu.name] = bu.totalCustomers;
      return map;
    }, {} as Record<string, number>);

    return apiData.map(item => ({
      id: item.bu_id || 'Unknown',
      name: item.bu_name || 'Unknown',
      revenue: item.total_revenue || 0,
      customers: churnMap[item.bu_name] || 0, // ✅ Match revenue API bu_name with churn data
      products: item.total_product || 0,
      averageRevenue: item.average_revenue || 0
    })).sort((a, b) => b.revenue - a.revenue);
  }, [apiData, buChurnData, isLoading, churnLoading]);

  return { data };
};
