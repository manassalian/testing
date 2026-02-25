import { useMemo } from 'react';
import { getCustomers } from '@mocks/data/transformers';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_DATE } from '@mocks/data/dimensions';
import type { Customer } from '@mocks/data/transformers';

// ─── Interfaces ──────────────────────────────────────────────────────
export interface SurvivalPoint {
    month: number;
    survival: number;
}

export interface SurvivalCurveResult {
    data: SurvivalPoint[];
    retentionAt12: number;
}

/**
 * Hook: useSurvivalCurve
 * Chart: SurvivalCurve
 *
 * Computes a Kaplan-Meier-style survival curve: what percentage of
 * customers who started N months ago are still active (have revenue
 * in the most recent month). Sourced from FACT_SUBSCRIPTION_REVENUE.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['survival-curve'],
 *   queryFn: () => api.getSurvivalCurve()
 * });
 */
export const useSurvivalCurve = (): SurvivalCurveResult => {
    const data = useMemo(() => {
        const allDates = DIM_DATE.map(d => d.Date_Key);
        const latestDate = allDates[allDates.length - 1];

        // Customers active in the latest month
        const latestCustomers = new Set(
            FACT_SUBSCRIPTION_REVENUE
                .filter(r => r.Date_Key === latestDate)
                .map(r => r.Customer_Key)
        );

        // For each cohort month (0, 3, 6, 12, 18, 24), how many of the
        // customers who were active then are still active now?
        const cohortMonths = [0, 3, 6, 9, 12, 18, 24];
        const points: SurvivalPoint[] = [];

        for (const monthsAgo of cohortMonths) {
            const idx = allDates.length - 1 - monthsAgo;
            if (idx < 0) continue;

            const cohortDate = allDates[idx];
            const cohortCustomers = new Set(
                FACT_SUBSCRIPTION_REVENUE
                    .filter(r => r.Date_Key === cohortDate)
                    .map(r => r.Customer_Key)
            );

            if (cohortCustomers.size === 0) continue;

            const stillActive = [...cohortCustomers].filter(c => latestCustomers.has(c)).length;
            const survival = Math.round((stillActive / cohortCustomers.size) * 100);

            points.push({ month: monthsAgo, survival });
        }

        // Sort by month ascending
        return points.sort((a, b) => a.month - b.month);
    }, []);

    const retentionAt12 = useMemo(() =>
        data.find(d => d.month === 12)?.survival ?? 0,
        [data]
    );

    return { data, retentionAt12 };
};
