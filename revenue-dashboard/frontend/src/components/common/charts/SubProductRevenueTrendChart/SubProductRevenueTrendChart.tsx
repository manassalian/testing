import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useSubProductMonthlyRevenue } from '@/hooks/useSubProductMonthlyRevenue';

/**
 * SubProductRevenueTrendChart - Monthly Revenue Trend for Sub-Product Level
 * Uses real API data: POST /subscription_revenue/metrics?level=sub_product&extra_dimensions=month
 */

interface ChartProps {
    subProductName?: string;
}

const SubProductRevenueTrendChart: React.FC<ChartProps> = ({ subProductName }) => {
    const { data: monthlyData, isLoading } = useSubProductMonthlyRevenue(subProductName);

    // Transform data for chart (convert to K for display)
    const chartData = useMemo(() => {
        if (!monthlyData || monthlyData.length === 0) return [];

        return monthlyData.map(item => ({
            month: item.formattedMonth || item.month,
            revenue: item.revenue / 1000,  // Convert to K
        }));
    }, [monthlyData]);

    // Show loading state
    if (isLoading) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <div className="flex gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
            </div>
        );
    }

    // Show empty state
    if (chartData.length === 0) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <p className="text-sm text-slate-400 font-semibold">No revenue trend data available</p>
            </div>
        );
    }

    return (
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
                <defs>
                    <linearGradient id="subRevTrend" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6ee7b7" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="#10b981" stopOpacity={0.05} />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }}
                    stroke="#cbd5e1"
                />
                <YAxis
                    tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }}
                    stroke="#cbd5e1"
                    tickFormatter={(value) => `$${value}k`}
                />
                <Tooltip
                    contentStyle={{
                        borderRadius: '10px',
                        border: 'none',
                        boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)'
                    }}
                    formatter={(value: any) => [`$${Number(value).toFixed(1)}k`, 'Revenue']}
                />
                <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10b981"
                    strokeWidth={3}
                    fill="url(#subRevTrend)"
                    dot={{ fill: '#10b981', r: 4, strokeWidth: 2, stroke: '#fff' }}
                />
            </AreaChart>
        </ResponsiveContainer>
    );
};

export default SubProductRevenueTrendChart;
