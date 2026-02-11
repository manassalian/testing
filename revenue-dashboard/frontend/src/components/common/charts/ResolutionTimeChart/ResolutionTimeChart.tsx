import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useResolutionTime } from '@/hooks';

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload?.length) {
        return (
            <div className="bg-white/95 backdrop-blur-xl border border-slate-200/60 rounded-xl px-4 py-2.5 shadow-2xl">
                <p className="text-xs font-bold text-slate-900 mb-1.5">{label}</p>
                <p className="text-xs font-semibold text-violet-600">{payload[0].value.toFixed(1)}h</p>
            </div>
        );
    }
    return null;
};

const ResolutionTimeChart: React.FC = () => {
    const { data } = useResolutionTime();

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <defs>
                    <linearGradient id="resolutionGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#a78bfa" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                    dataKey="product"
                    angle={0}
                    height={45}
                    tick={{ fontSize: 10, fontWeight: 600, fill: '#475569' }}
                    stroke="#cbd5e1"
                    interval={0}
                    tickFormatter={(value) => value.length > 8 ? value.substring(0, 8) + '...' : value}
                />
                <YAxis
                    tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }}
                    stroke="#cbd5e1"
                    label={{ value: 'Hours', angle: -90, position: 'insideLeft', style: { fontSize: 10, fontWeight: 700, fill: '#475569' } }}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#faf5ff', opacity: 0.4 }} />
                <Bar dataKey="hours" fill="url(#resolutionGrad)" radius={[8, 8, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
};

export default ResolutionTimeChart;
