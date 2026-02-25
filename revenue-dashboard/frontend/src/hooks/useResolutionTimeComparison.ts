import { useMemo } from 'react';
import { FACT_CASE } from '@mocks/data/facts';
import { DIM_PRODUCT } from '@mocks/data/dimensions';

export const useResolutionTimeComparison = (mainProductName?: string) => {
  const data = useMemo(() => {
    const subProducts = DIM_PRODUCT.filter(p => !mainProductName || p.Main_Product_Name === mainProductName);
    const subProductMap = new Map(subProducts.map(p => [p.Product_Key, p.Sub_Product_Name]));

    if (subProductMap.size === 0) return [];

    const durationMap = new Map<number, number[]>();
    FACT_CASE.forEach(c => {
      if (!subProductMap.has(c.Product_Key)) return;
      // Mock duration pseudo-deterministically
      const days = (c.Case_Key % 14) + 1;
      const list = durationMap.get(c.Product_Key) || [];
      list.push(days);
      durationMap.set(c.Product_Key, list);
    });

    return [...durationMap.entries()]
      .map(([key, durations]) => {
        durations.sort((a, b) => a - b);
        const min = durations[0];
        const max = durations[durations.length - 1];
        const q1 = durations[Math.floor(durations.length * 0.25)] || min;
        const median = durations[Math.floor(durations.length * 0.5)] || min;
        const q3 = durations[Math.floor(durations.length * 0.75)] || max;

        return {
          product: subProductMap.get(key) || `Prod ${key}`,
          min, q1, median, q3, max
        };
      })
      .sort((a, b) => b.median - a.median)
      .slice(0, 10);
  }, [mainProductName]);

  return { data };
};
