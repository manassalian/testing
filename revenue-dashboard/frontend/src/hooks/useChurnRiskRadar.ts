import { useMemo } from 'react';
import { getCustomers } from '@mocks/data/transformers';
import type { Customer } from '@mocks/data/transformers';
import { FACT_CASE, FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_CUSTOMER } from '@mocks/data/dimensions';

// ─── Interfaces ──────────────────────────────────────────────────────

/** Radar axis representing a churn risk factor */
export interface ChurnRiskFactor {
    factor: string;
    value: number;
}

export interface ChurnRiskRadarResult {
    data: ChurnRiskFactor[];
}

/**
 * Hook: useChurnRiskRadar
 * Chart: ChurnRiskRadar
 *
 * Computes average scores across five churn risk dimensions derived
 * from customer data:
 * - Usage:        derived from lastActivityDate recency
 * - Support:      ticket frequency from FACT_CASE
 * - Payment:      revenue consistency (inversely proportional to churnProbability)
 * - Engagement:   inverse of churnProbability
 * - Satisfaction: inverse of riskScore
 *
 * All values are normalized to 0-100 scale.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['churn-risk-radar'],
 *   queryFn: () => api.getChurnRiskRadar()
 * });
 */
// Helper to extract key from ID
// Helper to extract key from ID
const getCustomerKey = (id: string | undefined) => {
    if (!id) return undefined;
    const key = parseInt(id.replace(/^(customer-|cust-)/, ''));
    return isNaN(key) ? undefined : key;
};

export const useChurnRiskRadar = (customerId?: string): ChurnRiskRadarResult => {
    const data = useMemo(() => {
        if (!customerId) return [];
        const customerKey = getCustomerKey(customerId);
        if (customerKey === undefined) return [];

        // 2. Calculate Metrics
        // ---------------------

        let totalRevenue = 0;
        FACT_SUBSCRIPTION_REVENUE.forEach(r => {
            if (r.Customer_Key === customerKey) totalRevenue += r.Revenue_Amount;
        });

        // A. Usage Score (Financial Proxy)
        // Normalized: >50k total revenue = 100.
        // Or >5k Monthly Average = 100.
        // Let's use Monthly Average over tenure.
        const monthsActive = new Set(FACT_SUBSCRIPTION_REVENUE
            .filter(r => r.Customer_Key === customerKey)
            .map(r => r.Date_Key)).size;

        const avgMonthlyRevenue = monthsActive > 0 ? totalRevenue / monthsActive : 0;
        const usageScore = Math.min(100, Math.round((avgMonthlyRevenue / 5000) * 100));

        // B. Support Score (Experience Smoothness)
        // Penalize for tickets. "Bug Report" / "Technical Support" weight more.
        // "User Training" is neutral/positive for engagement, but here we measure "Lack of Problems".
        let supportPenalty = 0;
        const customerCases = FACT_CASE.filter(c => c.Customer_Key === customerKey);

        customerCases.forEach(c => {
            if (['Bug Report', 'Technical Support', 'Performance'].includes(c.CaseType)) {
                supportPenalty += 15;
            } else if (['Billing Question', 'Data Migration'].includes(c.CaseType)) {
                supportPenalty += 10;
            } else {
                supportPenalty += 5;
            }
        });
        const supportScore = Math.max(0, 100 - supportPenalty);

        // C. Payment Score (Financial Stability)
        // Measure variance of monthly revenue.
        // If revenue is flat/growing -> High Score.
        // If declining/volatile -> Low Score.
        // Simple proxy: (Min Month / Max Month) * 100.
        const monthlyRevenues = new Map<number, number>();
        FACT_SUBSCRIPTION_REVENUE
            .filter(r => r.Customer_Key === customerKey)
            .forEach(r => monthlyRevenues.set(r.Date_Key, (monthlyRevenues.get(r.Date_Key) || 0) + r.Revenue_Amount));

        const revenues = Array.from(monthlyRevenues.values());
        const minRev = Math.min(...revenues, 0);
        const maxRev = Math.max(...revenues, 1); // Avoid div/0
        // Stability ratio
        const paymentScore = revenues.length > 0 ? Math.round((minRev / maxRev) * 100) : 100;

        // D. Engagement Score (Activity & Adoption)
        // Boost for "User Training", "Feature Request" tickets (shows interest).
        // Boost for recent activity.
        let engagementPoints = 50; // Base
        const trainingCases = customerCases.filter(c => ['User Training', 'Feature Request'].includes(c.CaseType)).length;
        engagementPoints += (trainingCases * 15);

        // Recency boost
        // Assume current date is last available date in DIM_DATE (or just max key).
        // We lack "Current Date" in logic, but let's assume if they have revenue in the LAST 3 MONTHS, good.
        // We can check max Date_Key.
        const lastRevDate = Math.max(...Array.from(monthlyRevenues.keys()), 0);
        // If lastRevDate is close to max global date?
        // Let's just say if they have > 6 months history, +20.
        if (monthsActive > 6) engagementPoints += 20;
        if (usageScore > 80) engagementPoints += 10; // High usage implies engagement

        const engagementScore = Math.min(100, engagementPoints);

        // E. Satisfaction Score (Derived Composite)
        // Weighted average of Support (experience), Payment (stability), and Engagement.
        // Support is most critical for satisfaction.
        const satisfactionScore = Math.round((supportScore * 0.5) + (paymentScore * 0.3) + (engagementScore * 0.2));

        return [
            { factor: 'Usage', value: usageScore },
            { factor: 'Support', value: supportScore },
            { factor: 'Payment', value: paymentScore },
            { factor: 'Engagement', value: engagementScore },
            { factor: 'Satisfaction', value: satisfactionScore },
        ];
    }, [customerId]);

    return { data };
};
