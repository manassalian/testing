import { useMemo } from 'react';

export const useResolutionTime = () => {
  const data = useMemo(() => [
    { product: 'Cloud', hours: 4.2 },
    { product: 'Analytics', hours: 6.8 },
    { product: 'Security', hours: 3.5 },
    { product: 'Platform', hours: 5.1 },
    { product: 'Integration', hours: 7.2 },
    { product: 'Mobile', hours: 4.8 },
  ], []);

  return { data };
};
