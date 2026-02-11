import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useChannelUsage } from '@/hooks';

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload?.length) {
        return (
            <div className="bg-white/95 backdrop-blur-xl border border-slate-200/60 rounded-xl px-4 py-2.5 shadow-2xl">
                <p className="text-xs font-bold text-slate-900 mb-1.5">{payload[0].name}</p>
                <p className="text-xs font-semibold" style={{ color: payload[0].payload.fill }}>
                    {payload[0].value} tickets ({payload[0].payload.percentage}%)
                </p>
            </div>
        );
    }
    return null;
};

const ChannelUsageChart: React.FC = () => {
    const { data } = useChannelUsage();

    const colors = ['#6366f1', '#10b981', '#f59e0b'];

    return (
        <div className="flex flex-col h-full w-full items-center justify-center">
            <ResponsiveContainer width="100%" height="80%">
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="count"
                        nameKey="channel"
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={4}
                        stroke="#fff"
                        strokeWidth={2}
                    >
                        {data.map((entry: any, index: number) => (
                            <Cell key={`cell-${index}`} fill={colors[index]} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                </PieChart>
            </ResponsiveContainer>

            {/* Custom legend */}
            <div className="flex flex-col gap-2 mt-3">
                {data.map((item: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-2.5">
                        <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: colors[idx] }} />
                        <span className="text-xs font-semibold text-slate-700">
                            {item.channel} <span className="text-slate-400 font-normal">({item.percentage}%)</span>
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ChannelUsageChart;
