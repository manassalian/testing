import { useMemo } from 'react';
export const useSubProductRevenueTrend = (data?: any[]) => {
  const mockData = useMemo(() => data || [], [data]);
  return { data: mockData };
};
