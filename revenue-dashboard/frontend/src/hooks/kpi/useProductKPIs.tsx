import React, { useMemo } from 'react';
import { DollarSign, TrendingUp, CheckCircle, Package, Ticket } from 'lucide-react';
import { KPICardProps, KPILoader } from '@/components/common';
import { useProductRevenueMetrics } from '../revenue/useProductRevenueMetrics';
import { useProductSupportMetrics } from '../support/useProductSupportMetrics';
import { formatRevenue } from '@/utils/formatters';

/**
 * useProductKPIs - Product-level KPI data hook
 * Returns KPI data for a specific product using real API data
 *
 * Fetches from:
 * - POST /subscription_revenue/metrics?level=product (revenue, sub-products, product items, average revenue)
 * - POST /analytics/churn?level=sub_product (total customers - sum of all sub-product total_customers)
 * - POST /support_case/metric-report?level=product (support metrics)
 *
 * Uses churn API for customer counts (consolidates data sources)
 * PRD Section 5.3: Product Dashboard Scorecards
 */
export const useProductKPIs = (productName?: string): KPICardProps[] => {
    // ✅ Fetch Product-specific revenue metrics (filtered by product_name)
    // Returns SEPARATE loading states: isLoading (revenue) and churnLoading (customers)
    const { totalRevenue, totalCustomers, totalSubProducts, totalProductItems, averageRevenue, isLoading: revenueLoading, churnLoading } = useProductRevenueMetrics(productName);

    // ✅ Fetch Product-specific support metrics
    const supportMetrics = useProductSupportMetrics(productName);

    // Memoize the KPIs array
    const kpis = useMemo(() => {
        console.log('[useProductKPIs] Generating KPIs for Product:', productName, 'Revenue:', totalRevenue);

        return [
            {
                id: 'product-total-revenue',
                label: 'Total Revenue',
                value: revenueLoading ? <KPILoader /> : formatRevenue(totalRevenue),
                trend: '+0% growth', // TODO: Calculate from historical data
                trendUp: true,
                icon: DollarSign,
                color: 'emerald' as const,
            },
            {
                id: 'product-avg-revenue',
                label: 'Average Revenue',
                value: revenueLoading ? <KPILoader /> : formatRevenue(averageRevenue, 2),
                trend: 'per customer',
                trendUp: true,
                icon: TrendingUp,
                color: 'indigo' as const,
            },
            {
                id: 'product-ticket-resolution',
                label: 'Ticket Resolution %',
                value: supportMetrics.isLoading ? <KPILoader /> : `${supportMetrics.resolutionRate.toFixed(1)}%`,
                trend: 'ticket resolution',
                trendUp: supportMetrics.resolutionRate > 50,
                icon: CheckCircle,
                color: 'blue' as const,
            },
            {
                id: 'product-total-product-items',
                label: 'Total Product-Items',
                value: revenueLoading ? <KPILoader /> : totalProductItems.toString(),
                trend: 'sub-product offerings',
                trendUp: true,
                icon: Package,
                color: 'violet' as const,
            },
            {
                id: 'product-support-tickets',
                label: 'Total Support Tickets',
                value: supportMetrics.isLoading ? <KPILoader /> : supportMetrics.totalTickets.toLocaleString(),
                trend: `${supportMetrics.resolvedTickets} resolved`,
                trendUp: true,
                icon: Ticket,
                color: 'amber' as const,
            },
        ];
    }, [productName, totalRevenue, totalCustomers, totalSubProducts, averageRevenue, revenueLoading, churnLoading, supportMetrics]);

    return kpis;
};
