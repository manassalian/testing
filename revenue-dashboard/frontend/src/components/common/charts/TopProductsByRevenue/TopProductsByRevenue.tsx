import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTopProductsByRevenue } from '@/hooks';

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload?.length) {
        return (
            <div className="bg-white/95 backdrop-blur-xl border border-slate-200/60 rounded-xl px-4 py-2.5 shadow-2xl">
                <p className="text-xs font-bold text-slate-900 mb-1.5">{label}</p>
                <p className="text-xs font-semibold text-brand-600">Revenue: {payload[0].value}K</p>
            </div>
        );
    }
    return null;
};

const TopProductsByRevenue: React.FC = () => {
    const { data } = useTopProductsByRevenue();

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.slice(0, 6)}>
                <defs>
                    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#03045e" />
                        <stop offset="100%" stopColor="#0077b6" />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                    dataKey="product"
                    angle={0}
                    height={50}
                    tick={{ fontSize: 10, fontWeight: 600, fill: '#475569' }}
                    stroke="#cbd5e1"
                    interval={0}
                    tickFormatter={(value) => value.length > 10 ? value.substring(0, 10) + '...' : value}
                />
                <YAxis tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(3, 4, 94, 0.05)', opacity: 0.4 }} />
                <Bar dataKey="revenue" fill="url(#revenueGrad)" radius={[10, 10, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
};

export default TopProductsByRevenue;
