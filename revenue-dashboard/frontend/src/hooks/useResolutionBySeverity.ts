import { useMemo } from 'react';
export const useResolutionBySeverity = (data?: any[]) => {
  const mockData = useMemo(() => data || [], [data]);
  return { data: mockData };
};
