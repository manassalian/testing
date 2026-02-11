import { useMemo } from 'react';
export const useProductRevenueTrend = () => {
  const data = useMemo(() => [
    { month: 'Jan', revenue: 2.2 }, { month: 'Feb', revenue: 2.4 },
    { month: 'Mar', revenue: 2.3 }, { month: 'Apr', revenue: 2.6 },
    { month: 'May', revenue: 2.7 }, { month: 'Jun', revenue: 2.8 },
  ], []);
  return { data };
};
