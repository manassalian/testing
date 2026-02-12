import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ProductItem } from '@/hooks';

interface ProductItemsBarChartProps {
    items: ProductItem[];
    onItemClick?: (itemName: string) => void;
}

const ProductItemsBarChart: React.FC<ProductItemsBarChartProps> = ({ items, onItemClick }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={items} onClick={(d) => d?.activeLabel && onItemClick?.(String(d.activeLabel))}>
                <defs><linearGradient id="itemGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#818cf8" /><stop offset="100%" stopColor="#6366f1" /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" tickFormatter={(v) => v.length > 10 ? v.substring(0, 10) + '...' : v} />
                <YAxis tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip
                    cursor={{ fill: '#f8fafc', opacity: 0.3 }}
                    content={({ active, payload, label }) => {
                        if (active && payload?.length) {
                            return (
                                <div className="bg-white/95 backdrop-blur-xl border border-slate-200/60 rounded-xl px-4 py-2.5 shadow-2xl">
                                    <p className="text-xs font-bold text-slate-900 mb-1.5">{label}</p>
                                    <p className="text-xs font-semibold text-indigo-600">Revenue: {payload[0].value}K</p>
                                </div>
                            );
                        }
                        return null;
                    }}
                />
                <Bar dataKey="revenue" fill="url(#itemGrad)" radius={[8, 8, 0, 0]} style={{ cursor: 'pointer' }} />
            </BarChart>
        </ResponsiveContainer>
    );
};
export default ProductItemsBarChart;
