import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_DATE } from '@mocks/data/dimensions';

// ─── Interfaces ──────────────────────────────────────────────────────

/** Monthly revenue with upper/lower confidence bands */
export interface RevenueStabilityPoint {
    month: string;
    revenue: number;
    upper: number;
    lower: number;
}

export interface RevenueStabilityResult {
    data: RevenueStabilityPoint[];
    volatility: number;
}

/**
 * Hook: useRevenueStability
 * Chart: RevenueStabilityBands
 *
 * Computes monthly revenue with ±1 std-dev confidence bands.
 * Revenue is aggregated from FACT_SUBSCRIPTION_REVENUE; bands
 * are derived from the rolling standard deviation.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['revenue-stability'],
 *   queryFn: () => api.getRevenueStability()
 * });
 */
const getCustomerKey = (id: string | undefined) => {
    if (!id) return undefined;
    const key = parseInt(id.replace(/^(customer-|cust-)/, ''));
    return isNaN(key) ? undefined : key;
};

export const useRevenueStability = (customerId?: string): RevenueStabilityResult => {
    const data = useMemo(() => {
        const customerKey = getCustomerKey(customerId);
        const recentDates = DIM_DATE.slice(-12);
        const dateKeys = new Set(recentDates.map(d => d.Date_Key));

        // 1. Aggregate revenue by date
        const revenueByDate = new Map<number, number>();
        const revenueValues: number[] = [];

        FACT_SUBSCRIPTION_REVENUE.forEach(r => {
            if (customerKey && r.Customer_Key !== customerKey) return;
            if (!dateKeys.has(r.Date_Key)) return;

            const val = r.Revenue_Amount;
            revenueByDate.set(r.Date_Key, (revenueByDate.get(r.Date_Key) || 0) + val);
        });

        // 2. Prepare data points
        const points = recentDates.map(date => {
            const val = revenueByDate.get(date.Date_Key) || 0;
            // Scale: If customer specific, use raw/thousands. If global, millions.
            const scaled = customerKey ? val : (val / 1000000);
            revenueValues.push(scaled);
            return {
                date,
                rawRevenue: scaled
            };
        });

        // 3. Compute Stability Bands (Rolling Mean/StdDev simplistic approximation or global stats)
        // For distinct customer: Bands = Moving Average +/- StdDev of user history
        // Simple approach: Mean of shown period
        const avg = revenueValues.reduce((a, b) => a + b, 0) / (revenueValues.length || 1);
        const variance = revenueValues.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / (revenueValues.length || 1);
        const stdDev = Math.sqrt(variance);

        return points.map(p => ({
            month: `${p.date.Month.substring(0, 3)}`,
            revenue: Math.round(p.rawRevenue * 10) / 10,
            upper: Math.round((avg + stdDev) * 10) / 10,
            lower: Math.round(Math.max(0, avg - stdDev) * 10) / 10,
        }));

    }, [customerId]);

    const volatility = useMemo(() => {
        if (data.length === 0) return 0;
        const revenues = data.map(d => d.revenue);
        const avg = revenues.reduce((s, r) => s + r, 0) / revenues.length;
        if (avg === 0) return 0;
        const stdDev = Math.sqrt(revenues.reduce((s, r) => s + (r - avg) ** 2, 0) / revenues.length);
        return Math.round((stdDev / avg) * 1000) / 10; // CV %
    }, [data]);

    return { data, volatility };
};
