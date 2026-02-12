import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp } from 'lucide-react';
import { useRevenueTrend } from '@/hooks/useRevenueTrend';

/**
 * RevenueTrend - Monthly Revenue Trend
 *
 * DESIGN: Refined Editorial Analytics
 * - Clean trend line with subtle gradient
 * - Sophisticated blue theme
 * - Growth indicator
 * - Professional typography
 *
 * File: RevenueTrend.tsx
 * Lines: 1-150
 */

interface RevenueTrendProps {
    height?: number | string;
}

const RevenueTrend: React.FC<RevenueTrendProps> = ({ height = 250 }) => {
    const { data: revenueTrendData, growth, avgRevenue } = useRevenueTrend();

    return (
        <div className="w-full h-full flex flex-col">
            {/* Trend Indicator */}
            <div className="px-2 pb-3 flex items-center justify-end gap-2">
                <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-lg">
                    <TrendingUp size={16} className="text-emerald-600" />
                    <span className="text-sm font-black text-emerald-700">
                        +{growth.toFixed(1)}% YoY
                    </span>
                </div>
            </div>

            {/* Chart */}
            <div className="relative flex-1">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={revenueTrendData}
                        margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
                    >
                        <defs>
                            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#e2e8f0"
                            vertical={false}
                            strokeWidth={1}
                        />

                        {/* Average line */}
                        <ReferenceLine
                            y={avgRevenue}
                            stroke="#94a3b8"
                            strokeDasharray="4 4"
                            strokeWidth={1.5}
                        />

                        <XAxis
                            dataKey="month"
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 14, fontWeight: 600 }}
                            dy={10}
                        />

                        <YAxis
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 14, fontWeight: 600 }}
                            tickFormatter={(value) => `$${value}k`}
                            width={65}
                        />

                        <Tooltip
                            contentStyle={{
                                borderRadius: '12px',
                                border: '2px solid #e2e8f0',
                                boxShadow: '0 8px 16px -4px rgb(0 0 0 / 0.15)',
                                padding: '10px 14px',
                                fontSize: '14px'
                            }}
                            formatter={(value: any) => [
                                <span className="font-bold text-slate-900 text-sm">${Number(value).toFixed(1)}k</span>,
                                <span className="text-slate-500 text-sm">Revenue</span>
                            ]}
                            labelStyle={{ fontWeight: 'bold', color: '#1e293b', fontSize: '14px' }}
                        />

                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#3b82f6"
                            strokeWidth={3}
                            fill="url(#revenueGradient)"
                            dot={{
                                fill: '#3b82f6',
                                stroke: '#fff',
                                strokeWidth: 2.5,
                                r: 5
                            }}
                            activeDot={{
                                fill: '#1e40af',
                                stroke: '#fff',
                                strokeWidth: 3,
                                r: 7,
                                style: { filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }
                            }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default RevenueTrend;
