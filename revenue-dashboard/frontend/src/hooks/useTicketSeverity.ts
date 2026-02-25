import { useMemo } from 'react';
import { FACT_CASE } from '@mocks/data/facts';

// ─── Interfaces ──────────────────────────────────────────────────────
export interface TicketSeveritySlice {
  name: string;
  value: number;
  color: string;
}

export interface TicketSeverityResult {
  data: TicketSeveritySlice[];
  totalCases: number;
}

/** Severity classification based on CaseType */
const HIGH_SEVERITY_TYPES = ['Performance', 'Integration Issue', 'Data Migration'];
const MEDIUM_SEVERITY_TYPES = ['Bug Report', 'Configuration', 'Technical Support'];

/**
 * Hook: useTicketSeverity
 * Chart: TicketSeverityDonut
 *
 * Classifies tickets into Low/Medium/High severity based on CaseType
 * from FACT_CASE.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['ticket-severity'],
 *   queryFn: () => api.getTicketSeverity()
 * });
 */
export const useTicketSeverity = (): TicketSeverityResult => {
  const data = useMemo(() => {
    let low = 0, medium = 0, high = 0;

    FACT_CASE.forEach(c => {
      if (HIGH_SEVERITY_TYPES.includes(c.CaseType)) high++;
      else if (MEDIUM_SEVERITY_TYPES.includes(c.CaseType)) medium++;
      else low++;
    });

    return [
      { name: 'Low', value: low, color: '#10b981' },
      { name: 'Medium', value: medium, color: '#f59e0b' },
      { name: 'High', value: high, color: '#ef4444' },
    ];
  }, []);

  const totalCases = useMemo(() =>
    data.reduce((s, d) => s + d.value, 0),
    [data]
  );

  return { data, totalCases };
};
