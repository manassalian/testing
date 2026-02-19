/**
 * useOpenVsClosedTickets Hook
 *
 * Fetches monthly breakdown of open vs closed tickets using real API
 * Integrates with useMonthlyTicketVolume for data fetching
 */

import { useMemo } from 'react';
import { useMonthlyTicketVolume } from './useMonthlyTicketVolume';

export interface OpenVsClosedData {
  month: string;
  open: number;
  closed: number;
}

export interface OpenVsClosedResult {
  data: OpenVsClosedData[];
  totalOpen: number;
  totalClosed: number;
}

/**
 * Hook for Open vs Closed Tickets comparison
 * Returns monthly breakdown of open vs closed tickets using real API data
 */
export const useOpenVsClosedTickets = (params: {
  buId?: string | null;
  productId?: string | null;
  subProductId?: string | null;
  itemProductName?: string | null;
} = {}): OpenVsClosedResult => {
  const { buId, productId, subProductId, itemProductName } = params;

  // Fetch monthly ticket volume from API
  // Note: productId in component corresponds to productName in API
  const { data: monthlyData, isLoading } = useMonthlyTicketVolume({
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
      open: Number(item.open),
      closed: Number(item.closed)
    }));
  }, [monthlyData]);

  const totalOpen = useMemo(() =>
    data.reduce((sum, d) => sum + d.open, 0),
    [data]
  );

  const totalClosed = useMemo(() =>
    data.reduce((sum, d) => sum + d.closed, 0),
    [data]
  );

  return { data, totalOpen, totalClosed };
};
