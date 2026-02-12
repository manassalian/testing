import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_DATE } from '@mocks/data/dimensions';

// ─── Interfaces ──────────────────────────────────────────────────────

/** Waterfall step: start, gains, losses, end */
export interface WaterfallStep {
    month: string;
    value: number;
    type: 'start' | 'positive' | 'negative' | 'end';
}

export interface ItemRevenueWaterfallResult {
    data: WaterfallStep[];
}

/**
 * Hook: useItemRevenueWaterfall
 * Chart: ItemRevenueWaterfall
 *
 * Builds a revenue waterfall from FACT_SUBSCRIPTION_REVENUE:
 * - Start:     revenue 6 months ago
 * - New:       revenue from customers NOT present 6 months ago
 * - Churn:     revenue lost from customers NOT present now
 * - Expansion: revenue growth from retained customers
 * - End:       current month revenue
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['item-revenue-waterfall'],
 *   queryFn: () => api.getItemRevenueWaterfall()
 * });
 */
export const useItemRevenueWaterfall = (): ItemRevenueWaterfallResult => {
    const data = useMemo(() => {
        const allDates = DIM_DATE.map(d => d.Date_Key);
        const endIdx = allDates.length - 1;
        const startIdx = Math.max(0, endIdx - 6);

        const startDate = allDates[startIdx];
        const endDate = allDates[endIdx];

        // Revenue per customer at start
        const startRevenue = new Map<number, number>();
        FACT_SUBSCRIPTION_REVENUE
            .filter(r => r.Date_Key === startDate)
            .forEach(r => {
                startRevenue.set(r.Customer_Key, (startRevenue.get(r.Customer_Key) ?? 0) + r.Revenue_Amount);
            });

        // Revenue per customer at end
        const endRevenue = new Map<number, number>();
        FACT_SUBSCRIPTION_REVENUE
            .filter(r => r.Date_Key === endDate)
            .forEach(r => {
                endRevenue.set(r.Customer_Key, (endRevenue.get(r.Customer_Key) ?? 0) + r.Revenue_Amount);
            });

        const startTotal = [...startRevenue.values()].reduce((s, v) => s + v, 0);
        const endTotal = [...endRevenue.values()].reduce((s, v) => s + v, 0);

        // New: customers in end but not start
        let newRev = 0;
        endRevenue.forEach((rev, key) => {
            if (!startRevenue.has(key)) newRev += rev;
        });

        // Churn: customers in start but not end
        let churnRev = 0;
        startRevenue.forEach((rev, key) => {
            if (!endRevenue.has(key)) churnRev += rev;
        });

        // Expansion: growth from retained customers
        const expansion = endTotal - startTotal - newRev + churnRev;

        return [
            { month: 'Start', value: Math.round(startTotal / 1000), type: 'start' as const },
            { month: 'New', value: Math.round(newRev / 1000), type: 'positive' as const },
            { month: 'Churn', value: -Math.round(churnRev / 1000), type: 'negative' as const },
            { month: 'Expansion', value: Math.round(Math.max(0, expansion) / 1000), type: 'positive' as const },
            { month: 'End', value: Math.round(endTotal / 1000), type: 'end' as const },
        ];
    }, []);

    return { data };
};
