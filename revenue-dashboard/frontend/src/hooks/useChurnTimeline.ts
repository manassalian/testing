export interface ChurnTimelinePoint {
    month: string;
    monthKey: number;
    churned: number;
    retained: number;
    churnRate: number;
}

export interface ChurnTimelineResult {
    data: ChurnTimelinePoint[];
    avgChurnRate: number;
    maxChurn: number;
    churnTrend: number;
}

/**
 * Universal hook for customer churn timeline supporting all levels of hierarchy.
 * TODO: Replace with real API call when backend is ready.
 */
export const useChurnTimeline = (_params: {
    buId?: string | null;
    productId?: string | null;
    subProductId?: string | null;
    itemProductName?: string | null;
} = {}): ChurnTimelineResult => {
    return { data: [], avgChurnRate: 0, maxChurn: 0, churnTrend: 0 };
};
