import { useMemo } from 'react';
export const useCustomerLTV = () => {
  const data = useMemo(() => [
    { range: '0-50K', count: 120 },
    { range: '50-100K', count: 85 },
    { range: '100-150K', count: 45 },
    { range: '150-200K', count: 28 },
    { range: '200K+', count: 15 },
  ], []);
  return { data };
};
