import { useMemo } from 'react';

// Based on real support data from Cases.xlsx
export const useChannelUsage = () => {
  const data = useMemo(() => [
    { channel: 'Phone', count: 1054, percentage: 69 },
    { channel: 'Email', count: 463, percentage: 31 },
  ], []);

  return { data };
};
