import React, { useMemo } from 'react';
import { DollarSign, Users, Ticket, CheckCircle } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, CartesianGrid, XAxis, LineChart, Line, BarChart, Bar } from 'recharts';
import { KPICardProps, KPILoader } from '@/components/common';
import { useRevenueTrend } from './useRevenueTrend';
import { useTicketTrends } from './useTicketTrends';
import { useChurnTimeline } from './useChurnTimeline';
import { useOverallSupportMetrics } from './useOverallSupportMetrics';
import { useBUSupportMetrics } from './useBUSupportMetrics';
import { useMainProductSupportMetrics } from './useMainProductSupportMetrics';
import { useSubProductSupportMetrics } from './useSubProductSupportMetrics';
import { useProductItemSupportMetrics } from './useProductItemSupportMetrics';
import { useOverallRevenueMetrics } from './useOverallRevenueMetrics';
import { useOverallChurnRate } from './useOverallChurnRate';
import { useProductItemChurnRate } from './useProductItemChurnRate';
import { useProductItemRevenueMetrics } from './useProductItemRevenueMetrics';
import { getBUNameFromId, getProductNameFromId } from '@/config/hierarchy';
import { formatRevenue } from '@/utils/formatters';

interface KPIParams {
    buId?: string | null;
    productId?: string | null;
    subProductId?: string | null;
    itemProductName?: string | null;
    level: 'portfolio' | 'bu' | 'product' | 'sub-product' | 'item';
}

/**
 * Universal Hook: useDiagnosticKPIs
 * REVERTED to original working implementation
 * Returns KPICardProps with charts as ReactNode
 */
export function useDiagnosticKPIs(params: KPIParams): KPICardProps[] {
    const { buId, productId, subProductId, itemProductName, level } = params;

    // CRITICAL FIX: Convert IDs to actual names for data filtering
    const buName = getBUNameFromId(buId);
    const productName = getProductNameFromId(productId);

    const hookParams = {
        buId: buName,  // Use NAME not ID
        productId: productName,  // Use NAME not ID
        subProductId,
        itemProductName
    };

    console.log('[useDiagnosticKPIs] Params:', {
        originalBuId: buId,
        convertedBuName: buName,
        originalProductId: productId,
        convertedProductName: productName
    });

    // Fetch all data
    const { data: revenueData, growth: revenueGrowth, avgRevenue } = useRevenueTrend(hookParams);
    const { data: ticketData, trend: ticketTrend, resolutionRate, resolutionTrend, resolutionData } = useTicketTrends(hookParams);
    const { data: churnData, avgChurnRate, churnTrend } = useChurnTimeline(hookParams);

    // Fetch real overall revenue metrics from API
    const { totalRevenue, totalCustomers, isLoading: revenueLoading } = useOverallRevenueMetrics();

    // Fetch real churn metrics from API (portfolio level only)
    const { churnRatePercent, totalCustomers: overallTotalCustomers, isLoading: churnLoading } = useOverallChurnRate();

    // Fetch real Product Item churn and revenue metrics (item level only)
    const { churnRatePercent: itemChurnRate, totalCustomers: itemTotalCustomers, isLoading: itemChurnLoading } = useProductItemChurnRate(itemProductName);
    const { totalRevenue: itemTotalRevenue, totalCustomers: itemRevenueCustomers, averageRevenue: itemAvgRevenue, isLoading: itemRevenueLoading } = useProductItemRevenueMetrics(itemProductName);

    // Fetch real support case metrics from backend based on level
    const overallMetrics = useOverallSupportMetrics();
    const buMetrics = useBUSupportMetrics(); // Gets buName from store internally
    const productMetrics = useMainProductSupportMetrics(productName);
    const subProductMetrics = useSubProductSupportMetrics(subProductId);
    const itemMetrics = useProductItemSupportMetrics(itemProductName);

    // Select the appropriate metrics based on level
    const realSupportMetrics = level === 'portfolio' ? overallMetrics
        : level === 'bu' ? buMetrics
            : level === 'product' ? productMetrics
                : level === 'sub-product' ? subProductMetrics
                    : level === 'item' ? itemMetrics
                        : overallMetrics; // fallback

    const prefix = level.charAt(0).toUpperCase() + level.slice(1);

    // Log data for debugging
    console.log(`[useDiagnosticKPIs] Level: ${level}, Revenue data points: ${revenueData.length}, Latest revenue:`, revenueData[revenueData.length - 1]);
    console.log(`[useDiagnosticKPIs] Ticket data points: ${ticketData.length}, Churn data points: ${churnData.length}`);
    console.log(`[useDiagnosticKPIs] Real Support Metrics:`, realSupportMetrics);

    return useMemo(() => {
        const kpis: KPICardProps[] = [
            {
                id: `${level}-revenue`,
                label: level === 'portfolio' ? 'Total Revenue' : `${prefix} Revenue`,
                // Use real API data for portfolio AND item levels, fallback to mock for others
                value: revenueLoading || (level === 'item' && itemRevenueLoading)
                    ? <KPILoader />
                    : level === 'portfolio'
                        ? formatRevenue(totalRevenue)
                        : level === 'item'
                            ? formatRevenue(itemTotalRevenue)
                            : revenueData.length > 0
                                ? formatRevenue(revenueData[revenueData.length - 1].revenue * 1000)
                                : '$0',
                trend: `${revenueGrowth > 0 ? '+' : ''}${revenueGrowth}%`,
                trendUp: revenueGrowth >= 0,
                icon: DollarSign,
                color: 'emerald' as const,
                chart: revenueData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={revenueData}>
                            <defs>
                                <linearGradient id={`${level}RevGrad`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="month" hide />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: '12px',
                                    border: 'none',
                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                    fontSize: '12px'
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="revenue"
                                stroke="#10b981"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill={`url(#${level}RevGrad)`}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                ) : undefined
            },
            {
                id: `${level}-avg-revenue`,
                label: level === 'portfolio' ? 'Average Revenue' : `${prefix} Avg Revenue`,
                // Use real API data for item level, fallback to mock for others
                value: revenueLoading || (level === 'item' && itemRevenueLoading)
                    ? <KPILoader />
                    : level === 'item' && itemAvgRevenue > 0
                        ? formatRevenue(itemAvgRevenue)
                        : avgRevenue > 0
                            ? formatRevenue(avgRevenue * 1000)
                            : '$0',
                trend: `per period`,
                trendUp: true,
                icon: DollarSign,
                color: 'blue' as const,
                chart: revenueData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={revenueData}>
                            <defs>
                                <linearGradient id={`${level}AvgRevGrad`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.3} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="month" hide />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: '12px',
                                    border: 'none',
                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                    fontSize: '12px'
                                }}
                            />
                            <Bar
                                dataKey="revenue"
                                fill={`url(#${level}AvgRevGrad)`}
                                radius={[4, 4, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                ) : undefined
            },
            {
                id: `${level}-churn`,
                label: level === 'portfolio' ? 'Overall Churn Rate' : `${prefix} Churn Rate`,
                // Use real API data for portfolio AND item levels, fallback to mock for others
                value: churnLoading || (level === 'item' && itemChurnLoading)
                    ? <KPILoader />
                    : level === 'portfolio' && churnRatePercent != null
                        ? `${Number(churnRatePercent).toFixed(1)}%`
                        : level === 'item' && itemChurnRate != null
                            ? `${Number(itemChurnRate).toFixed(1)}%`
                            : `${avgChurnRate}%`,
                trend: `${churnTrend > 0 ? '+' : ''}${churnTrend}%`,
                trendUp: churnTrend <= 0,
                icon: Users,
                color: 'rose' as const,
                chart: churnData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={churnData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: '12px',
                                    border: 'none',
                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                    fontSize: '12px'
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="churnRate"
                                stroke="#e11d48"
                                strokeWidth={3}
                                dot={false}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                ) : undefined
            },
            {
                id: `${level}-tickets`,
                label: level === 'portfolio' ? 'Support Volume' : `${prefix} Tickets`,
                // Use real backend data for all levels
                value: realSupportMetrics.isLoading
                    ? <KPILoader />
                    : `${realSupportMetrics.totalTickets.toLocaleString()}`,
                trend: `${ticketTrend > 0 ? '+' : ''}${ticketTrend}%`,
                trendUp: ticketTrend <= 0,
                icon: Ticket,
                color: 'amber' as const,
                chart: ticketData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={ticketData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: '12px',
                                    border: 'none',
                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                    fontSize: '12px'
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="tickets"
                                stroke="#f59e0b"
                                strokeWidth={3}
                                dot={false}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                ) : undefined
            },
            {
                id: `${level}-resolution`,
                label: 'Resolution Rate',
                // Use real backend data for all levels
                value: realSupportMetrics.isLoading
                    ? <KPILoader />
                    : `${realSupportMetrics.resolutionRate.toFixed(1)}%`,
                trend: `${resolutionTrend > 0 ? '+' : ''}${resolutionTrend}%`,
                trendUp: resolutionTrend >= 0,
                icon: CheckCircle,
                color: 'indigo' as const,
                chart: resolutionData && resolutionData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={resolutionData}>
                            <defs>
                                <linearGradient id="resGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: '12px',
                                    border: 'none',
                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                    fontSize: '12px'
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="rate"
                                stroke="#6366f1"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#resGrad)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                ) : undefined
            },
        ];

        // Add Total Customers KPI only for item level
        if (level === 'item') {
            kpis.push({
                id: `${level}-total-customers`,
                label: `${prefix} Customers`,
                value: itemChurnLoading
                    ? <KPILoader />
                    : itemTotalCustomers.toLocaleString(),
                trend: !itemChurnLoading
                    ? `${itemTotalCustomers - Math.floor(itemTotalCustomers * (itemChurnRate / 100))} active`
                    : '',
                trendUp: true,
                icon: Users,
                color: 'cyan' as const,
                chart: undefined  // No chart for this KPI
            });
        }

        console.log('[useDiagnosticKPIs] Generated KPIs:', kpis.map(k => ({ id: k.id, value: k.value, hasChart: !!k.chart })));
        return kpis;
    }, [revenueData, revenueGrowth, avgRevenue, ticketData, ticketTrend, resolutionRate, resolutionTrend, resolutionData, churnData, avgChurnRate, churnTrend, level, prefix, realSupportMetrics, totalRevenue, revenueLoading, churnRatePercent, churnLoading, overallTotalCustomers, itemChurnRate, itemTotalCustomers, itemChurnLoading, itemTotalRevenue, itemRevenueCustomers, itemAvgRevenue, itemRevenueLoading]);
}
