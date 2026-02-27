import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchRevenueMetrics } from '@/services/api/backendApi';
import { formatRevenue } from '@/utils/formatters';
import { useAuth } from '@/contexts/AuthContext';
import { useDateRangeStore } from '@/store/dateRangeStore';
import { toRevenueFilter, isDateRangeValid } from '@/utils/dateRange';

interface BusinessUnitStats {
    revenue: string;
    growth: string;
    risk: string;
    products: number;
    customers: number;
    averageRevenue: number;
}

interface BusinessUnit {
    id: string;
    name: string;
    products: any[];
    stats: BusinessUnitStats;
}

/**
 * Custom hook for business units data with React Query caching
 *
 * Fetches BU-level revenue metrics from POST /subscription_revenue/metrics?level=bu
 * Returns: bu_id, bu_name, total_revenue, total_customer, total_product, average_revenue
 *
 * React Query benefits:
 * - Automatic caching (5 min fresh, 30 min retention)
 * - Instant back navigation (cached data)
 * - Background refetch for stale data
 * - Loading states handled properly
 */
export const useBusinessUnits = (): BusinessUnit[] => {
    // Get authentication state
    const { isAuthenticated, localToken } = useAuth();

    // FIX: Get date range from store
    const dateRange = useDateRangeStore(state => state.dateRange);

    // React Query - fetches and caches data
    const { data: buData, isLoading } = useQuery({
        // FIX: Include date range in cache key so it refetches when dates change
        queryKey: ['business-units', dateRange.startMonth, dateRange.endMonth],
        queryFn: async () => {
            console.log('[useBusinessUnits] 🔵 Fetching BU-level revenue metrics...', {
                dateRange
            });

            // FIX: Apply date filter to the API call
            const filters = toRevenueFilter(dateRange);

            const data = await fetchRevenueMetrics(
                'bu',
                undefined, // no extra dimensions
                ['total_revenue', 'total_customer', 'total_product', 'average_revenue'],
                filters // FIX: Pass date filters instead of undefined
            );

            console.log('[useBusinessUnits] ✅ Received BU data from API:', data);
            return data;
        },
        // FIX: Only fetch when authenticated, token exists, AND date range is valid
        enabled: isAuthenticated && !!localToken && isDateRangeValid(dateRange),
        staleTime: 10 * 60 * 1000,     // 10 minutes - BU metrics batched daily
        gcTime: 30 * 60 * 1000,        // 30 minutes cache retention
        refetchOnMount: false,         // ✅ Don't refetch when component remounts if data is fresh
        refetchOnWindowFocus: false,   // ✅ Don't refetch when window regains focus
        refetchOnReconnect: false,     // ✅ Don't refetch on network reconnect
    });

    return useMemo(() => {
        // If loading, return empty array (component will show loading state)
        if (isLoading) {
            console.log('[useBusinessUnits] Loading data...');
            return [];
        }

        // If no data from API, return empty array
        if (!buData || buData.length === 0) {
            console.warn('[useBusinessUnits] No BU data available from API');
            return [];
        }

        // Transform real BU data from API
        console.log('[useBusinessUnits] 🔄 Transforming BU data, count:', buData.length);

        const transformed = buData.map((bu) => {
            // Format revenue with K/M suffix
            const revenue = bu.total_revenue
                ? formatRevenue(bu.total_revenue).replace('$', '') // Remove $ prefix for display
                : '0';

            // Calculate growth (mock for now - requires historical data)
            const growth = bu.total_revenue ? '+0%' : '0%';  // TODO: Calculate from historical data

            // Risk assessment (mock for now - requires churn/support metrics)
            const risk = 'Low';  // TODO: Calculate from churn rate and support tickets

            // Get products array from hierarchy data
            const products: any[] = [];


            return {
                id: bu.bu_id || '',
                name: bu.bu_name || 'Unknown BU',
                products: products,
                stats: {
                    revenue,
                    growth,
                    risk,
                    products: bu.total_product || 0,  // Use API product count
                    customers: bu.total_customer || 0,
                    averageRevenue: bu.average_revenue || 0
                }
            };
        });

        console.log('[useBusinessUnits] ✅ Transformed data sample:', {
            count: transformed.length,
            first: transformed[0] ? {
                id: transformed[0].id,
                name: transformed[0].name,
                revenue: transformed[0].stats.revenue,
                products: transformed[0].stats.products
            } : null
        });

        return transformed;
    }, [buData, isLoading]);
};
