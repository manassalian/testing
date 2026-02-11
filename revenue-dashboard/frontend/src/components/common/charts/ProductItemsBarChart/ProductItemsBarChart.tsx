import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProductItemsBarChartProps {
    items: any[];
    onItemClick?: (itemName: string) => void;
}

const ProductItemsBarChart: React.FC<ProductItemsBarChartProps> = ({ items, onItemClick }) => {
    const data = items.map(i => ({ item: i.name, revenue: i.revenue || Math.random() * 5 }));

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} onClick={(d) => d?.activeLabel && onItemClick?.(String(d.activeLabel))}>
                <defs><linearGradient id="itemGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#818cf8"/><stop offset="100%" stopColor="#6366f1"/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="item" tick={{ fontSize: 10, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" tickFormatter={(v) => v.length > 10 ? v.substring(0, 10) + '...' : v} />
                <YAxis tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Bar dataKey="revenue" fill="url(#itemGrad)" radius={[8, 8, 0, 0]} style={{ cursor: 'pointer' }} />
            </BarChart>
        </ResponsiveContainer>
    );
};
export default ProductItemsBarChart;
