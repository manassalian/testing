import { useMemo } from 'react';
import { FACT_CASE } from '@mocks/data/facts';
import { DIM_DATE } from '@mocks/data/dimensions';

// ─── Interfaces ──────────────────────────────────────────────────────
export interface TicketTimelineRow {
    id: string;
    status: string;
    start: number;
    duration: number;
    severity: string;
}

export interface TicketTimelineResult {
    tickets: TicketTimelineRow[];
    maxDays: number;
}

/** Map CaseType to a severity label */
const HIGH_TYPES = new Set(['Performance', 'Integration Issue', 'Data Migration']);
const MED_TYPES = new Set(['Bug Report', 'Configuration', 'Technical Support']);

/**
 * Hook: useTicketTimeline
 * Chart: TicketTimelineGantt
 *
 * Picks recent open/in-progress tickets from FACT_CASE and positions
 * them on a timeline. Severity is derived from CaseType.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['ticket-timeline'],
 *   queryFn: () => api.getTicketTimeline()
 * });
 */
export const useTicketTimeline = (): TicketTimelineResult => {
    const tickets = useMemo(() => {
        const dateKeys = DIM_DATE.map(d => d.Date_Key);
        const latestIdx = dateKeys.length - 1;

        // Take recent non-closed tickets, limit to 6 for the Gantt view
        const recent = FACT_CASE
            .filter(c => c.Status !== 'Closed')
            .slice(-8)
            .map(c => {
                const caseIdx = dateKeys.indexOf(c.Date_Key);
                // Position on a 0-14 day scale relative to oldest visible case
                const start = Math.max(0, Math.round((caseIdx / latestIdx) * 10));
                // Duration based on status: open cases last longer
                const duration = c.Status === 'Resolved' ? 3
                    : c.Status === 'In Progress' ? 5
                        : c.Status === 'Pending Customer' ? 4 : 6;

                let severity = 'Low';
                if (HIGH_TYPES.has(c.CaseType)) severity = 'High';
                else if (MED_TYPES.has(c.CaseType)) severity = 'Medium';

                return {
                    id: c.CaseNumber,
                    status: c.Status,
                    start,
                    duration,
                    severity,
                };
            });

        return recent;
    }, []);

    const maxDays = 14;

    return { tickets, maxDays };
};
