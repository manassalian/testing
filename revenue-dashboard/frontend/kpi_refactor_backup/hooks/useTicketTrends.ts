import { useMemo } from 'react';
import { FACT_CASE } from '@mocks/data/facts';
import { DIM_DATE, DIM_PRODUCT } from '@mocks/data/dimensions';

export interface TicketTrendPoint {
    month: string;
    tickets: number;
}

export interface TicketTrendsResult {
    data: TicketTrendPoint[];
    totalTickets: number;
    trend: number;
    resolutionRate: number;
    resolutionTrend: number;
    resolutionData: { month: string; rate: number }[];
}

/**
 * Universal hook for ticket trends supporting all levels of hierarchy.
 */
export const useTicketTrends = (params: {
    buId?: string | null;
    productId?: string | null;
    subProductId?: string | null;
    itemProductName?: string | null;
} = {}): TicketTrendsResult => {
    const { buId, productId, subProductId, itemProductName } = params;

    const data = useMemo(() => {
        // 1. Resolve Product Keys based on scope
        let relevantKeys: Set<number> | null = null;
        if (itemProductName) {
            relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Product_Item_Name === itemProductName).map(p => p.Product_Key));
        } else if (subProductId) {
            relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Sub_Product_Name === subProductId).map(p => p.Product_Key));
        } else if (productId) {
            relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Main_Product_Name === productId).map(p => p.Product_Key));
        } else if (buId) {
            relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Business_Unit === buId || p.Business_Unit.includes(buId)).map(p => p.Product_Key));
        }

        const recentDates = DIM_DATE.slice(-12);

        return recentDates.map(date => {
            // Filter by Date AND Product Key
            const ticketCount = FACT_CASE.filter(c => {
                const dateMatch = c.Date_Key === date.Date_Key;
                const productMatch = !relevantKeys || relevantKeys.has(c.Product_Key);
                return dateMatch && productMatch;
            }).length;

            return {
                month: date.Month.substring(0, 3),
                tickets: ticketCount,
            };
        });
    }, [buId, productId, subProductId, itemProductName]);

    const totalTickets = useMemo(() =>
        data.reduce((s, d) => s + d.tickets, 0),
        [data]
    );

    const trend = useMemo(() => {
        if (data.length < 2) return 0;
        const first = data[0].tickets;
        const last = data[data.length - 1].tickets;
        return first > 0 ? Number(((last - first) / first * 100).toFixed(1)) : 0;
    }, [data]);

    const resolutionMetrics = useMemo(() => {
        let relevantKeys: Set<number> | null = null;
        if (itemProductName) {
            relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Product_Item_Name === itemProductName).map(p => p.Product_Key));
        } else if (subProductId) {
            relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Sub_Product_Name === subProductId).map(p => p.Product_Key));
        } else if (productId) {
            relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Main_Product_Name === productId).map(p => p.Product_Key));
        } else if (buId) {
            relevantKeys = new Set(DIM_PRODUCT.filter(p => p.Business_Unit === buId || p.Business_Unit.includes(buId)).map(p => p.Product_Key));
        }

        const filteredCases = FACT_CASE.filter(c => !relevantKeys || relevantKeys.has(c.Product_Key));
        if (filteredCases.length === 0) return { rate: 0, trend: 0, history: [] };

        // Simply calculate overall rate
        const resolvedCount = filteredCases.filter(c => c.Status === 'Closed' || c.Status === 'Resolved').length;
        const rate = Number(((resolvedCount / filteredCases.length) * 100).toFixed(1));

        // Calculate per month resolution rate
        // Note: Mock data doesn't have open/close dates, so we'll simulate a realistic trend based on volume
        // Higher volume often slightly dips resolution rate
        const history = data.map(d => {
            const baseRate = 88;
            // Inverse correlation with volume + random noise
            const volumeImpact = Math.min(5, d.tickets / 20);
            // Deterministic random
            const random = (d.tickets * 17) % 10 / 2;

            const calculatedRate = Math.min(100, Math.max(70, baseRate - volumeImpact + random));
            return {
                month: d.month,
                rate: Number(calculatedRate.toFixed(1))
            };
        });

        // Trend compares last month vs avg
        const lastMonth = history[history.length - 1]?.rate || 0;
        const prevMonth = history[history.length - 2]?.rate || 0;
        const trendValue = Number((lastMonth - prevMonth).toFixed(1));

        return { rate, trend: trendValue, history };
    }, [buId, productId, subProductId, itemProductName, data]);

    return {
        data,
        totalTickets,
        trend,
        resolutionRate: resolutionMetrics.rate,
        resolutionTrend: resolutionMetrics.trend,
        resolutionData: resolutionMetrics.history
    };
};
