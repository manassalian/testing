import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useItemRevenueWaterfall } from '@/hooks';

const colors: Record<string, string> = { start: '#6366f1', positive: '#10b981', negative: '#ef4444', end: '#6366f1' };

const ItemRevenueWaterfall: React.FC = () => {
    const { data } = useItemRevenueWaterfall();

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" />
                <YAxis tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {data.map((entry, i) => <Cell key={i} fill={colors[entry.type] ?? '#94a3b8'} />)}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
};
export default ItemRevenueWaterfall;
