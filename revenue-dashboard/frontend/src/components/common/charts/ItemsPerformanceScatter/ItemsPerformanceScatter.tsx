import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

/** Product item with revenue and risk data */
export interface PerformanceItem {
    name: string;
    revenue: number;
    risk: number;
}

interface ItemsPerformanceScatterProps {
    items: PerformanceItem[];
}

/**
 * Chart: ItemsPerformanceScatter
 * Plots product items on revenue vs churn-risk axes.
 * Receives items from parent (Stage3_SubProduct).
 * No Math.random() — items must have real revenue and risk values.
 */
const ItemsPerformanceScatter: React.FC<ItemsPerformanceScatterProps> = ({ items }) => {
    const data = items.map(i => ({ revenue: i.revenue, risk: i.risk, name: i.name }));

    return (
        <ResponsiveContainer width="100%" height="100%">
            <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="revenue" tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" label={{ value: 'Revenue', position: 'bottom', style: { fontSize: 11, fontWeight: 700, fill: '#475569' } }} />
                <YAxis dataKey="risk" tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" label={{ value: 'Churn Risk %', angle: -90, position: 'insideLeft', style: { fontSize: 11, fontWeight: 700, fill: '#475569' } }} />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Scatter data={data} fill="#6366f1" shape="circle" />
            </ScatterChart>
        </ResponsiveContainer>
    );
};
export default ItemsPerformanceScatter;
