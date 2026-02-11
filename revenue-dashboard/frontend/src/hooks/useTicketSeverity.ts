import { useMemo } from 'react';
export const useTicketSeverity = (data?: any[]) => {
  const mockData = useMemo(() => data || [], [data]);
  return { data: mockData };
};
