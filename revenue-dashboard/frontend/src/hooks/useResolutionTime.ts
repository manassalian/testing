import { useMemo } from 'react';
import { DIM_PRODUCT } from '@mocks/data/dimensions';

// Fact_Case lacks duration, so we simulate based on product complexity (name hash)
export const useResolutionTime = () => {
  const data = useMemo(() => {
    // Aggregate unique Main Products
    const uniqueProducts = Array.from(new Set(DIM_PRODUCT.map(p => p.Main_Product_Name)));

    return uniqueProducts.map(p => {
      const hash = p.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
      return {
        product: p,
        hours: Number(((hash % 50) / 10 + 2).toFixed(1)) // 2.0 - 7.0 hours
      };
    }).sort((a, b) => b.hours - a.hours).slice(0, 6);

  }, []);
  return { data };
};
