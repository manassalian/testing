import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useActionImpact } from '@/hooks';

const ActionImpactBar: React.FC = () => {
    const { data } = useActionImpact();

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
                <defs><linearGradient id="impactGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#a78bfa" /><stop offset="100%" stopColor="#8b5cf6" /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <YAxis type="category" dataKey="action" tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" width={80} />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Bar dataKey="impact" fill="url(#impactGrad)" radius={[0, 8, 8, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
};
export default ActionImpactBar;
