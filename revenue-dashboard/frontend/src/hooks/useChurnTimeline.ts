import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_DATE } from '@mocks/data/dimensions';

export interface ChurnTimelinePoint {
    month: string;
    monthKey: number;
    churned: number;
    retained: number;
    churnRate: number;
}

export interface ChurnTimelineResult {
    data: ChurnTimelinePoint[];
    avgChurnRate: number;
    maxChurn: number;
}

/**
 * Custom hook for customer churn timeline data
 * Computes month-over-month customer churn by comparing unique customer sets
 * between consecutive months across all business units.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['churn-timeline'],
 *   queryFn: () => api.getChurnTimeline()
 * });
 */
export const useChurnTimeline = (): ChurnTimelineResult => {
    const data = useMemo(() => {
        // Get the last 12 months of date keys for a meaningful timeline
        const recentDates = DIM_DATE.slice(-12);

        // Build per-month customer sets
        const monthCustomerSets = new Map<number, Set<number>>();
        recentDates.forEach(date => {
            const customerKeys = new Set(
                FACT_SUBSCRIPTION_REVENUE
                    .filter(r => r.Date_Key === date.Date_Key)
                    .map(r => r.Customer_Key)
            );
            monthCustomerSets.set(date.Date_Key, customerKeys);
        });

        const points: ChurnTimelinePoint[] = [];

        for (let i = 1; i < recentDates.length; i++) {
            const prevDate = recentDates[i - 1];
            const currDate = recentDates[i];
            const prevCustomers = monthCustomerSets.get(prevDate.Date_Key) || new Set();
            const currCustomers = monthCustomerSets.get(currDate.Date_Key) || new Set();

            // Churned = customers in previous month but not in current month
            const churned = [...prevCustomers].filter(c => !currCustomers.has(c)).length;
            const retained = prevCustomers.size - churned;
            const churnRate = prevCustomers.size > 0
                ? Math.round((churned / prevCustomers.size) * 1000) / 10  // one decimal
                : 0;

            // Format month label: "Jan '25"
            const monthLabel = `${currDate.Month.substring(0, 3)} '${String(currDate.Year).slice(-2)}`;

            points.push({
                month: monthLabel,
                monthKey: currDate.Date_Key,
                churned,
                retained,
                churnRate,
            });
        }

        return points;
    }, []);

    const avgChurnRate = useMemo(() => {
        if (data.length === 0) return 0;
        const sum = data.reduce((s, d) => s + d.churnRate, 0);
        return Math.round((sum / data.length) * 10) / 10;
    }, [data]);

    const maxChurn = useMemo(() =>
        Math.max(...data.map(d => d.churned), 0),
        [data]
    );

    return { data, avgChurnRate, maxChurn };
};
