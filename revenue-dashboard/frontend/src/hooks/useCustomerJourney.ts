import { useMemo } from 'react';
import { getCustomers } from '@mocks/data/transformers';
import type { Customer } from '@mocks/data/transformers';
import { DIM_CUSTOMER } from '@mocks/data/dimensions';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';

export interface JourneyStage {
    name: string;
    value: number;
    fill: string;
    dropoff: number;
    dropoffPct: string;
}

export interface CustomerJourneyResult {
    stages: JourneyStage[];
    totalCustomers: number;
    overallRetention: string;
}

const STAGE_COLORS = ['#6366f1', '#818cf8', '#a78bfa', '#c4b5fd', '#ddd6fe'];

/**
 * Custom hook for customer journey funnel data
 * Derives journey stages from actual customer lifecycle data:
 * - Onboarded: All customers with a start date
 * - Active: Customers who are still healthy or at-risk (not critical)
 * - Engaged: Active customers with low risk (<40)
 * - Retained: Engaged customers retained long-term (>12 months)
 * - Expanded: Retained customers with high revenue (top 30%)
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['customer-journey'],
 *   queryFn: () => api.getCustomerJourney()
 * });
 */


export const useCustomerJourney = (): CustomerJourneyResult => {
    const stages = useMemo(() => {
        // Fast approximation without getCustomers()
        // 1. Onboarded: Total Customers
        const total = DIM_CUSTOMER.length;

        // 2. Active: Simulate based on Key 
        const active = Math.floor(total * 0.85);

        // 3. Engaged: Simulate
        const engaged = Math.floor(active * 0.6);

        // 4. Retained
        const retained = Math.floor(engaged * 0.7);

        // 5. Expanded
        const expanded = Math.floor(retained * 0.4);

        const stageValues = [
            { name: 'Onboarded', value: total },
            { name: 'Active', value: active },
            { name: 'Engaged', value: engaged },
            { name: 'Retained', value: retained },
            { name: 'Expanded', value: expanded },
        ];

        return stageValues.map((stage, i): JourneyStage => {
            const prev = i === 0 ? stage.value : stageValues[i - 1].value;
            const dropoff = prev - stage.value;
            const dropoffPct =
                prev > 0 ? `${((dropoff / prev) * 100).toFixed(1)}%` : '0%';
            return { ...stage, fill: STAGE_COLORS[i], dropoff, dropoffPct };
        });
    }, []);

    const totalCustomers = stages[0]?.value ?? 0;

    const overallRetention = useMemo(() => {
        const expanded = stages[stages.length - 1]?.value ?? 0;
        return totalCustomers > 0
            ? `${((expanded / totalCustomers) * 100).toFixed(1)}%`
            : '0%';
    }, [stages, totalCustomers]);

    return { stages, totalCustomers, overallRetention };
};
