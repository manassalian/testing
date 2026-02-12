import React from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, CartesianGrid, XAxis, LineChart, Line } from 'recharts';
import KPICard from '../KPICard/KPICard';
import { KPIData } from '@/hooks/useDiagnosticKPIs';

interface KPICardWithChartProps {
    kpiData: KPIData;
    isExpanded?: boolean;
    onToggleExpand?: (id: string) => void;
    onClick?: () => void;
}

/**
 * KPICardWithChart - Wrapper that combines KPICard with chart rendering
 * This separates data concerns from rendering concerns
 */
const KPICardWithChart: React.FC<KPICardWithChartProps> = ({
    kpiData,
    isExpanded,
    onToggleExpand,
    onClick
}) => {
    const renderChart = () => {
        if (!kpiData.chartType || !kpiData.chartData || kpiData.chartData.length === 0) {
            return null;
        }

        const { chartType, chartData, chartColor } = kpiData;
        const gradientId = `${kpiData.id}-gradient`;

        if (chartType === 'revenue') {
            return (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={chartColor} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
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
                            stroke={chartColor}
                            strokeWidth={3}
                            fillOpacity={1}
                            fill={`url(#${gradientId})`}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            );
        }

        const dataKey = chartType === 'churn' ? 'churnRate' : 'tickets';

        return (
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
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
                        dataKey={dataKey}
                        stroke={chartColor}
                        strokeWidth={3}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        );
    };

    return (
        <KPICard
            id={kpiData.id}
            label={kpiData.label}
            value={kpiData.value}
            trend={kpiData.trend}
            trendUp={kpiData.trendUp}
            icon={kpiData.icon}
            color={kpiData.color}
            chart={renderChart()}
            isExpanded={isExpanded}
            onToggleExpand={onToggleExpand}
            onClick={onClick}
        />
    );
};

export default KPICardWithChart;
