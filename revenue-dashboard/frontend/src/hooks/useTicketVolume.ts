import { useMemo } from 'react';
import { FACT_CASE } from '@mocks/data/facts';
import { DIM_PRODUCT } from '@mocks/data/dimensions';

export const useTicketVolume = (mainProductName?: string) => {
  const data = useMemo(() => {
    // 1. Get relevant subproducts
    const subProducts = DIM_PRODUCT.filter(p => !mainProductName || p.Main_Product_Name === mainProductName);
    const subProductMap = new Map(subProducts.map(p => [p.Product_Key, p.Sub_Product_Name]));

    if (subProductMap.size === 0) return [];

    // 2. Aggregate ticket volume
    const volumeMap = new Map<number, number>();
    FACT_CASE.forEach(c => {
      if (!subProductMap.has(c.Product_Key)) return;
      volumeMap.set(c.Product_Key, (volumeMap.get(c.Product_Key) ?? 0) + c.Case_Count);
    });

    // 3. Format result
    return [...volumeMap.entries()]
      .map(([key, vol]) => ({
        product: subProductMap.get(key) || `Prod ${key}`,
        volume: vol
      }))
      .sort((a, b) => b.volume - a.volume)
      .slice(0, 10);
  }, [mainProductName]);

  return { data };
};
