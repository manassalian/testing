import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

/** Product item with risk distribution */
export interface RiskItem {
    name: string;
    riskScore: number;
}

interface ItemsByRiskChartProps {
    items: RiskItem[];
}

/**
 * Chart: ItemsByRiskChart
 * Stacked bar chart showing risk distribution per product item.
 * Receives items from parent (Stage3_SubProduct).
 * Risk buckets are derived from the item's riskScore.
 */
const ItemsByRiskChart: React.FC<ItemsByRiskChartProps> = ({ items }) => {
    const data = items.slice(0, 6).map(i => ({
        item: i.name,
        low: i.riskScore < 30 ? 1 : 0,
        medium: i.riskScore >= 30 && i.riskScore < 60 ? 1 : 0,
        high: i.riskScore >= 60 ? 1 : 0,
    }));

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="item" tick={{ fontSize: 10, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" tickFormatter={(v: string) => v.length > 8 ? v.substring(0, 8) : v} />
                <YAxis tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Legend wrapperStyle={{ fontSize: '11px', fontWeight: 600 }} iconType="circle" />
                <Bar dataKey="low" stackId="a" fill="#10b981" name="Low" />
                <Bar dataKey="medium" stackId="a" fill="#f59e0b" name="Medium" />
                <Bar dataKey="high" stackId="a" fill="#ef4444" radius={[10, 10, 0, 0]} name="High" />
            </BarChart>
        </ResponsiveContainer>
    );
};
export default ItemsByRiskChart;
