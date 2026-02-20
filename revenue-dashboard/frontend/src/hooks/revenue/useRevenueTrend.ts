interface RevenueTrendData {
    month: string;
    revenue: number;
}

interface RevenueTrendResult {
    data: RevenueTrendData[];
    growth: number;
    avgRevenue: number;
}

/**
 * Universal hook for revenue trend data supporting all levels of hierarchy.
 * TODO: Replace with real API call when backend is ready.
 */
export const useRevenueTrend = (_params: {
    divisionName?: string | null;
    buId?: string | null;
    productId?: string | null;
    subProductId?: string | null;
    itemProductName?: string | null;
} = {}): RevenueTrendResult => {
    return { data: [], growth: 0, avgRevenue: 0 };
};
