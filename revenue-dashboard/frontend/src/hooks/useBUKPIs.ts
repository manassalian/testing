import { useMemo } from 'react';
import { DollarSign, TrendingUp, Users, Package, Ticket, CheckCircle } from 'lucide-react';
import { KPICardProps } from '@/components/common/widgets/KPICard';
import { useBURevenueMetrics } from './useBURevenueMetrics';
import { useBUSupportMetrics } from './useBUSupportMetrics';
import { getBUNameFromId } from '@/config/hierarchy';
import { formatRevenue } from '@/utils/formatters';

/**
 * useBUKPIs - Business Unit-level KPI data hook
 * Returns KPI data for a specific Business Unit using real API data
 *
 * Fetches from: POST /subscription_revenue/metrics?level=bu
 * With filter: {"bu_id": ["BU_300210"]}
 *
 * PRD Section 5.2: BU Dashboard Scorecards
 */

interface UseBUKPIsProps {
    buId?: string | null;
}

export const useBUKPIs = ({ buId }: UseBUKPIsProps): KPICardProps[] => {
    // IMPORTANT: Call useMemo FIRST to maintain consistent hook order
    // This must match the original implementation's hook call order

    // Get BU name for support metrics (not a hook, safe to call conditionally)
    const buName = useMemo(() => getBUNameFromId(buId), [buId]);

    // Fetch BU-specific revenue metrics (filtered by bu_id)
    // Always call this hook, even if buId is null (hook handles it internally)
    const { totalRevenue, totalCustomers, totalProducts, averageRevenue, isLoading } = useBURevenueMetrics(buId);

    // Fetch BU-specific support metrics
    const supportMetrics = useBUSupportMetrics(buName);

    // Memoize the KPIs array
    const kpis = useMemo(() => {
        console.log('[useBUKPIs] Generating KPIs for BU:', buId, 'Revenue:', totalRevenue, 'Customers:', totalCustomers);

        return [
            {
                id: 'bu-total-revenue',
                label: 'Total Revenue',
                value: isLoading ? 'Loading...' : formatRevenue(totalRevenue),
                trend: '+0% growth', // TODO: Calculate from historical data
                trendUp: true,
                icon: DollarSign,
                color: 'emerald' as const,
            },
            {
                id: 'bu-avg-revenue',
                label: 'Average Revenue',
                value: isLoading ? 'Loading...' : formatRevenue(averageRevenue, 2),
                trend: 'per customer',
                trendUp: true,
                icon: TrendingUp,
                color: 'indigo' as const,
            },
            {
                id: 'bu-total-customers',
                label: 'Total Customers',
                value: isLoading ? 'Loading...' : totalCustomers.toLocaleString(),
                trend: 'active customers',
                trendUp: true,
                icon: Users,
                color: 'blue' as const,
            },
            {
                id: 'bu-total-products',
                label: 'Total Products',
                value: isLoading ? 'Loading...' : totalProducts.toString(),
                trend: 'product offerings',
                trendUp: true,
                icon: Package,
                color: 'violet' as const,
            },
            {
                id: 'bu-support-tickets',
                label: 'Support Tickets',
                value: supportMetrics.isLoading ? 'Loading...' : supportMetrics.totalTickets.toLocaleString(),
                trend: `${supportMetrics.resolutionRate.toFixed(1)}% resolved`,
                trendUp: supportMetrics.resolutionRate > 50,
                icon: Ticket,
                color: 'amber' as const,
            },
            {
                id: 'bu-resolution-rate',
                label: 'Resolution Rate',
                value: supportMetrics.isLoading ? 'Loading...' : `${supportMetrics.resolutionRate.toFixed(1)}%`,
                trend: 'ticket resolution',
                trendUp: supportMetrics.resolutionRate > 50,
                icon: CheckCircle,
                color: 'rose' as const,
            },
        ];
    }, [buId, totalRevenue, totalCustomers, totalProducts, averageRevenue, isLoading, supportMetrics]);

    return kpis;
};
