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
            <div className="px-2 pb-2 flex items-center justify-end gap-2">
                <div className="flex items-center gap-1.5 bg-emerald-50 px-2 py-1 rounded-lg">
                    <TrendingUp size={12} className="text-emerald-600" />
                    <span className="text-[10px] font-black text-emerald-700">
                        +{growth.toFixed(1)}% YoY
                    </span>
                </div>
            </div>

            {/* Chart */}
            <div className="relative" style={{ height: 250 }}>
                <ResponsiveContainer width="100%" height={250}>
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
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 1.5 }}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }}
                            dy={8}
                        />

                        <YAxis
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 1.5 }}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }}
                            tickFormatter={(value) => `$${value}k`}
                            width={50}
                        />

                        <Tooltip
                            contentStyle={{
                                borderRadius: '12px',
                                border: '2px solid #e2e8f0',
                                boxShadow: '0 8px 16px -4px rgb(0 0 0 / 0.15)',
                                padding: '8px 12px'
                            }}
                            formatter={(value: any) => [
                                <span className="font-bold text-slate-900">${Number(value).toFixed(1)}k</span>,
                                <span className="text-slate-500 text-xs">Revenue</span>
                            ]}
                            labelStyle={{ fontWeight: 'bold', color: '#1e293b', fontSize: '11px' }}
                        />

                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#3b82f6"
                            strokeWidth={2.5}
                            fill="url(#revenueGradient)"
                            dot={{
                                fill: '#3b82f6',
                                stroke: '#fff',
                                strokeWidth: 2,
                                r: 4
                            }}
                            activeDot={{
                                fill: '#1e40af',
                                stroke: '#fff',
                                strokeWidth: 2.5,
                                r: 6,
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
