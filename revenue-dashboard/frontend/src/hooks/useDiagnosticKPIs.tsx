import React, { useMemo } from 'react';
import { DollarSign, Users, Ticket, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, CartesianGrid, XAxis, LineChart, Line, BarChart, Bar } from 'recharts';
import { KPICardProps } from '@/components/common/widgets/KPICard';
import { useRevenueTrend } from './useRevenueTrend';
import { useTicketTrends } from './useTicketTrends';
import { useChurnTimeline } from './useChurnTimeline';
import { useChurnRisk } from './useChurnRisk';
import { getBUNameFromId, getProductNameFromId } from '@/config/hierarchy';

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
    const { data: revenueData, growth: revenueGrowth } = useRevenueTrend(hookParams);
    const { data: ticketData, trend: ticketTrend, resolutionRate, resolutionTrend, resolutionData } = useTicketTrends(hookParams);
    const { data: churnData, avgChurnRate, churnTrend } = useChurnTimeline(hookParams);
    const { highRiskCount, highRiskHistory } = useChurnRisk(hookParams);

    const prefix = level.charAt(0).toUpperCase() + level.slice(1);

    // Log data for debugging
    console.log(`[useDiagnosticKPIs] Level: ${level}, Revenue data points: ${revenueData.length}, Latest revenue:`, revenueData[revenueData.length - 1]);
    console.log(`[useDiagnosticKPIs] Ticket data points: ${ticketData.length}, Churn data points: ${churnData.length}`);

    return useMemo(() => {
        const kpis: KPICardProps[] = [
            {
                id: `${level}-revenue`,
                label: level === 'portfolio' ? 'Total Revenue' : `${prefix} Revenue`,
                value: revenueData.length > 0 ? `$${(revenueData[revenueData.length - 1].revenue / 1000).toFixed(1)}M` : '$0M',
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
                id: `${level}-churn`,
                label: level === 'portfolio' ? 'Overall Churn Rate' : `${prefix} Churn Rate`,
                value: `${avgChurnRate}%`,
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
                value: ticketData.length > 0 ? `${ticketData[ticketData.length - 1].tickets}` : '0',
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
                value: `${resolutionRate}%`,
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
            {
                id: `${level}-risk`,
                label: 'High Risk Focus',
                value: `${highRiskCount}`,
                trend: highRiskCount > 10 ? 'High' : 'Target',
                trendUp: highRiskCount < 10,
                icon: AlertTriangle,
                color: 'rose' as const,
                chart: highRiskHistory && highRiskHistory.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={highRiskHistory}>
                            <defs>
                                <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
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
                                dataKey="count"
                                stroke="#f43f5e"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#riskGrad)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                ) : undefined
            },
            {
                id: `${level}-growth`,
                label: 'Growth Pulse',
                value: `${revenueGrowth}%`,
                trend: revenueGrowth > 5 ? 'Strong' : 'Steady',
                trendUp: revenueGrowth > 0,
                icon: TrendingUp,
                color: 'violet' as const,
                chart: revenueData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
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
                                fill="#8b5cf6"
                                radius={[4, 4, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                ) : undefined
            }
        ];

        console.log('[useDiagnosticKPIs] Generated KPIs:', kpis.map(k => ({ id: k.id, value: k.value, hasChart: !!k.chart })));
        return kpis;
    }, [revenueData, revenueGrowth, ticketData, ticketTrend, resolutionRate, resolutionTrend, churnData, avgChurnRate, churnTrend, highRiskCount, level, prefix]);
}
