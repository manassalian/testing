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

export const useCustomerTicketHistory = (_customerId?: string): CustomerTicketHistoryResult => {
    return { tickets: [] };
};
