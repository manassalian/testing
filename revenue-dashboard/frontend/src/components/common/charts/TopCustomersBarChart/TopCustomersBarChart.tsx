import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TopCustomersBarChart: React.FC = () => {
    const data = [
        { customer: 'Customer A', revenue: 42 }, { customer: 'Customer B', revenue: 38 },
        { customer: 'Customer C', revenue: 35 }, { customer: 'Customer D', revenue: 28 },
        { customer: 'Customer E', revenue: 24 }, { customer: 'Customer F', revenue: 21 }
    ];

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <defs><linearGradient id="custGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7dd3fc"/><stop offset="100%" stopColor="#0ea5e9"/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="customer" tick={{ fontSize: 10, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" tickFormatter={(v) => v.replace('Customer ', '')} />
                <YAxis tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Bar dataKey="revenue" fill="url(#custGrad)" radius={[8, 8, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
};
export default TopCustomersBarChart;
