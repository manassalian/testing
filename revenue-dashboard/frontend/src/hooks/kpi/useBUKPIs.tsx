import React, { useMemo } from 'react';
import { DollarSign, TrendingUp, Users, Package, Ticket, CheckCircle } from 'lucide-react';
import { KPICardProps, KPILoader } from '@/components/common';
import { useBURevenueMetrics } from '../revenue/useBURevenueMetrics';
import { useBUSupportMetrics } from '../support/useBUSupportMetrics';
import { formatRevenue } from '@/utils/formatters';

/**
 * useBUKPIs - Business Unit-level KPI data hook
 * Returns KPI data for a specific Business Unit using real API data
 *
 * Fetches from:
 * - POST /subscription_revenue/metrics?level=bu (revenue, products, average revenue)
 * - POST /analytics/churn?level=main_product (total customers - sum of all product total_customers)
 * - POST /support_case/metric-report?level=bu (support metrics)
 *
 * Uses churn API for customer counts (consolidates data sources)
 * PRD Section 5.2: BU Dashboard Scorecards
 */

interface UseBUKPIsProps {
    buId?: string | null;
}

export const useBUKPIs = ({ buId }: UseBUKPIsProps): KPICardProps[] => {
    // IMPORTANT: Call useMemo FIRST to maintain consistent hook order
    // This must match the original implementation's hook call order

    // ✅ Fetch BU-specific revenue metrics (filtered by bu_id)
    // Returns SEPARATE loading states: isLoading (revenue) and churnLoading (customers)
    // Always call this hook, even if buId is null (hook handles it internally)
    const { totalRevenue, totalCustomers, totalProducts, averageRevenue, isLoading, churnLoading } = useBURevenueMetrics(buId);

    // ✅ Fetch BU-specific support metrics (gets buName from store internally)
    const supportMetrics = useBUSupportMetrics();

    // Memoize the KPIs array
    const kpis = useMemo(() => {
        console.log('[useBUKPIs] Generating KPIs for BU:', buId, 'Revenue:', totalRevenue, 'Customers:', totalCustomers);

        return [
            {
                id: 'bu-total-revenue',
                label: 'Total Revenue',
                value: isLoading ? <KPILoader /> : formatRevenue(totalRevenue),
                trend: '+0% growth', // TODO: Calculate from historical data
                trendUp: true,
                icon: DollarSign,
                color: 'emerald' as const,
            },
            {
                id: 'bu-avg-revenue',
                label: 'Average Revenue',
                value: isLoading ? <KPILoader /> : formatRevenue(averageRevenue, 2),
                trend: 'per customer',
                trendUp: true,
                icon: TrendingUp,
                color: 'indigo' as const,
            },
            {
                id: 'bu-total-customers',
                label: 'Total Customers',
                value: churnLoading ? <KPILoader /> : totalCustomers.toLocaleString(),  // ✅ Use churnLoading, not isLoading
                trend: 'active customers',
                trendUp: true,
                icon: Users,
                color: 'blue' as const,
            },
            {
                id: 'bu-total-products',
                label: 'Total Products',
                value: isLoading ? <KPILoader /> : totalProducts.toString(),
                trend: 'product offerings',
                trendUp: true,
                icon: Package,
                color: 'violet' as const,
            },
            {
                id: 'bu-support-tickets',
                label: 'Support Tickets',
                value: supportMetrics.isLoading ? <KPILoader /> : supportMetrics.totalTickets.toLocaleString(),
                trend: `${supportMetrics.resolutionRate.toFixed(1)}% resolved`,
                trendUp: supportMetrics.resolutionRate > 50,
                icon: Ticket,
                color: 'amber' as const,
            },
            {
                id: 'bu-resolution-rate',
                label: 'Resolution Rate',
                value: supportMetrics.isLoading ? <KPILoader /> : `${supportMetrics.resolutionRate.toFixed(1)}%`,
                trend: 'ticket resolution',
                trendUp: supportMetrics.resolutionRate > 50,
                icon: CheckCircle,
                color: 'rose' as const,
            },
        ];
    }, [buId, totalRevenue, totalCustomers, totalProducts, averageRevenue, isLoading, churnLoading, supportMetrics]);

    return kpis;
};
