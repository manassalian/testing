import { useMemo } from 'react';
export const useProductItems = (data?: any[]) => {
  const mockData = useMemo(() => data || [], [data]);
  return { data: mockData };
};
