import { useMemo } from 'react';
import { FACT_CASE } from '@mocks/data/facts';
import { DIM_DATE } from '@mocks/data/dimensions';

// ─── Interfaces ──────────────────────────────────────────────────────
export interface TicketTrendPoint {
  month: string;
  tickets: number;
}

export interface TicketTrendsResult {
  data: TicketTrendPoint[];
  totalTickets: number;
  trend: number;
}

/**
 * Hook: useTicketTrends
 * Chart: TicketTrendsLine
 *
 * Counts tickets opened per month from FACT_CASE for the last 12 months.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['ticket-trends'],
 *   queryFn: () => api.getTicketTrends()
 * });
 */
export const useTicketTrends = (): TicketTrendsResult => {
  const data = useMemo(() => {
    const recentDates = DIM_DATE.slice(-12);

    return recentDates.map(date => ({
      month: `${date.Month.substring(0, 3)}`,
      tickets: FACT_CASE.filter(c => c.Date_Key === date.Date_Key).length,
    }));
  }, []);

  const totalTickets = useMemo(() =>
    data.reduce((s, d) => s + d.tickets, 0),
    [data]
  );

  const trend = useMemo(() => {
    if (data.length < 2) return 0;
    const first = data[0].tickets;
    const last = data[data.length - 1].tickets;
    return first > 0 ? Math.round(((last - first) / first) * 100) : 0;
  }, [data]);

  return { data, totalTickets, trend };
};
