export interface CustomerRevenueTimelinePoint {
    month: string;
    revenue: number;
}

export interface CustomerRevenueTimelineResult {
    data: CustomerRevenueTimelinePoint[];
    growth: number;
}

export const useCustomerRevenueTimeline = (_customerId?: string): CustomerRevenueTimelineResult => {
    return { data: [], growth: 0 };
};
