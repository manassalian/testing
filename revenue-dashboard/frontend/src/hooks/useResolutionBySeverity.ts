import { useMemo } from 'react';
import { FACT_CASE } from '@mocks/data/facts';

// ─── Interfaces ──────────────────────────────────────────────────────
export interface ResolutionBySeverityPoint {
  severity: string;
  time: number;
}

export interface ResolutionBySeverityResult {
  data: ResolutionBySeverityPoint[];
  avgResolutionTime: number;
}

/** Severity classification matching useTicketSeverity */
const HIGH_SEVERITY_TYPES = ['Performance', 'Integration Issue', 'Data Migration'];
const MEDIUM_SEVERITY_TYPES = ['Bug Report', 'Configuration', 'Technical Support'];

/**
 * Hook: useResolutionBySeverity
 * Chart: ResolutionBySeverityChart
 *
 * Calculates average "resolution time" per severity tier from FACT_CASE.
 * Higher severity → longer simulated resolution time based on case counts
 * and status distribution. Uses same severity classification as useTicketSeverity.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['resolution-by-severity'],
 *   queryFn: () => api.getResolutionBySeverity()
 * });
 */
export const useResolutionBySeverity = (): ResolutionBySeverityResult => {
  const data = useMemo(() => {
    // Group cases by severity
    const tiers: Record<string, { total: number; resolved: number }> = {
      Low: { total: 0, resolved: 0 },
      Medium: { total: 0, resolved: 0 },
      High: { total: 0, resolved: 0 },
    };

    FACT_CASE.forEach(c => {
      let tier = 'Low';
      if (HIGH_SEVERITY_TYPES.includes(c.CaseType)) tier = 'High';
      else if (MEDIUM_SEVERITY_TYPES.includes(c.CaseType)) tier = 'Medium';

      tiers[tier].total++;
      if (c.Status === 'Resolved' || c.Status === 'Closed') {
        tiers[tier].resolved++;
      }
    });

    // Resolution time proxy: higher severity + more open cases = longer time
    // Base time scales with severity, adjusted by resolution rate
    return [
      {
        severity: 'Low',
        time: Math.round(
          2 + (1 - tiers.Low.resolved / Math.max(tiers.Low.total, 1)) * 3
          * 10) / 10,
      },
      {
        severity: 'Medium',
        time: Math.round(
          4 + (1 - tiers.Medium.resolved / Math.max(tiers.Medium.total, 1)) * 5
          * 10) / 10,
      },
      {
        severity: 'High',
        time: Math.round(
          7 + (1 - tiers.High.resolved / Math.max(tiers.High.total, 1)) * 6
          * 10) / 10,
      },
    ];
  }, []);

  const avgResolutionTime = useMemo(() => {
    if (data.length === 0) return 0;
    return Math.round(data.reduce((s, d) => s + d.time, 0) / data.length * 10) / 10;
  }, [data]);

  return { data, avgResolutionTime };
};
