import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProductData {
    id: string;
    name: string;
    revenue: number;
    // [key: string]: any; // Removed for strict type safety
}

interface ProductsBarChartProps {
    products: ProductData[];
    onProductClick?: (productName: string) => void;
}

interface CustomTooltipProps {
    active?: boolean;
    payload?: { value: number; color: string }[];
    label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
    if (active && payload?.length) {
        return (
            <div className="bg-white/95 backdrop-blur-xl border border-slate-200/60 rounded-xl px-4 py-2.5 shadow-2xl">
                <p className="text-xs font-bold text-slate-900 mb-1.5">{label}</p>
                {payload.map((entry: any, i: number) => (
                    <p key={i} className="text-xs font-semibold" style={{ color: entry.color }}>
                        Revenue: {entry.value}K
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

const ProductsBarChart: React.FC<ProductsBarChartProps> = ({ products, onProductClick }) => {
    // Data is passed in already processed (from App.tsx -> Stage1BU -> here)
    // No need to call a hook again.

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart
                data={products}
                onClick={(chartData) => {
                    if (chartData?.activeLabel && onProductClick) {
                        onProductClick(String(chartData.activeLabel));
                    }
                }}
            >
                <defs>
                    <linearGradient id="productGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#818cf8" />
                        <stop offset="100%" stopColor="#6366f1" />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                    dataKey="name" // Updated from 'product' to 'name'
                    angle={0}
                    height={60}
                    tick={{ fontSize: 10, fontWeight: 600, fill: '#475569' }}
                    stroke="#cbd5e1"
                    interval={0}
                    tickFormatter={(value) => value.length > 12 ? value.substring(0, 12) + '...' : value}
                />
                <YAxis
                    tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }}
                    stroke="#cbd5e1"
                    label={{ value: 'Revenue (K)', angle: -90, position: 'insideLeft', style: { fontSize: 11, fontWeight: 700, fill: '#475569' } }}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc', opacity: 0.3 }} />
                <Bar
                    dataKey="revenue"
                    fill="url(#productGrad)"
                    radius={[8, 8, 0, 0]}
                    style={{ cursor: 'pointer' }}
                />
            </BarChart>
        </ResponsiveContainer>
    );
};

export default ProductsBarChart;
