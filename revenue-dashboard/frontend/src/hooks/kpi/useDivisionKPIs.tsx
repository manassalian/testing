import React, { useMemo } from 'react';
import { DollarSign, TrendingUp, Users, Building2, Package, Ticket } from 'lucide-react';
import { KPICardProps, KPILoader } from '@/components/common';
import { useDivisionRevenueMetrics } from '../revenue/useDivisionRevenueMetrics';
import { useDivisionSupportMetrics } from '../support/useDivisionSupportMetrics';
import { formatRevenue } from '@/utils/formatters';

/**
 * useDivisionKPIs - Division-level KPI data hook
 * Returns KPI data for a specific Division using real API data
 *
 * Fetches from:
 * - POST /subscription_revenue/metrics?level=division (revenue, products, business units, average revenue)
 * - POST /analytics/churn?level=business_unit (total customers - sum of all BUs)
 * - POST /support_case/metric-report?level=division (support metrics)
 *
 * Shows:
 * - Total Revenue (from Revenue API)
 * - Average Revenue (from Revenue API)
 * - Total Customers (from Churn API - sum of all BU total_customers)
 * - Total Business Units (from Revenue API)
 * - Total Products (from Revenue API)
 * - Support Tickets (from Support API, with resolution rate)
 */

interface UseDivisionKPIsProps {
    divisionName?: string | null;
}

export const useDivisionKPIs = ({ divisionName }: UseDivisionKPIsProps): KPICardProps[] => {
    // IMPORTANT: Call useMemo FIRST to maintain consistent hook order
    // This must match the original implementation's hook call order

    // Fetch division-specific revenue metrics (filtered by division_name)
    // Always call this hook, even if divisionName is null (hook handles it internally)
    const { totalRevenue, totalCustomers, totalProducts, totalBusinessUnits, averageRevenue, isLoading } = useDivisionRevenueMetrics(divisionName);

    // Fetch division-specific support metrics (for support tickets KPI)
    const { totalTickets, resolutionRate, isLoading: supportLoading } = useDivisionSupportMetrics(divisionName);

    // Memoize the KPIs array
    const kpis = useMemo(() => {
        console.log('[useDivisionKPIs] Generating KPIs for division:', divisionName, 'Revenue:', totalRevenue, 'Customers:', totalCustomers);

        return [
            {
                id: 'division-total-revenue',
                label: 'Total Revenue',
                value: isLoading ? <KPILoader /> : formatRevenue(totalRevenue),
                trend: '+0% growth', // TODO: Calculate from historical data
                trendUp: true,
                icon: DollarSign,
                color: 'emerald' as const,
            },
            {
                id: 'division-avg-revenue',
                label: 'Average Revenue',
                value: isLoading ? <KPILoader /> : formatRevenue(averageRevenue, 2),
                trend: 'per customer',
                trendUp: true,
                icon: TrendingUp,
                color: 'indigo' as const,
            },
            {
                id: 'division-total-customers',
                label: 'Total Customers',
                value: isLoading ? <KPILoader /> : totalCustomers.toLocaleString(),
                trend: 'active customers',
                trendUp: true,
                icon: Users,
                color: 'blue' as const,
            },
            {
                id: 'division-total-bus',
                label: 'Business Units',
                value: isLoading ? <KPILoader /> : totalBusinessUnits.toString(),
                trend: 'business units',
                trendUp: true,
                icon: Building2,
                color: 'cyan' as const,
            },
            {
                id: 'division-total-products',
                label: 'Total Products',
                value: isLoading ? <KPILoader /> : totalProducts.toString(),
                trend: 'product offerings',
                trendUp: true,
                icon: Package,
                color: 'violet' as const,
            },
            {
                id: 'division-support-tickets',
                label: 'Support Tickets',
                value: supportLoading ? <KPILoader /> : totalTickets.toLocaleString(),
                trend: `${resolutionRate}% resolved`,
                trendUp: resolutionRate > 0,
                icon: Ticket,
                color: 'amber' as const,
            },
        ];
    }, [divisionName, totalRevenue, totalCustomers, totalProducts, totalBusinessUnits, averageRevenue, isLoading, totalTickets, resolutionRate, supportLoading]);

    return kpis;
};
