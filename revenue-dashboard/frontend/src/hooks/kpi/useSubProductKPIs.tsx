import React, { useMemo } from 'react';
import { DollarSign, TrendingUp, CheckCircle, Ticket, Package } from 'lucide-react';
import { KPICardProps, KPILoader } from '@/components/common';
import { useSubProductRevenueMetrics } from '../revenue/useSubProductRevenueMetrics';
import { useSubProductSupportMetrics } from '../support/useSubProductSupportMetrics';
import { formatRevenue } from '@/utils/formatters';

/**
 * useSubProductKPIs - Sub-Product-level KPI data hook
 * Returns KPI data for a specific sub-product using real API data
 *
 * Fetches from:
 * - POST /subscription_revenue/metrics?level=sub_product
 * - POST /support_case/metric-report?level=sub_product
 *
 * PRD Section 5.4: Sub-Product Dashboard Scorecards
 */
export function useSubProductKPIs(subProductName?: string): KPICardProps[] {
    // Fetch Sub-Product-specific revenue metrics (filtered by sub_product_name)
    const { totalRevenue, totalCustomers, totalProductItems, averageRevenue, isLoading: revenueLoading } = useSubProductRevenueMetrics(subProductName);

    // Fetch Sub-Product-specific support metrics
    const supportMetrics = useSubProductSupportMetrics(subProductName);

    // Memoize the KPIs array
    const kpis = useMemo(() => {
        console.log('[useSubProductKPIs] Generating KPIs for Sub-Product:', subProductName, 'Revenue:', totalRevenue);

        return [
            {
                id: 'subproduct-total-revenue',
                label: 'Total Revenue',
                value: revenueLoading ? <KPILoader /> : formatRevenue(totalRevenue),
                trend: '+0% growth', // TODO: Calculate from historical data
                trendUp: true,
                icon: DollarSign,
                color: 'emerald' as const,
            },
            {
                id: 'subproduct-avg-revenue',
                label: 'Average Revenue',
                value: revenueLoading ? <KPILoader /> : formatRevenue(averageRevenue, 2),
                trend: 'per customer',
                trendUp: true,
                icon: TrendingUp,
                color: 'indigo' as const,
            },
            {
                id: 'subproduct-ticket-resolution',
                label: 'Ticket Resolution %',
                value: supportMetrics.isLoading ? <KPILoader /> : `${supportMetrics.resolutionRate.toFixed(1)}%`,
                trend: 'ticket resolution',
                trendUp: supportMetrics.resolutionRate > 50,
                icon: CheckCircle,
                color: 'blue' as const,
            },
            {
                id: 'subproduct-total-items',
                label: 'Total Product Items',
                value: revenueLoading ? <KPILoader /> : totalProductItems.toString(),
                trend: 'product items',
                trendUp: true,
                icon: Package,
                color: 'violet' as const,
            },
            {
                id: 'subproduct-support-tickets',
                label: 'Total Support Tickets',
                value: supportMetrics.isLoading ? <KPILoader /> : supportMetrics.totalTickets.toLocaleString(),
                trend: `${supportMetrics.resolvedTickets} resolved`,
                trendUp: true,
                icon: Ticket,
                color: 'amber' as const,
            },
        ];
    }, [subProductName, totalRevenue, totalCustomers, totalProductItems, averageRevenue, revenueLoading, supportMetrics]);

    return kpis;
}
