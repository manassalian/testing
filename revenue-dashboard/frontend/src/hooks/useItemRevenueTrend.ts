import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_DATE, DIM_PRODUCT } from '@mocks/data/dimensions';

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
 *
 * Fetches revenue trend for a specific Product Item (Stage 4).
 */
export const useItemRevenueTrend = (itemProductName?: string): ItemRevenueTrendResult => {
    const data = useMemo(() => {
        if (!itemProductName) return [];

        // Filter DIM_PRODUCT by Product_Item_Name
        const relevantKeys = new Set(
            DIM_PRODUCT
                .filter(p => p.Product_Item_Name === itemProductName)
                .map(p => p.Product_Key)
        );

        if (relevantKeys.size === 0) return [];

        const recentDates = DIM_DATE.slice(-10);
        const revenueByDate = new Map<number, number>();

        FACT_SUBSCRIPTION_REVENUE.forEach(r => {
            if (relevantKeys.has(r.Product_Key)) {
                revenueByDate.set(r.Date_Key, (revenueByDate.get(r.Date_Key) || 0) + r.Revenue_Amount);
            }
        });

        return recentDates.map(date => {
            return {
                month: `${date.Month.substring(0, 3)}`,
                revenue: Math.round((revenueByDate.get(date.Date_Key) || 0) / 1000), // Thousands
            };
        });
    }, [itemProductName]);

    const growth = useMemo(() => {
        if (data.length < 2) return 0;
        const lastMonth = data[data.length - 1].revenue;
        const prevMonth = data[data.length - 2].revenue;
        if (prevMonth === 0) return 100;
        return Math.round(((lastMonth - prevMonth) / prevMonth) * 1000) / 10;
    }, [data]);

    return { data, growth };
};
