import { useMemo } from 'react';
export const useItemsByRisk = (data?: any[]) => {
  const mockData = useMemo(() => data || [], [data]);
  return { data: mockData };
};
