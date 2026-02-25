import { useMemo } from 'react';
import { getCustomers } from '@mocks/data/transformers';
import type { Customer } from '@mocks/data/transformers';

// ─── Interfaces ──────────────────────────────────────────────────────

/** Churn risk segmentation slice for donut chart */
export interface ChurnRiskSegmentSlice {
    name: string;
    value: number;
    color: string;
}

export interface ChurnRiskSegmentationResult {
    data: ChurnRiskSegmentSlice[];
    totalCustomers: number;
}

/** Color palette for risk tiers */
const SEGMENT_COLORS: Record<string, string> = {
    Low: '#10b981',
    Medium: '#f59e0b',
    High: '#ef4444',
};

/**
 * Hook: useChurnRiskSegmentation
 * Chart: ChurnRiskSegmentation
 *
 * Segments customers into Low / Medium / High churn risk buckets
 * based on churnProbability from getCustomers().
 * - Low:    churnProbability < 30
 * - Medium: 30 ≤ churnProbability < 60
 * - High:   churnProbability ≥ 60
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['churn-risk-segmentation'],
 *   queryFn: () => api.getChurnRiskSegmentation()
 * });
 */
export const useChurnRiskSegmentation = (): ChurnRiskSegmentationResult => {
    const data = useMemo(() => {
        const customers = getCustomers();
        let low = 0, medium = 0, high = 0;

        customers.forEach((c: Customer) => {
            if (c.churnProbability < 30) low++;
            else if (c.churnProbability < 60) medium++;
            else high++;
        });

        return [
            { name: 'Low', value: low, color: SEGMENT_COLORS.Low },
            { name: 'Medium', value: medium, color: SEGMENT_COLORS.Medium },
            { name: 'High', value: high, color: SEGMENT_COLORS.High },
        ];
    }, []);

    const totalCustomers = useMemo(() =>
        data.reduce((s, d) => s + d.value, 0),
        [data]
    );

    return { data, totalCustomers };
};
