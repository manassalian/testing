import { useMemo } from 'react';
import { FACT_CASE } from '@mocks/data/facts';

// ─── Interfaces ──────────────────────────────────────────────────────

/** Intervention action effectiveness */
export interface ActionImpactPoint {
    action: string;
    impact: number;
}

export interface ActionImpactResult {
    data: ActionImpactPoint[];
    bestAction: string;
}

/**
 * Hook: useActionImpact
 * Chart: ActionImpactBar
 *
 * Measures intervention effectiveness by analyzing resolution rates
 * per CaseType from FACT_CASE. Higher resolution rate implies the
 * intervention (mapped from case type) is more effective.
 *
 * CaseType → Action mapping:
 * - Billing Question → Discount
 * - User Training   → Training
 * - Technical Support / Bug Report → Support
 * - Feature Request  → Feature
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['action-impact'],
 *   queryFn: () => api.getActionImpact()
 * });
 */
export const useActionImpact = (): ActionImpactResult => {
    const data = useMemo(() => {
        // Map case types to intervention categories
        const actionMap: Record<string, string> = {
            'Billing Question': 'Discount',
            'User Training': 'Training',
            'Technical Support': 'Support',
            'Bug Report': 'Support',
            'Feature Request': 'Feature',
            'General Inquiry': 'Support',
            'Configuration': 'Training',
            'Integration Issue': 'Support',
            'Performance': 'Feature',
            'Data Migration': 'Support',
        };

        // Track total and resolved per action
        const stats = new Map<string, { total: number; resolved: number }>();

        FACT_CASE.forEach(c => {
            const action = actionMap[c.CaseType] ?? 'Support';
            const existing = stats.get(action) ?? { total: 0, resolved: 0 };
            existing.total++;
            if (c.Status === 'Resolved' || c.Status === 'Closed') existing.resolved++;
            stats.set(action, existing);
        });

        // Convert to impact score (resolution rate × weight for case volume)
        return [...stats.entries()]
            .map(([action, s]) => ({
                action,
                impact: Math.round((s.resolved / Math.max(s.total, 1)) * 100),
            }))
            .sort((a, b) => b.impact - a.impact);
    }, []);

    const bestAction = useMemo(() =>
        data[0]?.action ?? 'N/A',
        [data]
    );

    return { data, bestAction };
};
