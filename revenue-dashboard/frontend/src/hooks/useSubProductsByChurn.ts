import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_PRODUCT } from '@mocks/data/dimensions';

export const useSubProductsByChurn = (mainProductName?: string) => {
  const data = useMemo(() => {
    // 1. Get relevant subproducts
    const subProducts = DIM_PRODUCT.filter(p => !mainProductName || p.Main_Product_Name === mainProductName);
    const subProductMap = new Map(subProducts.map(p => [p.Product_Key, p.Sub_Product_Name]));

    if (subProductMap.size === 0) return [];

    // 2. Count customers by risk per subproduct
    // Risk mock: (custKey % 10) -> 0-1 High, 2-4 Medium, 5-9 Low
    const counts = new Map<number, { low: number, medium: number, high: number }>();

    // We need unique Customer-Product pairs
    const customerProductPairs = new Set<string>();

    FACT_SUBSCRIPTION_REVENUE.forEach(r => {
      if (!subProductMap.has(r.Product_Key)) return;

      const pairKey = `${r.Customer_Key}-${r.Product_Key}`;
      if (customerProductPairs.has(pairKey)) return;
      customerProductPairs.add(pairKey);

      const stats = counts.get(r.Product_Key) || { low: 0, medium: 0, high: 0 };
      const riskVal = r.Customer_Key % 10;

      if (riskVal < 2) stats.high++;
      else if (riskVal < 5) stats.medium++;
      else stats.low++;

      counts.set(r.Product_Key, stats);
    });

    // 3. Format result
    return [...counts.entries()]
      .map(([key, stats]) => ({
        product: subProductMap.get(key) || `Prod ${key}`,
        low: stats.low,
        medium: stats.medium,
        high: stats.high
      }))
      .sort((a, b) => (b.high + b.medium + b.low) - (a.high + a.medium + a.low))
      .slice(0, 8); // Top 8 by volume
  }, [mainProductName]);

  return { data };
};
