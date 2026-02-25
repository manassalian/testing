import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useRevenueVsTickets } from '@/hooks';

const RevenueVsTicketsScatter: React.FC = () => {
    const { data } = useRevenueVsTickets();

    return (
        <ResponsiveContainer width="100%" height="100%">
            <ScatterChart><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="revenue" tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" label={{ value: 'Revenue (K)', position: 'bottom', style: { fontSize: 10, fontWeight: 700, fill: '#475569' } }} />
                <YAxis dataKey="tickets" tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} stroke="#cbd5e1" label={{ value: 'Tickets', angle: -90, position: 'insideLeft', style: { fontSize: 10, fontWeight: 700, fill: '#475569' } }} />
                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }} />
                <Scatter data={data} fill="#6366f1" shape="circle" /></ScatterChart>
        </ResponsiveContainer>
    );
};
export default RevenueVsTicketsScatter;
