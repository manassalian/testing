import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useProductChurnRisk } from '@/hooks';

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload?.length) {
        return (
            <div className="bg-white/95 backdrop-blur-xl border border-slate-200/60 rounded-xl px-4 py-2.5 shadow-2xl">
                <p className="text-xs font-bold text-slate-900 mb-1.5">{label}</p>
                {payload.map((entry: any, i: number) => (
                    <p key={i} className="text-xs font-semibold" style={{ color: entry.color }}>
                        {entry.name}: {entry.value}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

const ProductChurnRisk: React.FC = () => {
    const { data } = useProductChurnRisk();

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                    dataKey="product"
                    angle={0}
                    height={50}
                    tick={{ fontSize: 10, fontWeight: 600, fill: '#475569' }}
                    stroke="#cbd5e1"
                    interval={0}
                    tickFormatter={(value) => value.length > 10 ? value.substring(0, 10) + '...' : value}
                />
                <YAxis tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '11px', fontWeight: 600 }} iconType="circle" />
                <Bar dataKey="low" stackId="a" fill="#10b981" name="Low Risk" />
                <Bar dataKey="medium" stackId="a" fill="#f59e0b" name="Medium Risk" />
                <Bar dataKey="high" stackId="a" fill="#ef4444" radius={[10, 10, 0, 0]} name="High Risk" />
            </BarChart>
        </ResponsiveContainer>
    );
};

export default ProductChurnRisk;
