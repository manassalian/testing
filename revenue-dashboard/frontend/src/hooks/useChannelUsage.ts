import { useMemo } from 'react';

export const useChannelUsage = () => {
  const data = useMemo(() => [
    { channel: 'Email', count: 542, percentage: 45 },
    { channel: 'Phone', count: 385, percentage: 32 },
    { channel: 'Chat', count: 276, percentage: 23 },
  ], []);

  return { data };
};
