import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { SubProduct } from '@/hooks';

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
                <p className="text-xs font-semibold text-indigo-600">Revenue: {payload[0].value}K</p>
            </div>
        );
    }
    return null;
};

interface SubProductsBarChartProps {
    subItems: SubProduct[];
    onSubProductClick?: (subProductName: string) => void;
}

const SubProductsBarChart: React.FC<SubProductsBarChartProps> = ({ subItems, onSubProductClick }) => {
    // Data is passed in from props (Stage2_Product)
    // Removed redundant hook call

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart
                data={subItems}
                onClick={(chartData) => {
                    if (chartData?.activeLabel && onSubProductClick) {
                        onSubProductClick(String(chartData.activeLabel));
                    }
                }}
            >
                <defs>
                    <linearGradient id="subProductGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#818cf8" />
                        <stop offset="100%" stopColor="#6366f1" />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }}
                    stroke="#cbd5e1"
                />
                <YAxis
                    tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }}
                    stroke="#cbd5e1"
                    label={{ value: 'Revenue (K)', angle: -90, position: 'insideLeft', style: { fontSize: 11, fontWeight: 700, fill: '#475569' } }}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc', opacity: 0.3 }} />
                <Bar dataKey="revenue" fill="url(#subProductGrad)" radius={[8, 8, 0, 0]} style={{ cursor: 'pointer' }} />
            </BarChart>
        </ResponsiveContainer>
    );
};

export default SubProductsBarChart;
