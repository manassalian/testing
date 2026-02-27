import React, { useMemo } from 'react';
import { DollarSign, TrendingUp, Users, Ticket, CheckCircle, TrendingDown } from 'lucide-react';
import { KPICardProps, KPILoader } from '@/components/common';
import { useProductItemRevenueMetrics } from '../revenue/useProductItemRevenueMetrics';
import { useProductItemSupportMetrics } from '../support/useProductItemSupportMetrics';
import { useChurnData } from '../churn/useChurnData';
import { formatRevenue } from '@/utils/formatters';

/**
 * useItemKPIs - Product Item-level KPI data hook
 * Returns KPI data for a specific Product Item using real API data
 *
 * Fetches from:
 *   POST /subscription_revenue/metrics?level=product_item  (revenue)
 *   POST /support_case/metric-report?level=product_item    (support)
 *   POST /analytics/churn?level=product_item               (churn)
 *
 * PRD Section 5.5: Item Risk Console Scorecards
 */
export function useItemKPIs(itemProductName?: string | null): KPICardProps[] {
    const { totalRevenue, averageRevenue, totalCustomers, isLoading: revenueLoading } =
        useProductItemRevenueMetrics(itemProductName);

    const { totalTickets, resolutionRate, isLoading: supportLoading } =
        useProductItemSupportMetrics(itemProductName);

    const { churnRatePercent, totalCustomers: churnTotalCustomers, isLoading: churnLoading } =
        useChurnData({ productItemName: itemProductName });

    return useMemo(() => [
        {
            id: 'item-total-revenue',
            label: 'Total Revenue',
            value: revenueLoading ? <KPILoader /> : formatRevenue(totalRevenue),
            trend: 'item revenue',
            trendUp: true,
            icon: DollarSign,
            color: 'emerald' as const,
        },
        {
            id: 'item-avg-revenue',
            label: 'Average Revenue',
            value: revenueLoading ? <KPILoader /> : formatRevenue(averageRevenue, 2),
            trend: 'per customer',
            trendUp: true,
            icon: TrendingUp,
            color: 'indigo' as const,
        },
        {
            id: 'item-churn-rate',
            label: 'Churn Rate',
            value: churnLoading ? <KPILoader /> : `${Number(churnRatePercent).toFixed(1)}%`,
            trend: 'customer churn',
            trendUp: false,
            icon: TrendingDown,
            color: 'rose' as const,
        },
        {
            id: 'item-total-customers',
            label: 'Total Customers',
            value: churnLoading ? <KPILoader /> : churnTotalCustomers.toLocaleString(),
            trend: 'active customers',
            trendUp: true,
            icon: Users,
            color: 'blue' as const,
        },
        {
            id: 'item-support-tickets',
            label: 'Support Tickets',
            value: supportLoading ? <KPILoader /> : totalTickets.toLocaleString(),
            trend: `${resolutionRate.toFixed(1)}% resolved`,
            trendUp: resolutionRate > 50,
            icon: Ticket,
            color: 'amber' as const,
        },
        {
            id: 'item-resolution-rate',
            label: 'Resolution Rate',
            value: supportLoading ? <KPILoader /> : `${resolutionRate.toFixed(1)}%`,
            trend: 'ticket resolution',
            trendUp: resolutionRate > 50,
            icon: CheckCircle,
            color: 'violet' as const,
        },
    ], [totalRevenue, averageRevenue, revenueLoading, totalTickets, resolutionRate, supportLoading, churnRatePercent, churnTotalCustomers, churnLoading]);
}
