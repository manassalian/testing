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
 * Custom hook for revenue vs churn scatter data
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['revenue-scatter'],
 *   queryFn: () => api.getRevenueScatter()
 * });
 */
export const useRevenueScatter = (): RevenueScatterResult => {
    const data = useMemo(() => {
        const customers = getMockCustomers();

        // Calculate thresholds (median values)
        const revenues = customers.map(c => c.revenue / 1000000);
        const churnProbs = customers.map(c => c.churnProbability);
        const medianRevenue = revenues.sort((a, b) => a - b)[Math.floor(revenues.length / 2)];
        const medianChurn = churnProbs.sort((a, b) => a - b)[Math.floor(churnProbs.length / 2)];

        return customers.slice(0, 50).map((c: any) => {
            const revMillion = c.revenue / 1000000;
            const churn = c.churnProbability;

            // Determine risk level
            let risk: 'critical' | 'high' | 'medium' | 'low';
            if (churn > 70) risk = 'critical';
            else if (churn > 50) risk = 'high';
            else if (churn > 30) risk = 'medium';
            else risk = 'low';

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
                risk,
                quadrant
            };
        });
    }, []);

    const avgRevenue = useMemo(() => {
        const sum = data.reduce((acc, d) => acc + d.x, 0);
        return sum / data.length;
    }, [data]);

    const avgChurn = useMemo(() => {
        const sum = data.reduce((acc, d) => acc + d.y, 0);
        return sum / data.length;
    }, [data]);

    return { data, avgRevenue, avgChurn };
};
