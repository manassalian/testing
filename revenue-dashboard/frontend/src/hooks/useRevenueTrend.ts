import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE as MOCK_REVENUE } from '@mocks/data/facts';
import { DIM_DATE } from '@mocks/data/dimensions';

interface RevenueTrendData {
    name: string;
    value: number;
}

interface RevenueTrendResult {
    data: RevenueTrendData[];
    growth: number;
    avgRevenue: number;
}

/**
 * Custom hook for revenue trend data
 *
 * TODO: Replace with useSuspenseQuery when backend is ready:
 * const { data } = useSuspenseQuery({
 *   queryKey: ['revenue-trend'],
 *   queryFn: () => api.getRevenueTrend()
 * });
 */
export const useRevenueTrend = (): RevenueTrendResult => {
    const data = useMemo(() => {
        const months = Array.from({ length: 12 }, (_, i) => i + 1);
        return months.map(m => {
            const date = DIM_DATE.find((d: any) => d.Month_Number === m);
            const name = date?.Month.substring(0, 3) || '';
            const revenue = MOCK_REVENUE.filter((r: any) => {
                const d = DIM_DATE.find((dim: any) => dim.Date_Key === r.Date_Key);
                return d?.Month_Number === m && d?.Year === 2025;
            }).reduce((acc: number, curr: any) => acc + curr.Revenue_Amount, 0);

            return { name, value: revenue / 1000 };
        });
    }, []);

    const growth = useMemo(() => {
        if (data.length < 2) return 0;
        const last = data[data.length - 1].value;
        const first = data[0].value;
        return ((last - first) / first) * 100;
    }, [data]);

    const avgRevenue = useMemo(() => {
        const sum = data.reduce((acc, d) => acc + d.value, 0);
        return sum / data.length;
    }, [data]);

    return { data, growth, avgRevenue };
};
