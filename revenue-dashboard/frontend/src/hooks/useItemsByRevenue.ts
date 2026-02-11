import { useMemo } from 'react';
export const useItemsByRevenue = (data?: any[]) => {
  const mockData = useMemo(() => data || [], [data]);
  return { data: mockData };
};
