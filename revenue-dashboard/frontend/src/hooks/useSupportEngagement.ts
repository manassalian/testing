import { useMemo } from 'react';
import { FACT_CASE } from '@mocks/data/facts';
import { DIM_DATE } from '@mocks/data/dimensions';
import { DIM_CHANNEL } from '@mocks/data/dimensions';

// ─── Interfaces ──────────────────────────────────────────────────────
export interface SupportEngagementPoint {
    month: string;
    [channel: string]: string | number;
}

export interface SupportEngagementResult {
    data: SupportEngagementPoint[];
    channels: string[];
}

/**
 * Hook: useSupportEngagement
 * Chart: SupportEngagementBar
 *
 * Aggregates ticket counts per channel per month from FACT_CASE +
 * DIM_CHANNEL. Stacked bar chart showing channel mix over time.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['support-engagement'],
 *   queryFn: () => api.getSupportEngagement()
 * });
 */
export const useSupportEngagement = (): SupportEngagementResult => {
    const channels = useMemo(() =>
        DIM_CHANNEL.map(ch => ch.Channel_Name),
        []
    );

    const data = useMemo(() => {
        const recentDates = DIM_DATE.slice(-6);

        // Build channel key → name lookup
        const channelLookup = new Map(DIM_CHANNEL.map(ch => [ch.Channel_Key, ch.Channel_Name]));

        return recentDates.map(date => {
            const monthCases = FACT_CASE.filter(c => c.Date_Key === date.Date_Key);
            const point: SupportEngagementPoint = {
                month: date.Month.substring(0, 3),
            };

            // Count tickets per channel
            channels.forEach(ch => { point[ch] = 0; });
            monthCases.forEach(c => {
                const name = channelLookup.get(c.Channel_Key);
                if (name && typeof point[name] === 'number') {
                    (point[name] as number)++;
                }
            });

            return point;
        });
    }, [channels]);

    return { data, channels };
};
