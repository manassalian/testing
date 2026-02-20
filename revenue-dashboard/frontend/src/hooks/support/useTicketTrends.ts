/**
 * useTicketTrends Hook
 *
 * Fetches monthly ticket trends using real API
 * Integrates with useMonthlyTicketVolume for data fetching
 */

import { useMemo } from 'react';
import { useMonthlyTicketVolume } from './useMonthlyTicketVolume';

export interface TicketTrendPoint {
  month: string;
  tickets: number;
}

export interface TicketTrendsResult {
  data: TicketTrendPoint[];
  totalTickets: number;
  trend: number;
  resolutionRate: number;
  resolutionTrend: number;
  resolutionData: { month: string; rate: number }[];
  isLoading: boolean;
}

/**
 * Universal hook for ticket trends supporting all levels of hierarchy.
 * Now uses real API data from support case endpoint
 */
export const useTicketTrends = (params: {
  divisionName?: string | null;
  buId?: string | null;
  productId?: string | null;
  subProductId?: string | null;
  itemProductName?: string | null;
} = {}): TicketTrendsResult => {
  const { divisionName, buId, productId, subProductId, itemProductName } = params;

  // Fetch monthly ticket volume from API
  // Note: productId in component corresponds to productName in API
  const { data: monthlyData, totalTickets: apiTotalTickets, isLoading } = useMonthlyTicketVolume({
    divisionName,
    buId,
    productName: productId,
    subProductName: subProductId,
    itemProductName
  });

  // Transform API data to chart format
  const data = useMemo(() => {
    if (!monthlyData || monthlyData.length === 0) {
      return [];
    }

    return monthlyData.map(item => ({
      month: item.month.split(' ')[0],  // Extract "Jan" from "Jan 2026"
      tickets: item.tickets
    }));
  }, [monthlyData]);

  const totalTickets = apiTotalTickets;

  // Calculate trend (first month vs last month)
  const trend = useMemo(() => {
    if (data.length < 2) return 0;
    const first = data[0].tickets;
    const last = data[data.length - 1].tickets;
    return first > 0 ? Number(((last - first) / first * 100).toFixed(1)) : 0;
  }, [data]);

  // Calculate resolution metrics from monthly data
  const resolutionMetrics = useMemo(() => {
    if (!monthlyData || monthlyData.length === 0) {
      return { rate: 0, trend: 0, history: [] };
    }

    // Calculate overall resolution rate
    const totalOpen = monthlyData.reduce((sum, d) => sum + Number(d.open || 0), 0);
    const totalClosed = monthlyData.reduce((sum, d) => sum + Number(d.closed || 0), 0);
    const totalAll = totalOpen + totalClosed;

    const rate = totalAll > 0 ? Number(((totalClosed / totalAll) * 100).toFixed(1)) : 0;

    // Calculate per-month resolution rate
    const history = monthlyData.map(d => {
      const open = Number(d.open || 0);
      const closed = Number(d.closed || 0);
      const monthTotal = open + closed;
      const monthRate = monthTotal > 0 ? Number(((closed / monthTotal) * 100).toFixed(1)) : 0;

      return {
        month: d.month.split(' ')[0],  // Extract "Jan" from "Jan 2026"
        rate: monthRate
      };
    });

    // Trend compares last month vs previous month
    const lastMonth = history[history.length - 1]?.rate || 0;
    const prevMonth = history[history.length - 2]?.rate || 0;
    const trendValue = Number((lastMonth - prevMonth).toFixed(1));

    return { rate, trend: trendValue, history };
  }, [monthlyData]);

  return {
    data,
    totalTickets,
    trend,
    resolutionRate: resolutionMetrics.rate,
    resolutionTrend: resolutionMetrics.trend,
    resolutionData: resolutionMetrics.history,
    isLoading
  };
};
