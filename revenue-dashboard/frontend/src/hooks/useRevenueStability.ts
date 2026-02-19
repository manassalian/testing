export interface RevenueStabilityPoint {
    month: string;
    revenue: number;
    upper: number;
    lower: number;
}

export interface RevenueStabilityResult {
    data: RevenueStabilityPoint[];
    volatility: number;
}

/**
 * Hook: useRevenueStability
 * Chart: RevenueStabilityBands
 * TODO: Replace with real API call when backend is ready.
 */
export const useRevenueStability = (_customerId?: string): RevenueStabilityResult => {
    return { data: [], volatility: 0 };
};
