import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useMoMGrowth } from '@/hooks/useMoMGrowth';
import { TrendingUp } from 'lucide-react';

const MoMGrowthChart: React.FC = () => {
    const { data } = useMoMGrowth();

    return (
        <div className="flex flex-col h-full w-full">
            {/* Header - matches reference image */}
            <div className="px-6 pt-5 pb-4 flex items-start justify-between border-b border-slate-100">
                <div>
                    <h3 className="text-base font-bold text-slate-800">Month-over-Month Growth</h3>
                    <p className="text-sm text-slate-500 mt-0.5">Revenue growth rate</p>
                </div>
                <div className="flex items-center gap-2 text-violet-600">
                    <TrendingUp size={20} />
                    <span className="text-3xl font-black">9.8%</span>
                </div>
            </div>

            {/* Chart - full width, minimal padding */}
            <div className="flex-1 pt-4 pb-2 pr-4">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ left: 0, right: 0, top: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="momGrowth" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.05} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                        <XAxis
                            dataKey="month"
                            tick={{ fontSize: 12, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            tick={{ fontSize: 12, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                            width={40}
                            label={{ value: 'Growth %', angle: -90, position: 'insideLeft', offset: 10, style: { fontSize: 11, fill: '#64748b' } }}
                        />
                        <Tooltip
                            contentStyle={{
                                borderRadius: '10px',
                                border: 'none',
                                boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)',
                                fontSize: '12px',
                                padding: '8px 12px'
                            }}
                            formatter={(value: any) => [`${value}%`, 'Growth']}
                        />
                        <Area
                            type="monotone"
                            dataKey="rate"
                            stroke="#8b5cf6"
                            strokeWidth={3}
                            fill="url(#momGrowth)"
                            dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 5, stroke: '#fff' }}
                            activeDot={{ r: 6, strokeWidth: 2 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default MoMGrowthChart;
