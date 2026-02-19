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

/**
 * Hook: useCustomerJourney
 * Chart: CustomerJourneySankey
 * TODO: Replace with real API call when backend is ready.
 */
export const useCustomerJourney = (_customerId?: string): CustomerJourneyResult => {
    return { stages: [], totalCustomers: 0, overallRetention: '0%' };
};
