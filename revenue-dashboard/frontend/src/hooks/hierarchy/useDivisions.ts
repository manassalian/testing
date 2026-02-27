import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { formatRevenue } from '@/utils/formatters';
import { useAuth } from '@/contexts/AuthContext';

interface DivisionStats {
    revenue: string;
    growth: string;
    risk: string;
    businessUnits: number;
    products: number;
    averageRevenue: number;
}

interface Division {
    id: string;
    name: string;
    stats: DivisionStats;
}

/**
 * Custom hook for divisions data with React Query caching
 *
 * Fetches Division-level revenue metrics from POST /subscription_revenue/metrics?level=division
 * Returns: division_name, total_revenue, total_product, total_bu, average_revenue
 *
 * ✅ OPTIMIZED:
 * - Does NOT request total_customer (use useChurnData for authoritative customer counts)
 * - Uses backend-calculated average_revenue (not frontend calculation)
 * - Only requests metrics that are displayed in DivisionCards UI
 *
 * React Query caching: 5 min staleTime, 30 min gcTime
 */
export const useDivisions = (): Division[] => {
    const { isAuthenticated, localToken } = useAuth();

    const { data: divisionData, isLoading } = useQuery({
        queryKey: ['divisions'],
        queryFn: async () => {
            const filters = {};
            const data = await fetchRevenueMetrics(
                'division',
                undefined,
                ['total_revenue', 'total_product', 'total_bu', 'average_revenue'],
                filters
            );
            return data;
        },
        enabled: isAuthenticated && !!localToken,
        staleTime: 30 * 60 * 1000,  // 30 minutes - division names rarely change (dimension data)
        gcTime: 30 * 60 * 1000,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    });

    return useMemo(() => {
        if (isLoading || !divisionData || divisionData.length === 0) {
            return [];
        }

        const transformed = divisionData.map((div) => {
            const revenue = div.total_revenue
                ? formatRevenue(div.total_revenue).replace('$', '')
                : '0';

            return {
                id: div.division_name || '',
                name: div.division_name || 'Unknown Division',
                stats: {
                    revenue,
                    growth: div.total_revenue ? '+0%' : '0%',
                    risk: 'Low',
                    businessUnits: div.total_bu || 0,
                    products: div.total_product || 0,
                    averageRevenue: div.average_revenue || 0
                }
            };
        });

        return transformed;
    }, [divisionData, isLoading]);
};
