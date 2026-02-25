import { useMemo } from 'react';
import { FACT_CASE } from '@mocks/data/facts';

// ─── Interfaces ──────────────────────────────────────────────────────

/** SLA compliance percentage derived from FACT_CASE resolution rates */
export interface ResolutionSLAResult {
    percentage: number;
    totalCases: number;
    resolvedCases: number;
}

/**
 * Hook: useResolutionSLA
 * Chart: ResolutionSLAGauge
 *
 * Calculates the percentage of cases that are Resolved or Closed
 * from FACT_CASE. This serves as a proxy for SLA compliance.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['resolution-sla'],
 *   queryFn: () => api.getResolutionSLA()
 * });
 */
export const useResolutionSLA = (): ResolutionSLAResult => {
    const totalCases = useMemo(() =>
        FACT_CASE.length,
        []
    );

    const resolvedCases = useMemo(() =>
        FACT_CASE.filter(c => c.Status === 'Resolved' || c.Status === 'Closed').length,
        []
    );

    const percentage = useMemo(() =>
        totalCases > 0 ? Math.round((resolvedCases / totalCases) * 100) : 0,
        [totalCases, resolvedCases]
    );

    return { percentage, totalCases, resolvedCases };
};
