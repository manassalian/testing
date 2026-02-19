import React, { useMemo } from 'react';
import { DollarSign, TrendingUp, Users, Ticket, CheckCircle } from 'lucide-react';
import { KPICardProps, KPILoader } from '@/components/common';
import { useOverallRevenueMetrics } from '../revenue/useOverallRevenueMetrics';
import { useOverallSupportMetrics } from '../support/useOverallSupportMetrics';
import { formatRevenue } from '@/utils/formatters';

/**
 * usePortfolioKPIs - Portfolio-level KPI data hook
 * Returns KPI data for the entire portfolio using real API data
 *
 * Fetches from:
 *   POST /subscription_revenue/metrics?level=overall  (revenue)
 *   POST /support_case/metric-report?level=overall    (support)
 *
 * PRD Section 5.1: Portfolio Overview Scorecards
 */
export function usePortfolioKPIs(): KPICardProps[] {
    const { totalRevenue, totalCustomers, isLoading: revenueLoading } = useOverallRevenueMetrics();
    const { totalTickets, resolutionRate, isLoading: supportLoading } = useOverallSupportMetrics();

    const averageRevenue = totalCustomers > 0 ? totalRevenue / totalCustomers : 0;

    return useMemo(() => [
        {
            id: 'portfolio-total-revenue',
            label: 'Total Revenue',
            value: revenueLoading ? <KPILoader /> : formatRevenue(totalRevenue),
            trend: 'portfolio revenue',
            trendUp: true,
            icon: DollarSign,
            color: 'emerald' as const,
        },
        {
            id: 'portfolio-avg-revenue',
            label: 'Average Revenue',
            value: revenueLoading ? <KPILoader /> : formatRevenue(averageRevenue, 2),
            trend: 'per customer',
            trendUp: true,
            icon: TrendingUp,
            color: 'indigo' as const,
        },
        {
            id: 'portfolio-total-customers',
            label: 'Total Customers',
            value: revenueLoading ? <KPILoader /> : totalCustomers.toLocaleString(),
            trend: 'active customers',
            trendUp: true,
            icon: Users,
            color: 'blue' as const,
        },
        {
            id: 'portfolio-support-tickets',
            label: 'Support Tickets',
            value: supportLoading ? <KPILoader /> : totalTickets.toLocaleString(),
            trend: `${resolutionRate.toFixed(1)}% resolved`,
            trendUp: resolutionRate > 50,
            icon: Ticket,
            color: 'amber' as const,
        },
        {
            id: 'portfolio-resolution-rate',
            label: 'Resolution Rate',
            value: supportLoading ? <KPILoader /> : `${resolutionRate.toFixed(1)}%`,
            trend: 'ticket resolution',
            trendUp: resolutionRate > 50,
            icon: CheckCircle,
            color: 'rose' as const,
        },
    ], [totalRevenue, averageRevenue, totalCustomers, revenueLoading, totalTickets, resolutionRate, supportLoading]);
}
