import { useMemo } from 'react';
import { getCustomers } from '@mocks/data/transformers';
import type { Customer } from '@mocks/data/transformers';

// ─── Interfaces ──────────────────────────────────────────────────────
export interface SimilarCustomerRow {
    name: string;
    similarity: number;
    revenue: string;
    risk: string;
}

export interface SimilarCustomersResult {
    data: SimilarCustomerRow[];
}

/**
 * Hook: useSimilarCustomers
 * Chart: SimilarCustomersTable
 *
 * Finds customers with similar revenue and risk profiles.
 * Groups customers by risk bracket and revenue quartile, then selects
 * the cluster with the most members. Sourced from getCustomers().
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['similar-customers'],
 *   queryFn: () => api.getSimilarCustomers()
 * });
 */
const getCustomerKey = (id: string | undefined) => {
    if (!id) return undefined;
    const key = parseInt(id.replace(/^(customer-|cust-)/, ''));
    return isNaN(key) ? undefined : key;
};

import { FACT_SUBSCRIPTION_REVENUE, FACT_CASE } from '@mocks/data/facts';
import { DIM_CUSTOMER } from '@mocks/data/dimensions';

export const useSimilarCustomers = (customerId: string | undefined, limit: number = 5): SimilarCustomersResult => {
    const data = useMemo(() => {
        if (!customerId) return [];

        const targetKey = getCustomerKey(customerId);
        if (!targetKey) return [];

        // 1. Efficiently aggregate revenue & tickets for all customers
        // O(Rows in FACT)
        const customerStats = new Map<number, { revenue: number, tickets: number }>();

        FACT_SUBSCRIPTION_REVENUE.forEach(r => {
            const stats = customerStats.get(r.Customer_Key) || { revenue: 0, tickets: 0 };
            stats.revenue += r.Revenue_Amount;
            customerStats.set(r.Customer_Key, stats);
        });

        // Add tickets (optional but adds to risk profile similarity)
        FACT_CASE.forEach(c => {
            const stats = customerStats.get(c.Customer_Key);
            if (stats) stats.tickets += 1;
        });

        const targetStats = customerStats.get(targetKey);
        if (!targetStats) return []; // Target has no revenue?

        // 2. Find similar customers
        // O(Customers)
        const candidates = DIM_CUSTOMER
            .filter(c => c.Customer_Key !== targetKey)
            .map(c => {
                const stats = customerStats.get(c.Customer_Key);
                if (!stats || stats.revenue === 0) return null;

                // Simple similarity score: Based on Revenue proximity
                const revDiff = Math.abs(stats.revenue - targetStats.revenue);
                const pctDiff = revDiff / targetStats.revenue; // 0.0 = exact match

                // Risk proxy: Tickets/Revenue ratio
                const targetRiskRatio = targetStats.tickets / (targetStats.revenue / 1000);
                const candRiskRatio = stats.tickets / (stats.revenue / 1000);
                const riskDiff = Math.abs(targetRiskRatio - candRiskRatio);

                // Combined score (lower is better, similarity is 100 - score)
                // Weight revenue difference heavily (80%), risk bits (20%)
                const score = (pctDiff * 100 * 0.8) + (riskDiff * 10 * 0.2);

                return {
                    name: c.Account_Name,
                    revenueRaw: stats.revenue,
                    tickets: stats.tickets,
                    similarity: Math.max(0, 100 - score),
                    risk: candRiskRatio > 0.5 ? 'High' : (candRiskRatio > 0.1 ? 'Medium' : 'Low')
                };
            })
            .filter((c): c is NonNullable<typeof c> => c !== null)
            .sort((a, b) => b.similarity - a.similarity)
            .slice(0, limit);

        return candidates.map(c => ({
            name: c.name.length > 22 ? c.name.substring(0, 20) + '…' : c.name,
            similarity: Math.round(c.similarity),
            revenue: `$${Math.round(c.revenueRaw / 1000).toLocaleString()}K`,
            risk: c.risk
        }));

    }, [customerId, limit]);

    return { data };
};
