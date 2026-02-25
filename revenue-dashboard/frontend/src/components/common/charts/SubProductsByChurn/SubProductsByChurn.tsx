import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useSubProductsByChurn } from '@/hooks';

interface ChartProps {
    mainProductName?: string;
}

const SubProductsByChurn: React.FC<ChartProps> = ({ mainProductName }) => {
    const { data } = useSubProductsByChurn(mainProductName);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="product" tick={{ fontSize: 10, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" />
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

export default SubProductsByChurn;
