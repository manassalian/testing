import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_DATE, DIM_PRODUCT } from '@mocks/data/dimensions';

// ─── Interfaces ──────────────────────────────────────────────────────

/** Monthly revenue point for sub-product trend */
export interface SubProductRevenueTrendPoint {
  month: string;
  revenue: number;
}

export interface SubProductRevenueTrendResult {
  data: SubProductRevenueTrendPoint[];
  growth: number;
}

/**
 * Hook: useSubProductRevenueTrend
 * Chart: SubProductRevenueTrendChart
 *
 * Aggregates monthly revenue from FACT_SUBSCRIPTION_REVENUE for
 * the top sub-product by total revenue. Shows last 10 months.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['sub-product-revenue-trend'],
 *   queryFn: () => api.getSubProductRevenueTrend()
 * });
 */
export const useSubProductRevenueTrend = (mainProductName?: string, subProductId?: string): SubProductRevenueTrendResult => {
  const data = useMemo(() => {
    // If specific sub-product Name is provided (Stage 3 Drill-down)
    // Note: Stage 2 passes SubProduct NAME as ID.
    if (subProductId) {
      // Filter DIM_PRODUCT by Sub_Product_Name
      const subProduct = DIM_PRODUCT.find(p => p.Sub_Product_Name === subProductId);
      if (!subProduct) return [];

      const productKey = subProduct.Product_Key;

      // Aggregate trend for this specific sub-product
      // Note: There might be multiple Product Keys for same Sub Name?
      // Ideally Sub Name is unique or we sum all keys for that Name.
      // DIM_PRODUCT structure suggests 1 row per product item?
      // Or 1 row per Sub Product?
      // Usually DIM_PRODUCT has Product_Item_Name.
      // So multiple keys might share Sub_Product_Name.

      const relevantKeys = new Set(
        DIM_PRODUCT
          .filter(p => p.Sub_Product_Name === subProductId)
          .map(p => p.Product_Key)
      );

      const recentDates = DIM_DATE.slice(-10);
      const revenueByDate = new Map<number, number>();

      FACT_SUBSCRIPTION_REVENUE.forEach(r => {
        if (relevantKeys.has(r.Product_Key)) {
          revenueByDate.set(r.Date_Key, (revenueByDate.get(r.Date_Key) || 0) + r.Revenue_Amount);
        }
      });

      return recentDates.map(date => {
        return {
          month: `${date.Month.substring(0, 3)}`,
          revenue: Math.round((revenueByDate.get(date.Date_Key) || 0) / 1000), // Thousands
        };
      });
    }

    // Default: Top Sub-Product in Main Product coverage

    // 1. Identify relevant products (sub-products of the main product)
    const subProducts = DIM_PRODUCT.filter(p => !mainProductName || p.Main_Product_Name === mainProductName);
    const subProductKeys = new Set(subProducts.map(p => p.Product_Key));

    if (subProductKeys.size === 0) return [];

    // 2. Find top sub-product by revenue in this group
    const revByProduct = new Map<number, number>();
    FACT_SUBSCRIPTION_REVENUE.forEach(r => {
      if (subProductKeys.has(r.Product_Key)) {
        revByProduct.set(r.Product_Key, (revByProduct.get(r.Product_Key) ?? 0) + r.Revenue_Amount);
      }
    });

    const topProductEntry = [...revByProduct.entries()].sort((a, b) => b[1] - a[1])[0];
    const topProductKey = topProductEntry?.[0];

    if (!topProductKey) return [];

    // 3. Aggregate trend for this top sub-product
    const recentDates = DIM_DATE.slice(-10);
    const revenueByDate = new Map<number, number>();

    FACT_SUBSCRIPTION_REVENUE.forEach(r => {
      if (r.Product_Key === topProductKey) {
        revenueByDate.set(r.Date_Key, (revenueByDate.get(r.Date_Key) || 0) + r.Revenue_Amount);
      }
    });

    return recentDates.map(date => {
      return {
        month: `${date.Month.substring(0, 3)}`,
        revenue: Math.round((revenueByDate.get(date.Date_Key) || 0) / 1000), // Thousands
      };
    });
  }, [mainProductName, subProductId]);

  const growth = useMemo(() => {
    if (data.length < 2) return 0;
    const first = data[0].revenue;
    const last = data[data.length - 1].revenue;
    return first > 0 ? Math.round(((last - first) / first) * 1000) / 10 : 0;
  }, [data]);

  return { data, growth };
};
