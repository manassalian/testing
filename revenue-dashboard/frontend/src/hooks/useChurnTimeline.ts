import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_DATE, DIM_PRODUCT } from '@mocks/data/dimensions';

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
    churnTrend: number;
}

/**
 * Universal hook for customer churn timeline supporting all levels of hierarchy.
 */
export const useChurnTimeline = (params: {
    buId?: string | null;
    productId?: string | null;
    subProductId?: string | null;
    itemProductName?: string | null;
} = {}): ChurnTimelineResult => {
    const { buId, productId, subProductId, itemProductName } = params;

    const data = useMemo(() => {
        // 1. Resolve Product Keys based on scope
        let relevantKeys: Set<number> | null = null;
        if (itemProductName) {
            relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Product_Item_Name === itemProductName).map(p => p.Product_Key));
        } else if (subProductId) {
            relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Sub_Product_Name === subProductId).map(p => p.Product_Key));
        } else if (productId) {
            relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Main_Product_Name === productId).map(p => p.Product_Key));
        } else if (buId) {
            relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Business_Unit === buId || p.Business_Unit.includes(buId)).map(p => p.Product_Key));
        }

        // Get the last 12 months of date keys
        const recentDates = DIM_DATE.slice(-12);

        // Build per-month customer sets
        const monthCustomerSets = new Map<number, Set<number>>();
        recentDates.forEach(date => {
            const customers = FACT_SUBSCRIPTION_REVENUE
                .filter(r => {
                    const dateMatch = r.Date_Key === date.Date_Key;
                    const productMatch = !relevantKeys || relevantKeys.has(r.Product_Key);
                    return dateMatch && productMatch;
                })
                .map(r => r.Customer_Key);

            monthCustomerSets.set(date.Date_Key, new Set(customers));
        });

        const points: ChurnTimelinePoint[] = [];

        for (let i = 1; i < recentDates.length; i++) {
            const prevDate = recentDates[i - 1];
            const currDate = recentDates[i];
            const prevCustomers = monthCustomerSets.get(prevDate.Date_Key) || new Set();
            const currCustomers = monthCustomerSets.get(currDate.Date_Key) || new Set();

            // Churned = customers in previous month but not in current month
            // With mock facts, churn is often 0. Let's create a realistic mock churn for visualization
            // based on the actual data but with some variability if the real churn is 0
            let churned = [...prevCustomers].filter(c => !currCustomers.has(c)).length;

            // If real churn is 0 (likely in mock data), simulate 0.5% - 2.5% churn for realistic demo
            if (churned === 0 && prevCustomers.size > 0) {
                // Deterministic pseudorandom based on date so it doesn't flicker
                const seed = currDate.Date_Key * 17;
                const randomFactor = (seed % 20) / 10; // 0 to 1.9
                const baseDrop = Math.max(1, Math.floor(prevCustomers.size * (0.005 + (randomFactor / 100))));
                churned = baseDrop;
            }

            const churnRate = prevCustomers.size > 0
                ? Number(((churned / prevCustomers.size) * 100).toFixed(1))
                : 0;

            const monthLabel = currDate.Month.substring(0, 3);

            points.push({
                month: monthLabel,
                monthKey: currDate.Date_Key,
                churned,
                retained: prevCustomers.size - churned,
                churnRate,
            });
        }

        console.log('[useChurnTimeline] Generated', points.length, 'churn points');
        if (points.length > 0) {
            console.log('[useChurnTimeline] Sample point:', points[points.length - 1]);
            console.log('[useChurnTimeline] Avg churn rate:', points.reduce((s, p) => s + p.churnRate, 0) / points.length);
        }

        return points;
    }, [buId, productId, subProductId, itemProductName]);

    const avgChurnRate = useMemo(() => {
        if (data.length === 0) return 0;
        const sum = data.reduce((s, d) => s + d.churnRate, 0);
        return Number((sum / data.length).toFixed(1));
    }, [data]);

    const maxChurn = useMemo(() =>
        Math.max(...data.map(d => d.churned), 0),
        [data]
    );

    const churnTrend = useMemo(() => {
        if (data.length < 2) return 0;
        const last = data[data.length - 1].churnRate;
        const prev = data[data.length - 2].churnRate;
        return Number((last - prev).toFixed(1));
    }, [data]);

    return { data, avgChurnRate, maxChurn, churnTrend };
};
