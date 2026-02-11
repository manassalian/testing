import { useMemo } from 'react';
export const useTicketTrends = (data?: any[]) => {
  const mockData = useMemo(() => data || [], [data]);
  return { data: mockData };
};
