import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_DATE } from '@mocks/data/dimensions';

/**
 * Hook: useMoMGrowth
 * Calculates Month-over-Month revenue growth rate (%) based on real mock data.
 */
export const useMoMGrowth = (buId?: string | null) => {
    const data = useMemo(() => {
        const recentDates = DIM_DATE.slice(-12);

        // Group revenue by Date_Key
        const monthlyRevenue = recentDates.map(date => {
            const revenue = FACT_SUBSCRIPTION_REVENUE
                .filter(r => r.Date_Key === date.Date_Key && (!buId || r.Business_Unit === buId))
                .reduce((sum, r) => sum + r.Revenue_Amount, 0);
            return { dateKey: date.Date_Key, month: date.Month.substring(0, 3), revenue };
        });

        const growthPoints = [];
        for (let i = 1; i < monthlyRevenue.length; i++) {
            const prev = monthlyRevenue[i - 1].revenue;
            const curr = monthlyRevenue[i].revenue;
            const rate = prev > 0 ? Number(((curr - prev) / prev * 100).toFixed(1)) : 0;

            growthPoints.push({
                month: monthlyRevenue[i].month,
                rate
            });
        }

        return growthPoints;
    }, [buId]);

    return { data };
};
