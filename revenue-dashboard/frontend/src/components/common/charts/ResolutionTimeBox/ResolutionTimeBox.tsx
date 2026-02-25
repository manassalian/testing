import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useResolutionTimeComparison } from '@/hooks';

interface ChartProps {
    mainProductName?: string;
}

const ResolutionTimeBox: React.FC<ChartProps> = ({ mainProductName }) => {
    const { data } = useResolutionTimeComparison(mainProductName);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="product" tick={{ fontSize: 10, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" />
                <YAxis tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" label={{ value: 'Hours', angle: -90, position: 'insideLeft', style: { fontSize: 10, fontWeight: 700, fill: '#475569' } }} />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Bar dataKey="median" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
};

export default ResolutionTimeBox;
