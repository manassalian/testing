import { useMemo } from 'react';
import { useAuthenticatedQuery } from '../useAuthenticatedQuery';
import { fetchChurnTimeline } from '@/services/churn';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { isDateRangeValid } from '@/utils/dateRange';
import type { ChurnFilter } from '@/services/types/api';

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
    isLoading: boolean;
    error: Error | null;
}

/**
 * Universal hook for customer churn timeline supporting all levels of hierarchy.
 *
 * Returns monthly churn rate data with calculated statistics
 * Supports: Overall, Business Unit, Product, Sub-Product, Product Item levels
 */
export function useChurnTimeline(params?: {
    divisionName?: string | null;
    buId?: string | null;
    productName?: string | null;
    subProductName?: string | null;
    itemProductName?: string | null;
}): ChurnTimelineResult {
    const { divisionName, buId, productName, subProductName, itemProductName } = params || {};

    // Get BU name from store (if buId provided)
    const buName = useSelectedBuStore(state => state.selectedBuName);

    // Get date range from store
    const dateRange = useDateRangeStore(state => state.dateRange);

    // Determine level
    let level: 'overall' | 'business_unit' | 'main_product' | 'sub_product' | 'product_item' = 'overall';
    if (itemProductName) level = 'product_item';
    else if (subProductName) level = 'sub_product';
    else if (productName) level = 'main_product';
    else if (buId) level = 'business_unit';

    // Build filters
    const filters: ChurnFilter = {};
    if (divisionName) {
        filters.Division = [divisionName];
    }
    if (buId && buName) {
        filters.Business_Unit = [buName];
    }
    if (productName) {
        filters.Main_Product_Name = [productName];
    }
    if (subProductName) {
        filters.Sub_Product_Name = [subProductName];
    }
    if (itemProductName) {
        filters.Product_Item_Name = [itemProductName];
    }
    if (dateRange.startMonth && dateRange.endMonth) {
        filters.Churn_Month = [dateRange.startMonth, dateRange.endMonth];
    }

    const { data: rawData, isLoading, error } = useAuthenticatedQuery({
        queryKey: [
            'churn-timeline',
            level,
            divisionName,
            buId,
            productName,
            subProductName,
            itemProductName,
            dateRange.startMonth,
            dateRange.endMonth
        ],
        queryFn: async () => {
            if (import.meta.env.DEV) {
                console.log('[useChurnTimeline] 🔵 Fetching timeline for level:', level, 'with filters:', filters);
            }

            // ✅ FIXED: Always pass filters (including date range)
            // This ensures date filtering is applied consistently
            const result = await fetchChurnTimeline(level, filters);

            if (import.meta.env.DEV) {
                console.log('[useChurnTimeline] ✅ Received data:', result);
            }

            return result;
        },
        enabled: isDateRangeValid(dateRange),
    });

    // Transform and calculate statistics
    const { data, avgChurnRate, maxChurn, churnTrend } = useMemo(() => {
        if (!rawData || !Array.isArray(rawData) || rawData.length === 0) {
            return { data: [], avgChurnRate: 0, maxChurn: 0, churnTrend: 0 };
        }

        // Format month key to display string (e.g., 202510 -> "Oct 2025")
        const formatMonthKey = (dateKey: number): string => {
            const dateStr = dateKey.toString();
            const year = dateStr.substring(0, 4);
            const month = dateStr.substring(4, 6);

            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const monthIndex = parseInt(month) - 1;

            return `${monthNames[monthIndex]} ${year}`;
        };

        // Transform API response to timeline points
        const timelinePoints: ChurnTimelinePoint[] = rawData
            .map((item: any) => ({
                month: formatMonthKey(item.churn_month || item.month),
                monthKey: item.churn_month || item.month,
                churned: item.churned_count || 0,
                retained: item.active_count || 0,
                churnRate: item.churn_rate_percent || 0,
            }))
            .sort((a, b) => a.monthKey - b.monthKey);

        if (timelinePoints.length === 0) {
            return { data: [], avgChurnRate: 0, maxChurn: 0, churnTrend: 0 };
        }

        // Calculate statistics
        const churnRates = timelinePoints.map(p => p.churnRate);
        const avgRate = churnRates.reduce((sum, rate) => sum + rate, 0) / churnRates.length;
        const maxRate = Math.max(...churnRates);

        // Calculate trend (compare first vs last month)
        const firstMonthRate = timelinePoints[0].churnRate;
        const lastMonthRate = timelinePoints[timelinePoints.length - 1].churnRate;
        const trend = lastMonthRate - firstMonthRate;

        return {
            data: timelinePoints,
            avgChurnRate: Math.round(avgRate * 100) / 100,
            maxChurn: Math.round(maxRate * 100) / 100,
            churnTrend: Math.round(trend * 100) / 100,
        };
    }, [rawData]);

    return {
        data,
        avgChurnRate,
        maxChurn,
        churnTrend,
        isLoading,
        error: error instanceof Error ? error : null,
    };
}
