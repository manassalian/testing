import { useMemo } from 'react';

export const useSubProducts = (subItems: any[]) => {
  const data = useMemo(() => {
    return subItems.map(item => ({
      product: item.name,
      revenue: item.revenue || Math.random() * 20
    }));
  }, [subItems]);

  return { data };
};
