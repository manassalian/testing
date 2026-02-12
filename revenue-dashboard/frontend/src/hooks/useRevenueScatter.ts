import { useMemo } from 'react';
import { getCustomers as getMockCustomers } from '@mocks/data/transformers';

export interface RevenueScatterDataPoint {
    x: number;
    y: number;
    name: string;
    revenue: number;
    risk: 'critical' | 'high' | 'medium' | 'low';
    quadrant: 'protect' | 'grow' | 'monitor' | 'maintain';
}

interface RevenueScatterResult {
    data: RevenueScatterDataPoint[];
    avgRevenue: number;
    avgChurn: number;
}

/**
 * Universal hook for revenue vs churn scatter data.
 * Fully data-driven using the standard customer transformers.
 */
export const useRevenueScatter = (params: {
    buId?: string | null;
    productId?: string | null;
} = {}): RevenueScatterResult => {
    const data = useMemo(() => {
        const customers = getMockCustomers();

        // Calculate thresholds (median values for quadrants)
        const revenues = customers.map(c => c.revenue / 1000000);
        const churnProbs = customers.map(c => c.churnProbability);

        const sortedRevenues = [...revenues].sort((a, b) => a - b);
        const sortedChurns = [...churnProbs].sort((a, b) => a - b);

        const medianRevenue = sortedRevenues[Math.floor(sortedRevenues.length / 2)] || 0;
        const medianChurn = sortedChurns[Math.floor(sortedChurns.length / 2)] || 0;

        return customers.map((c) => {
            const revMillion = c.revenue / 1000000;
            const churn = c.churnProbability;

            // Determine risk level based on status
            const risk = c.status === 'critical' ? 'critical' : (c.status === 'at-risk' ? 'high' : 'low');

            // Determine strategic quadrant
            let quadrant: 'protect' | 'grow' | 'monitor' | 'maintain';
            if (revMillion > medianRevenue && churn > medianChurn) quadrant = 'protect';
            else if (revMillion > medianRevenue && churn <= medianChurn) quadrant = 'grow';
            else if (revMillion <= medianRevenue && churn > medianChurn) quadrant = 'monitor';
            else quadrant = 'maintain';

            return {
                x: revMillion,
                y: churn,
                name: c.name,
                revenue: c.revenue,
                risk: risk as any,
                quadrant
            };
        });
    }, []);

    const avgRevenue = useMemo(() => {
        if (data.length === 0) return 0;
        const sum = data.reduce((acc, d) => acc + d.x, 0);
        return sum / data.length;
    }, [data]);

    const avgChurn = useMemo(() => {
        if (data.length === 0) return 0;
        const sum = data.reduce((acc, d) => acc + d.y, 0);
        return sum / data.length;
    }, [data]);

    return { data, avgRevenue, avgChurn };
};
