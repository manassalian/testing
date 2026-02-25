import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_DATE } from '@mocks/data/dimensions';
import { getCustomers } from '@mocks/data/transformers';

// ─── Interfaces ──────────────────────────────────────────────────────
export interface CustomerRevenueTimelinePoint {
    month: string;
    revenue: number;
}

export interface CustomerRevenueTimelineResult {
    data: CustomerRevenueTimelinePoint[];
    growth: number;
}

/**
 * Hook: useCustomerRevenueTimeline
 * Chart: CustomerRevenueTimeline
 *
 * Aggregates monthly total revenue across all customers from
 * FACT_SUBSCRIPTION_REVENUE. Shows last 12 months of revenue trend.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['customer-revenue-timeline'],
 *   queryFn: () => api.getCustomerRevenueTimeline()
 * });
 */
const getCustomerKey = (id: string | undefined) => {
    if (!id) return undefined;
    const key = parseInt(id.replace(/^(customer-|cust-)/, ''));
    return isNaN(key) ? undefined : key;
};

export const useCustomerRevenueTimeline = (customerId?: string): CustomerRevenueTimelineResult => {
    const data = useMemo(() => {
        // Last 12 months of date entries
        const recentDates = DIM_DATE.slice(-12);
        const customerKey = getCustomerKey(customerId);

        return recentDates.map(date => {
            const monthRevenue = FACT_SUBSCRIPTION_REVENUE
                .filter(r => r.Date_Key === date.Date_Key && (!customerKey || r.Customer_Key === customerKey))
                .reduce((sum, r) => sum + r.Revenue_Amount, 0);

            return {
                month: `${date.Month.substring(0, 3)} '${String(date.Year).slice(-2)}`,
                revenue: customerKey
                    ? Math.round(monthRevenue) // Absolute value for single customer
                    : Math.round(monthRevenue / 1000000 * 10) / 10, // Millions for global
            };
        });
    }, [customerId]);

    const growth = useMemo(() => {
        if (data.length < 2) return 0;
        const first = data[0].revenue;
        const last = data[data.length - 1].revenue;
        return first > 0 ? Math.round(((last - first) / first) * 1000) / 10 : 0;
    }, [data]);

    return { data, growth };
};
