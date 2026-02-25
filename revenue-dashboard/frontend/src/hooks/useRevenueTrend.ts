import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE as MOCK_REVENUE } from '@mocks/data/facts';
import { DIM_DATE, DIM_PRODUCT } from '@mocks/data/dimensions';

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
 */
export const useRevenueTrend = (params: {
    buId?: string | null;
    productId?: string | null;
    subProductId?: string | null;
    itemProductName?: string | null;
} = {}): RevenueTrendResult => {
    const { buId, productId, subProductId, itemProductName } = params;

    const data = useMemo(() => {
        // 2. Resolve Product Keys based on scope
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

        const result = recentDates.map(date => {
            const revenue = MOCK_REVENUE.filter(r => {
                const dateMatch = r.Date_Key === date.Date_Key;
                const productMatch = !relevantKeys || relevantKeys.has(r.Product_Key);
                return dateMatch && productMatch;
            }).reduce((acc, curr) => acc + curr.Revenue_Amount, 0);

            return {
                month: date.Month.substring(0, 3),
                revenue: Math.round(revenue / 1000) // Scale to K for consistency
            };
        });

        // Debug: Only log for portfolio level (no filters)
        if (!buId && !productId && !subProductId && !itemProductName) {
            console.log('🔍 [useRevenueTrend PORTFOLIO]');
            console.log('  Total MOCK_REVENUE records:', MOCK_REVENUE.length);
            console.log('  Sample revenue amounts:', MOCK_REVENUE.slice(0, 3).map(r => r.Revenue_Amount));
            console.log('  Result data:', result.map(r => `${r.month}: $${r.revenue}k`));
        }

        return result;
    }, [buId, productId, subProductId, itemProductName]);

    const growth = useMemo(() => {
        if (data.length < 2) return 0;
        const last = data[data.length - 1].revenue;
        const first = data[0].revenue;
        return first > 0 ? Number(((last - first) / first * 100).toFixed(1)) : 0;
    }, [data]);

    const avgRevenue = useMemo(() => {
        if (data.length === 0) return 0;
        const sum = data.reduce((acc, d) => acc + d.revenue, 0);
        return Math.round(sum / data.length);
    }, [data]);

    return { data, growth, avgRevenue };
};
