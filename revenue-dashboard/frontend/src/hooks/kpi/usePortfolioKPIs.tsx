import React, { useMemo } from 'react';
import { DollarSign, TrendingUp, Users, Ticket, CheckCircle } from 'lucide-react';
import { KPICardProps, KPILoader } from '@/components/common';
import { useOverallRevenueMetrics } from '../revenue/useOverallRevenueMetrics';
import { useOverallSupportMetrics } from '../support/useOverallSupportMetrics';
import { useChurnData } from '../churn/useChurnData';
import { formatRevenue } from '@/utils/formatters';

/**
 * usePortfolioKPIs - Portfolio-level KPI data hook
 * Returns KPI data for the entire portfolio using real API data
 *
 * ✅ OPTIMIZED:
 * 1. Reuses churn API cache from ChurnDistribution chart (totalCustomers)
 * 2. Uses backend-calculated average_revenue (not frontend calculation)
 *
 * Fetches from:
 *   POST /subscription_revenue/metrics?level=overall  (revenue + averageRevenue - trigger immediately)
 *   POST /analytics/churn?level=overall              (churn - already called for ChurnDistribution, reuse cache)
 *   POST /support_case/metric-report?level=overall    (support - trigger immediately)
 *
 * PRD Section 5.1: Portfolio Overview Scorecards
 */
export function usePortfolioKPIs(): KPICardProps[] {
    const { totalRevenue, averageRevenue, isLoading: revenueLoading } = useOverallRevenueMetrics();  // ✅ Get backend-calculated averageRevenue
    const { totalCustomers, isLoading: churnLoading } = useChurnData(); // ✅ Reuse churn API cache (already called for ChurnDistribution)
    const { totalTickets, resolutionRate, isLoading: supportLoading } = useOverallSupportMetrics();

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
            value: churnLoading ? <KPILoader /> : totalCustomers.toLocaleString(),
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
    ], [totalRevenue, averageRevenue, totalCustomers, revenueLoading, churnLoading, totalTickets, resolutionRate, supportLoading]);
}
