export interface ItemRevenueTrendPoint {
    month: string;
    revenue: number;
}

export interface ItemRevenueTrendResult {
    data: ItemRevenueTrendPoint[];
    growth: number;
}

/**
 * Hook: useItemRevenueTrend
 * Chart: Area Chart in KPI
 * TODO: Replace with real API call when backend is ready.
 */
export const useItemRevenueTrend = (_itemName?: string | null): ItemRevenueTrendResult => {
    return { data: [], growth: 0 };
};
