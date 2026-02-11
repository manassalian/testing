import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TicketTrendsLine: React.FC = () => {
    const data = [
        { month: 'Jan', tickets: 45 }, { month: 'Feb', tickets: 38 },
        { month: 'Mar', tickets: 42 }, { month: 'Apr', tickets: 35 },
        { month: 'May', tickets: 28 }, { month: 'Jun', tickets: 24 }
    ];

    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }} stroke="#cbd5e1" />
                <YAxis tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Line type="monotone" dataKey="tickets" stroke="#f59e0b" strokeWidth={3} dot={{ fill: '#f59e0b', r: 4, strokeWidth: 2, stroke: '#fff' }} />
            </LineChart>
        </ResponsiveContainer>
    );
};
export default TicketTrendsLine;
