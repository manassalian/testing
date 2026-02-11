import { useMemo } from 'react';
import { getCustomers as getMockCustomers } from '@mocks/data/transformers';

interface ChurnRiskData {
    name: string;
    value: number;
    color: string;
    label: string;
}

interface ChurnRiskResult {
    data: ChurnRiskData[];
    totalCustomers: number;
    highRiskCount: number;
}

/**
 * Custom hook for churn risk distribution data
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['churn-risk'],
 *   queryFn: () => api.getChurnRisk()
 * });
 */
export const useChurnRisk = (): ChurnRiskResult => {
    const data = useMemo(() => {
        const customers = getMockCustomers();
        const riskCounts = { Low: 0, Medium: 0, High: 0, Critical: 0 };

        customers.forEach((c: any) => {
            if (c.riskScore < 30) riskCounts.Low++;
            else if (c.riskScore < 60) riskCounts.Medium++;
            else if (c.riskScore < 85) riskCounts.High++;
            else riskCounts.Critical++;
        });

        return [
            { name: 'Low', value: riskCounts.Low, color: '#3b82f6', label: 'Low Risk' },
            { name: 'Medium', value: riskCounts.Medium, color: '#60a5fa', label: 'Medium' },
            { name: 'High', value: riskCounts.High, color: '#f97316', label: 'High Risk' },
            { name: 'Critical', value: riskCounts.Critical, color: '#be123c', label: 'Critical' }
        ];
    }, []);

    const totalCustomers = useMemo(() =>
        data.reduce((sum, item) => sum + item.value, 0),
        [data]
    );

    const highRiskCount = useMemo(() =>
        data.filter(d => d.name === 'High' || d.name === 'Critical')
            .reduce((sum, d) => sum + d.value, 0),
        [data]
    );

    return { data, totalCustomers, highRiskCount };
};
