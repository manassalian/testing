import { useMemo } from 'react';
export const useResolutionTimeComparison = () => {
  const data = useMemo(() => [
    { product: 'Module A', min: 2, q1: 4, median: 6, q3: 8, max: 12 },
    { product: 'Module B', min: 3, q1: 5, median: 7, q3: 10, max: 14 },
    { product: 'Module C', min: 2, q1: 4, median: 5, q3: 7, max: 10 },
  ], []);
  return { data };
};
