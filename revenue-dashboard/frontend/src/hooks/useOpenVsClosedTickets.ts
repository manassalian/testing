import { useMemo } from 'react';
import { FACT_CASE } from '@mocks/data/facts';
import { DIM_DATE, DIM_PRODUCT } from '@mocks/data/dimensions';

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
 * Returns monthly breakdown of open vs closed tickets
 */
export const useOpenVsClosedTickets = (params: {
  buId?: string | null;
  productId?: string | null;
  subProductId?: string | null;
  itemProductName?: string | null;
} = {}): OpenVsClosedResult => {
  const { buId, productId, subProductId, itemProductName } = params;

  const data = useMemo(() => {
    // Resolve Product Keys based on scope
    let relevantKeys: Set<number> | null = null;
    if (itemProductName) {
      relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Product_Item_Name === itemProductName).map(p => p.Product_Key));
    } else if (subProductId) {
      relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Sub_Product_Name === subProductId).map(p => p.Product_Key));
    } else if (productId) {
      relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Main_Product_Name === productId).map(p => p.Product_Key));
    } else if (buId) {
      relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Business_Unit === buId || p.Business_Unit.includes(buId)).map(p => p.Product_Key));
    }

    const recentDates = DIM_DATE.slice(-12);

    return recentDates.map(date => {
      const casesForMonth = FACT_CASE.filter(c => {
        const dateMatch = c.Date_Key === date.Date_Key;
        const productMatch = !relevantKeys || relevantKeys.has(c.Product_Key);
        return dateMatch && productMatch;
      });

      const openCount = casesForMonth.filter(c =>
        c.Status === 'Open' || c.Status === 'In Progress' || c.Status === 'Pending Customer'
      ).length;

      const closedCount = casesForMonth.filter(c =>
        c.Status === 'Closed' || c.Status === 'Resolved'
      ).length;

      return {
        month: date.Month.substring(0, 3),
        open: openCount,
        closed: closedCount
      };
    });
  }, [buId, productId, subProductId, itemProductName]);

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
