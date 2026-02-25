import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_PRODUCT } from '@mocks/data/dimensions';

export const useSubProductsByRevenue = (mainProductName?: string) => {
  const data = useMemo(() => {
    // 1. Get relevant subproducts
    const subProducts = DIM_PRODUCT.filter(p => !mainProductName || p.Main_Product_Name === mainProductName);
    const subProductMap = new Map(subProducts.map(p => [p.Product_Key, p.Sub_Product_Name]));

    if (subProductMap.size === 0) return [];

    // 2. Aggregate revenue
    const revenueMap = new Map<number, number>();
    FACT_SUBSCRIPTION_REVENUE.forEach(r => {
      if (!subProductMap.has(r.Product_Key)) return;
      revenueMap.set(r.Product_Key, (revenueMap.get(r.Product_Key) ?? 0) + r.Revenue_Amount);
    });

    // 3. Format result
    return [...revenueMap.entries()]
      .map(([key, rev]) => ({
        product: subProductMap.get(key) || `Prod ${key}`,
        revenue: Math.round(rev / 1000)
      }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10);
  }, [mainProductName]);

  return { data };
};
