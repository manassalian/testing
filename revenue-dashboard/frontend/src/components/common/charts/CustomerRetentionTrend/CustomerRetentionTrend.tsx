import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useCustomerRetention } from '@/hooks';

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload?.length) {
        return (
            <div className="bg-white/95 backdrop-blur-xl border border-slate-200/60 rounded-xl px-4 py-2.5 shadow-2xl">
                <p className="text-xs font-semibold text-sky-600">Retention: {payload[0].value.toFixed(1)}%</p>
            </div>
        );
    }
    return null;
};

const CustomerRetentionTrend: React.FC = () => {
    const { data } = useCustomerRetention();

    return (
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
                <defs>
                    <linearGradient id="retentionGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7dd3fc" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0.05} />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }}
                    stroke="#cbd5e1"
                />
                <YAxis
                    domain={[90, 100]}
                    tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }}
                    stroke="#cbd5e1"
                    label={{ value: 'Retention %', angle: -90, position: 'insideLeft', style: { fontSize: 10, fontWeight: 700, fill: '#475569' } }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                    type="monotone"
                    dataKey="retention"
                    stroke="#0ea5e9"
                    strokeWidth={3}
                    fill="url(#retentionGrad)"
                    dot={{ fill: '#0ea5e9', strokeWidth: 2, r: 4, stroke: '#fff' }}
                    activeDot={{ r: 6, strokeWidth: 3, stroke: '#fff' }}
                />
            </AreaChart>
        </ResponsiveContainer>
    );
};

export default CustomerRetentionTrend;
