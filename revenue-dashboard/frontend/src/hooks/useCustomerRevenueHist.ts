import { useMemo } from 'react';
import { getCustomers } from '@mocks/data/transformers';
import type { Customer } from '@mocks/data/transformers';

// ─── Interfaces ──────────────────────────────────────────────────────
export interface RevenueHistBucket {
    range: string;
    count: number;
}

export interface CustomerRevenueHistResult {
    data: RevenueHistBucket[];
    totalCustomers: number;
}

/**
 * Hook: useCustomerRevenueHist
 * Chart: CustomerRevenueHist
 *
 * Buckets all customers into revenue ranges to create a histogram.
 * Revenue is bucketed in thousands. Sourced from getCustomers() transformer.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['customer-revenue-hist'],
 *   queryFn: () => api.getCustomerRevenueHist()
 * });
 */
export const useCustomerRevenueHist = (): CustomerRevenueHistResult => {
    const data = useMemo(() => {
        const customers = getCustomers();

        // Define buckets (in thousands)
        const buckets = [
            { range: '0-200K', min: 0, max: 200000 },
            { range: '200-500K', min: 200000, max: 500000 },
            { range: '500K-1M', min: 500000, max: 1000000 },
            { range: '1-2M', min: 1000000, max: 2000000 },
            { range: '2M+', min: 2000000, max: Infinity },
        ];

        return buckets.map(bucket => ({
            range: bucket.range,
            count: customers.filter(
                (c: Customer) => c.revenue >= bucket.min && c.revenue < bucket.max
            ).length,
        }));
    }, []);

    const totalCustomers = useMemo(() =>
        data.reduce((s, d) => s + d.count, 0),
        [data]
    );

    return { data, totalCustomers };
};
