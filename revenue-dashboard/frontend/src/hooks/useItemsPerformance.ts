import { useMemo } from 'react';
export const useItemsPerformance = (data?: any[]) => {
  const mockData = useMemo(() => data || [], [data]);
  return { data: mockData };
};
