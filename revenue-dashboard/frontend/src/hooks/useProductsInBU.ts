import { useMemo } from 'react';

export const useProductsInBU = (products: any[]) => {
  const data = useMemo(() => {
    return products.map(p => ({
      product: p.name,
      revenue: parseFloat(p.revenue?.replace(/[$M]/g, '')) * 1000 || Math.random() * 500 + 200,
      category: p.category || 'General'
    }));
  }, [products]);

  return { data };
};
