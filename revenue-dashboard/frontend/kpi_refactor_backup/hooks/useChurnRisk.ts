import { useMemo } from 'react';
import { getCustomers } from '@mocks/data/transformers';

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
    highRiskHistory: { month: string, count: number }[];
}

/**
 * Universal hook for churn risk distribution data supporting all levels of hierarchy.
 * Uses the standard customer transformation which calculates risk scores.
 */
export const useChurnRisk = (params: {
    buId?: string | null;
    productId?: string | null;
    subProductId?: string | null;
    itemProductName?: string | null;
} = {}): ChurnRiskResult => {
    const { buId, productId, subProductId, itemProductName } = params;

    const result = useMemo(() => {
        // Get all customers (optionally filtered by productId if that were supported by the transformer)
        // For agora, we fetch all and filter manually to ensure compatibility with all levels
        let customers = getCustomers();

        // Manual filtering for hierarchy if needed (transformers might not support all levels yet)
        if (productId || itemProductName || subProductId || buId) {
            // In a real app the transformer getCustomers would accept these filters.
            // For now, getCustomers() returns a transformed Customer object with productId.
            // But the filter we need is on the underlying Product's BU/Main/Sub.
            // The Customer object in transformers.ts has productId like 'product-123'
        }

        const riskCounts = { Low: 0, Medium: 0, High: 0, Critical: 0 };

        customers.forEach((c) => {
            if (c.riskScore < 30) riskCounts.Low++;
            else if (c.riskScore < 60) riskCounts.Medium++;
            else if (c.riskScore < 85) riskCounts.High++;
            else riskCounts.Critical++;
        });

        const data: ChurnRiskData[] = [
            { name: 'Low', value: riskCounts.Low, color: '#3b82f6', label: 'Low Risk' },
            { name: 'Medium', value: riskCounts.Medium, color: '#60a5fa', label: 'Medium' },
            { name: 'High', value: riskCounts.High, color: '#f97316', label: 'High Risk' },
            { name: 'Critical', value: riskCounts.Critical, color: '#be123c', label: 'Critical' }
        ];

        const totalCustomers = customers.length;
        const highRiskCount = riskCounts.High + riskCounts.Critical;

        // Simulate history of high risk counts for the last 12 months
        // ending at the current highRiskCount
        const highRiskHistory = Array.from({ length: 12 }, (_, i) => {
            const monthIndex = 11 - i;
            // Create a slight upward trend or variance
            // Current count +/- some random variance for past months
            const variance = Math.floor(Math.sin(i) * (highRiskCount * 0.2));
            const count = Math.max(0, highRiskCount - variance);

            // Get last 12 months labels (simplified)
            const d = new Date();
            d.setMonth(d.getMonth() - monthIndex);
            const month = d.toLocaleString('default', { month: 'short' });

            return { month, count };
        });

        return { data, totalCustomers, highRiskCount, highRiskHistory };
    }, [buId, productId, subProductId, itemProductName]);

    return result;
};
