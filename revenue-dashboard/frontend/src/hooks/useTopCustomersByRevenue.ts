import { useMemo } from 'react';
export const useTopCustomersByRevenue = (data?: any[]) => {
  const mockData = useMemo(() => data || [], [data]);
  return { data: mockData };
};
