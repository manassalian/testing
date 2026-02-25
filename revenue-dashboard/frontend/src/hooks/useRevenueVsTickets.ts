import { useMemo } from 'react';
import { getCustomers } from '@mocks/data/transformers';
import type { Customer } from '@mocks/data/transformers';
import { FACT_CASE } from '@mocks/data/facts';

// ─── Interfaces ──────────────────────────────────────────────────────

/** Revenue vs ticket count for scatter plot */
export interface RevenueVsTicketsPoint {
    revenue: number;
    tickets: number;
    name: string;
}

export interface RevenueVsTicketsResult {
    data: RevenueVsTicketsPoint[];
}

/**
 * Hook: useRevenueVsTickets
 * Chart: RevenueVsTicketsScatter
 *
 * Plots customer revenue against their support ticket count.
 * Revenue from getCustomers(); ticket counts from FACT_CASE
 * (tallied by customer key). Helps identify high-revenue
 * customers with disproportionate support burden.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['revenue-vs-tickets'],
 *   queryFn: () => api.getRevenueVsTickets()
 * });
 */
export const useRevenueVsTickets = (): RevenueVsTicketsResult => {
    const data = useMemo(() => {
        const customers = getCustomers();

        // Count tickets per customer from FACT_CASE
        const ticketCounts = new Map<string, number>();
        FACT_CASE.forEach(c => {
            const key = `customer-${c.Customer_Key}`;
            ticketCounts.set(key, (ticketCounts.get(key) ?? 0) + 1);
        });

        return customers.slice(0, 25).map((c: Customer) => ({
            revenue: Math.round(c.revenue / 1000), // Thousands
            tickets: ticketCounts.get(c.id) ?? 0,
            name: c.name.length > 18 ? c.name.substring(0, 16) + '…' : c.name,
        }));
    }, []);

    return { data };
};
