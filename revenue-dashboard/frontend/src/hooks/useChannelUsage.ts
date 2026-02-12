import { useMemo } from 'react';
import { FACT_CASE } from '@mocks/data/facts';
import { DIM_CHANNEL } from '@mocks/data/dimensions';

export const useChannelUsage = () => {
  const data = useMemo(() => {
    // 1. Map Channel Key to Name
    const channelMap = new Map<number, string>();
    DIM_CHANNEL.forEach(c => channelMap.set(c.Channel_Key, c.Channel_Name));

    // 2. Aggregate Case Counts by Channel
    const counts = new Map<string, number>();
    let total = 0;

    FACT_CASE.forEach(c => {
      const name = channelMap.get(c.Channel_Key) || 'Unknown';
      counts.set(name, (counts.get(name) || 0) + 1);
      total++;
    });

    // 3. Format result
    return Array.from(counts.entries())
      .map(([channel, count]) => ({
        channel,
        count,
        percentage: total > 0 ? Math.round((count / total) * 100) : 0
      }))
      .sort((a, b) => b.count - a.count);
  }, []);

  return { data };
};
