import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

/** Product item with name and revenue */
export interface RevenueItem {
    name: string;
    revenue: number;
}

interface ItemsByRevenueChartProps {
    items: RevenueItem[];
}

/**
 * Chart: ItemsByRevenueChart
 * Horizontal bar chart of product items ranked by revenue.
 * Receives items from parent (Stage3_SubProduct).
 * No Math.random() — items must have real revenue values.
 */
const ItemsByRevenueChart: React.FC<ItemsByRevenueChartProps> = ({ items }) => {
    const data = items.slice(0, 8).map(i => ({ item: i.name, revenue: i.revenue }));

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <defs><linearGradient id="itemRevGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6ee7b7" /><stop offset="100%" stopColor="#10b981" /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="item" tick={{ fontSize: 10, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" tickFormatter={(v: string) => v.length > 8 ? v.substring(0, 8) + '...' : v} />
                <YAxis tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Bar dataKey="revenue" fill="url(#itemRevGrad)" radius={[10, 10, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
};
export default ItemsByRevenueChart;
