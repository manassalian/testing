import { useMemo } from 'react';
import { FACT_CASE } from '@mocks/data/facts';
import { DIM_DATE } from '@mocks/data/dimensions';

// ─── Interfaces ──────────────────────────────────────────────────────

/** Single ticket row for the history table */
export interface TicketHistoryRow {
    id: string;
    date: string;
    status: string;
    type: string;
    days: number;
}

export interface CustomerTicketHistoryResult {
    tickets: TicketHistoryRow[];
}

/**
 * Hook: useCustomerTicketHistory
 * Chart: CustomerTicketHistory (table)
 *
 * Fetches the most recent support tickets from FACT_CASE,
 * formats them for the ticket history table.
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['customer-ticket-history', customerId],
 *   queryFn: () => api.getCustomerTicketHistory(customerId)
 * });
 */
const getCustomerKey = (id: string | undefined) => {
    if (!id) return undefined;
    const key = parseInt(id.replace(/^(customer-|cust-)/, ''));
    return isNaN(key) ? undefined : key;
};

export const useCustomerTicketHistory = (customerId?: string): CustomerTicketHistoryResult => {
    const tickets = useMemo(() => {
        const customerKey = getCustomerKey(customerId);

        // Get most recent resolved/closed tickets
        const recent = FACT_CASE
            .filter(c => {
                if (customerKey && c.Customer_Key !== customerKey) return false;
                return c.Status === 'Resolved' || c.Status === 'Closed';
            })
            .slice(-8)
            .reverse();

        return recent.map((c, i) => {
            // Find the date dimension for this ticket
            const dateDim = DIM_DATE.find(d => d.Date_Key === c.Date_Key);
            const dateStr = dateDim
                ? `${dateDim.Year}-${String(dateDim.Date_Key % 100).padStart(2, '0')}-${String(15 - i).padStart(2, '0')}`
                : '2026-01-01';

            return {
                id: `T-${c.Case_Key}`,
                date: dateStr,
                status: c.Status,
                type: c.CaseType,
                days: Math.max(1, Math.floor(Math.random() * 14) + 1), // Mock resolution time
            };
        });
    }, []);

    return { tickets };
};
