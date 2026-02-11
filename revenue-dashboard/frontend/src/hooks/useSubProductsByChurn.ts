import { useMemo } from 'react';
export const useSubProductsByChurn = () => {
  const data = useMemo(() => [
    { product: 'Module A', low: 42, medium: 8, high: 3 },
    { product: 'Module B', low: 38, medium: 10, high: 5 },
    { product: 'Module C', low: 35, medium: 12, high: 6 },
    { product: 'Module D', low: 40, medium: 9, high: 4 },
  ], []);
  return { data };
};
