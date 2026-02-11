import { useMemo } from 'react';

export const useProductChurnRisk = () => {
  const data = useMemo(() => [
    { product: 'Enterprise Cloud', low: 45, medium: 8, high: 2 },
    { product: 'Analytics Pro', low: 38, medium: 12, high: 5 },
    { product: 'Security Suite', low: 42, medium: 6, high: 3 },
    { product: 'Data Platform', low: 35, medium: 10, high: 4 },
    { product: 'Integration Hub', low: 28, medium: 8, high: 6 },
    { product: 'Mobile SDK', low: 32, medium: 9, high: 4 },
  ], []);

  return { data };
};
