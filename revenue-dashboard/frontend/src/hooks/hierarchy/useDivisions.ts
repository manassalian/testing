import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { formatRevenue } from '@/utils/formatters';
import { useAuth } from '@/contexts/AuthContext';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { toRevenueFilter, isDateRangeValid } from '@/utils/dateRange';

interface DivisionStats {
    revenue: string;
    growth: string;
    risk: string;
    businessUnits: number;
    products: number;
    customers: number;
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
 * Returns: division_name, total_revenue, total_customer, total_product, total_bu, average_revenue
 *
 * React Query benefits:
 * - Automatic caching (5 min fresh, 30 min retention)
 * - Instant back navigation (cached data)
 * - Background refetch for stale data
 * - Loading states handled properly
 */
export const useDivisions = (): Division[] => {
    // Get authentication state
    const { isAuthenticated, localToken } = useAuth();

    // Get date range from store
    const dateRange = useDateRangeStore(state => state.dateRange);

    // React Query - fetches and caches data
    const { data: divisionData, isLoading } = useQuery({
        // Include date range in cache key so it refetches when dates change
        queryKey: ['divisions', dateRange.startMonth, dateRange.endMonth, isAuthenticated],
        queryFn: async () => {
            console.log('[useDivisions] 🔵 Fetching division-level revenue metrics...', {
                dateRange
            });

            // Apply date filter to the API call
            const filters = toRevenueFilter(dateRange);

            const data = await fetchRevenueMetrics(
                'division',
                undefined, // no extra dimensions
                ['total_revenue', 'total_customer', 'total_product', 'total_bu', 'average_revenue'],
                filters
            );

            console.log('[useDivisions] ✅ Received division data from API:', data);
            return data;
        },
        // Only fetch when authenticated, token exists, AND date range is valid
        enabled: isAuthenticated && !!localToken && isDateRangeValid(dateRange),
        staleTime: 5 * 60 * 1000,      // 5 minutes
        gcTime: 30 * 60 * 1000,        // 30 minutes (formerly cacheTime)
        refetchOnMount: false,         // Don't refetch when component remounts if data is fresh
        refetchOnWindowFocus: false,   // Don't refetch when window regains focus
        refetchOnReconnect: false,     // Don't refetch on network reconnect
    });

    return useMemo(() => {
        // If loading, return empty array (component will show loading state)
        if (isLoading) {
            console.log('[useDivisions] Loading data...');
            return [];
        }

        // If no data from API, return empty array
        if (!divisionData || divisionData.length === 0) {
            console.warn('[useDivisions] No division data available from API');
            return [];
        }

        // Transform real division data from API
        console.log('[useDivisions] 🔄 Transforming division data, count:', divisionData.length);

        const transformed = divisionData.map((div) => {
            // Format revenue with K/M suffix
            const revenue = div.total_revenue
                ? formatRevenue(div.total_revenue).replace('$', '') // Remove $ prefix for display
                : '0';

            // Calculate growth (mock for now - requires historical data)
            const growth = div.total_revenue ? '+0%' : '0%';  // TODO: Calculate from historical data

            // Risk assessment (mock for now - requires churn/support metrics)
            const risk = 'Low';  // TODO: Calculate from churn rate and support tickets

            return {
                id: div.division_name || '',
                name: div.division_name || 'Unknown Division',
                stats: {
                    revenue,
                    growth,
                    risk,
                    businessUnits: div.total_bu || 0,
                    products: div.total_product || 0,
                    customers: div.total_customer || 0,
                    averageRevenue: div.average_revenue || 0
                }
            };
        });

        console.log('[useDivisions] ✅ Transformed data sample:', {
            count: transformed.length,
            first: transformed[0] ? {
                id: transformed[0].id,
                name: transformed[0].name,
                revenue: transformed[0].stats.revenue,
                businessUnits: transformed[0].stats.businessUnits
            } : null
        });

        return transformed;
    }, [divisionData, isLoading]);
};
