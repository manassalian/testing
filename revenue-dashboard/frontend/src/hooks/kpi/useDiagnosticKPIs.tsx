import React, { useMemo } from 'react';
import { DollarSign, Users, Ticket, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';
import { KPICardProps } from '@/components/common/widgets/KPI/KPICard';
import { useRevenueTrend } from './useRevenueTrend';
import { useTicketTrends } from './useTicketTrends';
import { useChurnTimeline } from './useChurnTimeline';
import { useChurnRisk } from './useChurnRisk';
import { getBUNameFromId, getProductNameFromId } from '@/config/hierarchy';
import { RevenueAreaChart } from '@/components/common/charts/kpi/RevenueAreaChart';
import { ChurnLineChart } from '@/components/common/charts/kpi/ChurnLineChart';
import { TicketLineChart } from '@/components/common/charts/kpi/TicketLineChart';
import { ResolutionAreaChart } from '@/components/common/charts/kpi/ResolutionAreaChart';
import { RiskAreaChart } from '@/components/common/charts/kpi/RiskAreaChart';
import { GrowthBarChart } from '@/components/common/charts/kpi/GrowthBarChart';

interface KPIParams {
    buId?: string | null;
    productId?: string | null;
    subProductId?: string | null;
    itemProductName?: string | null;
    level: 'portfolio' | 'bu' | 'product' | 'sub-product' | 'item';
}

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
                    <RevenueAreaChart data={revenueData} level={level} />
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
                    <ChurnLineChart data={churnData} />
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
                    <TicketLineChart data={ticketData} />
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
                    <ResolutionAreaChart data={resolutionData} />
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
                    <RiskAreaChart data={highRiskHistory} />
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
                    <GrowthBarChart data={revenueData} />
                ) : undefined
            }
        ];

        return kpis;
    }, [revenueData, revenueGrowth, ticketData, ticketTrend, resolutionRate, resolutionTrend, resolutionData, churnData, avgChurnRate, churnTrend, highRiskCount, highRiskHistory, level, prefix]);
}
